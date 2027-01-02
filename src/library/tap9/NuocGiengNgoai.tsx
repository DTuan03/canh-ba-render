import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import type { Expression } from "../Character";
import { DenGieng } from "./NuocGiengDen";
import { Bat, Bong, Bui, CayGao, DaiToi, Chai, Dat, Don, Gao, Gieng, gioOf, HONG, HONG2, len, LN, MaiDen, Ng, Oi, P, Quang, QuayKinh, R, r01, Thung, toiOf, Tre, Troi, useHas, W, Xua, type Gio } from "./NuocGiengChung";

/* NGOÀI TRỜI: chợ phiên gốc gạo (nuocGiengCho), đường qua chợ có xe tải (nuocGiengDuong), bờ ruộng sau đồi đền (nuocGiengRuong),
 * hõm đá sau bụi tre (nuocGiengTre), sân giếng cũ hồi tưởng (nuocGiengGieng), lấp giếng (nuocGiengLap), đập nền quầy (nuocGiengDap). */

/* ---------- Chợ phiên ---------- */
/** lều chợ bạt căng, gốc = giữa chân, rộng 300 */
const Leu: React.FC<{ x: number; y: number; s?: number; c: string; c2: string }> = ({ x, y, s = 1, c, c2 }) => { const f = useCurrentFrame(), l = Math.sin(f / 16 + x) * 5; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-140 0 V-220 M140 0 V-220" stroke={LN} strokeWidth={10} /><P d={`M-170 -220 L-150 -300 H150 L170 -220 ${[0, 1, 2, 3, 4, 5].map((i) => `Q${150 - i * 57 - 28} ${-200 + l} ${150 - (i + 1) * 57} -220`).join(" ")}Z`} f={c} w={7} />{[-100, -40, 20, 80].map((a) => <path key={a} d={`M${a} -296 L${a + 6} -222`} stroke={c2} strokeWidth={14} />)}<R x={-130} y={-90} w={260} h={50} f="#A8784A" k={6} />{[-90, -30, 30, 90].map((a, i) => <circle key={a} cx={a} cy={-104} r={20} fill={["#E8503A", "#7AB848", "#F2C230", "#E89A3A"][i]} stroke={LN} strokeWidth={4} />)}</g>; };
/** mẹt cá của bà bán cá */
const Met: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={160} ry={46} fill="#C8A060" stroke={LN} strokeWidth={8} /><ellipse rx={130} ry={34} fill="#A88040" />{[-70, -20, 30, 80].map((a, i) => <g key={a} transform={`translate(${a} ${-6 + (i % 2) * 8}) rotate(${i * 20 - 30 + Math.sin(f / 9 + i) * 4})`}><path d="M-40 0 Q0 -18 36 0 Q0 18 -40 0Z M36 0 L56 -14 V14Z" fill="#9AB0BC" stroke={LN} strokeWidth={4} /><circle cx={-24} cy={-3} r={3} fill={LN} /></g>)}</g>; };
/** chợ phiên sáng sớm, gốc gạo đầu chợ bên trái, gánh nước ông Khởi dưới gốc (x≈330, y≈1430). Người đứng y≈1700 */
const CCho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "sang"), gan = has("gan"), e: Expression = has("cuoi") ? "happy" : has("chuyen") ? "surprised" : "neutral";
  const loang = len(f, 6, 60, 0.1, 1), bat = !has("khongBat"), haiGanh = has("hai");
  return <g><g transform={gan ? "translate(360 1400) scale(1.3) translate(-360 -1400)" : undefined}><Troi g={g} y={1080} mx={860} />
    <path d="M-300 1000 Q200 930 540 990 T1400 960 V1120 H-300Z" fill="#8EA86A" stroke={LN} strokeWidth={8} /><MaiDen x={880} y={1000} s={0.55} />
    <Leu x={620} y={1170} s={0.8} c="#3E8AC0" c2="#2E6A98" /><Leu x={900} y={1180} s={0.86} c="#E8783A" c2="#C85A2A" /><Leu x={1120} y={1170} s={0.8} c="#5AA06A" c2="#3E7A4E" />
    {Array.from({ length: 6 }).map((_, i) => <Ng key={i} who={["d4", "d7", "d2", "d5", "d8", "d1"][i]} x={520 + i * 110} y={1160 + (i % 2) * 10} size={260} seed={i * 3} flip={i % 2 === 0} />)}
    <Dat y={1140} g={g} co={false} />
    <CayGao x={170} y={1320} s={0.78} />
    {/* gánh nước ông Khởi */}{!has("khongGanh") && <g><Thung x={250} y={1460} s={0.92} batUp={bat && !haiGanh} /><Thung x={470} y={1470} s={0.92} nap={!has("loang")} r={has("loang") ? 80 : 0} /><Don x={360} y={1500} dai={480} r={-3} />{has("loang") && <g><ellipse cx={520 + loang * 120} cy={1520 + loang * 40} rx={80 + loang * 260} ry={20 + loang * 60} fill="#7A9AA8" opacity={0.75} stroke="#5A7A88" strokeWidth={5} /><path d={`M${440 + loang * 80} ${1520 + loang * 30} q40 -10 80 0 t80 0`} stroke="#DDEFF4" strokeWidth={5} fill="none" /></g>}</g>}
    {haiGanh && <g><Thung x={720} y={1470} s={0.9} /><Thung x={930} y={1480} s={0.9} batUp /><Don x={826} y={1510} dai={460} r={2} /></g>}
    {has("ca") && <g><Met x={850} y={1460} s={0.9} /><Ng who="ca" x={950} y={1420} size={500} e={e} p="sit" flip seed={2} /><Ng who="ca2" x={760} y={1400} size={460} e={e} p={has("cuoi") ? "point" : "sit"} flip seed={7} /></g>}
    {has("dong") && [["d3", 560, 1430, 470], ["be", 640, 1440, 330], ["d6", 1000, 1440, 500], ["d1", 1110, 1450, 500]].map(([w, x, y, s], i) => <g key={i}><Bong x={x as number} y={y as number} w={70} /><Ng who={w as string} x={x as number} y={y as number} size={s as number} p={i === 1 ? "hold" : "idle"} flip={i > 1} seed={i * 5} them={i === 1 ? { prop: "tap:nuocGiengBatTay" } : undefined} /></g>)}
    {has("chai") && [["d8", 760, 1420, 480], ["d5", 1000, 1430, 500]].map(([w, x, y, s], i) => <g key={i}><Bong x={x as number} y={y as number} w={70} /><Ng who={w as string} x={x as number} y={y as number} size={s as number} e="happy" p="hold" flip seed={i * 3} them={{ prop: "tap:nuocGiengChaiTay" }} /></g>)}
    {has("tn") && <g><Bong x={1000} y={1440} w={80} /><Ng who="tn" x={1000} y={1440} size={520} e="happy" p="hold" flip seed={9} /></g>}
    {/* tiền cảnh: thúng rau, sọt gà */}<g transform="translate(80 1830)"><ellipse rx={150} ry={50} fill="#C8A060" stroke={LN} strokeWidth={8} />{[-80, -30, 20, 70].map((a, i) => <path key={a} d={`M${a} -10 q-20 -70 10 -110 q30 40 10 110Z`} fill={i % 2 ? "#5E9A3E" : "#7AB848"} stroke={LN} strokeWidth={5} />)}</g>
    <Bui n={16} c={g === "sang" ? "#FFE0B8" : "#FFF0C0"} o={0.45} /></g><Oi k={0.22} c="#3A2010" />{has("ga") && <DaiToi y={330} h={1000} />}</g>;
};
/** đường đất qua chợ, xe tải nhỏ chở thùng nước nhãn hồng chạy ngang, đồi đền bên phải */
const CDuong: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame(), xe = len(f, 0, 240, -180, 260), rung = Math.sin(f * 1.3) * 3;
  return <g><Troi g="sang" y={1080} mx={200} />
    <path d="M500 1060 Q700 640 900 600 Q1120 580 1400 820 V1100 H500Z" fill="#7A9A58" stroke={LN} strokeWidth={9} /><path d="M640 880 Q760 760 900 740 M720 960 Q860 860 1000 860" stroke="#5E7E44" strokeWidth={10} fill="none" /><MaiDen x={920} y={640} s={0.8} /><path d="M920 640 Q860 760 820 900 Q780 1000 700 1080" stroke="#C8A070" strokeWidth={18} fill="none" strokeDasharray="30 18" />
    <path d="M-300 1060 Q300 1000 700 1060 T1400 1050 V1200 H-300Z" fill="#9AB46A" stroke={LN} strokeWidth={8} />{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-100 + i * 260} 1100 V700`} stroke={LN} strokeWidth={14} />)}<path d="M-120 720 Q140 760 400 730 T920 740 T1400 730" stroke={LN} strokeWidth={4} fill="none" />
    <rect x={-300} y={1180} width={W + 600} height={900} fill="#C8845A" stroke={LN} strokeWidth={9} /><path d="M-300 1380 Q540 1360 1380 1390" stroke="#9A5A3A" strokeWidth={10} fill="none" strokeDasharray="40 30" />
    {/* xe tải nhỏ */}<g transform={`translate(${xe} ${1430 + rung})`} strokeLinejoin="round"><ellipse cx={300} cy={10} rx={420} ry={30} fill="#000" opacity={0.3} />
      <R x={0} y={-330} w={560} h={300} f="#E8E4DA" k={10} />{Array.from({ length: 3 }).map((_, j) => Array.from({ length: 5 }).map((_, i) => <g key={`${i}${j}`}><R x={14 + i * 108} y={-320 + j * 94} w={100} h={86} f="#D8B888" k={5} /><R x={34 + i * 108} y={-300 + j * 94} w={60} h={36} f={HONG} k={4} /></g>))}
      <R x={570} y={-260} w={200} h={230} f="#3E7EB8" k={10} r={14} /><R x={610} y={-240} w={140} h={90} f="#CFEAF4" k={7} r={6} /><R x={0} y={-36} w={780} h={30} f="#4A4A52" k={8} />{[110, 460, 680].map((a) => <g key={a}><circle cx={a} cy={0} r={58} fill="#2A2A30" stroke={LN} strokeWidth={9} /><circle cx={a} cy={0} r={22} fill="#A8A8B0" /></g>)}
      <R x={120} y={-420} w={340} h={70} f={HONG2} k={7} r={6} /><text x={290} y={-374} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={900} fontSize={34} fill="#fff" textAnchor="middle" textLength={300} lengthAdjust="spacingAndGlyphs">NƯỚC GIẾNG CHẦU</text></g>
    {/* tiền cảnh: rặng chuối, bụi cỏ */}{[[-40, 1900], [1100, 1920]].map(([x, y], i) => <g key={i}>{[-60, 0, 60].map((a, k) => <path key={a} d={`M${x} ${y} Q${x + a * 2} ${y - 300} ${x + a * 4 + Math.sin(f / 20 + k) * 10} ${y - 520} Q${x + a * 3} ${y - 300} ${x} ${y}Z`} fill={k % 2 ? "#5E9A3E" : "#7AB848"} stroke={LN} strokeWidth={7} />)}</g>)}
    <Bui n={20} c="#FFE0B8" o={0.5} /><Oi k={0.2} c="#3A2010" /></g>;
};
/** bờ ruộng chiều sau đồi đền: lúa, bờ đất dẫn về bụi tre bên phải, đồi đền và quầy kính sáng xa. Người đứng y≈1700 */
const CRuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "chieu");
  return <g><Troi g={g} y={1060} mx={220} />
    <path d="M-300 1060 Q100 680 420 640 Q700 620 1000 820 Q1200 940 1400 960 V1100 H-300Z" fill={g === "sang" ? "#7A9A58" : "#8A8A48"} stroke={LN} strokeWidth={9} /><MaiDen x={420} y={680} s={0.8} /><g transform="translate(600 760) scale(0.18)"><QuayKinh x={0} y={0} sang /></g>
    <Tre x={1060} y={1300} s={0.62} /><Tre x={860} y={1260} s={0.46} lat />
    <rect x={-300} y={1060} width={W + 600} height={1000} fill={g === "sang" ? "#8EB85A" : "#B8A04A"} stroke={LN} strokeWidth={9} />{Array.from({ length: 16 }).map((_, j) => Array.from({ length: 14 }).map((_, i) => { const x = -60 + i * 90 + (j % 2) * 45, y = 1090 + j * 60, l = Math.sin(f / 16 + i + j) * 4; return <path key={`${i}${j}`} d={`M${x} ${y} q${-8 + l} -30 ${-14 + l} -46 M${x} ${y} q${l} -36 ${l} -54 M${x} ${y} q${8 + l} -30 ${14 + l} -44`} stroke={g === "sang" ? "#5E9A3E" : "#8A7A2E"} strokeWidth={6} fill="none" strokeLinecap="round" />; }))}
    <path d="M-300 1900 Q200 1700 500 1500 Q760 1340 1000 1250" stroke={LN} strokeWidth={150} fill="none" /><path d="M-300 1900 Q200 1700 500 1500 Q760 1340 1000 1250" stroke="#B88A5A" strokeWidth={130} fill="none" />
    <Bui n={18} c="#FFE0A0" o={0.5} /><Oi k={0.25} c="#3A2010" /></g>;
};
/** HÕM ĐÁ sau bụi tre: rễ tre già vạch ra, hõm nước trong rộng bằng cái nia, đáy sủi mạch; bậc đá bên trái. Người ngồi y≈1600 */
const CTre: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "chieu"), quay = has("quay");
  return <g><Troi g={g} y={1000} mx={600} />
    {quay && <g><path d="M300 1000 Q600 700 900 720 Q1100 760 1400 900 V1100 H300Z" fill="#7A7A48" stroke={LN} strokeWidth={8} /><g transform="translate(820 800) scale(0.26)"><QuayKinh x={0} y={0} sang /></g><Quang x={820} y={700} r={260} k={1} c="#FFD0E0" /></g>}
    <Tre x={-60} y={1260} s={0.98} /><Tre x={1140} y={1240} s={0.92} lat />
    {/* ánh chiều qua kẽ tre */}{[0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 120} -100 L${300 + i * 160} 1500 L${380 + i * 160} 1500 L${470 + i * 120} -100Z`} fill="#FFE8A0" opacity={0.12 + 0.04 * Math.sin(f / 20 + i)} />)}
    <rect x={-300} y={1180} width={W + 600} height={900} fill="#6A5A3A" stroke={LN} strokeWidth={9} />{Array.from({ length: 30 }).map((_, i) => <path key={i} transform={`translate(${r01(i, 1) * 1100} ${1200 + r01(i, 2) * 700}) rotate(${r01(i, 3) * 360})`} d="M0 0 Q30 -9 66 0 Q30 9 0 0Z" fill={i % 2 ? "#C8B060" : "#A89048"} stroke={LN} strokeWidth={3} />)}
    {/* rễ tre già */}{[[-40, 1240, 520, 1380], [1100, 1230, 640, 1370], [200, 1220, 470, 1330], [900, 1210, 700, 1320]].map(([a, b, c, d], i) => <g key={i}><path d={`M${a} ${b} Q${(a + c) / 2} ${b + 80} ${c} ${d}`} stroke={LN} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M${a} ${b} Q${(a + c) / 2} ${b + 80} ${c} ${d}`} stroke="#8A6A44" strokeWidth={22} fill="none" strokeLinecap="round" /></g>)}
    {/* hõm đá */}<g><ellipse cx={580} cy={1480} rx={300} ry={110} fill="#8A8A82" stroke={LN} strokeWidth={10} /><ellipse cx={580} cy={1480} rx={244} ry={80} fill="#5E9AAE" stroke={LN} strokeWidth={6} /><ellipse cx={580} cy={1484} rx={200} ry={60} fill="#8ACAD8" opacity={0.7} />{[0, 1, 2, 3].map((i) => { const u = ((f + i * 15) % 60) / 60; return <ellipse key={i} cx={540 + i * 26} cy={1490} rx={12 + u * 70} ry={(12 + u * 70) * 0.3} fill="none" stroke="#E8F8FC" strokeWidth={3} opacity={1 - u} />; })}{Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={520 + r01(i, 1) * 120} cy={1500 - ((f * 2 + i * 13) % 50) * 0.6} r={4} fill="#F4FCFF" opacity={0.8} />)}{[[300, 1460], [860, 1470], [420, 1560], [760, 1560]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={60} ry={30} fill="#9A9A90" stroke={LN} strokeWidth={6} />)}</g>
    {/* bậc đá trái, hai thùng không, gáo dừa */}<g><R x={-40} y={1540} w={260} h={60} f="#A8A49A" k={8} /><R x={-80} y={1600} w={320} h={70} f="#989488" k={8} /></g>{!has("khongThung") && <g><Thung x={940} y={1640} s={0.72} nap={false} nuoc={has("day")} /><Gao x={800} y={1560} s={0.8} r={-10} /></g>}
    <Bui n={18} c="#FFE8A0" o={0.5} /><Oi k={0.35} c="#1A1A08" /></g>;
};
/** SÂN GIẾNG CŨ (hồi tưởng, ngả nâu): mặt đền, miệng giếng đá rêu có khung gàu, ban Chầu nhỏ ngoài hiên có bát trắng còn lành. Người đứng y≈1700 */
const CGieng: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return <g><g transform={has("gan") ? "translate(760 1360) scale(1.28) translate(-760 -1360)" : undefined}><Troi g="xua" y={1040} mx={900} /><g transform="translate(560 1040) scale(0.82)"><DenGieng x={0} y={0} g="ngay" /></g>
    <rect x={-300} y={1040} width={W + 600} height={1000} fill="#D8B888" stroke={LN} strokeWidth={9} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-300 ${1060 + i * i * 13} H1380`} stroke="#BC9A6A" strokeWidth={5} />)}
    {/* ban Chầu nhỏ ngoài hiên, bát trắng lành có nước */}<g transform="translate(880 1160)"><R x={-110} y={-140} w={220} h={30} f="#A82A22" k={7} /><path d="M-90 -110 V0 M90 -110 V0" stroke={LN} strokeWidth={14} /><Bat x={-30} y={-140} s={0.42} lanh nuoc /><path d="M50 -140 V-200" stroke="#C8281E" strokeWidth={5} /><path d={`M50 -206 q${Math.sin(f / 12) * 10} -30 0 -60`} stroke="#fff" strokeOpacity={0.5} strokeWidth={4} fill="none" /></g>
    <Gieng x={420} y={1400} s={1} />
    {has("hang") && [["d1", 760, 1420, 440], ["d6", 870, 1430, 460], ["d3", 980, 1420, 440], ["d7", 1080, 1430, 460]].map(([w, x, y, s], i) => <g key={i}><Bong x={x as number} y={y as number} w={60} /><Ng who={w as string} x={x as number} y={y as number} size={s as number} p="hold" flip seed={i * 3} them={{ prop: "can" }} /></g>)}
    {/* tiền cảnh: bụi hoa, chum nước */}<g transform="translate(60 1840)"><path d="M-110 0 Q-130 -200 0 -220 Q130 -200 110 0Z" fill="#8A5A3A" stroke={LN} strokeWidth={9} /><ellipse cy={-212} rx={100} ry={20} fill="#3A5A6A" stroke={LN} strokeWidth={7} /></g>
    <Bui n={20} c="#FFF0C8" o={0.5} /></g><Xua /></g>;
};
/** LẤP GIẾNG: thợ đổ bê tông vào miệng giếng, biển cảnh báo, đống gạch vụn trước có cái bát trắng sứt bị vứt. Người đứng y≈1700 */
const CLap: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), nen = has("nen"), quay = len(f, 0, 120, 0.3, 1);
  return <g><Troi g="ngay" y={1040} mx={160} /><g transform="translate(560 1040) scale(0.82)"><DenGieng x={0} y={0} g="ngay" /></g>
    <rect x={-300} y={1040} width={W + 600} height={1000} fill="#D8C8A8" stroke={LN} strokeWidth={9} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-300 ${1060 + i * i * 13} H1380`} stroke="#BCA888" strokeWidth={5} />)}
    {!nen ? <g><Gieng x={560} y={1400} s={1} gau={false} /><ellipse cx={560} cy={1250} rx={170} ry={32} fill="#9A9A92" /><path d="M420 1250 q40 -20 80 0 t80 0 t80 0" stroke="#7A7A72" strokeWidth={6} fill="none" />
      <Ng who="tho" x={760} y={1380} size={520} p="hold" flip seed={3} /><g transform={`translate(700 ${1100 + Math.sin(f / 6) * 8}) rotate(30)`}><path d="M-50 0 L-40 70 H40 L50 0Z" fill="#5A5A62" stroke={LN} strokeWidth={6} /><path d={`M30 60 Q${20 + Math.sin(f / 3) * 6} 110 -60 150`} stroke="#9A9A92" strokeWidth={34} fill="none" strokeLinecap="round" /></g>
      <Ng who="tho2" x={330} y={1360} size={500} p="hold" seed={6} />
      <g transform="translate(880 1250) scale(0.82)"><path d="M-40 0 L-80 200 M40 0 L80 200" stroke={LN} strokeWidth={12} /><R x={-150} y={-180} w={300} h={180} f="#F2C230" k={9} /><text x={0} y={-112} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={900} fontSize={36} fill="#C8281E" textAnchor="middle" textLength={250} lengthAdjust="spacingAndGlyphs">GIẾNG XUỐNG CẤP</text><text x={0} y={-56} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={900} fontSize={44} fill="#2A2A2A" textAnchor="middle">NGUY HIỂM</text></g>
      {/* máy trộn bê tông */}<g transform="translate(120 1300)"><g transform="rotate(-24)"><path d="M-120 -80 Q-140 0 -120 80 L90 60 Q140 0 90 -60Z" fill="#E8783A" stroke={LN} strokeWidth={9} /><ellipse cx={100} rx={30} ry={60} fill="#5A3A2A" stroke={LN} strokeWidth={7} />{[0, 1, 2].map((i) => <path key={i} d={`M${-90 + ((f * 2 + i * 60) % 180)} -74 V74`} stroke="#B8582A" strokeWidth={10} />)}</g><path d="M-90 80 L-120 200 M90 80 L120 200" stroke={LN} strokeWidth={16} /></g></g>
      : <g><ellipse cx={560} cy={1400} rx={300} ry={80} fill="#B8B8B0" stroke={LN} strokeWidth={9} /><g opacity={quay}><g transform="translate(560 1420) scale(0.72)"><QuayKinh x={0} y={0} sang={false} gia={false} /></g></g>{[300, 820].map((x) => <path key={x} d={`M${x} 1420 V900`} stroke="#9AA4AA" strokeWidth={14} />)}</g>}
    {/* đống gạch vụn tiền cảnh trái, cái bát sứt */}<g><P d="M-200 1900 Q-100 1660 80 1640 Q260 1630 380 1760 Q440 1840 420 1900Z" f="#B8684A" w={9} />{Array.from({ length: 14 }).map((_, i) => <R key={i} x={-120 + r01(i, 1) * 480} y={1660 + r01(i, 2) * 200} w={70} h={34} f={i % 3 ? "#C8785A" : "#A85A3A"} k={5} />)}{!nen && !has("khongBat") && <Bat x={230} y={1690} s={0.7} r={-24} bui />}</g>
    <Bui n={22} c="#E8E0D0" o={0.55} /><Oi k={0.2} c="#3A2010" /></g>;
};
/** ĐẬP NỀN QUẦY: quầy kính đổ, nền xi măng vỡ lộ lòng giếng cũ khô cong đầy gạch vụn; người làng cầm búa. Người đứng y≈1720 */
const CDap: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "ngay"), bua = Math.abs(Math.sin(f / 8)) * 40, nhan = has("nhan"), roi = len(f, 10, 80, 0, 1);
  return <g><g transform={has("gan") ? "translate(560 1420) scale(1.5) translate(-560 -1420)" : undefined}><Troi g={g} y={1040} mx={900} /><g transform="translate(400 1040) scale(0.72)"><DenGieng x={0} y={0} g="ngay" /></g>
    <rect x={-300} y={1040} width={W + 600} height={1000} fill="#D0C0A0" stroke={LN} strokeWidth={9} />
    {/* khung quầy đổ */}<g transform="translate(880 1180) rotate(-12)">{[-160, 0, 160].map((a) => <path key={a} d={`M${a} 0 V-300`} stroke="#C8D0D6" strokeWidth={14} />)}<path d="M-180 -300 H180" stroke="#C8D0D6" strokeWidth={14} /><R x={-200} y={-380} w={400} h={70} f={HONG2} k={8} r={6} o={0.85} /><path d="M-150 -200 L-90 -120 L-130 -60 M60 -240 L120 -150" stroke="#E8F4F8" strokeWidth={6} /></g>
    {/* nền vỡ, lòng giếng khô */}<g><P d="M220 1380 L300 1300 L420 1320 L520 1280 L660 1310 L800 1290 L900 1360 L860 1460 L700 1500 L520 1490 L360 1500 L240 1460Z" f="#A8A8A0" w={9} /><ellipse cx={560} cy={1400} rx={220} ry={64} fill="#2A1E18" stroke={LN} strokeWidth={9} /><path d="M360 1410 Q560 1490 760 1410 L740 1470 Q560 1520 380 1470Z" fill="#4A3A2E" />{Array.from({ length: 10 }).map((_, i) => <R key={i} x={400 + r01(i, 4) * 300} y={1380 + r01(i, 5) * 40} w={40} h={20} f="#9A5A3A" k={4} />)}<path d="M380 1390 q30 -12 60 -2 M640 1380 q40 10 70 0" stroke="#6A5A4A" strokeWidth={5} fill="none" />
      {nhan && <g transform={`translate(${560} ${1250 + roi * 150}) rotate(${roi * 200})`} opacity={1 - roi * 0.5}><circle r={36} fill={HONG} stroke={LN} strokeWidth={6} /><circle r={12} fill="#F4F0E4" stroke={LN} strokeWidth={4} /><path d={`M30 10 Q60 ${60 + roi * 60} 20 ${100 + roi * 80}`} stroke={HONG} strokeWidth={16} fill="none" /></g>}</g>
    {!has("vang") && <g><Ng who="d6" x={180} y={1420} size={520} p="hold" seed={4} them={{ prop: "chisel" }} /><Ng who="tho" x={980} y={1440} size={540} p="carve" flip seed={7} /><path d={`M930 ${1060 - bua} l-50 -40`} stroke="none" /></g>}
    {/* gạch vụn, mảnh kính tiền cảnh */}{Array.from({ length: 16 }).map((_, i) => <R key={i} x={-100 + r01(i, 1) * 1250} y={1640 + r01(i, 2) * 260} w={60 + r01(i, 3) * 40} h={30} f={i % 3 ? "#C8785A" : "#A8A8A0"} k={5} />)}{Array.from({ length: 8 }).map((_, i) => <path key={i} transform={`translate(${r01(i, 6) * 1080} ${1600 + r01(i, 7) * 300})`} d="M0 0 L30 -20 L50 6 Z" fill="#DCEFF4" stroke={LN} strokeWidth={4} opacity={0.8} />)}
    {[0, 1].map((i) => <Chai key={i} x={[160, 940][i]} y={[1760, 1800][i]} s={0.7} r={[80, -70][i]} nhan={i ? "khong" : "hong"} />)}
    <Bui n={26} c="#E8E0D0" o={0.6} /></g><Oi k={0.2} c="#3A2010" /></g>;
};

export const NGOAI_BG: Record<string, BgTap> = {
  nuocGiengCho: { label: "Chợ phiên sáng sớm, gốc gạo đầu chợ bên trái, gánh hai thùng nước ông Khởi dưới gốc (bát sứt úp trên nắp), lều bạt, mái đền trên đồi xa; người đứng y≈1700", outdoor: true, variants: { sang: "sáng sớm (mặc định)", ngay: "ban ngày", ca: "bà bán cá ngồi bên mẹt bên phải", cuoi: "(ca) mấy bà cười khẩy, chỉ trỏ", chai: "người cầm chai nhãn hồng đi qua", tn: "thanh niên giơ điện thoại quay", loang: "một thùng đổ, nước loang ra đất", dong: "người đi chợ đứng chờ xin nước", hai: "thêm gánh thứ hai bên phải", khongGanh: "bỏ gánh nước dưới gốc", ga: "dải tối sau chữ CANH BA (cảnh gà gáy)", khongBat: "không có bát trên nắp", gan: "máy gần gánh nước" }, render: (v) => <CCho variant={v} /> },
  nuocGiengDuong: { label: "Đường đất qua chợ, xe tải chở thùng nước nhãn hồng chạy ngang, đồi đền bên phải", outdoor: true, render: (v) => <CDuong variant={v} /> },
  nuocGiengRuong: { label: "Bờ ruộng lúa chiều, đường đất dẫn về bụi tre bên phải, đồi đền và quầy kính sáng xa; người đứng y≈1700", outdoor: true, variants: { chieu: "chiều (mặc định)", sang: "sáng sớm" }, render: (v) => <CRuong variant={v} /> },
  nuocGiengTre: { label: "Sau bụi tre già: rễ tre, hõm đá nước trong (rộng bằng cái nia, đáy sủi mạch) giữa khung, bậc đá trái, thùng và gáo dừa phải; người ngồi y≈1600", outdoor: true, variants: { quay: "thấy quầy kính sáng trên đồi qua kẽ tre", day: "thùng đầy nước", khongThung: "bỏ thùng, gáo" }, render: (v) => <CTre variant={v} /> },
  nuocGiengGieng: { label: "Hồi tưởng (ngả nâu): sân Đền Giếng Chầu, miệng giếng đá rêu có khung gàu bên trái, ban Chầu nhỏ ngoài hiên có bát trắng còn lành; người đứng y≈1700", outdoor: true, variants: { hang: "khách xếp hàng chìa can xin nước bên phải", gan: "máy gần" }, render: (v) => <CGieng variant={v} /> },
  nuocGiengLap: { label: "Lấp giếng: thợ đổ bê tông vào miệng giếng, máy trộn, biển GIẾNG XUỐNG CẤP · NGUY HIỂM, đống gạch vụn tiền cảnh trái có cái bát sứt bị vứt; người đứng y≈1700", outdoor: true, variants: { nen: "đã thành nền xi măng, khung quầy kính đang dựng", khongBat: "bỏ cái bát" }, render: (v) => <CLap variant={v} /> },
  nuocGiengDap: { label: "Đập nền quầy: khung quầy đổ, nền vỡ lộ lòng giếng cũ khô đầy gạch vụn, người làng cầm búa; người đứng y≈1720", outdoor: true, variants: { nhan: "cuộn nhãn hồng rơi xuống lòng giếng", vang: "vắng, không người làng", sang: "sáng sớm", gan: "máy gần lòng giếng" }, render: (v) => <CDap variant={v} /> },
};
export { toiOf };
