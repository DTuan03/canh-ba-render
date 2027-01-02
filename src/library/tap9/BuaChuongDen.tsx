import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BaoVoi, BinhPhun, BongDen, Chieu, Chu, DaiToi, DienThoai, Nen1, Oi, Quang, r01, SO, ToBua, Troi, useHas } from "./BuaChuongChung";
import { KH, L, len, Roi, useNoi, vach, VANG_Q, type P2 } from "./BuaChuongNguoi";

/* ĐỀN LÀNG (dựng, xóm chăn nuôi ở Phù Cừ, Hưng Yên). NGOÀI: đền cổ ba gian mái ngói mũi hài phủ rêu, tường vôi vàng cũ loang, cây đa già rễ phụ,
 * sân gạch Bát Tràng mòn, hai cột trụ cổng, bóng điện tròn mắc dây qua sân đêm rằm. TRONG: gian gỗ lim sẫm, cột tròn chân tảng đá,
 * ban Quan nhỏ: khám gỗ sơn đỏ đã xỉn, rèm vàng buông (không vẽ tượng), đôi hạc, bát hương đồng, đèn dầu, mâm bồng hoa quả quê;
 * chiếu cói trắng viền xanh (không phải chiếu đỏ của điện thầy). Hầu dâng ngồi hai bên, cung văn bên chiếu, thầy Lừng ngồi chứng với mâm bùa. */
const GO = "#4A2A1A", GO_D = "#2E180E", GO_S = "#6A3E24", NGOI = "#7A3A2A", REU = "#5A6A3A";

/* ---------- NGOÀI ĐỀN ---------- */
const CayDa: React.FC<{ x: number; y: number; s?: number; dem?: boolean }> = ({ x, y, s = 1, dem }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-90 0 Q-70 -300 -120 -520 Q-40 -560 40 -520 Q0 -300 60 0Z" fill={dem ? "#2E2620" : "#5A4A3A"} stroke={L} strokeWidth={7} />{vach(9).map((_, i) => <path key={i} d={`M${-150 + i * 40} -560 Q${-160 + i * 42} -300 ${-170 + i * 46} ${-60 - (i % 3) * 30}`} stroke={dem ? "#3A3028" : "#6A5A48"} strokeWidth={6} fill="none" />)}
  {vach(9).map((_, i) => <ellipse key={i} cx={-380 + (i % 5) * 190 + Math.sin(f / 40 + i) * 4} cy={-660 - Math.floor(i / 5) * 200 + (i % 2) * 50} rx={230} ry={150} fill={dem ? ["#16261A", "#1E3022", "#12201A"][i % 3] : ["#3A6A3A", "#4A7A40", "#2E5A32"][i % 3]} stroke={L} strokeWidth={5} />)}
</g>; };
/** mặt đền ba gian (gốc = giữa chân thềm). cua: cửa giữa mở sáng · dem */
const MatDen: React.FC<{ x: number; y: number; s?: number; dem?: boolean }> = ({ x, y, s = 1, dem }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <rect x={-560} y={-560} width={1120} height={560} fill={dem ? "#5A4A2E" : "#D8BE7A"} stroke={L} strokeWidth={7} />{vach(10).map((_, i) => <ellipse key={i} cx={-500 + r01(i, 2) * 1000} cy={-500 + r01(i, 3) * 440} rx={40 + r01(i, 4) * 60} ry={30} fill={dem ? "#4A3E26" : "#B8A060"} opacity={0.5} />)}
  <path d="M-680 -540 Q-620 -600 -560 -700 H560 Q620 -600 680 -540Z" fill={dem ? "#3A1E18" : NGOI} stroke={L} strokeWidth={7} />{vach(22).map((_, i) => <path key={i} d={`M${-560 + i * 54} -696 L${-600 + i * 58} -544`} stroke={dem ? "#2A140E" : "#5A2618"} strokeWidth={4} />)}
  {vach(12).map((_, i) => <ellipse key={i} cx={-560 + i * 100} cy={-610 + (i % 3) * 20} rx={50} ry={14} fill={dem ? "#2A3420" : REU} opacity={0.7} />)}
  <path d="M-560 -700 Q-600 -760 -660 -770 M560 -700 Q600 -760 660 -770" stroke={dem ? "#3A1E18" : NGOI} strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M-560 -706 H560" stroke={L} strokeWidth={10} />
  {[-420, -150, 150, 420].map((c) => <rect key={c} x={c - 24} y={-540} width={48} height={540} fill={dem ? "#4A1E14" : "#8A2A1E"} stroke={L} strokeWidth={5} />)}
  {[[-540, -170], [-130, 130], [170, 540]].map(([a, b], i) => <g key={i}><rect x={a + 30} y={-470} width={b - a - 60} height={470} fill={dem ? (i === 1 ? "#FFC468" : "#2A1A10") : i === 1 ? "#3A2214" : GO_S} stroke={L} strokeWidth={5} />{dem && i === 1 && <g><Quang x={0} y={-200} r={500} k={0.75} c="#FFB050" /><rect x={-80} y={-420} width={160} height={150} fill="#B8282A" opacity={0.6} /></g>}{!(dem && i === 1) && vach(Math.floor((b - a - 60) / 44)).map((_, k) => <path key={k} d={`M${a + 52 + k * 44} -460 V-10`} stroke={dem ? "#1E120A" : GO} strokeWidth={4} />)}</g>)}
  <rect x={-260} y={-660} width={520} height={80} fill={dem ? "#3A2A14" : "#2A1E14"} stroke={L} strokeWidth={5} /><Chu x={0} y={-606} s={44} c={dem ? "#C8A048" : "#E8C060"} a="middle" b={800} w={420}>ĐỀN LÀNG</Chu>
  <rect x={-600} y={0} width={1200} height={50} fill={dem ? "#4A4038" : "#A89880"} stroke={L} strokeWidth={5} />
</g>;
const SanGach: React.FC<{ y: number; dem?: boolean }> = ({ y, dem }) => <g><path d={`M-300 ${y} H1380 V2300 H-300Z`} fill={dem ? "#3A2E28" : "#A8604A"} />{vach(16).map((_, i) => <path key={i} d={`M-300 ${y + 20 + i * i * 7} H1380`} stroke={dem ? "#2A201C" : "#8A4A38"} strokeWidth={4} />)}{vach(16).map((_, i) => <path key={i} d={`M${-200 + i * 100} ${y} L${-1000 + i * 220} 2300`} stroke={dem ? "#2A201C" : "#8A4A38"} strokeWidth={3} />)}{vach(12).map((_, i) => <ellipse key={i} cx={r01(i, 5) * 1100} cy={y + 80 + r01(i, 6) * 700} rx={60} ry={14} fill={dem ? "#2E3A22" : REU} opacity={0.35} />)}</g>;
/** dây bóng điện tròn mắc qua sân */
const DayDen: React.FC<{ y: number; k?: number }> = ({ y, k = 1 }) => <g><path d={`M-200 ${y} Q540 ${y + 160} 1280 ${y - 20}`} stroke={L} strokeWidth={4} fill="none" />{vach(6).map((_, i) => { const t = (i + 0.5) / 6, x = -200 + 1480 * t, yy = y + 4 * 160 * t * (1 - t) - 20 * t; return <BongDen key={i} x={x} y={yy + 30} s={0.8} k={k} day={30} />; })}</g>;
const Ngoai: React.FC<{ dem?: boolean }> = ({ dem }) => <g strokeLinejoin="round">
  <Troi g={dem ? "dem" : "toi"} y={1200} mx={dem ? 840 : 900} my={dem ? 220 : 360} />
  {dem && <g><circle cx={840} cy={220} r={70} fill="#FFF4D0" /><Quang x={840} y={220} r={300} k={0.5} c="#E8F0FF" /></g>}
  <CayDa x={-30} y={1180} s={1.1} dem={dem} />
  <MatDen x={600} y={1180} s={0.8} dem={dem} />
  <SanGach y={1220} dem={dem} />
  <DayDen y={620} k={dem ? 1 : 0.6} />
</g>;

/* ---------- TRONG ĐỀN nhìn vào ban ---------- */
const BanQuan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  {/* khám đỏ xỉn, rèm vàng buông kín, không vẽ tượng */}
  <rect x={-300} y={-900} width={600} height={520} fill="#6A1E16" stroke={L} strokeWidth={7} /><path d="M-300 -900 Q0 -980 300 -900" fill="#8A2A1E" stroke={L} strokeWidth={6} />
  <rect x={-250} y={-860} width={500} height={460} fill={VANG_Q} stroke={L} strokeWidth={5} />{vach(11).map((_, i) => <path key={i} d={`M${-230 + i * 46} -856 Q${-222 + i * 46 + Math.sin(f / 30 + i) * 3} -630 ${-230 + i * 46} -404`} stroke="#B8861E" strokeWidth={5} fill="none" />)}<path d="M-250 -820 Q0 -760 250 -820" stroke="#B8282A" strokeWidth={10} fill="none" /><Quang x={0} y={-640} r={260} k={0.4} c="#FFE090" />
  {/* đôi hạc đứng rùa */}
  {[-370, 370].map((c, i) => <g key={c} transform={`translate(${c} -380) scale(${i ? -1 : 1} 1)`}><ellipse cx={0} cy={0} rx={50} ry={22} fill="#5A4A2A" stroke={L} strokeWidth={4} /><path d="M0 -20 V-160 M10 -20 V-160" stroke="#8A6A2A" strokeWidth={7} /><ellipse cx={0} cy={-200} rx={40} ry={56} fill="#B88A3A" stroke={L} strokeWidth={4} /><path d="M10 -240 Q30 -330 10 -380 Q-6 -390 -10 -370" stroke="#B88A3A" strokeWidth={14} fill="none" strokeLinecap="round" /></g>)}
  {/* ban gỗ, bát hương, mâm bồng, đèn dầu */}
  <rect x={-460} y={-380} width={920} height={380} fill={GO} stroke={L} strokeWidth={7} /><rect x={-430} y={-350} width={860} height={300} fill="none" stroke={GO_S} strokeWidth={5} /><path d="M-470 -380 H470" stroke="#C8962E" strokeWidth={10} />
  <g transform="translate(0 -386)"><path d="M-56 0 Q-62 -64 0 -66 Q62 -64 56 0Z" fill="#B8862E" stroke={L} strokeWidth={4} />{[-16, 0, 16].map((c, i) => <g key={c}><path d={`M${c} -66 V-140`} stroke="#B8282A" strokeWidth={4} /><path d={`M${c} -144 q${Math.sin(f / 14 + i) * 16} -60 ${Math.sin(f / 20 + i) * 8} -130`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>
  {[-280, 280].map((c, i) => <g key={c} transform={`translate(${c} -386)`}><path d="M-46 0 L-34 -22 H34 L46 0Z" fill="#A87A2A" stroke={L} strokeWidth={3} />{vach(5).map((_, k) => <circle key={k} cx={-24 + (k % 3) * 24} cy={-40 - Math.floor(k / 3) * 28} r={17} fill={["#E8A020", "#5AA040", "#F2D23A", "#D8642A", "#8AC040"][(k + i) % 5]} stroke={L} strokeWidth={2.4} />)}</g>)}
  {[-420, 420].map((c) => <Nen1 key={c} x={c} y={-380} s={0.8} />)}
</g>; };
const Trong: React.FC = () => <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={1700} fill={GO_D} />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 130} -300 V1300`} stroke="#24120A" strokeWidth={10} />)}
  <rect x={-300} y={-300} width={1680} height={200} fill="#1E100A" /><path d="M-300 -100 H1380" stroke={GO_S} strokeWidth={14} />
  <Quang x={540} y={700} r={900} k={0.5} c="#FFB050" />
  <BanQuan x={540} y={1180} s={0.86} />
  {[-60, 1140].map((c) => <g key={c}><rect x={c - 56} y={-300} width={112} height={1560} fill={GO} stroke={L} strokeWidth={6} /><rect x={c - 40} y={-300} width={20} height={1560} fill={GO_S} opacity={0.5} /><ellipse cx={c} cy={1260} rx={90} ry={30} fill="#8A8278" stroke={L} strokeWidth={5} /></g>)}
  <path d="M-300 1170 H1380 V2300 H-300Z" fill="#5A3A28" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1200 + i * i * 14} H1380`} stroke="#4A2E1E" strokeWidth={4} />)}
  <Chieu q={[[220, 1200], [860, 1200], [1080, 1720], [0, 1720]]} n={16} v="#2E6A5A" c="#E8DEC0" />
</g>;
/** mâm bùa: mâm đồng chồng bùa viền đỏ. gốc = tâm mâm */
const MamBua: React.FC<{ x: number; y: number; s?: number; con?: number }> = ({ x, y, s = 1, con = 8 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse rx={130} ry={34} fill="#B8862E" stroke={L} strokeWidth={5} /><ellipse rx={110} ry={26} fill="#D8A84A" />{vach(con).map((_, i) => <ToBua key={i} x={-4 + i * 1.6} y={-10 - i * 4} s={0.7} r={90 + (i % 2 ? 3 : -2)} to />)}</g>;
/** đàn nguyệt: gốc = tâm bầu đàn */
const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><circle r={60} fill="#B8742E" stroke={L} strokeWidth={5} /><circle r={14} fill="#3A2210" /><rect x={-10} y={-260} width={20} height={210} fill="#6A3A1A" stroke={L} strokeWidth={4} /><path d="M-4 -250 V40 M4 -250 V40" stroke="#E8E2D2" strokeWidth={1.6} /></g>;
/** hai nửa tờ bùa nằm trên chiếu */
const HaiNua: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g transform="scale(1 0.45)"><ToBua x={0} y={0} s={1.2} to rach={34} r={8} /></g></g>;

/* ---------- TRONG ĐỀN nhìn ra cửa, ra sân (sau lưng người hầu) ---------- */
const NhinRa: React.FC<{ dong?: number; truc?: boolean; vaiTruc?: boolean }> = ({ dong = 12, truc = true }) => { const f = useCurrentFrame(); return <g strokeLinejoin="round">
  {/* sân đêm qua khung cửa */}
  <Troi g="dem" y={1000} mx={200} my={160} />
  <rect x={-300} y={760} width={1680} height={600} fill="#3A2E28" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${780 + i * i * 5} H1380`} stroke="#2A201C" strokeWidth={3} />)}
  <g transform="translate(0 -40)"><CayDa x={1040} y={820} s={0.5} dem /></g>
  {/* cổng, Trực đứng cuối sân cạnh mấy bao vôi, dưới bóng điện */}
  <g transform="translate(540 820)"><rect x={-260} y={-260} width={50} height={260} fill="#6A6058" stroke={L} strokeWidth={4} /><rect x={210} y={-260} width={50} height={260} fill="#6A6058" stroke={L} strokeWidth={4} /><BongDen x={-120} y={-250} s={0.6} k={1.2} day={20} /></g>
  {truc && <g><Quang x={540} y={680} r={220} k={0.8} c="#FFE0A0" /><BaoVoi x={420} y={850} s={0.42} n={3} /><BinhPhun x={660} y={850} s={0.4} /><Roi who="truc" x={545} y={856} s={0.62} e="surprised" mieng="neutral" mat="to" /></g>}
  <DayDen y={440} />
  {/* cả sân quay lại nhìn ra cổng: lưng người */}
  {vach(dong).map((_, i) => { const h = Math.floor(i / 6), k = i % 6, x = 110 + k * 172 + (k >= 3 ? 30 : k <= 2 ? -30 : 0) + (h % 2) * 40, y = 940 + h * 110; return <Roi key={i} who={KH[i % 10]} x={x} y={y} s={0.66 + h * 0.16} lung ng={(k - 2.5) * 2} />; })}
  {/* khung cửa gỗ, ngưỡng */}
  <path d="M-300 -300 H1380 V2300 H-300Z M80 120 H1000 V1180 H80Z" fill={GO_D} fillRule="evenodd" stroke={L} strokeWidth={8} />
  {[60, 1020].map((c) => <rect key={c} x={c - 40} y={80} width={80} height={1140} fill={GO} stroke={L} strokeWidth={6} />)}<rect x={20} y={60} width={1040} height={70} fill={GO} stroke={L} strokeWidth={6} />
  <rect x={-300} y={1170} width={1680} height={60} fill={GO_S} stroke={L} strokeWidth={6} />
  <path d="M-300 1230 H1380 V2300 H-300Z" fill="#4A2E1E" />
  <Chieu q={[[120, 1260], [960, 1260], [1200, 2300], [-120, 2300]]} n={18} v="#2E6A5A" c="#E2D6B6" />
  <Quang x={540} y={1700} r={900} k={0.4} c="#FFB050" />
  {[-40, 1120].map((c) => <Nen1 key={c} x={c} y={1500} s={1.2} />)}
  {void f}
</g>; };

const DenBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Den", variant);
  // cảnh 1 / bìa: sau lưng giá Quan áo vàng quỳ trên chiếu, tay vừa xé đôi tờ bùa thả xuống; ngoài cửa cả sân quay nhìn người đàn ông cạnh bao vôi
  const Bia = ({ bia }: { bia?: boolean }) => { const roi = bia ? 0 : len(f, 0, 60, 0, 1); return <g><NhinRa />
    <Roi who="quan" x={540} y={1880} s={2.6} quy lung t={[300, 1330]} p={[790, 1300]} gt={-1} gp={1} />
    <ToBua x={250 - roi * 40} y={1290 + roi * 300} s={1.6} r={-20 - roi * 40} to rach={0} />
    <ToBua x={850 + roi * 30} y={1260 + roi * 330} s={1.6} r={24 + roi * 50} to rach={0} />
    <Oi k={0.5} />{bia && <DaiToi y={1080} h={900} k={0.5} />}</g>; };
  return (
    <g>
      {/* bìa: giá Quan áo vàng ngồi chính diện trước khám, mặt nghiêm mà buồn, hai tay cầm hai nửa tờ bùa vừa xé; nửa dưới tối cho tên tập */}
      {has("bia") && <g><g transform="translate(-160 -420) scale(1.3)"><Trong /></g>
        <Roi who="quan" x={540} y={1180} s={2.5} quy e="sad" mat="mo" mieng="neutral" nhin={0} t={[370, 900]} p={[720, 900]} gt={1} gp={-1} />
        <ToBua x={545} y={860} s={1.4} to rach={120} />
        <Roi who="quan" x={540} y={1180} s={2.5} quy chiTay t={[370, 900]} p={[720, 900]} gt={1} gp={-1} />
        {vach(5).map((_, i) => <Roi key={i} who={KH[(i + 3) % 10]} x={120 + i * 210} y={1640 + (i % 2) * 60} s={1.5} quy lung />)}
        <Oi k={0.5} /><DaiToi y={1050} h={900} k={0.6} /></g>}
      {has("mo") && <Bia />}
      {/* 2c · đêm canh hầu nhìn từ cổng: đền sáng cửa giữa, sân kín người ngồi, bóng điện */}
      {has("dem") && <g><Ngoai dem />{vach(14).map((_, i) => <Roi key={i} who={KH[i % 10]} x={100 + (i % 7) * 150 + Math.floor(i / 7) * 70} y={1400 + Math.floor(i / 7) * 220} s={1.0 + Math.floor(i / 7) * 0.3} quy lung />)}<Oi k={0.45} /></g>}
      {/* 20 · chiều rằm: người bưng mâm vào sân; thầy Lừng đứng cạnh mâm bùa to trên bàn nhựa */}
      {has("le") && <g><Ngoai />
        <Roi who="d3" x={150} y={1500} s={1.3} e="neutral" mieng="neutral" t={[90, 1180]} p={[230, 1180]} /><g transform="translate(160 1170)"><ellipse rx={110} ry={26} fill="#C8962E" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <circle key={i} cx={-50 + i * 34} cy={-20} r={20} fill={["#E8A020", "#5AA040", "#F2D23A", "#D8642A"][i]} stroke={L} strokeWidth={2} />)}</g>
        <Roi who="d7" x={360} y={1440} s={1.2} lung />
        <g transform="translate(760 1560)"><rect x={-220} y={-20} width={440} height={30} fill="#D83A2A" stroke={L} strokeWidth={4} /><path d="M-190 10 L-200 200 M190 10 L200 200" stroke="#B82A1E" strokeWidth={12} /><MamBua x={0} y={-30} s={1.2} con={12} /></g>
        <Roi who="d2" x={560} y={1900} s={1.9} lung /><Roi who="d9" x={240} y={2000} s={2.1} lung t={[150, 1560]} p={[340, 1560]} />
        <Oi k={0.3} /></g>}
      {/* 20b · thầy Lừng đứng cạnh mâm bùa mới (tờ to, viền đỏ), tay đặt lên chồng bùa; người xóm xếp mâm lễ */}
      {has("mam") && <g><g transform="translate(-420 -520) scale(1.5)"><Ngoai /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A0E08" opacity={0.2} />
        <Roi who="d1" x={130} y={1560} s={1.3} lung /><Roi who="d9" x={980} y={1540} s={1.25} e="neutral" mieng="neutral" nhin={-5} flip />
        <g transform="translate(420 1700)"><rect x={-330} y={-24} width={660} height={36} fill="#D83A2A" stroke={L} strokeWidth={5} /><path d="M-290 12 L-300 260 M290 12 L300 260" stroke="#B82A1E" strokeWidth={14} /><MamBua x={0} y={-40} s={1.9} con={14} /></g>
        <Roi who="lung" x={820} y={2160} s={2.6} flip e="happy" mieng="happy" nhin={-6} t={[600, 1620]} gt={1} />
        <Oi k={0.35} /></g>}
      {/* 20c · hiên đền: bà Mến ngồi ghế cùng cụ từ, ấm chè */}
      {has("hien") && <g><g transform="translate(-520 -420) scale(1.6)"><Ngoai /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A0E08" opacity={0.25} />
        <Roi who="cuTu" x={300} y={1880} s={2.4} ngoi e="neutral" mieng="neutral" nhin={5} />
        <Roi who="baMen" x={760} y={1880} s={2.4} ngoi e="neutral" mieng="neutral" nhin={-4} />
        <g transform="translate(540 1720)"><rect x={-110} y={0} width={220} height={20} fill="#7A4A2E" stroke={L} strokeWidth={4} /><path d="M-40 0 Q-50 -70 0 -70 Q50 -70 40 0Z" fill="#E8E4DA" stroke={L} strokeWidth={4} /></g>
        <Oi k={0.35} /></g>}
      {/* 21 · cuối sân: Trực xếp bao vôi cạnh bình phun; vài người liếc, kéo con tránh */}
      {has("cuoi") && <g><g transform="translate(-200 -260) scale(1.25)"><Ngoai dem /></g>
        <Roi who="d5" x={260} y={1420} s={1.15} e="neutral" mieng="neutral" nhin={6} flip /><Roi who="con2" x={340} y={1420} s={0.7} e="neutral" mieng="neutral" t={[290, 1200]} />
        <Roi who="d4" x={520} y={1400} s={1.1} e="neutral" mieng="neutral" nhin={7} /><Roi who="d8" x={120} y={1460} s={1.2} lung />
        <BaoVoi x={760} y={1900} s={1.05} n={5} /><BinhPhun x={1010} y={1900} s={1.0} />
        <Roi who="truc" x={600} y={1980} s={1.9} e="sad" mat="xuong" mieng="neutral" nhin={4} t={[560, 1700]} p={[800, 1690]} gt={-1} />
        <Oi k={0.45} /></g>}
      {/* 24 · cả sân quay lại nhìn; Trực (lưng) phủi tay đi lên, cửa đền sáng phía trước */}
      {has("quay") && <g><g transform="translate(-60 -120) scale(1.1)"><Ngoai dem /></g>
        {vach(8).map((_, i) => { const tr = i < 4, x = tr ? 60 + i * 110 : 640 + (i - 4) * 120, y = 1500 + (i % 2) * 60; return <Roi key={i} who={KH[(i + 3) % 10]} x={x} y={y} s={1.2 + (i % 2) * 0.1} quy e="surprised" mieng="neutral" mat="to" nhin={tr ? 6 : -6} />; })}
        <Roi who="truc" x={560} y={2060} s={2.4} lung t={[470, 1640 + Math.sin(f / 4) * 20]} p={[640, 1650 - Math.sin(f / 4) * 20]} gt={-1} gp={1} />
        <Oi k={0.45} /></g>}
      {/* 22 · bà Mến trùm khăn đỏ quỳ trước ban; hầu dâng hai bên, cung văn */}
      {has("trum") && <g><Trong />
        <Roi who="hd" x={250} y={1420} s={1.25} quy e="neutral" mieng="neutral" nhin={5} /><Roi who="hd2" x={830} y={1420} s={1.25} quy e="neutral" mieng="neutral" nhin={-5} />
        <Roi who="quanKhan" x={540} y={1560} s={1.6} quy lung khongT khongP />
        <Roi who="cv" x={1000} y={1800} s={1.6} quy e="neutral" mieng="neutral" nhin={-6} /><DanNguyet x={960} y={1660} s={0.75} r={-34} />
        <Oi k={0.45} /></g>}
      {/* 22b · khai khăn: hầu dâng nhấc tấm khăn đỏ, áo vàng khăn vàng hiện ra; thầy Lừng ngồi chứng cạnh chiếu, tay trên mâm bùa */}
      {has("khai") && (() => { const n = len(f, 10, 70, 0, 1); return <g><g transform="translate(-160 -330) scale(1.3)"><Trong /></g>
        <Roi who="quan" x={540} y={1640} s={2.0} quy e="neutral" mat="xuong" mieng="neutral" />
        <Roi who="hd" x={250} y={1640} s={1.6} quy e="neutral" mieng="neutral" nhin={5} t={[330, 1180 - n * 140]} p={[420, 1150 - n * 160]} />
        <g transform={`translate(${470 - n * 110} ${1150 - n * 200}) rotate(${-n * 30})`}><path d="M0 0 Q60 120 40 260 Q120 280 180 240 Q150 120 160 -10Z" fill="#B81E22" stroke={L} strokeWidth={4} /><path d="M30 250 Q110 270 170 236" stroke="#F2C23C" strokeWidth={5} fill="none" /></g>
        <Roi who="lung" x={900} y={1880} s={2.0} quy e="neutral" mieng="neutral" nhin={-6} p={[760, 1790]} /><MamBua x={760} y={1820} s={1.1} />
        <Roi who="cv" x={140} y={1960} s={1.8} quy e="neutral" mieng="neutral" nhin={6} /><DanNguyet x={180} y={1820} s={0.8} r={30} />
        <Oi k={0.45} /></g>; })()}
      {/* 23 · giá Quan ngồi im nhìn ra sân rất lâu, rồi cầm một tờ trên mâm, xé đôi, thả xuống chiếu */}
      {has("ngoi") && (() => { const cam = len(f, 110, 140, 0, 1), xe = len(f, 150, 175, 0, 1), roi = len(f, 180, 230, 0, 1), tay: P2 = [700 - cam * 60, 1800 - cam * 60], tayT: P2 = [380 + cam * 100, 1820 - cam * 60];
        return <g><g transform="translate(-480 -900) scale(1.9)"><Trong /></g>
          <Roi who="quan" x={540} y={2140} s={3.3} quy e="neutral" mat={f < 100 ? "mo" : "xuong"} mieng="neutral" nhin={f < 100 ? 0 : 2} t={roi > 0 ? [300, 1820] : xe > 0 ? [440 - xe * 120, 1720] : tayT} p={roi > 0 ? [780, 1820] : xe > 0 ? [640 + xe * 120, 1720] : tay} gt={1} gp={-1} />
          <MamBua x={900} y={1700} s={1.6} con={cam > 0.5 ? 7 : 8} />
          {cam > 0.5 && roi === 0 && (xe < 0.1 ? <ToBua x={540} y={1700} s={1.3} to r={90} /> : <ToBua x={540} y={1700} s={1.3} to r={90} rach={xe * 110} />)}
          {roi > 0 && <ToBua x={540} y={1700 + roi * 300} s={1.3 - roi * 0.3} to r={90 + roi * 30} rach={110 + roi * 30} />}
          <Oi k={0.45} /></g>; })()}
      {/* 23b · giá Quan nói: "Người chôn lợn đâu… lên đây." Hai nửa tờ bùa trên chiếu */}
      {has("goi") && <g><g transform="translate(-700 -1260) scale(2.3)"><Trong /></g>
        <Roi who="quan" x={540} y={2500} s={4.4} quy e="neutral" mieng="neutral" o={noi} nhin={0} />
        <Oi k={0.5} /></g>}
      {/* 24b · Trực quỳ trước chiếu (lưng), giá Quan nói với anh */}
      {has("quy") && <g><g transform="translate(-300 -520) scale(1.5)"><Trong /></g>
        <Roi who="quan" x={540} y={1560} s={2.3} quy e="sad" mieng="neutral" o={noi} nhin={0} mat="mo" />
        <HaiNua x={540} y={1620} s={1.0} />
        <Roi who="truc" x={540} y={2240} s={3.0} quy lung />
        <Oi k={0.45} /></g>}
      {/* 24c · Quan vái một vái, thăng: người hầu cúi rạp, hầu dâng chực phủ khăn */}
      {has("vai") && (() => { const c = len(f, 20, 70, 0, 1); return <g><g transform="translate(-160 -330) scale(1.3)"><Trong /></g>
        <Roi who="quan" x={540} y={1640} s={2.0} quy e="neutral" mat="nham" mieng="neutral" dau={0} cui={c * 60} t={[500, 1340 + c * 110]} p={[580, 1340 + c * 110]} gt={-1} gp={1} />
        <Roi who="hd" x={250} y={1640} s={1.6} quy e="neutral" mieng="neutral" nhin={5} t={[330, 1300]} p={[400, 1290]} />
        <g transform="translate(330 1290)"><path d="M0 0 Q40 100 20 200 Q90 216 140 190 Q120 100 120 -6Z" fill="#B81E22" stroke={L} strokeWidth={4} /></g>
        <Roi who="truc" x={760} y={2160} s={2.4} quy lung />
        <Oi k={0.45} /></g>; })()}
      {/* 25 · Trực đứng giữa đền, tay giơ tờ bùa lật mặt sau, tay kia giơ điện thoại có ảnh xe; sau lưng anh là cửa ra sân */}
      {has("dung") && <g><g transform="translate(-200 -160) scale(1.3)"><NhinRa dong={10} truc={false} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#120A08" opacity={0.25} />
        <Roi who="truc" x={540} y={2500} s={4.3} e="determined" mieng="neutral" o={noi} nhin={0} t={[230, 1500]} p={[860, 1480]} gt={-1} gp={1} />
        <ToBua x={230} y={1420} s={1.5} sau r={-6} />
        <DienThoai x={870} y={1400} s={1.0} h={300} r={6}><AnhXeNho /></DienThoai>
        <Roi who="truc" x={540} y={2500} s={4.3} chiTay t={[230, 1500]} p={[860, 1480]} gt={-1} gp={1} />
        <Oi k={0.45} /></g>}
      {/* 25b · sau lưng Trực nhìn ra sân: bà con sững sờ */}
      {has("san") && <g><Ngoai dem />{vach(12).map((_, i) => <Roi key={i} who={KH[i % 10]} x={90 + (i % 6) * 180} y={1460 + Math.floor(i / 6) * 230} s={1.05 + Math.floor(i / 6) * 0.3} quy e="surprised" mieng="neutral" mat="to" nhin={(2.5 - (i % 6)) * 2} />)}
        <Roi who="truc" x={260} y={2400} s={3.4} lung t={[110, 1480]} gt={-1} /><ToBua x={110} y={1420} s={1.4} sau />
        <Oi k={0.45} /></g>}
      {/* 26b · cả sân cùng lật tờ bùa của mình: tờ nào mặt sau cũng một dãy số */}
      {has("lat") && <g><g transform="translate(-300 -400) scale(1.45)"><Ngoai dem /></g>
        {vach(7).map((_, i) => { const x = 110 + (i % 4) * 280 + Math.floor(i / 4) * 140, y = 1620 + Math.floor(i / 4) * 320, s = 1.5 + Math.floor(i / 4) * 0.5; return <g key={i}><Roi who={KH[(i + 1) % 10]} x={x} y={y} s={s} quy e="surprised" mieng="neutral" mat="xuong" t={[x - 55 * s, y - 120 * s]} p={[x + 55 * s, y - 120 * s]} /><ToBua x={x} y={y - 150 * s} s={0.5 * s} sau={((f / 20 + i) | 0) % 3 !== 0 || f > 60} /></g>; })}
        <Oi k={0.45} /></g>}
      {/* 26c · chị Nhặn cầm tờ bùa lật, lạc giọng */}
      {has("nhan") && <g><g transform="translate(-500 -800) scale(1.8)"><Ngoai dem /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#120A08" opacity={0.3} />
        <Roi who="nhan" x={540} y={2500} s={4.2} e="sad" mieng="neutral" o={noi} nhin={2} mat="mo" t={[430, 1820]} p={[660, 1820]} gt={1} gp={-1} />
        <ToBua x={545} y={1680} s={1.5} sau />
        <Roi who="nhan" x={540} y={2500} s={4.2} chiTay t={[430, 1820]} p={[660, 1820]} gt={1} gp={-1} />
        <Oi k={0.45} /></g>}
      {/* 26d · thầy Lừng gượng cười rồi gắt, tay vẫn giữ mâm bùa */}
      {has("lung") && <g><g transform="translate(-600 -1000) scale(2.0)"><Trong /></g>
        <Roi who="lung" x={540} y={2500} s={4.2} e="angry" mieng="neutral" o={noi} nhin={-3} t={[300, 2000]} p={[760, 1880]} gp={1} />
        <Oi k={0.45} /></g>}
      {/* 27 · bà Mến (đã cởi áo vàng, khoác áo nâu) đặt hai nửa tờ bùa vào tay thầy Lừng */}
      {has("men") && <g><g transform="translate(-300 -500) scale(1.5)"><Trong /></g>
        <Roi who="lung" x={790} y={1960} s={2.4} flip e="sad" mat="xuong" mieng="neutral" nhin={-3} t={[600, 1520]} gt={1} />
        <Roi who="baMen" x={300} y={1980} s={2.5} e="sad" mieng="neutral" o={noi} nhin={5} p={[575, 1500]} gp={1} />
        <g transform="translate(590 1500)"><ToBua x={-14} y={0} s={0.9} rach={18} to /></g>
        <Oi k={0.45} /></g>}
      {/* 27b · cận bà Mến nói */}
      {has("menGan") && <g><g transform="translate(-700 -1200) scale(2.2)"><Trong /></g>
        <Roi who="baMen" x={540} y={2500} s={4.4} e="sad" mieng="neutral" o={noi} nhin={-2} />
        <Oi k={0.45} /></g>}
    </g>
  );
};
/** ảnh xe tải trong màn hình điện thoại (nhỏ) */
const AnhXeNho: React.FC = () => <g><rect x={-66} y={-128} width={132} height={256} fill="#0E1420" /><rect x={-60} y={-30} width={120} height={60} fill="#2E3A4A" stroke="#000" strokeWidth={2} /><rect x={-60} y={-60} width={120} height={32} fill="#1E4A5A" /><Chu x={0} y={-2} s={10} c="#F4F4EE" a="middle" b={900} w={100}>THU MUA LỢN</Chu><Chu x={0} y={16} s={10} c="#F4F4EE" a="middle" b={800} w={84}>{SO}</Chu><circle cx={-36} cy={36} r={12} fill="#111" /><circle cx={36} cy={36} r={12} fill="#111" /></g>;

export const DEN_BG: Record<string, BgTap> = {
  buaChuongDen: {
    label: "Đền làng cổ (dựng, đồng bằng Bắc Bộ): NGOÀI ba gian mái ngói rêu, tường vàng loang, cây đa, sân gạch, dây bóng điện đêm rằm; TRONG gỗ lim sẫm, khám đỏ rèm vàng (không tượng), đôi hạc, chiếu cói viền xanh; giá Quan Đệ Tứ áo vàng khăn xếp vàng; người vẽ sẵn",
    variants: { bia: "bìa: sau lưng giá Quan xé bùa, ngoài cửa cả sân quay nhìn người cạnh bao vôi", mo: "như bìa, hai nửa bùa rơi", dem: "đêm canh hầu nhìn từ cổng", le: "chiều rằm, người bưng mâm, bàn có mâm bùa to", mam: "thầy bán bùa đứng cạnh mâm bùa to",
      hien: "hiên đền: bà Mến ngồi cùng cụ từ", cuoi: "cuối sân: anh thú y xếp bao vôi, người tránh", quay: "cả sân quay nhìn, anh thú y (lưng) đi lên", trum: "người hầu trùm khăn đỏ trước ban", khai: "khai khăn: áo vàng hiện ra, thầy ngồi chứng với mâm bùa",
      ngoi: "giá Quan ngồi im rồi xé đôi tờ bùa", goi: "cận giá Quan nói, hai nửa bùa trên chiếu", quy: "anh thú y quỳ trước chiếu, giá Quan nói", vai: "giá Quan vái, thăng", dung: "anh thú y đứng giơ bùa và điện thoại, nói",
      san: "sau lưng anh thú y: cả sân sững sờ", lat: "cả sân lật bùa", nhan: "người đàn bà lật bùa, nói", lung: "cận thầy bán bùa gắt", men: "bà Mến đặt hai nửa bùa vào tay thầy, nói", menGan: "cận bà Mến nói", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <DenBg variant={v} />,
  },
};
