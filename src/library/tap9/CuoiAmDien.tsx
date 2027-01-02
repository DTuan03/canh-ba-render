import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chieu, Chu, DenLong, DayDen, GoiChe, Nen1, Oi, PhongBiTien, Quang, R, r01, SanGach, Troi, useHas, XapTien, XeBanTai } from "./CuoiAmChung";
import { L, Roi, useNoi, vach } from "./CuoiAmNguoi";

/* ĐIỆN THẦY TRIỂN (dựng, thị trấn Ứng Hòa). NGOÀI: nhà hai tầng mới ốp đá xám, tầng hai mái ngói đỏ đầu đao, cổng sắt sơn vàng đồng, trụ cổng ốp đá có
 * hai sư tử đá nhỏ, sân lát đá, XE BÁN TẢI TRẮNG đỗ giữa sân, cây hoa giấy tím leo cổng, cột điện dây chằng chịt. TRONG: gian điện ốp gỗ vàng, khám thờ
 * rèm vàng kéo kín (không vẽ tượng), đèn LED viền, quạt trần, sập gỗ lim thầy ngồi, khay chè, lịch treo, tủ kính bày đồ lễ, chiếu hoa.
 * Bảng màu: ngày nắng trắng đá xám, vàng đồng; trong điện vàng mật ong; đêm cưới đỏ đèn lồng. */
const DONG = "#C8963A";

/* ---------- NGOÀI ---------- */
/** cổng sắt vàng đồng giữa hai trụ đá: gốc = giữa chân, rộng ~560 */
const Cong: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-300, 300].map((c) => <g key={c}><rect x={c - 50} y={-460} width={100} height={460} fill={toi ? "#4A4A50" : "#A8A8AC"} stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${c - 50} ${-400 + i * 70} H${c + 50}`} stroke={toi ? "#3A3A40" : "#8A8A90"} strokeWidth={3} />)}<rect x={c - 64} y={-490} width={128} height={34} fill={toi ? "#3A3A40" : "#8A8A90"} stroke={L} strokeWidth={5} />
      {/* sư tử đá nhỏ trên trụ */}<g transform={`translate(${c} -490)`}><path d="M-40 0 Q-46 -60 -10 -76 Q20 -90 36 -60 Q48 -30 40 0Z" fill={toi ? "#5A5A60" : "#C8C8C4"} stroke={L} strokeWidth={4} /><circle cx={6} cy={-56} r={18} fill={toi ? "#4A4A50" : "#B8B8B4"} stroke={L} strokeWidth={3} /></g></g>)}
    <path d="M-250 0 V-380 Q0 -440 250 -380 V0" fill="none" stroke={DONG} strokeWidth={14} />{vach(11).map((_, i) => <path key={i} d={`M${-230 + i * 46} -6 V${-380 - Math.sin((i / 10) * Math.PI) * 50}`} stroke={DONG} strokeWidth={6} />)}
    <path d="M-250 -200 H250" stroke={DONG} strokeWidth={8} />{vach(5).map((_, i) => <circle key={i} cx={-200 + i * 100} cy={-290} r={22} fill="none" stroke={DONG} strokeWidth={5} />)}
  </g>
);
/** nhà điện hai tầng ốp đá, tầng hai mái ngói đỏ cong: gốc = giữa chân, rộng ~900 */
const NhaDien: React.FC<{ x: number; y: number; toi?: boolean; den?: boolean }> = ({ x, y, toi, den }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <rect x={-460} y={-620} width={920} height={620} fill={toi ? "#5A5A5E" : "#C8C4BC"} stroke={L} strokeWidth={6} />{vach(9).map((_, i) => <path key={i} d={`M-460 ${-560 + i * 64} H460`} stroke={toi ? "#4A4A4E" : "#ACA8A0"} strokeWidth={3} />)}{vach(14).map((_, i) => <path key={i} d={`M${-440 + i * 66 + (i % 2) * 20} -620 V0`} stroke={toi ? "#4A4A4E" : "#ACA8A0"} strokeWidth={2} opacity={0.5} />)}
    <path d="M-500 -620 H500 L470 -660 H-470Z" fill={toi ? "#3A3A3E" : "#8A8A86"} stroke={L} strokeWidth={5} />
    {/* tầng hai: điện, mái ngói đỏ đầu đao */}<rect x={-360} y={-980} width={720} height={360} fill={toi ? "#6A5030" : "#E2C27A"} stroke={L} strokeWidth={6} />
    {[-220, 0, 220].map((c, i) => <rect key={c} x={c - 80} y={-920} width={160} height={260} fill={den ? "#FFC860" : toi ? "#2A1A10" : i === 1 ? "#7A2A1E" : "#5A3420"} stroke={L} strokeWidth={5} />)}{den && <Quang x={0} y={-790} r={520} k={0.7} c="#FFB050" />}
    <path d="M-460 -980 Q-420 -1000 -380 -1080 H380 Q420 -1000 460 -980Z" fill={toi ? "#4A1A14" : "#B83024"} stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${-370 + i * 56} -1076 L${-400 + i * 60} -984`} stroke={toi ? "#2A0C08" : "#7A1C16"} strokeWidth={4} />)}
    {[-1, 1].map((k) => <path key={k} d={`M${k * 460} -980 q${k * 40} -10 ${k * 50} -70`} stroke={toi ? "#4A1A14" : "#B83024"} strokeWidth={18} fill="none" strokeLinecap="round" />)}
    {/* tầng một: cửa kính khung nhôm, cửa cuốn */}<rect x={-380} y={-520} width={340} height={520} fill={den ? "#FFD27A" : toi ? "#1E1E28" : "#5A6A7A"} stroke={L} strokeWidth={6} />{vach(3).map((_, i) => <path key={i} d={`M${-380 + (i + 1) * 85} -520 V0`} stroke="#C8CCD2" strokeWidth={6} />)}
    <rect x={60} y={-480} width={320} height={480} fill={toi ? "#3A3A40" : "#9A9EA4"} stroke={L} strokeWidth={6} />{vach(16).map((_, i) => <path key={i} d={`M60 ${-470 + i * 30} H380`} stroke={toi ? "#2A2A30" : "#7A7E84"} strokeWidth={3} />)}
    {/* biển treo tầng hai: chữ vàng trên nền đỏ (không tên thật) */}<g transform="translate(0 -1000)"><rect x={-170} y={-40} width={340} height={60} rx={6} fill="#9A1E18" stroke={L} strokeWidth={4} /><Chu x={0} y={2} s={30} c="#F2C84A" a="middle" b={900} w={300}>ĐIỆN THỜ</Chu></g>
  </g>
);
const Ngoai: React.FC<{ dem?: boolean; xe?: boolean; cuu?: number }> = ({ dem, xe = true, cuu }) => {
  const f = useCurrentFrame();
  return (
    <g strokeLinejoin="round">
      <Troi g={dem ? "dem" : "ngay"} y={1300} mx={dem ? 880 : 200} my={dem ? 220 : 240} />
      {/* nhà ống hai bên (thị trấn) */}<rect x={-300} y={500} width={300} height={800} fill={dem ? "#3A3A48" : "#E8D2B0"} stroke={L} strokeWidth={5} />{vach(3).map((_, i) => <rect key={i} x={-260 + (i % 1) * 0} y={560 + i * 230} width={180} height={140} fill={dem ? (i === 1 ? "#E8C070" : "#1A1A24") : "#8AA0B4"} stroke={L} strokeWidth={4} />)}
      <rect x={1060} y={420} width={400} height={880} fill={dem ? "#30364A" : "#C8D8E0"} stroke={L} strokeWidth={5} />{vach(3).map((_, i) => <rect key={i} x={1090} y={480 + i * 240} width={160} height={150} fill={dem ? "#1A1A24" : "#7A90A4"} stroke={L} strokeWidth={4} />)}
      {/* cột điện, dây chằng chịt */}<rect x={60} y={200} width={22} height={1100} fill={dem ? "#3A3A40" : "#9A9A9E"} stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M-300 ${300 + i * 26} Q${300} ${360 + i * 30} 1400 ${280 + i * 22}`} stroke="#1E1E24" strokeWidth={3} fill="none" />)}
      <NhaDien x={560} y={1250} toi={dem} den={dem} />
      {dem && <g><DayDen x0={140} y0={760} x1={980} y1={760} n={6} s={0.75} /><DenLong x={330} y={600} s={0.9} i={1} /><DenLong x={790} y={600} s={0.9} i={2} /></g>}
      {/* sân lát đá */}<path d="M-300 1250 H1380 V2400 H-300Z" fill={dem ? "#3A3A40" : "#B8B4AC"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1280 + i * i * 9} H1380`} stroke={dem ? "#2A2A30" : "#9A968E"} strokeWidth={4} />)}{vach(16).map((_, i) => <path key={i} d={`M${-300 + i * 110} 1250 L${-1000 + i * 230} 2400`} stroke={dem ? "#2A2A30" : "#9A968E"} strokeWidth={3} />)}
      <Cong x={560} y={1330} s={1.25} toi={dem} />
      {xe && <XeBanTai x={cuu !== undefined ? 780 - cuu * 120 : 560} y={1560} s={0.78} bat={false} flip />}
      {cuu !== undefined && <g>{/* xe cứu hộ kéo: đầu xe tải vàng bên trái, dây cáp */}<g transform={`translate(${340 - cuu * 120} 1560)`}><rect x={-360} y={-300} width={300} height={240} fill="#E8B020" stroke={L} strokeWidth={6} /><rect x={-340} y={-280} width={140} height={110} fill="#6A8AA4" stroke={L} strokeWidth={4} /><rect x={-60} y={-130} width={180} height={70} fill="#5A5A60" stroke={L} strokeWidth={5} />{[-280, 40].map((c) => <circle key={c} cx={c} cy={-50} r={52} fill="#1E1E22" stroke={L} strokeWidth={5} />)}<path d="M100 -140 L240 -90" stroke="#2A2A30" strokeWidth={8} /><rect x={-330} y={-320} width={80} height={20} fill="#F28A20" stroke={L} strokeWidth={3} /></g></g>}
      {/* hoa giấy tím leo trụ cổng trái */}<g>{vach(26).map((_, i) => <circle key={i} cx={130 + r01(i, 3) * 120 + Math.sin(f / 30 + i) * 3} cy={720 + r01(i, 4) * 320} r={16 + r01(i, 5) * 10} fill={dem ? "#5A2A5A" : ["#C83A9A", "#E060B0", "#A82A80"][i % 3]} stroke={L} strokeWidth={2} />)}</g>
      {dem && <rect x={-300} y={-300} width={1680} height={2700} fill="#0A0818" opacity={0.25} />}
    </g>
  );
};

/* ---------- TRONG ---------- */
/** khám thờ rèm vàng kéo kín, ba tầng ban, đèn LED viền, mâm bồng, nến: gốc = giữa mép trước ban dưới, rộng ~900 */
const Kham: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-380} y={-900} width={760} height={560} fill="#6A3A1A" stroke={L} strokeWidth={6} /><rect x={-350} y={-870} width={700} height={500} fill="#E8B848" stroke={DONG} strokeWidth={6} />
      {vach(14).map((_, k) => <path key={k} d={`M${-340 + k * 50} -866 Q${-334 + k * 50} -620 ${-340 + k * 50} -376`} stroke="#C8962E" strokeWidth={5} fill="none" />)}
      <path d="M-350 -830 Q0 -760 350 -830" stroke="#B8242A" strokeWidth={14} fill="none" /><rect x={-390} y={-910} width={780} height={20} fill="none" stroke={`hsl(${(f * 4) % 360} 80% 60%)`} strokeWidth={6} opacity={0.8} />
      <rect x={-440} y={-340} width={880} height={110} fill="#7A4A22" stroke={L} strokeWidth={6} /><path d="M-440 -340 H440" stroke={DONG} strokeWidth={8} />
      {[-300, -150, 150, 300].map((c, i) => <g key={c} transform={`translate(${c} -346)`}><path d="M-36 0 L-28 -18 H28 L36 0Z" fill={DONG} stroke={L} strokeWidth={3} />{vach(5).map((_, k) => <circle key={k} cx={-20 + (k % 3) * 20} cy={-32 - Math.floor(k / 3) * 24} r={14} fill={["#E8A020", "#E04A6A", "#F2D23A", "#5AA040", "#F4F0E0"][(k + i) % 5]} stroke={L} strokeWidth={2.2} />)}</g>)}
      <g transform="translate(0 -346)"><path d="M-46 0 Q-52 -56 0 -58 Q52 -56 46 0Z" fill={DONG} stroke={L} strokeWidth={4} />{[-12, 0, 12].map((c, i) => <g key={c}><path d={`M${c} -58 V-120`} stroke="#B8282A" strokeWidth={4} /><path d={`M${c} -124 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 20 + i) * 8} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>
      {[-400, 400].map((c) => <Nen1 key={c} x={c} y={-340} s={0.8} />)}
      <rect x={-460} y={-230} width={920} height={230} fill="#5A2E14" stroke={L} strokeWidth={6} />{[-300, 0, 300].map((c) => <rect key={c} x={c - 120} y={-200} width={240} height={170} fill="#6A3A1C" stroke={DONG} strokeWidth={4} />)}
    </g>
  );
};
/** sập gỗ lim (thầy ngồi): gốc = giữa mép trước, rộng ~620; khay chè trên */
export const Sap: React.FC<{ x: number; y: number; s?: number; khay?: boolean }> = ({ x, y, s = 1, khay = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-310 0 L-270 -70 H270 L310 0Z" fill="#7A3A1A" stroke={L} strokeWidth={6} /><rect x={-310} y={0} width={620} height={60} fill="#5A2810" stroke={L} strokeWidth={6} />{[-290, 290].map((c) => <rect key={c} x={c - 18} y={60} width={36} height={80} fill="#4A200C" stroke={L} strokeWidth={5} />)}
    {khay && <g transform="translate(-170 -50)"><ellipse rx={80} ry={18} fill="#8A4A22" stroke={L} strokeWidth={3} /><path d="M-24 -8 Q-28 -50 0 -52 Q28 -50 24 -8Z" fill="#E8E4D8" stroke={L} strokeWidth={3} />{[-54, 50].map((c) => <path key={c} d={`M${c - 12} -6 Q${c - 12} -24 ${c} -24 Q${c + 12} -24 ${c + 12} -6Z`} fill="#E8E4D8" stroke={L} strokeWidth={2} />)}</g>}
  </g>
);
export const Trong: React.FC<{ lich?: boolean }> = ({ lich = true }) => {
  const f = useCurrentFrame();
  return (
    <g strokeLinejoin="round">
      <rect x={-300} y={-300} width={1680} height={1700} fill="#C8963E" />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 130} -300 V1300`} stroke="#A8782A" strokeWidth={6} />)}
      <Quang x={540} y={600} r={900} k={0.5} c="#FFE0A0" />
      <Kham x={540} y={1180} s={0.95} />
      {/* quạt trần */}<g transform="translate(540 -60)"><path d="M0 -240 V0" stroke="#E8E2D2" strokeWidth={10} /><ellipse rx={30} ry={14} fill="#E8E2D2" stroke={L} strokeWidth={3} />{[0, 120, 240].map((a) => <ellipse key={a} cx={Math.cos(((a + f * 20) * Math.PI) / 180) * 150} cy={Math.sin(((a + f * 20) * Math.PI) / 180) * 20} rx={130} ry={14} fill="#F2EEE4" stroke={L} strokeWidth={2} opacity={0.85} />)}</g>
      {lich && <g transform="translate(120 420)"><R x={-70} y={0} w={140} h={170} f="#F6F2E6" k={4} /><rect x={-70} y={0} width={140} height={40} fill="#C8282E" /><Chu x={0} y={28} s={20} c="#FFF" a="middle" b={800}>THÁNG BẢY</Chu><Chu x={0} y={124} s={70} c="#C8282E" a="middle" b={900}>15</Chu><ellipse cx={0} cy={102} rx={50} ry={44} fill="none" stroke="#D8201C" strokeWidth={5} /></g>}
      {/* tủ kính đồ lễ phải */}<g transform="translate(960 1180)"><rect x={-130} y={-600} width={260} height={600} fill="#6A3A1A" stroke={L} strokeWidth={6} /><rect x={-110} y={-580} width={220} height={540} fill="#BFD4E0" opacity={0.6} stroke={L} strokeWidth={3} />{[-420, -260, -110].map((y) => <path key={y} d={`M-110 ${y} H110`} stroke="#6A3A1A" strokeWidth={6} />)}{vach(9).map((_, i) => <rect key={i} x={-96 + (i % 3) * 66} y={-560 + Math.floor(i / 3) * 160} width={50} height={110} fill={["#D8302A", "#F2C84A", "#E88AA0"][i % 3]} stroke={L} strokeWidth={2} />)}</g>
      <SanGach y={1170} mau="#B87A4A" vach_="#5A2A10" />
      <Chieu q={[[120, 1220], [960, 1220], [1140, 1760], [-60, 1760]]} n={16} v="#D8A848" c="#B8302A" />
    </g>
  );
};

const DienBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant);
  const gat = Math.sin(f / 6) * 6;
  return (
    <g>
      {/* 2b · đêm cưới nhìn từ sân: điện giăng đèn lồng đỏ, cửa sáng; không người */}
      {has("dem") && <g><Ngoai dem /><Oi k={0.45} /></g>}
      {/* 9 · ban ngày: cô hàng xóm dẫn mẹ qua cổng vàng đồng vào sân, xe bán tải trắng đỗ */}
      {has("ngoai") && <g><Ngoai /><Roi who="coXom" x={440} y={1840} s={1.7} lung p={[560, 1640]} /><Roi who="me" x={640} y={1860} s={1.6} lung tham t={[560, 1640]} /><Oi k={0.25} /></g>}
      {/* 9b · thầy ngồi sập nghe mẹ kể, gật gù, nói; mẹ, cô hàng xóm ngồi quay lưng tiền cảnh */}
      {has("nghe") && <g><g transform="translate(-140 -260) scale(1.25)"><Trong /></g>
        <Sap x={380} y={1520} s={1.2} />
        <Roi who="trien" x={350} y={1480} s={1.7} ngoi e="sad" mieng="neutral" o={noi} nhin={5} dau={Math.sin(f / 14) * 4} t={[300, 1290]} p={[470, 1300]} />
        <circle cx={470} cy={1300} r={9} fill="#3AA06A" stroke={L} strokeWidth={3} />
        <Roi who="me" x={760} y={2020} s={2.4} ngoi lung tham /><Roi who="coXom" x={1020} y={2060} s={2.3} ngoi lung />
        <Oi k={0.35} /></g>}
      {/* 10 · cận thầy, mặt ra vẻ thương, bàn tay ngửa đặt lên gối; nhẫn mặt đá xanh to */}
      {has("thay") && <g><g transform="translate(-500 -800) scale(1.8)"><Trong /></g>
        <Roi who="trien" x={560} y={1930} s={3.6} ngoi e="sad" mieng="neutral" nhin={-3} mat="xuong" t={[380, 1560]} p={[760, 1520]} />
        <circle cx={760} cy={1520} r={16} fill="#3AA06A" stroke={L} strokeWidth={4} /><circle cx={756} cy={1514} r={5} fill="#BFF0D8" />
        <Roi who="me" x={120} y={2300} s={3.4} ngoi lung tham /><Oi k={0.35} /></g>}
      {/* 10b · thầy cúi ghi sổ; lịch treo khoanh đỏ ngày rằm tháng Bảy */}
      {has("so") && <g><g transform="translate(-60 -320) scale(1.3)"><Trong /></g>
        <Sap x={600} y={1620} s={1.3} khay={false} />
        <Roi who="trien" x={600} y={1560} s={1.8} ngoi e="neutral" mieng="neutral" mat="xuong" cui={10} t={[520, 1440]} p={[680, 1430]} />
        <g transform="translate(600 1470) rotate(-3)"><rect x={-140} y={-40} width={280} height={90} fill="#F2EEE2" stroke={L} strokeWidth={4} /><path d="M0 -40 V50" stroke={L} strokeWidth={3} />{vach(3).map((_, i) => <path key={i} d={`M-120 ${-16 + i * 24} H-20 M20 ${-16 + i * 24} H${110 - i * 20}`} stroke="#3A3A3A" strokeWidth={4} />)}</g>
        <Roi who="trien" x={600} y={1560} s={1.8} ngoi chiTay t={[520, 1440]} p={[680, 1430]} />
        <Oi k={0.35} /></g>}
      {/* 11 · Xuyên đặt phong bì dày lên chiếu; thầy đếm tiền, cười */}
      {has("tien") && <g><g transform="translate(-140 -260) scale(1.25)"><Trong /></g>
        <Roi who="trien" x={420} y={1500} s={1.75} ngoi e="happy" mieng="happy" mat="cuoi" t={[370, 1330]} p={[520, 1320]} />
        <XapTien x={450} y={1330} s={0.6} r={-10} n={7} />
        <Roi who="trien" x={420} y={1500} s={1.75} ngoi chiTay t={[370, 1330]} p={[520, 1320]} />
        <PhongBiTien x={640} y={1560} s={0.7} r={8} mo />
        <Roi who="xuyen" x={860} y={1960} s={2.4} ngoi lung p={[700, 1640]} />
        <Oi k={0.35} /></g>}
      {/* 12 · thầy giơ bàn tay mở (không chỉ ngón) dặn; mẹ, Xuyên ngồi nghe tiền cảnh */}
      {has("dan") && <g><g transform="translate(-140 -260) scale(1.25)"><Trong /></g>
        <Sap x={500} y={1520} s={1.2} />
        <Roi who="trien" x={500} y={1480} s={1.8} ngoi e="neutral" mieng="neutral" o={noi} nhin={0} t={[420, 1330]} p={[650, 1160]} gp={1} />
        <g transform="translate(650 1150) rotate(-10)"><ellipse rx={30} ry={36} fill="#D8A47C" stroke={L} strokeWidth={4} />{[-18, -6, 6, 18].map((c) => <rect key={c} x={c - 6} y={-74} width={12} height={44} rx={6} fill="#D8A47C" stroke={L} strokeWidth={3} />)}<circle cx={10} cy={6} r={9} fill="#3AA06A" stroke={L} strokeWidth={3} /></g>
        <Roi who="me" x={220} y={2040} s={2.4} ngoi lung tham /><Roi who="xuyen" x={860} y={2060} s={2.5} ngoi lung />
        <Oi k={0.35} /></g>}
      {/* 12b · cận thầy dặn tiếp, nghiêm, hạ giọng */}
      {has("danCan") && <g><g transform="translate(-600 -900) scale(1.9)"><Trong lich={false} /></g><rect x={-300} y={-300} width={1680} height={2700} fill="#2A1A0A" opacity={0.18} />
        <Roi who="trien" x={540} y={1960} s={4.0} ngoi e="neutral" mieng="neutral" o={noi} nhin={0} mat="xuong" t={[330, 1560]} p={[760, 1560]} />
        <Oi k={0.4} /></g>}
      {/* 12c · mẹ chìa gói chè định mang sang nhà trai, thầy gạt tay */}
      {has("che") && <g><g transform="translate(-140 -260) scale(1.25)"><Trong /></g>
        <Roi who="trien" x={680} y={1520} s={1.8} ngoi flip e="neutral" mieng="neutral" nhin={-5} t={[540 + gat, 1360]} gt={-1} />
        <Roi who="me" x={300} y={1600} s={1.75} ngoi tham e="sad" mieng="neutral" nhin={5} p={[470, 1400]} t={[380, 1430]} />
        <GoiChe x={470} y={1395} s={0.9} r={-8} />
        <Roi who="me" x={300} y={1600} s={1.75} ngoi chiTay p={[470, 1400]} t={[380, 1430]} />
        <Oi k={0.35} /></g>}
      {/* 28b · ngày: xe cứu hộ kéo cái xe bán tải trắng ra khỏi sân điện; thầy đứng ở cổng nhìn */}
      {has("keoXe") && (() => { const k = Math.min(1, f / 200); return <g><Ngoai cuu={k} /><Roi who="trien" x={960} y={1820} s={1.6} flip e="sad" mieng="neutral" mat="xuong" them={{ tap: "cuoiAmTocLat", shirt: "#4A4A52" }} /><Oi k={0.3} /></g>; })()}
    </g>
  );
};

export const DIEN_BG: Record<string, BgTap> = {
  cuoiAmDien: {
    label: "Điện thờ của thầy đồng ở thị trấn (dựng): NGOÀI nhà hai tầng ốp đá xám, tầng hai mái ngói đỏ, cổng sắt vàng đồng, sư tử đá, sân lát đá, xe bán tải trắng; TRONG gian ốp gỗ vàng, khám rèm vàng kín, sập gỗ lim, khay chè, lịch khoanh rằm tháng Bảy, tủ kính đồ lễ; người vẽ sẵn",
    variants: { dem: "đêm cưới nhìn từ sân, đèn lồng đỏ, không người", ngoai: "ngày, hai người phụ nữ vào cổng", nghe: "thầy ngồi sập nghe, gật gù", thay: "cận thầy, nhẫn mặt đá",
      so: "thầy ghi sổ, lịch khoanh rằm", tien: "thầy đếm tiền, phong bì trên chiếu", dan: "thầy giơ bàn tay mở dặn dò", danCan: "cận thầy dặn tiếp", che: "mẹ chìa gói chè, thầy gạt tay",
      keoXe: "xe cứu hộ kéo xe bán tải ra khỏi sân", noi: "người chính mở miệng theo giọng cảnh" },
    outdoor: true,
    render: (v) => <DienBg variant={v} />,
  },
};
