import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { useHas } from "../SceneryVotVong";
import { Chu, DaiToi, DatCat, DayDen, gioOf, HangVali, len, LN, Oi, P, PhuToi, Quang, R, r01, toiOf, Troi, Vali, vach, XeKhach } from "./CanDiChung";
import { Ng, Roi } from "./CanDiNguoi";

/* NGOÀI TRỜI tập can-di-xa: xóm Đồng Bãi (Yên Thành, Nghệ An; xóm dựng), ngõ đêm có xe khách, cổng nhà thầy Lý, hiên nhà ông Thìn, sân bay, trụ sở công an huyện. */

/** nhà ngói thấp của ông Thìn: mái ngói đỏ cũ loang rêu, vài viên vỡ, tường vàng bong vữa. gốc = giữa chân tường */
export const NhaNgoi: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <R x={-340} y={-340} w={680} h={340} f={toi ? "#5A4A3E" : "#E2C88A"} k={8} />{vach(7).map((_, i) => <ellipse key={i} cx={-280 + r01(i, 4) * 560} cy={-280 + r01(i, 5) * 240} rx={30 + r01(i, 6) * 40} ry={14 + r01(i, 7) * 14} fill={toi ? "#4A3A30" : "#C8AA6E"} opacity={0.8} />)}
  <P d="M-400 -330 L-300 -520 H300 L400 -330Z" f={toi ? "#4A2A26" : "#B85A3E"} w={8} />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 66} -520 L${-400 + i * 88} -330`} stroke={toi ? "#3A2020" : "#8E3E2A"} strokeWidth={5} />)}{[[-120, -440], [80, -400], [200, -470]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={50} ry={16} fill={toi ? "#2A3A26" : "#6A8A4A"} opacity={0.85} />)}<P d="M-30 -470 l30 -8 l14 26 l-30 8Z" f="#2A1A14" w={3} />
  <R x={-260} y={-250} w={150} h={250} f={toi ? "#2A1A1A" : "#6A4A2E"} k={7} /><R x={60} y={-250} w={180} h={130} f={toi ? "#E8B060" : "#4A6A7A"} k={7} />{vach(4).map((_, i) => <path key={i} d={`M${90 + i * 40} -250 V-120`} stroke={LN} strokeWidth={4} />)}
  <P d="M-380 0 H380 V36 H-380Z" f={toi ? "#4A4040" : "#A89A8A"} w={6} /></g>;
/** nhà hai tầng mới sơn (xanh ngọc), ban công lan can inox, cổng sắt sơn vàng */
const Nha2T: React.FC<{ x: number; y: number; s?: number; c?: string; toi?: boolean }> = ({ x, y, s = 1, c = "#7ED0C0", toi }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-260} y={-700} w={520} h={700} f={toi ? "#3E4A5A" : c} k={8} /><P d="M-300 -700 L-220 -800 H220 L300 -700Z" f={toi ? "#3A2A3A" : "#D8483A"} w={8} /><R x={-280} y={-380} w={560} h={30} f="#E8ECF0" k={6} />{vach(9).map((_, i) => <path key={i} d={`M${-260 + i * 65} -350 V-290`} stroke="#B8C0C8" strokeWidth={6} />)}<path d="M-280 -290 H280" stroke="#B8C0C8" strokeWidth={8} />
  {[[-170, -620], [70, -620]].map(([a, b], i) => <R key={i} x={a} y={b} w={110} h={150} f={toi ? "#F2C870" : "#BFE4F4"} k={6} />)}<R x={-200} y={-250} w={180} h={250} f="#8A5A3A" k={7} /><R x={40} y={-230} w={160} h={130} f={toi ? "#F2C870" : "#BFE4F4"} k={6} /></g>;
/** ba gác chở cát (xe ba bánh thùng gỗ). gốc = giữa đáy thùng */
const BaGac: React.FC<{ x: number; y: number; s?: number; cat?: number }> = ({ x, y, s = 1, cat = 0.7 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={90} rx={280} ry={26} fill="#000" opacity={0.25} /><P d="M-240 0 H160 V-150 H-240Z" f="#4A7AA0" w={8} /><P d={`M-232 -150 Q-40 ${-150 - 160 * cat} 152 -150Z`} f="#E8C48A" w={6} />{vach(8).map((_, i) => <circle key={i} cx={-200 + i * 48} cy={-150 - 40 * cat - (i % 3) * 14} r={5} fill="#C8A060" />)}<path d="M160 -60 L300 -90 L330 -220 M300 -90 L320 40" stroke={LN} strokeWidth={14} fill="none" /><path d="M160 -60 L300 -90 L330 -220" stroke="#4A4A54" strokeWidth={8} fill="none" />{[-150, 80, 320].map((a) => <g key={a}><circle cx={a} cy={40} r={52} fill="#1A1A22" stroke={LN} strokeWidth={6} /><circle cx={a} cy={40} r={20} fill="#8A8E98" /></g>)}</g>;
/** lợn và máng (chuồng lợn sau nhà) */
const ChuongLon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-180} y={-160} w={360} h={160} f="#8A7A6A" k={7} />{vach(6).map((_, i) => <path key={i} d={`M${-160 + i * 64} -160 V0`} stroke="#5A4A3A" strokeWidth={8} />)}<g transform={`translate(0 ${-40 + Math.sin(f / 8) * 3})`}><ellipse rx={110} ry={62} fill="#F2B8B0" stroke={LN} strokeWidth={6} /><ellipse cx={100} cy={-6} rx={34} ry={28} fill="#F2B8B0" stroke={LN} strokeWidth={5} /><ellipse cx={126} cy={-2} rx={12} ry={10} fill="#E88A8A" stroke={LN} strokeWidth={3} /><path d="M76 -34 l14 -22 l10 20" fill="#F2B8B0" stroke={LN} strokeWidth={4} /></g><R x={-120} y={-30} w={240} h={40} f="#6A6A70" k={5} /></g>; };
/** đống cát */
const DongCat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-300 0 Q-180 -230 0 -260 Q180 -230 300 0Z" f="#E2BE82" w={7} />{vach(20).map((_, i) => <circle key={i} cx={-240 + r01(i, 2) * 480} cy={-20 - r01(i, 3) * 200 * (1 - Math.abs(r01(i, 2) - 0.5) * 1.6)} r={5} fill="#C8A060" />)}</g>;
/** cột điện, dây điện chằng chịt */
const CotDien: React.FC<{ x: number; y: number; toi?: boolean }> = ({ x, y, toi }) => <g><R x={x - 16} y={y - 900} w={32} h={900} f={toi ? "#3A3A4A" : "#A8A8A0"} k={6} /><path d={`M${x - 80} ${y - 860} H${x + 80}`} stroke={LN} strokeWidth={10} />{[-60, 0, 60].map((a, i) => <path key={i} d={`M-300 ${y - 900 + i * 30} Q${x - 300} ${y - 760 + i * 20} ${x + a} ${y - 860} Q${x + 500} ${y - 760} 1380 ${y - 920 + i * 30}`} stroke={LN} strokeWidth={3} fill="none" />)}</g>;
const Tre: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}>{vach(7).map((_, i) => <path key={i} d={`M${(i - 3) * 20} 0 Q${(i - 3) * 60 + Math.sin(f / 30 + i) * 10} -400 ${(i - 3) * 110} -620`} stroke={toi ? "#1E3A2E" : "#6A9A3A"} strokeWidth={14} fill="none" strokeLinecap="round" />)}{vach(14).map((_, i) => <ellipse key={i} cx={(r01(i, 4) - 0.5) * 600} cy={-380 - r01(i, 5) * 300} rx={70} ry={26} fill={toi ? "#1A3228" : "#7AB04A"} opacity={0.85} transform={`rotate(${(r01(i, 6) - 0.5) * 60} ${(r01(i, 4) - 0.5) * 600} ${-380 - r01(i, 5) * 300})`} />)}</g>; };

const CXom: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), nang = has("nang");
  if (has("nhaMoi")) return <g><Troi g={g} y={900} mx={260} my={220} /><Tre x={80} y={1000} s={0.9} /><CotDien x={820} y={1040} />
    <Nha2T x={760} y={1250} s={1.05} c="#8ED8C8" /><Nha2T x={260} y={1180} s={0.72} c="#F2B8C8" /><Nha2T x={-60} y={1120} s={0.55} c="#F6E08A" />
    <DatCat y={1240} /><P d="M-300 1240 H1380 V1290 H-300Z" f="#C8B48A" w={5} />
    <g transform="translate(160 1880) scale(0.9)"><NhaNgoi x={0} y={0} s={0.9} /></g>
    <Ng who="hoa" x={520} y={1660} size={560} back seed={4} /><Oi k={0.2} /></g>;
  return <g><Troi g={g} y={980} mx={nang ? 900 : 860} my={200} />{nang && <Quang x={900} y={200} r={900} k={0.5} c="#FFF8D0" />}
    <Tre x={1000} y={1040} s={1} /><Nha2T x={940} y={1180} s={0.78} c="#8ED8C8" /><CotDien x={640} y={1080} />
    <NhaNgoi x={250} y={1180} s={1.05} />{nang && <P d="M120 960 Q150 1000 130 1040" f="none" w={0} />}
    <DatCat y={1180} c={nang ? "#E8C88A" : "#D8B47A"} />
    <ChuongLon x={-20} y={1360} s={0.7} />
    <DongCat x={700} y={1640} s={0.9} /><BaGac x={760} y={1480} s={0.62} cat={nang ? 0.4 : 0.8} />
    <Roi who="hoa" x={470} y={1760} s={1.3} e="neutral" t={[560, 1520]} p={[640, 1440]} gt={1} gp={1} ng={6} />
    <g transform={`rotate(${-50 + Math.sin(f / 9) * 6} 600 1480)`}><path d="M600 1480 L600 1260" stroke={LN} strokeWidth={14} strokeLinecap="round" /><path d="M600 1480 L600 1260" stroke="#B88A4A" strokeWidth={8} strokeLinecap="round" /><P d="M570 1480 H630 L626 1570 Q600 1590 574 1570Z" f="#8A9298" w={5} /></g>
    {has("thin") && <Ng who={nang ? "thinSo" : "thin"} x={nang ? 150 : 200} y={nang ? 1500 : 1440} size={nang ? 560 : 520} e={nang ? "sad" : "neutral"} p={nang ? "idle" : "hold"} seed={2} />}
    {nang && <g>{vach(12).map((_, i) => { const u = (r01(i, 5) + f / 200) % 1; return <path key={i} d={`M${r01(i, 6) * 1080} ${1700 - u * 600} q10 -20 0 -40`} stroke="#FFF2C8" strokeWidth={3} fill="none" opacity={0.4 * Math.sin(u * 3.14)} />; })}</g>}
    <Oi k={0.18} /></g>;
};

/** NGÕ ĐÊM: tường gạch hai bên, xe khách đỗ đầu ngõ bật pha rọi vào cổng điện; vali thấy qua cổng. quay = xe quay đầu, trống không */
const CNgo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), quay = has("quay");
  return <g><Troi g={quay ? "khuya" : "dem"} y={820} mx={200} my={200} />
    <P d="M-300 820 V420 L-120 340 L60 420 V820Z" f="#221C3C" w={6} /><P d="M820 820 V460 H1300 V820Z" f="#221C3C" w={6} />
    {/* cổng điện bên phải, sáng vàng, vali bên trong */}<g transform="translate(860 1060)"><R x={-220} y={-260} w={440} h={300} f="#3A2034" k={7} /><Quang x={0} y={-120} r={300} k={quay ? 0.4 : 0.9} c="#FFB347" /><g transform="translate(0 30) scale(0.45)"><HangVali cx={0} y0={0} s0={0.8} k={0.85} dx={160} dy={50} bo={quay ? 30 : 0} /></g><path d="M-220 -260 V40 M220 -260 V40" stroke={LN} strokeWidth={22} /><path d="M-240 -280 H240" stroke="#3E6A52" strokeWidth={24} />{!quay && <DayDen y={-240} x0={-210} x1={210} n={6} vong={18} />}</g>
    <DatCat y={1100} c="#5A4E6E" toi={0} /><P d="M-300 1100 H1380" w={6} />
    {/* tường gạch rào trái */}<P d="M-300 1500 L360 1120 V900 L-300 1000Z" f="#4A3A52" w={7} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1040 + i * 50} L360 ${920 + i * 26}`} stroke="#3A2C44" strokeWidth={4} />)}
    {quay ? <g transform={`translate(${len(f, 0, 200, 620, 460)} 1360) scale(0.82)`}><XeKhach x={0} y={0} s={1} pha huong={-1} lat /></g> : <g transform="translate(250 1560) scale(0.9)"><XeKhach x={0} y={0} s={1} pha huong={1} /></g>}
    {!quay && <g>{vach(5).map((_, i) => <Ng key={i} who={["k1", "k5", "t3", "k7", "t2"][i]} x={650 + i * 70} y={1270 + (i % 2) * 20} size={300} seed={i * 3} />)}</g>}
    <PhuToi k={quay ? 0.3 : 0.12} /><Oi k={0.55} c="#060418" /></g>;
};

/** CỔNG NHÀ THẦY LÝ: nhà ba tầng tối om sau cổng sắt; ổ khóa mới, tờ thông báo dấu đỏ dán cánh cổng. sau = lối nhỏ vòng ra điện phía sau */
const CCong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  if (has("sau")) return <g><R x={-300} y={-300} w={1680} h={2600} f="#0E0A22" k={0} /><Troi g="khuya" y={520} mx={760} my={160} />
    <P d="M-300 2400 L380 760 V-300 H-300Z" f="#2A2240" w={8} /><P d="M1380 2400 L700 760 V-300 H1380Z" f="#322A4A" w={8} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${400 + i * 200} L380 ${400 + i * 50}`} stroke="#221A36" strokeWidth={4} />)}
    <R x={430} y={560} w={220} h={300} f="#3A1A20" k={6} /><Quang x={540} y={720} r={260} k={0.9} c="#FFB050" /><R x={470} y={620} w={140} h={240} f="#FFC86A" k={4} o={0.8} />
    <P d="M380 760 L700 760 L1100 2400 H-20Z" f="#3E3858" w={6} />{vach(14).map((_, i) => <ellipse key={i} cx={300 + r01(i, 2) * 500} cy={900 + r01(i, 3) * 1300} rx={8} ry={4} fill="#5A5478" />)}
    <Oi k={0.6} c="#04020E" /></g>;
  const gan = has("gan");
  return <g><Troi g="dem" y={700} mx={180} my={240} />
    <g transform={gan ? "translate(540 1100) scale(1.6) translate(-540 -1100)" : undefined}>
      {/* nhà ba tầng tối */}<R x={200} y={160} w={680} h={1000} f="#2E2A44" k={8} /><P d="M180 160 H900 V110 H180Z" f="#3A3456" w={7} />{[[260, 240], [600, 240], [260, 560], [600, 560]].map(([a, b], i) => <g key={i}><R x={a} y={b} w={220} h={200} f="#14102A" k={6} /><path d={`M${a + 110} ${b} V${b + 200}`} stroke={LN} strokeWidth={4} /></g>)}<R x={220} y={460} w={640} h={30} f="#5A5478" k={5} />{vach(10).map((_, i) => <path key={i} d={`M${230 + i * 64} 490 V540`} stroke="#5A5478" strokeWidth={5} />)}
      <R x={380} y={860} w={320} h={300} f="#1A1630" k={7} />
      {/* tường rào, cổng sắt */}<R x={-300} y={1060} w={1680} h={260} f="#4A4466" k={7} /><R x={260} y={880} w={560} h={480} f="none" k={0} />
      {vach(12).map((_, i) => <path key={i} d={`M${290 + i * 46} 900 V1360`} stroke={LN} strokeWidth={12} />)}{vach(12).map((_, i) => <path key={i} d={`M${290 + i * 46} 900 V1360`} stroke="#6A6A80" strokeWidth={6} />)}<path d="M270 920 H810 M270 1340 H810" stroke="#6A6A80" strokeWidth={16} /><path d="M540 900 V1360" stroke={LN} strokeWidth={16} />
      {/* xích, ổ khóa mới sáng bóng */}<path d="M500 1130 q40 30 80 0" stroke="#A8B0BC" strokeWidth={10} fill="none" /><g transform={`translate(540 ${1180 + Math.sin(f / 15) * 2})`}><path d="M-18 -10 V-34 Q0 -56 18 -34 V-10" stroke="#C8D0DA" strokeWidth={8} fill="none" /><R x={-30} y={-12} w={60} h={56} f="#E8C24A" k={5} r={6} /><circle cx={0} cy={12} r={6} fill={LN} /></g>
      {/* tờ thông báo dấu đỏ */}<g transform="translate(400 1060) rotate(-2)"><R x={-90} y={-120} w={180} h={240} f="#FBF8EE" k={4} />{vach(7).map((_, i) => <path key={i} d={`M-70 ${-80 + i * 22} H${i % 3 ? 70 : 40}`} stroke="#5A5A6A" strokeWidth={4} />)}<circle cx={40} cy={80} r={28} fill="none" stroke="#D8281E" strokeWidth={6} /><Chu x={0} y={-96} s={20} c="#1E3A8A" a="middle" b={800}>THÔNG BÁO</Chu></g>
      <R x={-80} y={720} w={60} h={600} f="#3A3450" k={6} /><path d="M-50 720 q40 -60 120 -40" stroke="#3A3450" strokeWidth={14} fill="none" /><Quang x={70} y={700} r={420} k={0.8} c="#FFD890" /><ellipse cx={70} cy={700} rx={30} ry={18} fill="#FFF4D0" />
      <rect x={-300} y={1320} width={1680} height={1200} fill="#3E3858" /><path d="M-300 1320 H1380" stroke={LN} strokeWidth={7} />
    </g>
    {has("hoa") && <Ng who="hoa" x={540} y={2000} size={860} back seed={4} />}<PhuToi k={0.15} /><Oi k={0.5} c="#060418" /></g>;
};

/** HIÊN NHÀ ÔNG THÌN: hiên lát gạch đỏ, cột vuông, chum nước, cây cau, ghế nhựa đỏ, xe đạp cũ; nhìn từ sân vào */
const CHien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has, "trua"), toi = toiOf(g);
  return <g><Troi g={g} y={700} mx={160} my={200} /><Tre x={1080} y={900} s={0.8} toi={toi} />
    <R x={-300} y={420} w={1680} h={940} f={toi ? "#4A3A40" : "#E2C88A"} k={8} /><P d="M-300 420 L-200 300 H1280 L1380 420Z" f={toi ? "#3A2224" : "#B85A3E"} w={8} />{vach(16).map((_, i) => <path key={i} d={`M${-200 + i * 95} 300 L${-300 + i * 112} 420`} stroke={toi ? "#2A1818" : "#8E3E2A"} strokeWidth={5} />)}
    <R x={330} y={620} w={420} h={740} f={toi ? "#2A1A1A" : "#6A4A2E"} k={8} />{toi && <g><Quang x={540} y={900} r={300} k={0.7} c="#FFD890" /><R x={360} y={650} w={360} h={680} f="#E8B060" k={0} o={0.35} /></g>}<R x={60} y={680} w={180} h={200} f={toi ? "#E8B060" : "#4A6A7A"} k={7} o={toi ? 0.8 : 1} />
    {[40, 1040].map((x) => <R key={x} x={x - 30} y={420} w={60} h={940} f={toi ? "#6A5A5A" : "#D8CCB8"} k={7} />)}
    <P d="M-300 1360 H1380 V1440 H-300Z" f={toi ? "#5A3038" : "#C8705A"} w={7} /><P d="M-300 1440 H1380 V1520 H-300Z" f={toi ? "#4A2830" : "#B0604A"} w={7} />
    <DatCat y={1520} c={toi ? "#4A4060" : "#D8B47A"} />
    <g transform="translate(920 1360)"><P d="M-80 0 Q-110 -120 -60 -170 H60 Q110 -120 80 0Z" f={toi ? "#4A3A30" : "#8A5A3A"} w={6} /><ellipse cy={-170} rx={60} ry={14} fill={toi ? "#2A3048" : "#5AA0B8"} stroke={LN} strokeWidth={5} /></g>
    {!has("ban") && <g transform="translate(780 1260)"><circle cx={-100} cy={60} r={70} fill="none" stroke={LN} strokeWidth={8} /><circle cx={100} cy={60} r={70} fill="none" stroke={LN} strokeWidth={8} /><path d="M-100 60 L-20 -40 H60 L100 60 M-20 -40 L-40 -80 M60 -40 L70 -90 H110" stroke={toi ? "#3A3A4A" : "#3A5A8A"} strokeWidth={10} fill="none" /></g>}
    {has("ghe") && <g transform="translate(300 1400)"><P d="M-80 0 L-70 -140 H70 L80 0 M-70 -140 L-80 -280 H80 L70 -140" f="#D8322A" w={6} /></g>}
    {has("ban") && <g transform="translate(560 1450)"><P d="M-220 -140 H220 L200 -110 H-200Z" f="#8A5A3A" w={6} /><path d="M-180 -110 V0 M180 -110 V0" stroke={LN} strokeWidth={14} /><g transform="translate(-80 -160)"><path d="M-30 0 Q-36 -40 -20 -52 H20 Q36 -40 30 0Z" fill="#F2F4F8" stroke={LN} strokeWidth={4} /></g>{[20, 70, 120].map((a) => <ellipse key={a} cx={a} cy={-146} rx={18} ry={8} fill="#F2F4F8" stroke={LN} strokeWidth={3} />)}</g>}
    {toi ? <g><PhuToi k={0.2} /><Quang x={540} y={1300} r={500} k={0.3} c="#FFD890" /></g> : <Quang x={160} y={200} r={700} k={0.3} c="#FFF8D0" />}<Oi k={toi ? 0.5 : 0.2} c="#060418" /></g>;
};

/** SÂN BAY: mặt kính nhà ga, cột thép trắng, máy bay cất cánh trên trời bình minh; biển "CỬA KHỞI HÀNH" (không tên hãng, không logo). ga = dải tối cho chữ CANH BA */
const CSanBay: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return <g><Troi g="som" y={900} mx={760} my={0} />
    <g transform={`translate(${len(f, 0, 300, 40, 520)} ${len(f, 0, 300, 520, 300)}) rotate(-12) scale(0.8)`}><P d="M-160 0 Q-40 -16 160 -6 Q200 0 160 8 Q-40 16 -160 6Z" f="#F4F4F8" w={5} /><P d="M-20 0 L-80 -90 H-50 L40 0Z M-20 4 L-60 70 H-34 L30 6Z" f="#E0E4EC" w={4} /><P d="M-150 -2 L-180 -50 H-160 L-120 -2Z" f="#E0E4EC" w={4} /></g>
    <R x={-300} y={760} w={1680} h={700} f="#9AB8D0" k={8} />{vach(12).map((_, i) => <path key={i} d={`M${-260 + i * 140} 760 V1460`} stroke="#F4F6FA" strokeWidth={16} />)}<path d="M-300 1060 H1380" stroke="#F4F6FA" strokeWidth={10} /><P d="M-300 760 L-200 660 H1280 L1380 760Z" f="#E8ECF2" w={8} />
    {vach(9).map((_, i) => <Ng key={i} who={["k1", "k5", "t1", "t4", "k2", "t5", "k8", "t6", "k6"][i]} x={60 + i * 120} y={1440} size={300 + (i % 2) * 30} seed={i * 4} back={i % 3 === 0} />)}
    <g transform="translate(540 860)"><R x={-260} y={-60} w={520} h={110} f="#2A3A5A" k={6} r={8} /><Chu x={0} y={14} s={56} c="#F6D06A" a="middle" b={800} w={460}>CỬA KHỞI HÀNH</Chu></g>
    <P d="M-300 1460 H1380 V2400 H-300Z" f="#C8C4CC" w={8} />{vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 230} 1460 L${-700 + i * 340} 2400`} stroke="#B0ACB8" strokeWidth={5} />)}
    {has("vali") && <Vali x={has("gan") ? 760 : 680} y={has("gan") ? 1860 : 1760} s={has("gan") ? 1.5 : 1.2} i={1} r={-6} />}
    {has("ga") && <DaiToi y={430} h={640} k={0.82} />}<Oi k={0.22} /></g>;
};

/** TRỤ SỞ CÔNG AN HUYỆN, phòng tiếp dân buổi sáng: ba mươi gia đình ngồi kín ghế băng */
const CCongAn: React.FC = () => <g><R x={-300} y={-300} w={1680} h={2600} f="#E8E4D0" k={0} /><R x={-300} y={-300} w={1680} h={460} f="#D8D0B8" k={0} />
  <R x={240} y={260} w={600} h={120} f="#C8281E" k={7} /><Chu x={540} y={340} s={56} c="#F6D06A" a="middle" b={800} w={520}>PHÒNG TIẾP CÔNG DÂN</Chu>
  {[[-40, 520], [920, 520]].map(([x, y], i) => <g key={i}><R x={x} y={y} w={200} h={320} f="#BFE4F4" k={7} />{vach(3).map((_, k) => <path key={k} d={`M${x + 50 + k * 50} ${y} V${y + 320}`} stroke={LN} strokeWidth={4} />)}<path d={`M${x + 200} ${y} L${x + 600} ${y + 900} L${x + 400} ${y + 960} L${x} ${y + 320}Z`} fill="#FFF8D8" opacity={0.18} /></g>)}
  <R x={400} y={720} w={280} h={180} f="#F4F4F0" k={6} />{vach(6).map((_, i) => <path key={i} d={`M420 ${750 + i * 24} H660`} stroke="#8A8A9A" strokeWidth={4} />)}
  <P d="M-300 1000 H1380 V2400 H-300Z" f="#C8C0A8" w={8} />{vach(9).map((_, i) => <path key={i} d={`M${-300 + i * 200} 1000 L${-800 + i * 330} 2400`} stroke="#B0A890" strokeWidth={5} />)}
  <g><R x={340} y={1060} w={400} h={60} f="#8A5A3A" k={6} /><Ng who="ca" x={540} y={1080} size={360} seed={3} /><R x={320} y={1100} w={440} h={140} f="#9A6A4A" k={7} /></g>
  {[1300, 1480, 1680].map((y, r) => <g key={y}>{vach(6).map((_, i) => <Ng key={i} who={["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8", "thin", "t3", "t2", "k3"][(i + r * 4) % 12]} x={70 + i * 190 + (r % 2) * 60} y={y} size={360 + r * 90} p="sit" back e="sad" seed={i * 3 + r} />)}<R x={-200} y={y - 40 + r * 8} w={1480} h={36} f="#6A4A2E" k={5} /></g>)}
  <Oi k={0.18} /></g>;

export const NGOAI_BG: Record<string, BgTap> = {
  canDiXom: { label: "Xóm nghèo Yên Thành (Nghệ An): nhà ngói thấp dột của ông Thìn, đống cát, ba gác, chuồng lợn, nhà hai tầng mới bên kia ngõ; Hòa xúc cát vẽ sẵn", outdoor: true, variants: { ngay: "ngày (mặc định)", trua: "trưa", nang: "nắng gắt, cát vơi", thin: "ông Thìn cho lợn ăn / đứng nhìn mái (nang)", nhaMoi: "dãy nhà hai tầng mới, Hòa quay lưng" }, render: (v) => <CXom variant={v} /> },
  canDiNgo: { label: "Ngõ đêm: xe khách bật pha đỗ đầu ngõ, cổng điện sáng vàng có vali", outdoor: true, variants: { quay: "ba giờ sáng, xe quay đầu chạy, trống không" }, render: (v) => <CNgo variant={v} /> },
  canDiCong: { label: "Cổng nhà ba tầng của thầy Lý đêm: khóa mới, tờ thông báo dấu đỏ; người đứng y≈2000 quay lưng", outdoor: true, variants: { hoa: "Hòa đứng quay lưng trước cổng", gan: "gần nhà ba tầng tối", sau: "lối nhỏ vòng ra điện phía sau, cửa điện le lói" }, render: (v) => <CCong variant={v} /> },
  canDiHien: { label: "Hiên nhà ông Thìn nhìn từ sân: cột, chum nước, xe đạp, tre; người ngồi hiên y≈1440, đứng sân y≈1700", outdoor: true, variants: { trua: "trưa (mặc định)", dem: "đêm, cửa trong hắt đèn", ghe: "ghế nhựa đỏ", ban: "bàn nước giữa hiên" }, render: (v) => <CHien variant={v} /> },
  canDiSanBay: { label: "Sân bay rạng sáng: mặt kính nhà ga, biển CỬA KHỞI HÀNH, máy bay cất cánh; người đứng y≈1750", outdoor: true, variants: { vali: "vali đặt cạnh", gan: "vali gần", ga: "dải tối cho chữ CANH BA (gà gáy)" }, render: (v) => <CSanBay variant={v} /> },
  canDiCongAn: { label: "Phòng tiếp công dân công an huyện buổi sáng, các gia đình ngồi kín ghế băng (vẽ sẵn)", render: () => <CCongAn /> },
};
