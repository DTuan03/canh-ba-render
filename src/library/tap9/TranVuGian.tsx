import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { ChauDot, Chieu, Chu, DenTuyp, DongHo, KiemCam, KiemRan, MaiTon, MamLe, Nen, Oi, PhongBiTien, Quang, R, r01, RuaGo, useHas } from "./TranVuChung";
import { KH, L, len, Roi, useCum, useMocCuoi, useNoi, vach, type P2 } from "./TranVuNguoi";

/* GIAN GIỮA NHÀ KHUYÊN (nhà cấp bốn mái tôn xanh xám, tường vôi xanh nhạt, ban thờ gia tiên treo vách có ảnh bà ngoại, cửa ra hiên bên phải).
 * Đêm trấn: đèn tuýp lạnh, nến trên mâm ấm; chiếu hoa viền xanh trải giữa, rùa gỗ, mâm lễ, cô Doan ngồi chiếu đầu bên phải mâm.
 * Bảng màu: xanh xám lạnh (tường, tôn) đối vàng đồng chóe của kiếm và lửa nến; khác điện đỏ led của thầy Sâm. */
const ease = (t: number) => t * t;
/** góc kiếm đổ: từ 0 (dựng) tới -88 (nằm, mũi... chuôi đổ sang phải) trong d khung bắt đầu ở a, nảy nhẹ khi chạm */
export const goDo = (f: number, a: number, d = 12, cuoi = -86) => { if (f < a) return 0; const t = Math.min(1, (f - a) / d); const g = cuoi * ease(t); return t < 1 ? g : cuoi + Math.max(0, Math.sin(((f - a - d) / 6) * Math.PI)) * 6 * Math.exp(-(f - a - d) / 8); };
/** tia lóe khi kiếm chạm đất: gốc = chỗ chạm */
export const Loe: React.FC<{ x: number; y: number; a: number; s?: number }> = ({ x, y, a, s = 1 }) => {
  const f = useCurrentFrame(), t = (f - a) / 10;
  if (t < 0 || t > 1) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - t}><Quang x={0} y={0} r={120 + t * 80} k={0.9} c="#FFE8A0" />{vach(8).map((_, i) => <path key={i} d={`M0 0 l${Math.cos(i * 0.8) * (30 + t * 70)} ${Math.sin(i * 0.8) * (20 + t * 50)}`} stroke="#FFF4C0" strokeWidth={5} strokeLinecap="round" />)}</g>;
};

/* ---------- gian nhà nhìn thẳng vào ban thờ ---------- */
const AnhBa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-62} y={-80} width={124} height={160} fill="#6A3A1E" stroke={L} strokeWidth={6} /><rect x={-50} y={-68} width={100} height={136} fill="#D8D2C2" />
    <path d="M-36 68 Q-34 20 0 16 Q34 20 36 68Z" fill="#4A4246" /><circle cy={-12} r={26} fill="#C8BCA8" stroke="#5A5048" strokeWidth={2} /><path d="M-26 -20 Q-24 -44 0 -44 Q24 -44 26 -20 Q14 -34 0 -32 Q-14 -34 -26 -20Z" fill="#E4E0DA" stroke="#5A5048" strokeWidth={2} /><path d="M-10 -12 h6 m8 0 h6 M-8 4 Q0 8 8 4" stroke="#5A5048" strokeWidth={2} fill="none" /></g>
);
const BanTho: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <AnhBa x={x} y={y - 150} s={0.95} />
    <rect x={x - 230} y={y} width={460} height={34} fill="#7A3A1E" stroke={L} strokeWidth={6} /><path d={`M${x - 200} ${y + 34} L${x - 170} ${y + 110} M${x + 200} ${y + 34} L${x + 170} ${y + 110}`} stroke="#5A2A14" strokeWidth={16} />
    <path d={`M${x - 220} ${y + 34} H${x + 220} V${y + 96} Q${x} ${y + 120} ${x - 220} ${y + 96}Z`} fill="#B8242A" stroke={L} strokeWidth={5} />{vach(16).map((_, i) => <path key={i} d={`M${x - 210 + i * 28} ${y + 98 + Math.sin(i) * 4} v16`} stroke="#F2C23C" strokeWidth={4} />)}
    <g transform={`translate(${x} ${y})`}><path d="M-46 0 Q-50 -54 0 -56 Q50 -54 46 0Z" fill="#C8962E" stroke={L} strokeWidth={5} /><ellipse cy={-56} rx={46} ry={10} fill="#8A6A3A" stroke={L} strokeWidth={4} />{[-12, 0, 12].map((c, i) => <g key={c}><path d={`M${c} -56 V-120`} stroke="#B8282A" strokeWidth={4} /><circle cx={c} cy={-121} r={4} fill="#FF9A3A" /><path d={`M${c} -126 q${Math.sin(f / 15 + i) * 14} -40 ${Math.sin(f / 20 + i) * 6} -90`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>
    {[-150, 150].map((c) => <g key={c} transform={`translate(${x + c} ${y})`}><Quang x={0} y={-40} r={110} k={0.6} c="#FF6A4A" /><path d="M-18 0 H18 L14 -12 H-14Z" fill="#C8962E" stroke={L} strokeWidth={4} /><path d="M-16 -12 Q-22 -50 0 -62 Q22 -50 16 -12Z" fill="#E8302A" stroke={L} strokeWidth={4} /></g>)}
    <g transform={`translate(${x + 210} ${y})`}><path d="M-20 0 L-14 -60 H14 L20 0Z" fill="#4A6A9A" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <circle key={i} cx={-24 + i * 12} cy={-74 - (i % 2) * 12} r={12} fill="#F2D23A" stroke={L} strokeWidth={3} />)}</g>
    <g transform={`translate(${x - 210} ${y})`}><ellipse cy={-6} rx={40} ry={10} fill="#D8A84A" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <circle key={i} cx={-22 + i * 14} cy={-24 - (i % 2) * 8} r={14} fill={["#E8A020", "#5AA040", "#E8C030", "#D84A2A"][i]} stroke={L} strokeWidth={3} />)}</g>
  </g>;
};
const QuatCay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 V-300" stroke={L} strokeWidth={14} /><path d="M0 0 V-300" stroke="#E8E4DA" strokeWidth={8} /><ellipse cy={0} rx={70} ry={14} fill="#E8E4DA" stroke={L} strokeWidth={5} /><circle cy={-370} r={86} fill="#DDE4EA" stroke={L} strokeWidth={6} opacity={0.9} /><g transform={`translate(0 -370) rotate(${f * 40})`}>{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-38} rx={20} ry={36} fill="#7AB4D8" transform={`rotate(${a})`} opacity={0.75} />)}</g><circle cy={-370} r={14} fill="#4A8AC0" stroke={L} strokeWidth={3} />{vach(6).map((_, i) => <path key={i} d={`M0 -370 L${Math.cos(i) * 84} ${-370 + Math.sin(i) * 84}`} stroke="#9AA8B4" strokeWidth={2} />)}</g>; };
const TuGo: React.FC<{ x: number; y: number; mo?: boolean }> = ({ x, y, mo }) => (
  <g strokeLinejoin="round"><rect x={x - 170} y={y - 620} width={340} height={620} fill="#6A3E22" stroke={L} strokeWidth={7} /><rect x={x - 150} y={y - 600} width={300} height={260} fill="#5A321A" stroke={L} strokeWidth={4} /><rect x={x - 150} y={y - 320} width={300} height={300} fill="#5A321A" stroke={L} strokeWidth={4} />
    {mo ? <g><rect x={x - 146} y={y - 316} width={292} height={292} fill="#2A1A12" /><rect x={x - 130} y={y - 190} width={260} height={60} fill="#C8B898" stroke={L} strokeWidth={3} /><rect x={x - 120} y={y - 280} width={120} height={80} fill="#8A6A9A" stroke={L} strokeWidth={3} /><path d={`M${x + 150} ${y - 320} L${x + 260} ${y - 300} V${y - 40} L${x + 150} ${y - 20}Z`} fill="#7A4A2A" stroke={L} strokeWidth={5} /></g> : <circle cx={x + 120} cy={y - 170} r={8} fill="#C8A040" />}
    <circle cx={x + 120} cy={y - 470} r={8} fill="#C8A040" /></g>
);
type PhongP = { gio?: "dem" | "toi"; hang?: number; chieu?: boolean; thung?: P2[]; tu?: boolean; tuMo?: boolean };
/** gian nhìn thẳng ban thờ. gio "dem": đêm trấn (tuýp sáng + nến) · "toi": chập tối thường ngày. hang: số người đứng kín cửa ra hiên */
export const Phong: React.FC<PhongP> = ({ gio = "dem", hang = 0, chieu = true, thung = [], tu, tuMo }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#0E1218", "#1A2028", "#242A32"]} y={1200} />
      <MaiTon y0={330} toi thung={thung} />
      <path d="M-800 330 H1900 V1210 H-800Z" fill={gio === "dem" ? "#7E9C96" : "#8AA8A0"} stroke={L} strokeWidth={8} />
      {vach(7).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={420 + r01(i, 3) * 700} rx={60 + r01(i, 4) * 90} ry={20 + r01(i, 5) * 40} fill="#5E7A74" opacity={0.3} />)}
      <path d="M-800 1150 H1900 V1210 H-800Z" fill="#5E7A74" />
      {/* cửa sổ song sắt trái */}<g><rect x={20} y={520} width={210} height={380} fill="#16202E" stroke={L} strokeWidth={8} /><circle cx={160} cy={600} r={22} fill="#E8ECF4" opacity={0.7} />{vach(6).map((_, i) => <path key={i} d={`M${50 + i * 32} 524 V896`} stroke="#3A4450" strokeWidth={8} />)}<rect x={10} y={510} width={230} height={400} fill="none" stroke="#5A3A22" strokeWidth={14} /></g>
      {/* lịch tờ, đồng hồ */}<g transform="translate(300 450)"><R x={-55} y={0} w={110} h={120} f="#F6F2E6" k={4} /><rect x={-55} y={0} width={110} height={34} fill="#C8282E" /><Chu x={0} y={98} s={52} c="#C8282E" a="middle" b={800}>14</Chu></g><DongHo x={770} y={430} s={0.55} h={9} m={40} />
      <BanTho x={540} y={760} />
      {/* cửa ra hiên phải, mở: ngoài tối, người đứng kín */}<g><rect x={830} y={430} width={250} height={780} fill="#0C1420" stroke={L} strokeWidth={8} /><path d="M830 430 L790 450 V1230 L830 1210Z" fill="#4E6A8A" stroke={L} strokeWidth={6} />
        {vach(Math.min(hang, 5)).map((_, i) => <Roi key={i} who={KH[i % 8]} x={870 + i * 48} y={1230 - (i % 2) * 14} s={1.08 - (i % 2) * 0.1} e={i % 3 ? "neutral" : "sad"} mieng="neutral" nhin={-5} them={{ shirt: ["#3E5A7A", "#6A5A3A", "#5A3A4A", "#3E6A4A", "#7A6A5A"][i] }} />)}</g>
      <QuatCay x={720} y={1200} s={0.7} />
      <g transform="translate(110 1200)"><path d="M-50 0 L-40 -200 H40 L50 0Z" fill="#3E7AB8" stroke={L} strokeWidth={5} /><path d="M-44 -60 H44 M-42 -120 H42" stroke="#2A5A8A" strokeWidth={4} /><g transform="translate(110 0)"><rect x={-22} y={-150} width={44} height={150} rx={12} fill="#D8443A" stroke={L} strokeWidth={4} /><rect x={-14} y={-168} width={28} height={20} fill="#3A3A40" /></g></g>
      {tu && <TuGo x={230} y={1210} mo={tuMo} />}
      {/* nền gạch hoa xi măng */}<path d="M-800 1210 H1900 V2300 H-800Z" fill="#8E8270" />{vach(12).map((_, i) => <path key={i} d={`M${-800 + i * 220} 2300 L${200 + i * 70} 1210`} stroke="#766A5A" strokeWidth={4} />)}{[1290, 1400, 1540, 1720, 1940].map((y) => <path key={y} d={`M-800 ${y} H1900`} stroke="#766A5A" strokeWidth={4} />)}
      {chieu && <Chieu q={[[150, 1260], [930, 1260], [1080, 1960], [0, 1960]]} n={14} v="#2E7A5A" c="#E2D2A0" />}
      {gio === "dem" ? <DenTuyp x={540} y={360} k={0.42} /> : <DenTuyp x={540} y={360} k={0.5} />}
      {gio === "dem" && <Quang x={540} y={1500} r={600} k={0.25 + 0.04 * Math.sin(f / 5)} c="#FFB060" />}
    </g>
  );
};
/** người ngồi kín hai bên chiếu (dân xóm, nhìn vào giữa): lớp xa */
const NgoiQuanh: React.FC<{ y?: number; it?: boolean }> = ({ y = 1300, it }) => (
  <g>{(it ? [[60, 1.1], [990, 1.05]] : [[40, 1.1], [150, 1.05], [930, 1.05], [1040, 1.1]]).map(([x, s], i) => <Roi key={i} who={KH[(i + 3) % 8]} x={x} y={y + i * 6} s={s} quy e="neutral" mieng="neutral" nhin={x < 540 ? 5 : -5} />)}</g>
);

/* ---------- gian nhìn ra cửa (hiên kín người) ---------- */
const HUONG_CUA: [string, number, number, number][] = [["k1", 160, 1380, 1.5], ["k3", 300, 1360, 1.45], ["k6", 450, 1350, 1.5], ["k2", 600, 1360, 1.45], ["k8", 740, 1370, 1.5], ["k4", 890, 1385, 1.45], ["k7", 230, 1300, 1.2], ["k5", 520, 1290, 1.2], ["k1", 820, 1300, 1.2]];
export const CuaHien: React.FC<{ nguoi?: number; chieu?: boolean }> = ({ nguoi = 9, chieu = true }) => (
  <g>
    <Nen c={["#0A0E1A", "#141C2E", "#1E2638"]} y={1400} />
    <MaiTon y0={260} toi />
    <path d="M-800 260 H1900 V1400 H-800Z" fill="#7A9690" stroke={L} strokeWidth={8} />
    {/* khung cửa đôi to giữa, ngoài là hiên tối, sân, cây nhãn đen */}<rect x={120} y={380} width={840} height={1020} fill="#0E1626" stroke={L} strokeWidth={10} /><path d="M120 380 L40 420 V1440 L120 1400Z M960 380 L1040 420 V1440 L960 1400Z" fill="#4E6A8A" stroke={L} strokeWidth={6} />
    <g opacity={0.8}>{vach(6).map((_, i) => <circle key={i} cx={200 + i * 140} cy={520 + (i % 2) * 40} r={110} fill="#14202A" />)}</g><rect x={120} y={1180} width={840} height={30} fill="#3A4454" />
    <Quang x={540} y={900} r={520} k={0.25} c="#C8DCFF" />
    {HUONG_CUA.slice(0, nguoi).sort((a, b) => a[2] - b[2]).map(([w, x, y, s], i) => <Roi key={i} who={w} x={x} y={y} s={s} e={i % 3 ? "neutral" : "sad"} mieng="neutral" nhin={x < 540 ? 3 : -3} them={i % 2 ? undefined : { shirt: ["#3E5A7A", "#6A5A3A", "#5A3A4A", "#3E6A4A", "#7A6A5A"][i % 5] }} />)}
    <path d="M-800 1400 H1900 V2300 H-800Z" fill="#8E8270" />{[1480, 1600, 1760, 1960].map((y) => <path key={y} d={`M-800 ${y} H1900`} stroke="#766A5A" strokeWidth={4} />)}
    {chieu && <Chieu q={[[60, 1560], [1020, 1560], [1200, 2100], [-120, 2100]]} n={14} v="#2E7A5A" c="#E2D2A0" />}
    <DenTuyp x={540} y={300} k={0.35} />
  </g>
);

/* ---------- thầy Sâm và kiếm ở giữa chiếu ---------- */
/** thầy xõa tóc đứng dáng tượng: tay phải (bên phải khung) đặt trên núm kiếm, tay trái bắt ấn trước ngực */
const ThayDang: React.FC<{ x: number; y: number; s: number; ng?: number; o?: number; e?: "neutral" | "determined" | "happy"; buong?: boolean }> = ({ x, y, s, ng = 0, o, e = "determined", buong }) => {
  const kx = x + 92 * s, kt = y + 2 * s, ks = 0.23 * s, tipY = kt - 126 * 0.36 * s, rad = (ng * Math.PI) / 180;
  const top: P2 = [kx + Math.sin(rad) * 640 * ks, tipY - Math.cos(rad) * 640 * ks];
  return <g>
    <RuaGo x={kx} y={kt} s={0.36 * s} />
    <Roi who="samXoa" x={x} y={y} s={s} e={e} mieng={e === "happy" ? "happy" : "neutral"} o={o} nhin={2} khongT khongP />
    <KiemRan x={kx} y={tipY} s={ks} r={ng} bong={0.5} />
    <Roi who="samXoa" x={x} y={y} s={s} chiTay t={[x - 30 * s, y - 196 * s]} p={buong ? [x + 52 * s, y - 128 * s] : top} gp={1} />
    {/* ấn tay trái: hai ngón dựng */}<g transform={`translate(${x - 30 * s} ${y - 196 * s}) scale(${s / 2})`}><path d="M-6 -8 V-34 M8 -6 V-26" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M-6 -8 V-34 M8 -6 V-26" stroke="#C89470" strokeWidth={5} strokeLinecap="round" /></g>
  </g>;
};
/** chỗ chuôi kiếm chạm đất khi đổ sang phải hết cỡ, cho tia lóe */
const cham = (x: number, s: number): P2 => [x + 92 * s + 640 * 0.23 * s, 0];

const Gian: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Gian", variant);
  const cumDo = useCum("Gian", variant), moc = useMocCuoi("Gian", variant, 70);
  return (
    <g>
      {/* BÌA (khung 0): thầy Sâm xõa tóc, áo đen, chân trần chống kiếm đồng rắn quấn lên lưng rùa gỗ; nhà chật người; chữ bìa nằm nửa dưới */}
      {has("bia") && <g><Phong hang={5} /><NgoiQuanh y={1180} it /><g transform="translate(0 -260)"><ThayDang x={430} y={1420} s={2.2} ng={-6} e="determined" /></g><Oi k={0.5} /></g>}
      {/* 1 · thầy nói giọng hạ trầm, kiếm nghiêng rồi đổ xuống chiếu ở cụm cuối "Nhà này… có tà." */}
      {has("tran") && (() => { const g = -4 + goDo(f, moc + 4, 14, 84); return <g><Phong hang={5} /><NgoiQuanh y={1200} it /><ThayDang x={360} y={1560} s={2.6} ng={g} o={noi} buong={f > moc + 4} /><Loe x={cham(360, 2.6)[0]} y={1500} a={moc + 18} /><Oi k={0.5} /></g>; })()}
      {/* 2c · đêm trấn nhìn xa: nhà kín người, kiếm đổ giữa chiếu */}
      {has("doXa") && (() => { const g = goDo(f, 90, 12, 84); return <g><Phong hang={5} /><NgoiQuanh y={1290} /><g transform="translate(270 470) scale(0.5)"><ThayDang x={500} y={1500} s={2.2} ng={g} buong={f > 90} /></g><MamLe x={700} y={1250} s={0.45} /><Roi who="doan" x={860} y={1330} s={1.15} quy flip e="neutral" mieng="neutral" nhin={-5} /><Roi who="baMen" x={250} y={1420} s={1.3} quy e="neutral" mieng="neutral" nhin={6} /><Roi who="toi" x={150} y={1370} s={1.3} e="neutral" mieng="neutral" nhin={6} />
        {[["k2", 120, 1900, 2.1], ["k7", 430, 1960, 2.2], ["k4", 760, 1930, 2.1], ["k5", 980, 1900, 2.0]].map(([w, x, y, s], i) => <Roi key={i} who={w as string} x={x as number} y={y as number} s={s as number} quy lung />)}<Oi k={0.5} /></g>; })()}
      {/* 2d · bà Mến ngồi góc chiếu, nhìn ra giữa, tay đặt gối; tôi đứng sau */}
      {has("menNgoi") && <g><g transform="translate(-380 -700) scale(1.7)"><Phong hang={3} /></g><Roi who="toi" x={250} y={1660} s={2.6} e="neutral" mieng="neutral" nhin={6} /><Roi who="baMen" x={560} y={1900} s={3.2} quy e="neutral" mieng="neutral" nhin={7} t={[470, 1700]} p={[650, 1700]} /><Oi k={0.45} /></g>}
      {/* 9 · chập tối thường ngày: mẹ mở tủ lấy phong bì bố gửi, đếm tiền; mái tôn thủng, chậu hứng nước dột */}
      {has("tu") && <g><Phong gio="toi" chieu={false} tu tuMo thung={[[720, 210], [900, 120]]} /><ChauDot x={760} y={1420} s={0.9} tu={1250} /><Roi who="me" x={440} y={1640} s={2.0} e="sad" mat="xuong" mieng="sad" nhin={-4} t={[400, 1280]} p={[520, 1290]} /><PhongBiTien x={460} y={1300} s={0.5} r={-6} /><Roi who="me" x={440} y={1640} s={2.0} chiTay t={[400, 1280]} p={[520, 1290]} /><Oi k={0.35} /></g>}
      {/* 9c · Khuyên nói với mẹ (mẹ quay lưng trái, ôm phong bì) */}
      {has("khuyen") && <g><g transform="translate(-200 -500) scale(1.5)"><Phong gio="toi" chieu={false} tu tuMo thung={[[720, 210]]} /></g><Roi who="me" x={180} y={2000} s={2.8} lung /><Roi who="khuyen" x={680} y={2140} s={3.6} e="sad" mieng="sad" o={noi} nhin={-6} t={[600, 1640]} p={[760, 1640]} /><Oi k={0.35} /></g>}
      {/* 9d · mẹ gắt rồi dịu, tay giữ phong bì (Khuyên quay lưng phải) */}
      {has("me") && <g><g transform="translate(-200 -500) scale(1.5)"><Phong gio="toi" chieu={false} tu tuMo thung={[[720, 210]]} /></g><Roi who="khuyen" x={930} y={2000} s={2.8} lung /><Roi who="me" x={430} y={2140} s={3.6} e="angry" mieng="sad" o={noi} nhin={6} t={[370, 1660]} p={[500, 1660]} /><PhongBiTien x={440} y={1680} s={0.55} r={4} tien={false} /><Roi who="me" x={430} y={2140} s={3.6} chiTay t={[370, 1660]} p={[500, 1660]} /><Oi k={0.35} /></g>}
      {/* 16 · tối mười bốn: thầy Sâm (khăn xếp, áo the) quỳ bày rùa gỗ, mâm lễ; bà Mến ngồi góc chiếu, tôi đứng sau; hàng xóm kín cửa */}
      {has("trai") && <g><Phong hang={5} /><NgoiQuanh y={1290} /><MamLe x={680} y={1470} s={0.6} /><RuaGo x={len(f, 0, 40, 520, 470)} y={1520} s={0.6} /><Roi who="sam" x={420} y={1620} s={1.8} quy e="neutral" mat="xuong" mieng="neutral" t={[440, 1480]} p={[len(f, 0, 40, 560, 510), 1470]} /><Roi who="baMen" x={150} y={1760} s={1.8} quy e="neutral" mieng="neutral" nhin={6} /><Roi who="toi" x={40} y={1640} s={1.9} e="neutral" mieng="neutral" nhin={6} /><Oi k={0.5} /></g>}
      {/* 16b · nhìn ra cửa: hiên kín người xem, nhiều người cầm kiếm nhà mình theo */}
      {has("hien") && <g><CuaHien /><Oi k={0.45} /></g>}
      {/* 17 · cô Doan bước vào, ngồi xuống chiếu đầu ngay trước mâm lễ; người khẽ bảo nhau */}
      {has("doan") && <g><Phong hang={5} /><MamLe x={600} y={1470} s={0.62} /><RuaGo x={360} y={1500} s={0.6} /><Roi who="k3" x={950} y={1420} s={1.6} quy e="neutral" mieng="neutral" nhin={-6} t={[870, 1150]} /><Roi who="k2" x={1060} y={1440} s={1.6} quy e="neutral" mieng="neutral" nhin={-7} /><Roi who="doan" x={len(f, 0, 30, 1000, 820)} y={len(f, 0, 30, 1460, 1640)} s={1.9} quy={f > 26} flip e="neutral" mieng="neutral" nhin={-5} /><Roi who="baMen" x={150} y={1760} s={1.8} quy e="neutral" mieng="neutral" nhin={6} /><Oi k={0.5} /></g>}
      {/* 17b · cô Doan ngồi chiếu đầu, kính lóa đèn; sau lưng người thì thào */}
      {has("chung") && <g><g transform="translate(-480 -620) scale(1.6)"><Phong hang={4} /></g><MamLe x={300} y={1840} s={0.9} /><Roi who="k5" x={900} y={1500} s={2.0} quy e="neutral" mieng="neutral" nhin={-5} t={[820, 1150]} /><Roi who="k4" x={1060} y={1530} s={2.0} quy e="sad" mieng="neutral" nhin={-6} /><Roi who="doan" x={680} y={1920} s={3.0} quy flip e="neutral" mieng="neutral" nhin={-6} /><Quang x={640} y={1270} r={60} k={0.7} c="#E8F4FF" /><Oi k={0.5} /></g>}
      {/* 18 · thầy trùm khăn đỏ ngồi giữa chiếu, cung văn gõ phách; nửa sau cảnh: giật khăn, xõa tóc, áo đen, chân trần */}
      {has("trum") && (() => { const a = 95, xong = f > a; return <g><Phong hang={5} /><NgoiQuanh y={1290} /><RuaGo x={720} y={1520} s={0.6} /><Roi who="cv" x={170} y={1700} s={1.8} quy e="neutral" mieng="neutral" nhin={6} t={[220 + Math.max(0, Math.sin(f / 4)) * 16, 1520]} p={[290, 1510]} /><g transform="translate(250 1500)"><rect x={-40} y={-10} width={80} height={20} rx={4} fill="#7A4A2A" stroke={L} strokeWidth={4} /></g>
        {!xong ? <g><Roi who="samKhan" x={500} y={1620} s={2.1} quy e="neutral" mieng="neutral" t={[440, 1420]} p={[560, 1420]} /><path d="M378 1060 Q500 980 622 1060 L660 1300 Q500 1340 340 1300Z" fill="#C8242A" stroke={L} strokeWidth={6} /><path d="M400 1090 Q500 1040 600 1090" stroke="#F2C23C" strokeWidth={5} fill="none" /><path d="M350 1290 Q500 1320 650 1290" stroke="#F2C23C" strokeWidth={6} fill="none" /></g>
          : <g><Roi who="samXoa" x={500} y={1660} s={2.1} e="determined" mieng="neutral" nhin={2} t={[400, 1300]} p={[600, 1290]} /><path d={`M${600 + (f - a) * 30} ${1100 - (f - a) * 14} q60 -40 120 10 q-50 60 -120 -10Z`} fill="#C8242A" stroke={L} strokeWidth={5} opacity={Math.max(0, 1 - (f - a) / 20)} /></g>}<Oi k={0.5} /></g>; })()}
      {/* 18b · thầy đứng đúng dáng pho tượng: tay đặt núm kiếm chống trên lưng rùa, tay kia bắt ấn; người xem nhận ra là người đóng (áo đen trơn, tóc người thật) */}
      {has("dang") && <g><g transform="translate(-270 -480) scale(1.5)"><Phong hang={4} /></g><ThayDang x={420} y={1980} s={3.3} ng={0} /><Oi k={0.45} /></g>}
      {/* 19 · chống kiếm lên lưng rùa: đổ; dựng lại, lại đổ */}
      {has("do") && (() => { const m1 = cumDo[1]?.from ?? 45, m2 = cumDo[2]?.from ?? 85, m3 = m2 + 34, g = f < m2 ? goDo(f, m1, 10, 84) : goDo(f, m3, 10, 84), cam = f < m1 || (f >= m2 && f < m3), rad = (g * Math.PI) / 180; return <g><g transform="translate(-160 -330) scale(1.3)"><Phong hang={4} /></g><Roi who="doan" x={990} y={1680} s={2.0} quy flip e="neutral" mieng="neutral" nhin={-6} /><MamLe x={760} y={1600} s={0.7} />
        <RuaGo x={520} y={1640} s={0.75} /><KiemRan x={520} y={1640 - 95} s={0.5} r={g} bong={0.4} /><Roi who="samXoa" x={330} y={1660} s={2.2} e="determined" mieng="neutral" nhin={4} t={[280, 1220]} p={cam ? [520 + Math.sin(rad) * 320, 1545 - Math.cos(rad) * 320] : [420, 1400]} /><Loe x={860} y={1540} a={m1 + 10} s={0.7} /><Loe x={860} y={1540} a={m3 + 10} s={0.7} /><Oi k={0.5} /></g>; })()}
      {/* 19b · lần thứ ba: kiếm đổ, trượt dài trên chiếu qua mâm lễ, mũi dừng trước gối cô Doan */}
      {has("truot") && (() => { const a = 24, g = goDo(f, a, 10, -90), dx = f < a + 10 ? 0 : interpolate(f, [a + 10, a + 64], [0, 680], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - (1 - t) * (1 - t) }); return <g><g transform="translate(-100 -560) scale(1.25)"><Phong hang={3} chieu={false} /></g><Chieu q={[[-60, 1150], [1140, 1150], [1300, 2100], [-220, 2100]]} n={16} v="#2E7A5A" c="#E2D2A0" />
        <Roi who="doan" x={960} y={1660} s={2.2} quy flip e="neutral" mieng="neutral" nhin={-7} /><RuaGo x={150} y={1520} s={0.7} /><MamLe x={560} y={1500} s={0.75} /><KiemRan x={160 + dx} y={1432 + Math.max(0, Math.min(1, (f - a) / 10)) * 60} s={0.6} r={g} bong={0.5} /><Oi k={0.5} /></g>; })()}
      {/* 19c · cô Doan rụt chân lại; mũi kiếm ngay trước gối; cả nhà im phắc */}
      {has("rut") && <g><g transform="translate(-600 -700) scale(1.7)"><Phong hang={3} /></g><Roi who="k2" x={180} y={1500} s={2.0} quy e="surprised" mat="to" mieng="neutral" nhin={6} /><Roi who="k6" x={330} y={1470} s={1.9} quy e="surprised" mat="to" mieng="neutral" nhin={5} /><Roi who="doan" x={len(f, 10, 24, 760, 810)} y={1700} s={2.6} quy flip e="surprised" mat="to" mieng="neutral" nhin={-4} /><KiemRan x={640} y={1650} s={0.8} r={-90} bong={0.4} /><Oi k={0.55} /></g>}
      {/* 20 · thầy nhặt kiếm lên, cười, giọng hạ trầm */}
      {has("nhat") && <g><g transform="translate(-300 -500) scale(1.5)"><Phong hang={4} /></g><Roi who="samXoa" x={520} y={2060} s={3.4} e="happy" mieng="happy" o={noi} nhin={3} t={[380, 1500]} p={[700, 1420]} /><KiemCam hx={700} hy={1420} s={0.75} r={125} bong={0.6} /><Roi who="samXoa" x={520} y={2060} s={3.4} chiTay t={[380, 1500]} p={[700, 1420]} /><Oi k={0.45} /></g>}
      {/* 20b · cận thầy đọc chậm số tài khoản, chìa bàn tay */}
      {has("so") && <g><g transform="translate(-540 -900) scale(2)"><Phong hang={3} /></g><Roi who="samXoa" x={480} y={2450} s={4.6} e="neutral" mieng="neutral" o={noi} nhin={6} t={[220, 1900]} p={[820, 1640]} /><Oi k={0.45} /></g>}
      {/* 21 · Khuyên ngồi cầm điện thoại gõ theo (màn sáng hắt lên mặt) */}
      {has("go") && <g><g transform="translate(-300 -560) scale(1.5)"><Phong hang={3} /></g><Roi who="khuyen" x={560} y={2050} s={3.4} quy e="neutral" mat="xuong" mieng="neutral" nhin={2} t={[480, 1600]} p={[620, 1600]} /><g transform="translate(550 1580) rotate(8)"><rect x={-44} y={-80} width={88} height={160} rx={12} fill="#16181E" stroke={L} strokeWidth={5} /><rect x={-36} y={-70} width={72} height={140} rx={6} fill="#EEF3F5" /><rect x={-36} y={-70} width={72} height={22} fill="#1E7A8A" /><rect x={-30} y={-38} width={60} height={20} rx={3} fill="#FFF" stroke="#1E7A8A" strokeWidth={2} /></g><Quang x={550} y={1440} r={240} k={0.35} c="#CDE6FF" /><Roi who="khuyen" x={560} y={2050} s={3.4} quy chiTay t={[480, 1600]} p={[620, 1600]} /><Oi k={0.45} /></g>}
      {/* 22 · Khuyên ngẩng lên hỏi cô Doan (cô Doan bên phải, quay nghiêng) */}
      {has("hoi") && <g><g transform="translate(-300 -560) scale(1.5)"><Phong hang={4} /></g><Roi who="doan" x={930} y={1800} s={2.4} quy flip e="neutral" mieng="neutral" nhin={-6} /><Roi who="khuyen" x={420} y={2060} s={3.4} quy e="sad" mieng="sad" o={noi} nhin={8} t={[350, 1620]} p={[470, 1620]} /><g transform="translate(420 1620)"><rect x={-40} y={-74} width={80} height={148} rx={12} fill="#16181E" stroke={L} strokeWidth={5} /></g><Roi who="khuyen" x={420} y={2060} s={3.4} quy chiTay t={[350, 1620]} p={[470, 1620]} /><Oi k={0.45} /></g>}
      {/* 22b · cô Doan xách túi định ra cửa; hàng xóm đứng chật hiên, không ai tránh */}
      {has("ra") && <g><CuaHien nguoi={9} /><Roi who="doan" x={len(f, 0, 60, 620, 560)} y={1760} s={2.6} lung p={[640, 1500]} /><g transform={`translate(${len(f, 0, 60, 690, 630)} 1520)`}><path d="M-50 0 H50 L40 90 H-40Z" fill="#5A2A2A" stroke={L} strokeWidth={5} /><path d="M-30 0 Q0 -50 30 0" stroke={L} strokeWidth={6} fill="none" /></g><Oi k={0.5} /></g>}
      {/* 23 · Khuyên giơ điện thoại lên cho cả nhà xem */}
      {has("gio") && <g><g transform="translate(-200 -500) scale(1.4)"><Phong hang={4} /></g><Roi who="k1" x={150} y={1560} s={2.0} quy e="surprised" mat="to" mieng="neutral" nhin={5} /><Roi who="k7" x={960} y={1560} s={2.0} quy e="surprised" mat="to" mieng="neutral" nhin={-5} /><Roi who="khuyen" x={480} y={2020} s={3.3} e="determined" mieng="neutral" nhin={0} t={[400, 1500]} p={[690, 1050]} gp={1} /><g transform="translate(700 990)"><rect x={-60} y={-110} width={120} height={220} rx={14} fill="#16181E" stroke={L} strokeWidth={6} /><rect x={-50} y={-98} width={100} height={196} rx={6} fill="#FFF" /><rect x={-50} y={-98} width={100} height={20} fill="#F06A2A" /><rect x={-50} y={-78} width={100} height={84} fill="#F4EEE4" /><path d="M-4 0 V-70" stroke="#D8A436" strokeWidth={6} /><rect x={-40} y={20} width={60} height={14} fill="#E8302A" /></g><Quang x={700} y={990} r={200} k={0.4} c="#E8F4FF" /><Oi k={0.45} /></g>}
      {/* 24 · bà Mến chống tay đứng dậy ra giữa chiếu, nhặt kiếm, nói với thầy (thầy đứng bên phải) */}
      {has("menDung") && <g><Phong hang={5} /><NgoiQuanh y={1290} /><Roi who="samXoa" x={860} y={1560} s={2.0} e="sad" mieng="sad" nhin={-6} /><Roi who="baMen" x={430} y={1700} s={2.4} e="determined" mieng="neutral" o={noi} nhin={6} t={[330, 1240]} p={[560, 1250]} /><KiemCam hx={560} hy={1250} s={0.5} r={90} bong={0.3} /><Roi who="baMen" x={430} y={1700} s={2.4} chiTay t={[330, 1240]} p={[560, 1250]} /><Oi k={0.5} /></g>}
      {/* 24b · cận bà Mến, nghiêm mà không gắt */}
      {has("menGan") && <g><g transform="translate(-540 -900) scale(2)"><Phong hang={3} /></g><Roi who="samXoa" x={960} y={2000} s={2.8} lung /><Roi who="baMen" x={420} y={2400} s={4.5} e="determined" mieng="neutral" o={noi} nhin={7} /><Oi k={0.45} /></g>}
      {/* 24c · bà Mến hai tay nâng thanh kiếm nằm ngang, nhìn thầy */}
      {has("menKiem") && <g><g transform="translate(-300 -560) scale(1.5)"><Phong hang={4} /></g><Roi who="baMen" x={460} y={2060} s={3.4} e="determined" mieng="neutral" o={noi} nhin={6} t={[300, 1560]} p={[620, 1560]} /><KiemCam hx={300} hy={1560} s={0.78} r={-90} bong={0.3} /><Roi who="baMen" x={460} y={2060} s={3.4} chiTay t={[300, 1560]} p={[620, 1560]} /><Oi k={0.45} /></g>}
      {/* 25 · thầy Sâm buông tóc, ngồi bệt xuống chiếu, giọng thật */}
      {has("bet") && <g><g transform="translate(-300 -500) scale(1.5)"><Phong hang={4} /></g><Roi who="samXoa" x={540} y={1960} s={3.2} ngoi e="sad" mat="xuong" mieng="sad" o={noi} cui={6} t={[400, 1740]} p={[680, 1740]} /><KiemRan x={1000} y={1640} s={0.6} r={-96} /><Oi k={0.5} /></g>}
      {/* 25b · cô Doan đứng ở cửa, quay lưng; hàng xóm ngoài hiên nhìn cô */}
      {has("lung") && <g><CuaHien nguoi={8} chieu={false} /><Roi who="doan" x={540} y={1900} s={3.0} lung t={[430, 1680]} /><g transform="translate(400 1700)"><path d="M-50 0 H50 L40 90 H-40Z" fill="#5A2A2A" stroke={L} strokeWidth={5} /><path d="M-30 0 Q0 -50 30 0" stroke={L} strokeWidth={6} fill="none" /></g><Oi k={0.5} /></g>}
    </g>
  );
};

export const GIAN_BG: Record<string, BgTap> = {
  tranVuGian: {
    label: "Gian giữa nhà cấp bốn mái tôn ven đồng (tường vôi xanh nhạt, ban thờ gia tiên treo vách có ảnh bà cụ, cửa ra hiên phải, chiếu hoa viền xanh): đêm thầy đóng giá trấn tà, kiếm đồng rắn quấn trên lưng rùa gỗ; người đều vẽ sẵn",
    variants: { bia: "bìa: thầy tóc xõa áo đen chân trần chống kiếm lên lưng rùa", tran: "thầy nói, kiếm đổ ở cụm cuối", doXa: "nhìn xa nhà kín người, kiếm đổ", menNgoi: "bà Mến ngồi góc chiếu", tu: "chập tối, mẹ mở tủ lấy phong bì tiền, chậu hứng dột",
      khuyen: "cận cô gái nói với mẹ", me: "cận người mẹ gắt", trai: "thầy khăn xếp bày rùa gỗ, mâm lễ", hien: "nhìn ra cửa, hiên kín người", doan: "bà thầy bói vào ngồi chiếu đầu", chung: "cận bà thầy bói ngồi trước mâm",
      trum: "thầy trùm khăn đỏ rồi giật khăn xõa tóc", dang: "thầy đứng dáng tượng, tay đặt núm kiếm, tay bắt ấn", do: "kiếm đổ hai lần", truot: "kiếm đổ trượt dài qua mâm, mũi dừng trước gối người ngồi chiếu đầu", rut: "người ngồi chiếu đầu rụt chân, mũi kiếm trước gối",
      nhat: "thầy nhặt kiếm cười", so: "cận thầy đọc số", go: "cô gái gõ điện thoại", hoi: "cô gái ngẩng lên hỏi", ra: "bà thầy bói xách túi ra cửa, hàng xóm chắn", gio: "cô gái giơ điện thoại", menDung: "bà Mến cầm kiếm nói với thầy", menGan: "cận bà Mến", menKiem: "bà Mến nâng kiếm ngang",
      bet: "thầy ngồi bệt buông tóc", lung: "bà thầy bói đứng cửa quay lưng", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Gian variant={v} />,
  },
};
