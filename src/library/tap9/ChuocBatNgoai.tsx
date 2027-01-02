import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Xe } from "./RuMuoiChung";
import { Bat, Bui, type Che, ChumPin, Chu, clamp, DaiToi, DenLong, DoiChe, Gui, H, Khoi, LN, Ng, P, Quang, R, r01, useHas, useUid, VANG, VongTan, W } from "./ChuocBatChung";

/* NƯƠNG CHÈ, CỔNG ĐIỆN, NGÕ ĐÊM, NHÀ BÀ THUẬN, CHÁI BẾP hồi tưởng, CỔNG NHÀ con nhang của tập "Muốn lấy lại bát hương…" */
const Cau: React.FC<{ x: number; y: number; h?: number; s?: number }> = ({ x, y, h = 420, s = 1 }) => { const f = useCurrentFrame(), l = Math.sin(f / 32 + x) * 8; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 0 Q8 ${-h / 2} ${l * 0.4} ${-h}`} stroke={LN} strokeWidth={34} fill="none" /><path d={`M0 0 Q8 ${-h / 2} ${l * 0.4} ${-h}`} stroke="#A8A088" strokeWidth={22} fill="none" />{[-150, -110, -60, -20, 20].map((a) => <path key={a} d={`M0 0 Q70 -50 170 10 Q80 -10 0 14Z`} transform={`translate(${l * 0.4} ${-h}) rotate(${a + l * 0.4})`} fill="#4E9A4E" stroke={LN} strokeWidth={5} />)}</g>; };
const Coc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-10 0 V-170 H12 V0Z" f="#E8D4A0" w={6} /><P d="M-14 -168 H16 V-130 H-14Z" f="#D8281E" w={6} /></g>;

/** NƯƠNG CHÈ */
const Nuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g: Che = has("han") ? "han" : has("chieu") ? "chieu" : has("som") ? "som" : "xanh";
  return (
    <g><DoiChe g={g} y={740} /><Cau x={920} y={800} h={360} s={0.8} /><Cau x={1010} y={790} h={300} s={0.7} />
      <g><R x={90} y={640} w={210} h={120} f={g === "chieu" ? "#8A6A64" : "#E8D8B4"} k={6} /><P d="M66 650 L110 570 H280 L326 650Z" f="#B8503A" w={7} /><R x={170} y={690} w={50} h={70} f="#6E4A30" k={5} /></g>
      {has("gui") && <Gui x={820} y={1690} s={1.1} />}
      {has("ban") && <g><Coc x={90} y={1500} s={1.1} /><Coc x={980} y={1490} s={1.1} /><path d="M96 1340 Q540 1400 984 1330" stroke={LN} strokeWidth={9} fill="none" /><path d="M96 1340 Q540 1400 984 1330" stroke="#F2F0E8" strokeWidth={4} fill="none" /></g>}
      {g === "han" && <g>{Array.from({ length: 16 }).map((_, i) => <La key={i} i={i} />)}</g>}{(g === "som" || g === "xanh") && <Bui n={14} />}</g>
  );
};
const La: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), u = (r01(i, 2) + f / 160) % 1; return <path d="M0 0 Q14 -16 34 -6 Q18 10 0 0Z" transform={`translate(${r01(i, 1) * 1100 + Math.sin(f / 14 + i) * 40} ${700 + u * 1000}) rotate(${f * 3 + i * 50})`} fill="#B0702E" stroke={LN} strokeWidth={3} opacity={1 - u * 0.5} />; };

/** CỔNG ĐIỆN: gạch, mái ngói; đêm tiệc treo đèn lồng tím, người kéo vào hoặc ôm bát ra về */
const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem"), g: Che = dem ? "dem" : "xanh", t = dem ? ["#6E5470", "#544058"] : ["#E2C48E", "#C09A62"];
  const vao: [string, number, number, number][] = [["k3", 420, 1330, 360], ["k7", 640, 1330, 350], ["k1", 250, 1560, 560], ["k2", 520, 1580, 570], ["k6", 800, 1560, 560], ["k4", 960, 1640, 620], ["k5", 90, 1660, 620]];
  const ve: [string, number, number, number, boolean][] = [["k6", 470, 1300, 330, true], ["k2", 620, 1310, 340, true], ["k1", 210, 1660, 720, false], ["k8", 560, 1700, 750, false], ["k3", 900, 1650, 720, false]];
  return (
    <g><DoiChe g={g} y={760} n={4} y1={1300} /><Cau x={110} y={1110} h={620} s={1.1} /><Cau x={980} y={1110} h={560} s={1.1} />
      <R x={-160} y={860} w={420} h={320} f={t[0]} k={8} /><R x={820} y={860} w={420} h={320} f={t[0]} k={8} />{[-90, 40, 860, 990].map((x) => <R key={x} x={x + 20} y={920} w={90} h={180} f={t[1]} k={6} r={44} />)}
      <P d="M330 1200 V760 Q540 640 750 760 V1200Z" f={dem ? "#E8A860" : "#A8C8B0"} w={8} />{dem ? <Quang x={540} y={980} r={480} k={1} /> : null}<P d="M420 1200 V900 H660 V1200Z" f={dem ? "#7A3A5A" : "#8A5A3A"} w={7} /><P d="M396 906 L440 840 H640 L684 906Z" f="#A8483A" w={7} /><path d="M540 906 V1200" stroke={LN} strokeWidth={6} />
      {[300, 780].map((x) => <g key={x}><R x={x - 50} y={620} w={100} h={600} f={dem ? "#7E5468" : "#D09A5E"} k={9} /><R x={x - 26} y={740} w={52} h={330} f="#A8322A" k={6} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x - 12} ${780 + k * 72} q12 -18 24 0 q-12 18 -24 0Z M${x} ${796 + k * 72} v20`} stroke={VANG} strokeWidth={6} fill="none" />)}</g>)}
      <P d="M190 630 Q250 560 260 480 Q540 420 820 480 Q830 560 890 630Z" f={dem ? "#7A3A44" : "#B8503A"} w={10} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${290 + i * 42} ${474 - Math.sin((i / 12) * 3.14) * 34} L${230 + i * 52} 624`} stroke={LN} strokeOpacity={0.35} strokeWidth={6} />)}<P d="M260 480 Q220 470 200 430 M820 480 Q860 470 880 430" w={16} />
      <R x={350} y={640} w={380} h={96} f="#7E1E18" s={VANG} k={9} r={8} /><Chu x={540} y={706} s={52} b={900} c="#F6D060" a="middle" w={310}>ĐIỆN TỨ PHỦ</Chu>
      {dem && [300, 780].map((x) => <DenLong key={x} x={x} y={760} s={1.1} c="#A45CD8" />)}{dem && [80, 1000].map((x) => <DenLong key={x} x={x} y={640} s={0.9} c="#A45CD8" />)}
      <R x={-160} y={1180} w={1400} h={840} f={dem ? "#4E4258" : "#C89A6A"} k={8} /><P d="M380 1184 L60 2020 H1020 L700 1184Z" f={dem ? "#6E5C70" : "#E0B888"} w={6} />{Array.from({ length: 20 }).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={1230 + r01(i, 3) * 660} rx={12 + r01(i, 4) * 26} ry={8} fill={LN} opacity={0.2} />)}
      {has("vao") && vao.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y - ((f + i * 20) % 200) * 0.12} size={s} back seed={i * 4} loc="brightness(.86)" />)}
      {has("ve") && ve.map(([w, x, y, s, lung], i) => { const X = x + Math.sin(f / 40 + i) * 5, Y = y + (lung ? 0 : f * 0.12); return <g key={i}><Ng who={w} x={X} y={Y} size={s} back={lung} p={lung ? "idle" : "hold"} e={i % 2 ? "happy" : "sad"} seed={i * 4} loc="brightness(.8)" />{!lung && <g><Bat x={X} y={Y - s * 0.4} s={s / 760} i={i * 5} chi={false} /><ChumPin x={X + s * 0.17} y={Y - s * 0.34} r={-16} d={s * 0.42} /><ellipse cx={X + s * 0.26} cy={Y + 6} rx={s * 0.15} ry={s * 0.035} fill="#FFF0B8" opacity={0.45} /></g>}</g>; })}
      {has("ve") && Array.from({ length: 9 }).map((_, i) => <g key={i}><Quang x={60 + r01(i, 1) * 960} y={840 + r01(i, 2) * 220} r={70} k={1.2} c="#FFE9A0" /><circle cx={60 + r01(i, 1) * 960} cy={840 + r01(i, 2) * 220} r={7} fill="#FFF8D8" opacity={0.6 + 0.4 * Math.sin(f / 9 + i)} /></g>)}
      {has("xe") && <Xe x={250} y={1560} s={1.1} c="#4E7A9A" />}</g>
  );
};

/** BAN CON CON đóng trên tường. Gốc = giữa mặt ban, rộng 400 */
const BanCon: React.FC<{ x: number; y: number; s?: number; tan?: boolean; cat?: boolean; dem?: boolean }> = ({ x, y, s = 1, tan, cat, dem }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{!dem && <ellipse cx={10} cy={70} rx={200} ry={26} fill="#000" opacity={0.15} />}<R x={-170} y={-300} w={340} h={300} f={dem ? "#7A5A48" : "#D8A060"} k={8} /><P d="M-206 -290 Q-100 -360 0 -372 Q100 -360 206 -290 L180 -270 H-180Z" f={dem ? "#6A4434" : "#B87840"} w={8} /><R x={-140} y={-256} w={280} h={230} f={dem ? "#5E4238" : "#E8BC80"} k={5} /><path d="M-100 -200 q50 -24 100 0 t100 0 M-110 -120 q60 -20 110 0 t110 0" stroke={LN} strokeOpacity={0.25} strokeWidth={5} fill="none" />
  <P d="M-216 0 L-176 -46 H176 L216 0Z" f={dem ? "#8A6650" : "#EBC48A"} w={8} /><R x={-216} y={0} w={432} h={34} f={dem ? "#6A4434" : "#B87840"} k={8} />{[-1, 1].map((k) => <P key={k} d={`M${k * 170} 36 V130 Q${k * 160} 60 ${k * 90} 36Z`} f={dem ? "#5E3C2E" : "#A8683A"} w={7} />)}
  {!tan && !cat && <ellipse cy={-22} rx={58} ry={12} fill="none" stroke={LN} strokeOpacity={0.35} strokeWidth={4} strokeDasharray="12 10" />}{tan && <VongTan x={0} y={-24} r={92} dep={0.2} n={80} />}
  {cat && <g><VongTan x={0} y={-20} r={74} dep={0.22} n={50} /><BatCat x={0} y={-16} s={0.5} /></g>}</g>;
/** BÁT CƠM đựng cát sạch, một nén hương. Gốc = giữa đáy, rộng 260 */
export const BatCat: React.FC<{ x: number; y: number; s?: number; huong?: boolean; khoi?: number }> = ({ x, y, s = 1, huong = true, khoi = 520 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-130 -140 Q-120 -10 -56 -8 V6 H56 V-8 Q120 -10 130 -140Z" fill="#FBFAF4" stroke={LN} strokeWidth={10} /><path d="M-112 -90 q18 -18 37 0 t37 0 t37 0 t37 0 t37 0 t37 0" stroke="#3E78B8" strokeWidth={8} fill="none" /><ellipse cy={-140} rx={131} ry={32} fill="#F4F2EA" stroke={LN} strokeWidth={10} /><path d="M-112 -142 Q-60 -176 0 -174 Q64 -176 112 -142 Q60 -118 0 -118 Q-66 -118 -112 -142Z" fill="#E8D2A0" stroke={LN} strokeWidth={5} />{[[-50, -146], [-10, -132], [40, -148], [70, -138], [-76, -138]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill="#B8965E" />)}{huong && <g><path d="M2 -150 L6 -330" stroke={LN} strokeWidth={15} strokeLinecap="round" /><path d="M2 -150 L6 -330" stroke="#C8923E" strokeWidth={8} strokeLinecap="round" /><circle cx={6} cy={-334} r={10} fill="#FF5A2A" /><Quang x={6} y={-334} r={90} k={1} /><g fill="none" stroke="#fff" strokeLinecap="round" opacity={0.7}><path d={`M6 -350 V${-350 - khoi}`} strokeWidth={11} opacity={0.75} /><path d={`M16 -350 V${-350 - khoi * 0.8}`} strokeWidth={6} opacity={0.5} /></g></g>}</g>;

/** NHÀ BÀ THUẬN: tường vôi, cửa sổ nhìn ra đồi chè, ban con con trên tường phải */
const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), dem = has("dem"), g: Che = dem ? "dem" : has("chieu") ? "chieu" : has("som") ? "som" : "xanh";
  if (has("ket")) return <g><rect x={-160} y={-160} width={1400} height={2240} fill="#E8D4A4" /><svg x={70} y={120} width={940} height={1080} viewBox="0 0 1080 1241" preserveAspectRatio="none"><DoiChe g="som" y={560} y1={1300} n={7} /></svg><rect x={70} y={120} width={940} height={1080} fill="none" stroke="#8A5A34" strokeWidth={34} /><rect x={50} y={100} width={980} height={1120} fill="none" stroke={LN} strokeWidth={7} /><path d="M70 260 H1010" stroke="#8A5A34" strokeWidth={20} /><DaiToi />
    <rect x={-160} y={1540} width={1400} height={560} fill="#B8845A" /><path d="M-160 1540 H1240" stroke={LN} strokeWidth={8} /><P d="M470 1470 L520 1400 H1000 L1050 1470Z" f="#EBC48A" w={9} /><R x={470} y={1470} w={580} h={48} f="#B87840" k={9} /><P d="M530 1520 V1660 Q560 1560 660 1520Z M990 1520 V1660 Q960 1560 860 1520Z" f="#A8683A" w={8} /><VongTan x={760} y={1434} r={150} dep={0.2} n={80} /><BatCat x={760} y={1446} s={0.86} khoi={360} /><Quang x={800} y={420} r={800} k={0.5} c="#FFD890" /></g>;
  return (
    <g><rect x={-160} y={-160} width={1400} height={1460} fill={dem ? "#3A4468" : "#EBD9AE"} /><rect x={-160} y={930} width={1400} height={360} fill={dem ? "#2C3454" : "#A8BC94"} /><path d="M-160 930 H1240" stroke={LN} strokeOpacity={0.5} strokeWidth={7} /><R x={-160} y={-160} w={1400} h={290} f={dem ? "#2E2434" : "#8A5A38"} k={8} />{[60, 330, 600, 870].map((x) => <R key={x} x={x} y={60} w={34} h={100} f={dem ? "#1E1828" : "#66401F"} k={5} />)}
      <svg x={70} y={340} width={380} height={470} viewBox="0 0 1080 1336" preserveAspectRatio="none"><DoiChe g={g} y={700} y1={1400} n={6} /></svg><rect x={70} y={340} width={380} height={470} fill="none" stroke={dem ? "#4A3428" : "#8A5A34"} strokeWidth={24} /><rect x={57} y={327} width={406} height={496} fill="none" stroke={LN} strokeWidth={6} />{[165, 260, 355].map((x) => <path key={x} d={`M${x} 350 V800`} stroke={dem ? "#4A3428" : "#8A5A34"} strokeWidth={13} />)}
      <BanCon x={770} y={830} dem={dem} tan={has("tan")} cat={has("cat")} />
      <rect x={-160} y={1270} width={1400} height={800} fill={dem ? "#3A2E44" : "#C88A5E"} stroke={LN} strokeWidth={8} />{[1370, 1500, 1680].map((v) => <path key={v} d={`M-160 ${v} H1240`} stroke={LN} strokeOpacity={0.22} strokeWidth={5} />)}{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${540 + (i - 4) * 170} 1274 L${540 + (i - 4) * 270} 2060`} stroke={LN} strokeOpacity={0.2} strokeWidth={5} />)}
      {/* bàn nước, phích, gùi */}
      {!has("nam") && <g><R x={90} y={1060} w={330} h={30} f={dem ? "#4A3428" : "#8A5A34"} k={7} /><R x={110} y={1090} w={28} h={220} f={dem ? "#3E2C24" : "#7A4A2A"} k={6} /><R x={372} y={1090} w={28} h={220} f={dem ? "#3E2C24" : "#7A4A2A"} k={6} /><P d="M150 1058 V950 Q150 920 185 920 Q220 920 220 950 V1058Z" f="#D8483A" w={7} /><P d="M168 920 V896 H202 V920Z" f="#E8E4DA" w={6} /><P d="M270 1058 Q256 1000 300 1000 Q344 1000 330 1058Z" f="#6A8A5A" w={6} /><Gui x={960} y={1420} s={0.95} day={!has("hetChe")} /></g>}
      {dem && <g><P d="M70 810 L450 810 L760 1700 L180 1700Z" f="#A8C0F0" s="none" o={0.12} /><rect x={-160} y={-160} width={1400} height={2240} fill="#0E1434" opacity={0.22} /><Quang x={770} y={700} r={420} k={0.35} c="#A8C0F0" /></g>}
      {has("nam") && <g><P d="M-60 1330 H1140 V1390 H-60Z" f="#7A4E34" w={9} /><R x={-60} y={1390} w={1200} h={760} f="#D8CFC0" k={9} /><P d="M60 1430 Q80 1330 270 1330 Q450 1334 460 1440 Q440 1530 260 1530 Q70 1520 60 1430Z" f="#F2EEE2" w={9} /><g transform="translate(850 1530) rotate(-84)"><Ng who="thuan" x={90} y={420} size={1080} e="sad" /></g><P d="M600 1370 Q700 1300 840 1330 Q1040 1330 1160 1370 V2060 H550 Q520 1700 600 1370Z" f="#8E5A8A" w={10} />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${680 + (i % 3) * 170} ${1470 + Math.floor(i / 3) * 210})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-26} rx={15} ry={24} fill="#F0C8D8" transform={`rotate(${a})`} />)}<circle r={12} fill="#FFE08A" /></g>)}<path d="M600 1370 Q700 1440 840 1400 Q1040 1400 1160 1450" stroke={LN} strokeWidth={7} fill="none" opacity={0.5} /></g>}
      {!dem && <Bui n={18} />}</g>
  );
};

/** CHÁI BẾP nhà cô, mưa (hồi tưởng). me = mẹ Vượng ngồi bên bếp; trong = chỉ còn cái chõng, bát hương nhỏ */
const Chai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g><rect x={-160} y={-160} width={1400} height={1300} fill="#7E8E96" /><path d="M-160 760 Q200 640 540 720 Q860 640 1240 740 V1300 H-160Z" fill="#5E7268" stroke={LN} strokeOpacity={0.4} strokeWidth={6} />
      <R x={620} y={420} w={640} h={860} f="#D8C6A0" k={9} /><P d="M560 440 L640 250 H1260 V440Z" f="#A8563E" w={10} />{[690, 800, 910, 1020].map((x) => <path key={x} d={`M${x} 256 L${x - 34} 436`} stroke={LN} strokeOpacity={0.35} strokeWidth={6} />)}<R x={760} y={620} w={200} h={250} f="#F2D890" k={9} /><path d="M860 624 V866 M764 744 H956" stroke={LN} strokeWidth={8} /><Quang x={860} y={740} r={260} k={0.8} />
      {/* chái lợp lá dựa vào tường nhà */}
      <R x={-160} y={1260} w={1400} h={820} f="#8A7460" k={8} /><rect x={90} y={760} width={600} height={520} fill="#5A4638" stroke={LN} strokeWidth={7} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${110 + i * 66} 766 V1276`} stroke="#7A5E46" strokeWidth={12} />)}<P d="M10 800 L640 520 L740 570 L720 640 L40 890Z" f="#B0935A" w={10} />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${60 + i * 45} ${800 - i * 18} l${-20 + r01(i, 2) * 14} 86`} stroke="#7E6436" strokeWidth={8} />)}{[110, 660].map((x) => <R key={x} x={x - 14} y={x === 110 ? 850 : 640} w={28} h={x === 110 ? 440 : 650} f="#7A5A3A" k={7} />)}
      {/* bếp, chõng, chậu hứng dột */}
      <P d="M150 1290 H330 L310 1330 H170Z" f="#4A3E3A" w={7} /><P d="M176 1290 V1230 H304 V1290" f="none" w={14} /><P d="M190 1228 Q184 1150 240 1150 Q296 1150 290 1228Z" f="#3A3436" w={7} />{has("me") && <g><Quang x={240} y={1290} r={220} k={1} /><path d={`M206 1300 Q${214 + Math.sin(f / 3) * 8} 1250 240 1238 Q${270 - Math.sin(f / 3) * 8} 1256 274 1300Z`} fill="#F2762A" stroke={LN} strokeWidth={4} /><Khoi x={250} y={1140} h={220} o={0.35} /></g>}
      <P d="M390 1300 H640 L690 1370 H360Z" f="#C8A468" w={8} /><path d="M380 1370 V1470 M670 1370 V1470" stroke={LN} strokeWidth={20} /><path d="M430 1304 L410 1366 M490 1304 L480 1366 M550 1304 L556 1366 M600 1304 L620 1366" stroke="#8A6A38" strokeWidth={6} />
      {has("me") && <Ng who="meVuong" x={520} y={1460} size={640} p="sit" e="sad" />}{has("trong") && <g><P d="M470 1304 H580 L590 1240 H460Z" f="#8A6E5A" w={7} /><path d="M464 1262 H588" stroke={LN} strokeWidth={5} opacity={0.5} /><Bat x={240} y={1150} s={0.7} i={2} chi={false} /></g>}
      <P d="M740 1490 H930 L900 1570 H770Z" f="#A8B4BC" w={8} />{[0, 1].map((i) => { const u = ((f + i * 17) % 34) / 34; return <path key={i} d="M0 0 q-9 16 0 22 q9 -6 0 -22Z" transform={`translate(835 ${640 + u * 850})`} fill="#DCEBF2" stroke={LN} strokeWidth={3} />; })}
      {Array.from({ length: 70 }).map((_, i) => { const u = (r01(i, 3) + f / (16 + r01(i, 4) * 10)) % 1, x = r01(i, 1) * 1300 - 60; return <path key={i} d={`M${x - u * 60} ${u * 2000 - 80} l-12 74`} stroke="#E2EEF4" strokeWidth={4} opacity={0.5} strokeLinecap="round" />; })}</g>
  );
};

/** CỔNG NHÀ một con nhang: cổng sắt xanh. mo = cổng hé, vẽ trống cho người đứng */
const CongNha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), mo = has("mo"), g: Che = has("chieu") ? "chieu" : "xanh";
  return (
    <g><DoiChe g={g} y={620} n={3} y1={1200} /><R x={330} y={520} w={620} h={520} f="#F2DEB8" k={8} /><P d="M290 540 L380 380 H900 L990 540Z" f="#B8503A" w={9} /><R x={420} y={640} w={150} h={180} f="#7AA8B8" k={8} /><R x={690} y={640} w={150} h={300} f="#7A4E30" k={8} /><Cau x={150} y={1060} h={560} />
      <R x={-160} y={880} w={420} h={420} f="#C8A888" k={8} /><R x={820} y={880} w={420} h={420} f="#C8A888" k={8} />{[-100, 20, 140, 880, 1000].map((x, i) => <path key={x} d={`M${x} ${960 + (i % 2) * 60} h70 M${x + 30} ${1080 + (i % 2) * 40} h80 M${x} 1200 h60`} stroke="#8E6E52" strokeWidth={6} />)}{[270, 810].map((x) => <g key={x}><R x={x - 40} y={790} w={80} h={520} f="#E0BE98" k={9} /><P d={`M${x - 56} 796 H${x + 56} L${x + 34} 750 H${x - 34}Z`} f="#B8503A" w={7} /></g>)}
      {mo ? <g><P d="M316 860 L420 900 V1330 L316 1290Z M764 860 L660 900 V1330 L764 1290Z" f="#3E7A8A" w={9} />{[0, 1, 2].map((k) => <path key={k} d={`M${342 + k * 26} ${880 + k * 10} V${1296 + k * 10} M${738 - k * 26} ${880 + k * 10} V${1296 + k * 10}`} stroke="#8AC0CC" strokeWidth={8} />)}</g>
        : <g><R x={316} y={860} w={222} h={440} f="#3E7A8A" k={9} /><R x={542} y={860} w={222} h={440} f="#3E7A8A" k={9} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${356 + k * 46} 880 V1280 M${584 + k * 46} 880 V1280`} stroke="#8AC0CC" strokeWidth={9} />)}<path d="M320 1080 H760" stroke="#2A5A68" strokeWidth={16} /><P d="M506 1050 H574 V1120 H506Z" f="#E0B84A" w={7} /><path d="M518 1050 V1020 Q540 994 562 1020 V1050" stroke={LN} strokeWidth={9} fill="none" /></g>}
      <R x={-160} y={1296} w={1400} h={780} f={g === "chieu" ? "#A87E68" : "#D0A878"} k={8} />{Array.from({ length: 18 }).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={1350 + r01(i, 3) * 560} rx={12 + r01(i, 4) * 30} ry={8} fill={LN} opacity={0.18} />)}
      {has("xe") && <Xe x={800} y={1600} s={1.25} c="#4E7A9A" />}</g>
  );
};

export const NGOAI_BG: Record<string, BgTap> = {
  chuocBatNuong: { label: "Nương chè đồi thoai thoải, nhà mái đỏ nhỏ xa, cây cọ (đứng giữa luống y≈1720 size 860)", outdoor: true, variants: { som: "sớm nắng hồng", han: "hạn, lá cháy vàng, lá rơi", chieu: "chiều đỏ", ban: "cọc đỏ căng dây (đang bán đất)", gui: "gùi chè dưới đất" }, render: (v) => <Nuong variant={v} /> },
  chuocBatCong: { label: "Cổng gạch mái ngói biển ĐIỆN TỨ PHỦ, đồi chè sau (đứng y≈1720 size 860)", outdoor: true, variants: { dem: "đêm, đèn lồng tím", vao: "người kéo vào dự tiệc", ve: "người ôm bát hương ra về, đèn pin lốm đốm", xe: "xe máy dựng trái" }, render: (v) => <Cong variant={v} /> },
  chuocBatNha: { label: "Nhà bà Thuận: cửa sổ nhìn ra đồi chè trái, BAN CON CON trống trên tường phải (đứng x≈0.35 y≈1740 size 860)", variants: { dem: "đêm trăng", chieu: "chiều", som: "sớm", tan: "vòng tàn hương trên ban", cat: "bát cơm đựng cát có nén hương", nam: "(với dem) bà Thuận nằm giường nhìn lên ban, vẽ sẵn", ket: "cảnh gà gáy: cửa sổ rộng, bát cát trên ban, dải tối cho chữ (đứng x≈0.24 y≈1900 size 900)", hetChe: "gùi rỗng" }, render: (v) => <Nha variant={v} /> },
  chuocBatChai: { label: "Chái bếp lợp lá dựa tường nhà gạch, trời mưa (hồi tưởng; đứng x≈0.76 y≈1760 size 860)", outdoor: true, variants: { me: "mẹ Vượng ngồi chõng bên bếp", trong: "chõng không, áo gấp, bát hương nhỏ" }, render: (v) => <Chai variant={v} /> },
  chuocBatCongNha: { label: "Cổng sắt xanh nhà một con nhang (đứng y≈1720 size 860)", outdoor: true, variants: { mo: "cổng mở", xe: "xe máy cũ dựng phải", chieu: "chiều" }, render: (v) => <CongNha variant={v} /> },
};
