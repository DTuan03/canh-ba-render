import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Bg, Dem, DenDau, Glow } from "./Scenery12";

/* Bối cảnh series "Cái hòm khóa trong buồng" (Thư gửi Canh Ba số 1, Thái Bình 1995–1996).
 * Luật hình docs/DINH-HUONG-KENH.md mục 02: ba lớp (vách vôi + cửa sổ chấn song · giường mắc màn, hòm gỗ · đồ gần),
 * đồ vật đúng thời (giường gỗ, màn tuyn, chăn hoa đỏ, giấy hồng điều, đồng hồ quả lắc, đèn dầu, phích, hòm gỗ lim khóa đồng),
 * ánh sáng có nguồn (cửa sổ ban ngày · đèn dầu · trăng qua song cửa). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GO = "#6A3A22"; // gỗ lim sẫm
const GO2 = "#7E4A2C";
const DONG = "#C89A3A"; // đồng

/** Ba tiếng gõ "cộc… cộc… cộc" (giống sfx goCoc: 0,05 · 1,0 · 1,95 giây) → độ nảy 0..1 để rung đồ vật. */
const useKnock = (on: boolean) => {
  const f = useCurrentFrame();
  if (!on) return 0;
  const t = (f % 150) / 30; // lặp mỗi 5 giây
  return [0.05, 1.0, 1.95].reduce((m, s0) => Math.max(m, t >= s0 ? Math.exp(-(t - s0) * 14) : 0), 0);
};

/* ---------- Cái hòm gỗ lim, khóa đồng ---------- lift 0..1: nắp hé · knock: rung khi gõ */
export const HomGo: React.FC<{ x: number; y: number; s?: number; lift?: number; knock?: number; dark?: boolean }> = ({ x, y, s = 1, lift = 0, knock = 0, dark }) => {
  const dy = -knock * 4;
  const body = dark ? "#3A2014" : GO;
  const top = dark ? "#4A2A1A" : GO2;
  return (
    <g transform={`translate(${x} ${y + dy}) scale(${s})`}>
      <ellipse cx={150} cy={6} rx={190} ry={22} fill="#000" opacity={0.35} />
      {/* chân hòm */}
      {[8, 262].map((lx) => <rect key={lx} x={lx} y={-14} width={30} height={20} fill="#3A2014" stroke={LINE} strokeWidth={3} />)}
      {/* thân */}
      <rect x={0} y={-230} width={300} height={216} fill={body} stroke={LINE} strokeWidth={5} />
      {/* vân gỗ */}
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M8 ${-210 + i * 28} q70 ${i % 2 ? 8 : -8} 140 0 t144 0`} stroke="#4A2616" strokeWidth={2.5} fill="none" opacity={0.6} />)}
      {/* nẹp đồng góc */}
      {[[0, -230], [272, -230], [0, -42], [272, -42]].map(([cx, cy], i) => <rect key={i} x={cx} y={cy} width={28} height={28} fill={DONG} opacity={0.75} stroke={LINE} strokeWidth={2} />)}
      {/* khe nắp tối khi hé */}
      {lift > 0.01 && <rect x={4} y={-236 - 14 * lift} width={292} height={14 * lift + 6} fill="#050304" />}
      {/* nắp */}
      <g transform={`translate(0 ${-14 * lift}) rotate(${-2.2 * lift} 300 -230)`}>
        <path d="M-8 -230 L308 -230 L300 -272 Q150 -290 0 -272Z" fill={top} stroke={LINE} strokeWidth={5} />
        <path d="M10 -262 Q150 -278 290 -262" stroke="#5A3420" strokeWidth={3} fill="none" />
      </g>
      {/* khóa đồng: bản lề + ổ khóa treo */}
      <rect x={132} y={-240} width={36} height={40} rx={4} fill={DONG} stroke={LINE} strokeWidth={3} />
      <path d={`M140 ${-200} q10 ${-26 + knock * 0} 20 0`} stroke="#8A6A2A" strokeWidth={5} fill="none" />
      <g transform={`rotate(${Math.sin(knock * 9) * 8 * knock} 150 -196)`}>
        <rect x={130} y={-196} width={40} height={46} rx={6} fill="#D8AA44" stroke={LINE} strokeWidth={3} />
        <circle cx={150} cy={-176} r={5} fill={LINE} />
        <rect x={148} y={-176} width={4} height={14} fill={LINE} />
        <path d="M136 -190 L164 -190" stroke="#FFF0B0" strokeWidth={3} opacity={0.6} />
      </g>
    </g>
  );
};

/* Đồng hồ quả lắc treo tường; h, m: giờ phút (kim) */
const DongHo: React.FC<{ x: number; y: number; s?: number; h?: number; m?: number }> = ({ x, y, s = 1, h = 2, m = 50 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 8) * 14;
  const ah = ((h % 12) + m / 60) * 30;
  const am = m * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70 -110 L70 -110 L70 170 L-70 170Z" fill="#5A3420" stroke={LINE} strokeWidth={4} />
      <path d="M-80 -110 Q0 -170 80 -110Z" fill="#4A2A1A" stroke={LINE} strokeWidth={4} />
      <circle cx={0} cy={-40} r={54} fill="#F0E6CC" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={Math.sin(a) * 44} y1={-40 - Math.cos(a) * 44} x2={Math.sin(a) * 50} y2={-40 - Math.cos(a) * 50} stroke={LINE} strokeWidth={3} />;
      })}
      <line x1={0} y1={-40} x2={Math.sin((ah * Math.PI) / 180) * 28} y2={-40 - Math.cos((ah * Math.PI) / 180) * 28} stroke={LINE} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={-40} x2={Math.sin((am * Math.PI) / 180) * 42} y2={-40 - Math.cos((am * Math.PI) / 180) * 42} stroke={LINE} strokeWidth={4} strokeLinecap="round" />
      <rect x={-46} y={30} width={92} height={124} fill="#2A1810" stroke={LINE} strokeWidth={3} />
      <g transform={`rotate(${sw} 0 34)`}>
        <line x1={0} y1={34} x2={0} y2={120} stroke={DONG} strokeWidth={4} />
        <circle cx={0} cy={126} r={16} fill={DONG} stroke={LINE} strokeWidth={3} />
      </g>
    </g>
  );
};

/* Giấy hồng điều dán vách (không viết chữ Hán để khỏi lỗi phông) */
const HongDieu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(45)`}>
    <rect x={-80} y={-80} width={160} height={160} fill="#C8302A" stroke={LINE} strokeWidth={4} />
    <rect x={-60} y={-60} width={120} height={120} fill="none" stroke="#E8C060" strokeWidth={5} />
    <circle cx={0} cy={0} r={32} fill="none" stroke="#E8C060" strokeWidth={6} />
    <path d="M-20 0 H20 M0 -20 V20" stroke="#E8C060" strokeWidth={6} />
  </g>
);

/* ---------- Buồng cưới (gian buồng bên trái nhà ngói ba gian, 1995) ----------
 * day (mặc định) · night (đêm, chỉ ánh trăng qua song) · lamp (đèn dầu trên bàn) · lampOut (đèn vừa tắt, khói)
 * lid (nắp hòm nhích lên rồi hạ) · knock (hòm rung theo ba tiếng gõ) · incense (nén hương cắm khe gạch cạnh hòm)
 * clock3 (đồng hồ chỉ gần 3 giờ) · empty (không có hòm: đã bị lôi sang buồng khác)
 * Người nằm trên giường: actor lie, x≈0.36, y≈1430. Ngồi mép giường: sit, y≈1600. */
export const BuongCuoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("lamp") || has("lampOut");
  const knock = useKnock(has("knock"));
  const liftT = has("lid") ? Math.max(0, Math.sin(((f % 120) / 120) * Math.PI * 2)) : 0;
  const lift = has("lid") ? Math.min(1, liftT * 1.4) : 0;
  return (
    <g>
      <Bg c="#C8B48E" light="#FFE8B0" lx={300} ly={700} k={night ? 0 : 0.22} />
      {/* vách vôi vàng, chân tường xám */}
      <rect x={0} y={0} width={W} height={1290} fill="#D8C49A" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 130 + 30} 0 q${i % 2 ? 14 : -10} 400 0 800 t6 480`} stroke="#C2AC80" strokeWidth={6} fill="none" opacity={0.5} />)}
      <rect x={0} y={1200} width={W} height={90} fill="#8E8270" />
      {/* xà gỗ, kèo trên cao */}
      <rect x={0} y={60} width={W} height={46} fill="#5A3A24" stroke={LINE} strokeWidth={4} />
      {[180, 900].map((x) => <rect key={x} x={x} y={0} width={40} height={1290} fill="#6A4630" stroke={LINE} strokeWidth={4} />)}
      {/* cửa sổ chấn song (nguồn sáng) */}
      <g transform="translate(300 300)">
        <rect x={0} y={0} width={340} height={300} fill={night ? "#1C2848" : "#E8F0E4"} stroke={LINE} strokeWidth={7} />
        {!night && <rect x={0} y={0} width={340} height={300} fill="#FFF6D0" opacity={0.5} />}
        {night && <circle cx={250} cy={80} r={30} fill="#E8E4C8" />}
        {/* bụi tre ngoài cửa */}
        <path d="M0 300 Q60 180 30 60 M60 300 Q120 160 140 40 M300 300 Q250 160 290 20" stroke={night ? "#1A2A1C" : "#5A7A3A"} strokeWidth={10} fill="none" />
        {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={22 + i * 46} y={0} width={14} height={300} fill="#4A2E1C" stroke={LINE} strokeWidth={2} />)}
        <rect x={-20} y={300} width={380} height={24} fill="#5A3A24" stroke={LINE} strokeWidth={4} />
      </g>
      {/* vệt sáng cửa sổ trên sàn / trăng */}
      <path d="M300 624 L640 624 L760 1290 L180 1290Z" fill={night ? "#9AB0E0" : "#FFF0C0"} opacity={night ? 0.1 : 0.22} />
      {/* giấy hồng điều dán vách trên đầu giường */}
      <HongDieu x={120} y={760} s={0.7} />
      {/* đồng hồ quả lắc */}
      <DongHo x={760} y={420} s={0.9} h={has("clock3") ? 2 : 10} m={has("clock3") ? 52 : 10} />
      {/* sàn gạch đỏ */}
      <path d="M0 1290 L1080 1290 L1080 1920 L0 1920Z" fill="#9A5A40" />
      {[1340, 1410, 1500, 1620, 1780].map((y, i) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#7A4430" strokeWidth={3 + i} />)}
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={540 + (i - 5) * 60} y1={1290} x2={540 + (i - 5) * 220} y2={1920} stroke="#7A4430" strokeWidth={3} />)}
      {/* giường gỗ mắc màn tuyn */}
      <g>
        {/* cọc màn */}
        {[40, 680].map((x) => <rect key={x} x={x} y={660} width={18} height={760} fill="#5A3420" stroke={LINE} strokeWidth={3} />)}
        <rect x={40} y={650} width={658} height={16} fill="#5A3420" stroke={LINE} strokeWidth={3} />
        {/* màn vén hai bên */}
        <path d="M58 666 Q120 900 80 1380 L58 1380Z" fill="#F4F0E6" opacity={0.7} stroke="#C8C0B0" strokeWidth={2} />
        <path d="M680 666 Q610 900 660 1380 L680 1380Z" fill="#F4F0E6" opacity={0.7} stroke="#C8C0B0" strokeWidth={2} />
        <path d="M58 666 L680 666 L680 720 Q370 760 58 720Z" fill="#F4F0E6" opacity={0.75} stroke="#C8C0B0" strokeWidth={2} />
        {/* đầu giường */}
        <rect x={30} y={1180} width={40} height={300} fill="#6A3E24" stroke={LINE} strokeWidth={4} />
        <path d="M30 1180 Q50 1150 70 1180" fill="#6A3E24" stroke={LINE} strokeWidth={4} />
        {/* mặt giường: chiếu, chăn đỏ gấp, gối */}
        <path d="M60 1400 L700 1400 L720 1440 L40 1440Z" fill="#D8C080" stroke={LINE} strokeWidth={4} />
        <path d="M40 1440 L720 1440 L720 1500 L40 1500Z" fill="#6A3E24" stroke={LINE} strokeWidth={4} />
        {[50, 690].map((x) => <rect key={x} x={x} y={1500} width={26} height={90} fill="#5A3420" stroke={LINE} strokeWidth={3} />)}
        <rect x={84} y={1362} width={150} height={46} rx={16} fill="#E8DCC4" stroke={LINE} strokeWidth={4} />
        {/* chăn hoa đỏ gấp vuông cuối giường */}
        <path d="M520 1366 L680 1366 L690 1404 L510 1404Z" fill="#C8302A" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((k) => <circle key={k} cx={550 + k * 50} cy={1386} r={9} fill="#F0B040" opacity={0.8} />)}
      </g>
      {/* gầm giường tối */}
      <rect x={76} y={1500} width={614} height={90} fill="#1A100C" opacity={0.75} />
      {/* hòm gỗ góc buồng */}
      {!has("empty") && <HomGo x={735} y={1640} s={1.1} lift={lift} knock={knock} dark={night} />}
      {has("empty") && <rect x={760} y={1580} width={290} height={28} fill="#7A4430" opacity={0.6} />}
      {/* nén hương cắm khe gạch cạnh hòm */}
      {has("incense") && (
        <g transform="translate(720 1610)">
          <line x1={0} y1={0} x2={-6} y2={-90} stroke="#B03A2A" strokeWidth={4} />
          <circle cx={-6} cy={-92} r={5} fill="#FF6A2A" opacity={0.6 + Math.sin(f / 5) * 0.3} />
          {[0, 1].map((k) => <path key={k} d={`M-6 -96 q${10 + Math.sin(f / 14 + k) * 10} -60 0 -120 q-12 -40 4 -90`} stroke="#E8E4DA" strokeWidth={3} fill="none" opacity={0.35} />)}
        </g>
      )}
      {/* đèn dầu trên đầu hòm bàn nhỏ cạnh cửa sổ */}
      <g transform="translate(900 1000)">
        <rect x={-120} y={-40} width={220} height={24} fill="#6A3E24" stroke={LINE} strokeWidth={4} />
        <path d="M-100 -16 L-100 40 L-60 -16Z" fill="#5A3420" stroke={LINE} strokeWidth={3} />
        <path d="M80 -16 L80 40 L40 -16Z" fill="#5A3420" stroke={LINE} strokeWidth={3} />
        {/* phích nước Rạng Đông */}
        <rect x={-96} y={-150} width={50} height={110} rx={8} fill="#C83A3A" stroke={LINE} strokeWidth={3} />
        <rect x={-88} y={-170} width={34} height={22} fill="#5A4A3A" stroke={LINE} strokeWidth={3} />
        {(has("lamp") || has("lampOut") || !night) && <DenDau x={20} y={-40} s={0.7} oil={0.5} flame={has("lamp") ? 1 : 0} />}
      </g>
      {night && <Dem deep={has("lampOut")} />}
      {has("night") && !has("lamp") && <path d="M300 624 L640 624 L760 1290 L180 1290Z" fill="#9AB0E0" opacity={0.12} style={{ mixBlendMode: "screen" }} />}
      {has("lamp") && <Glow x={920} y={900} r={760} />}
      {has("incense") && <Glow x={714} y={1518} r={120} k={0.5} />}
    </g>
  );
};

/* ================= CẬN CẢNH ================= */
const NenCan: React.FC<{ c: string; night?: boolean }> = ({ c, night }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    {night && <Dem deep />}
  </g>
);

/* Cận cái hòm trong bóng tối, rung theo ba tiếng gõ, bụi rơi khe nắp */
const CHomGo: React.FC = () => {
  const k = useKnock(true);
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#2A1C14" />
      <rect x={0} y={1300} width={W} height={620} fill="#4A2A1C" />
      <HomGo x={90} y={1560} s={3} knock={k} />
      {k > 0.2 && Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={160 + i * 110} cy={760 + ((f * 6 + i * 40) % 200)} r={3} fill="#C8B48E" opacity={0.6 * k} />)}
      <Dem />
      <Glow x={900} y={500} r={800} k={0.5} />
    </g>
  );
};

/* Cận cái hòm im lìm (không gõ), đêm */
const CHomIm: React.FC = () => (
  <g>
    <NenCan c="#2A1C14" />
    <rect x={0} y={1300} width={W} height={620} fill="#4A2A1C" />
    <HomGo x={90} y={1560} s={3} />
    <Dem />
    <Glow x={900} y={500} r={800} k={0.35} />
  </g>
);

/* Ổ khóa đồng sáng bóng, mòn vẹt chỗ tra chìa (ban ngày) */
const CKhoaMon: React.FC = () => (
  <g>
    <NenCan c="#6A3A22" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${120 + i * 150} q540 ${i % 2 ? 30 : -30} 1080 0`} stroke="#4A2616" strokeWidth={6} fill="none" opacity={0.5} />)}
    <rect x={380} y={420} width={320} height={300} rx={20} fill={DONG} stroke={LINE} strokeWidth={8} />
    <path d="M440 720 Q440 520 540 520 Q640 520 640 720" stroke="#8A6A2A" strokeWidth={30} fill="none" />
    <rect x={330} y={760} width={420} height={520} rx={40} fill="#D8AA44" stroke={LINE} strokeWidth={8} />
    {/* chỗ tra chìa mòn sáng */}
    <ellipse cx={540} cy={1010} rx={110} ry={130} fill="#FFF0B0" opacity={0.55} />
    <circle cx={540} cy={980} r={30} fill={LINE} />
    <rect x={528} y={980} width={24} height={90} fill={LINE} />
    <path d="M370 800 L700 800" stroke="#FFF6C8" strokeWidth={10} opacity={0.6} />
    <path d="M380 1220 Q540 1250 700 1220" stroke="#8A6A2A" strokeWidth={6} fill="none" />
  </g>
);

/* Lược sừng trên mặt bàn, vướng một sợi tóc dài thõng xuống mép bàn */
const CLuocToc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#7A5236" />
      <rect x={0} y={1180} width={W} height={740} fill="#4A3020" />
      <path d="M0 1180 L1080 1180" stroke={LINE} strokeWidth={6} />
      {/* lược */}
      <g transform="translate(260 900) rotate(-8)">
        <path d="M0 0 L520 0 Q540 -80 260 -110 Q-20 -80 0 0Z" fill="#3A2A20" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 34 }).map((_, i) => <rect key={i} x={6 + i * 15} y={0} width={8} height={120} fill="#3A2A20" stroke={LINE} strokeWidth={1.5} />)}
      </g>
      {/* sợi tóc dài: vắt qua răng lược, thõng qua mép bàn */}
      <path d={`M300 1000 Q460 950 600 1010 Q760 1080 820 1180 Q850 ${1400 + Math.sin(f / 20) * 10} ${830 + Math.sin(f / 25) * 14} 1700`} stroke="#0E0A0C" strokeWidth={3.5} fill="none" />
    </g>
  );
};

/* Bàn tay trắng vuốt phẳng mép chăn đỏ ở cằm người nằm */
const CTayChan: React.FC = () => {
  const f = useCurrentFrame();
  const sx = ((f % 90) / 90) * 260;
  return (
    <g>
      <NenCan c="#D8C080" />
      {/* gối, tóc xõa trên gối, khuôn mặt đang ngủ (nhìn từ phía chân giường) */}
      <ellipse cx={540} cy={360} rx={460} ry={200} fill="#E8DCC4" stroke={LINE} strokeWidth={6} />
      <path d="M220 560 Q160 260 540 200 Q920 260 860 560 Q820 700 760 760 L320 760 Q260 700 220 560Z" fill="#1A1418" />
      <ellipse cx={540} cy={560} rx={210} ry={250} fill="#F3D7BE" stroke={LINE} strokeWidth={6} />
      <path d="M330 470 Q420 330 540 330 Q680 330 750 470 Q640 400 540 410 Q430 400 330 470Z" fill="#1A1418" />
      {/* mắt nhắm, lông mày, miệng */}
      <path d="M430 560 Q465 585 500 560 M580 560 Q615 585 650 560" stroke={LINE} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M430 515 Q465 500 500 512 M580 512 Q615 500 650 515" stroke={LINE} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M510 700 Q540 712 570 700" stroke={LINE} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* chăn đỏ */}
      <path d="M0 860 Q540 820 1080 860 L1080 1920 L0 1920Z" fill="#C8302A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={100 + (i % 5) * 220} cy={1100 + Math.floor(i / 5) * 360} r={30} fill="#F0B040" opacity={0.7} />)}
      <path d="M0 880 Q540 840 1080 880" stroke="#E8604A" strokeWidth={14} fill="none" />
      {/* bàn tay trắng tái miết dọc mép chăn */}
      <g transform={`translate(${300 + sx} 830)`} opacity={0.92}>
        <path d="M0 0 Q30 -40 110 -36 L200 -30 Q220 -20 200 -8 L120 -4 L170 6 Q186 18 168 26 L80 22 Q30 30 0 0Z" fill="#DCE4E8" stroke={LINE} strokeWidth={4} />
        <path d="M0 0 Q-60 10 -220 30" stroke="#DCE4E8" strokeWidth={46} strokeLinecap="round" />
      </g>
    </g>
  );
};

/* Mặt bàn thờ phủ bụi, cạnh bát hương gia tiên có một vòng tròn sạch như vừa nhấc đi một bát hương */
const CVetBatHuong: React.FC = () => (
  <g>
    <NenCan c="#5A2A1A" />
    {/* mặt bàn thờ sơn đỏ, bụi xám */}
    <path d="M0 900 L1080 900 L1080 1920 L0 1920Z" fill="#8A3A24" />
    <path d="M0 900 L1080 900 L1080 1920 L0 1920Z" fill="#C8BCA8" opacity={0.5} />
    {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={940 + ((i * 131) % 960)} r={2 + (i % 3)} fill="#E0D6C4" opacity={0.6} />)}
    {/* vòng tròn sạch, thấy rõ nước sơn đỏ */}
    <ellipse cx={720} cy={1320} rx={170} ry={90} fill="#9A3E26" stroke="#6A2A18" strokeWidth={3} />
    <ellipse cx={700} cy={1300} rx={110} ry={40} fill="#B85A3A" opacity={0.4} />
    {/* bát hương gia tiên bên trái */}
    <g transform="translate(300 1300)">
      <ellipse cx={0} cy={60} rx={180} ry={50} fill="#000" opacity={0.25} />
      <path d="M-170 -40 Q-160 80 0 90 Q160 80 170 -40Z" fill="#D8C8A0" stroke={LINE} strokeWidth={6} />
      <ellipse cx={0} cy={-40} rx={170} ry={44} fill="#8A7A64" stroke={LINE} strokeWidth={6} />
      {[-80, -30, 20, 70, 110].map((x, i) => <line key={i} x1={x} y1={-50} x2={x + (i % 2 ? 6 : -4)} y2={-420 + i * 16} stroke="#B03A2A" strokeWidth={8} />)}
      <path d="M-120 20 q60 30 120 0 q60 -30 120 0" stroke="#2A5A8A" strokeWidth={6} fill="none" />
    </g>
    {/* bóng đèn từ bàn thờ */}
    <rect width={W} height={H} fill="#FFC060" opacity={0.06} />
  </g>
);

/* Nắp hòm hé ra một khe tối rồi hạ xuống, ổ khóa vẫn khóa, đung đưa */
const CNapHom: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f % 120) / 120;
  const lift = Math.max(0, Math.sin(t * Math.PI * 2)) * 1;
  return (
    <g>
      <NenCan c="#1E140E" />
      <rect x={0} y={1400} width={W} height={520} fill="#3A2216" />
      <HomGo x={-60} y={1700} s={4} lift={lift} knock={lift * 0.6} />
      <Dem />
      <Glow x={980} y={300} r={800} k={0.5} />
    </g>
  );
};

/* Gầm giường tối om, ván phản, ba tiếng gõ làm bụi bật lên. variant dark */
const CGamGiuong: React.FC = () => {
  const k = useKnock(true);
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#1E140E" />
      {/* tấm phản từ dưới nhìn lên: ván gỗ chạy ngang trên đầu khung */}
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={0} y={i * 120 - 20} width={W} height={112} fill="#5A3822" stroke={LINE} strokeWidth={4} transform={`translate(0 ${-k * 6 * (i % 2 ? 1 : -1)})`} />)}
      {/* chân giường hai bên */}
      <rect x={40} y={600} width={60} height={1320} fill="#2A1A10" />
      <rect x={980} y={600} width={60} height={1320} fill="#2A1A10" />
      {/* nền gạch, bụi */}
      <path d="M0 1500 L1080 1500 L1080 1920 L0 1920Z" fill="#2A1A14" />
      {k > 0.15 && Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={120 + i * 64} cy={700 + ((f * 4 + i * 37) % 500)} r={3} fill="#A89878" opacity={0.5 * k} />)}
      <rect width={W} height={H} fill="#040208" opacity={0.15} />
      <Glow x={540} y={1700} r={600} k={0.3} />
    </g>
  );
};

/* Soi đèn dầu xuống gầm giường ban ngày: lớp bụi đều, một vòng tròn bị quét sạch bằng chỗ một người ngồi co gối */
const CVongBui: React.FC = () => (
  <g>
    <NenCan c="#1A100C" />
    <path d="M0 700 L1080 700 L1080 1920 L0 1920Z" fill="#8A6A54" />
    <path d="M0 700 L1080 700 L1080 1920 L0 1920Z" fill="#B8AC98" opacity={0.6} />
    {Array.from({ length: 80 }).map((_, i) => <circle key={i} cx={(i * 173) % 1080} cy={720 + ((i * 113) % 1180)} r={2 + (i % 3)} fill="#D8CCB8" opacity={0.6} />)}
    {/* vòng tròn sạch */}
    <ellipse cx={540} cy={1260} rx={260} ry={150} fill="#8E5A40" stroke="#6A3E2A" strokeWidth={4} />
    <path d="M330 1220 Q540 1160 750 1220" stroke="#A86A4A" strokeWidth={8} fill="none" opacity={0.6} />
    {/* ván giường che phía trên */}
    <rect x={0} y={0} width={W} height={700} fill="#2A1A10" />
    {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={140 * i + 100} x2={W} y2={140 * i + 100} stroke={LINE} strokeWidth={4} />)}
    {/* đèn dầu góc dưới */}
    <DenDau x={900} y={1880} s={1.4} oil={0.5} />
    <Glow x={900} y={1700} r={900} k={0.7} />
  </g>
);

/* Bàn tay đặt lên bụng, trong chăn, đêm */
const CTayBung: React.FC = () => (
  <g>
    <NenCan c="#2A1814" />
    <path d="M0 600 Q540 500 1080 600 L1080 1920 L0 1920Z" fill="#8A2420" stroke={LINE} strokeWidth={6} />
    {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={140 + (i % 4) * 260} cy={900 + Math.floor(i / 4) * 500} r={26} fill="#C88A30" opacity={0.5} />)}
    {/* bụng nhô nhẹ dưới chăn */}
    <path d="M180 1000 Q540 760 900 1000" stroke="#6A1A18" strokeWidth={10} fill="none" />
    {/* bàn tay */}
    <g transform="translate(400 960) rotate(-6)">
      <path d="M0 0 Q20 -50 120 -50 L250 -46 Q276 -34 250 -20 L150 -16 L220 -6 Q240 8 216 18 L130 14 L196 30 Q212 44 190 50 L110 44 Q40 56 0 0Z" fill="#F0CCB0" stroke={LINE} strokeWidth={5} />
      <path d="M0 0 Q-80 20 -300 40" stroke="#E8E0D0" strokeWidth={70} strokeLinecap="round" />
    </g>
    <Dem />
    <Glow x={540} y={260} r={800} k={0.45} />
  </g>
);

/* Đồng hồ quả lắc chỉ gần ba giờ sáng, đêm */
const CDongHo3: React.FC = () => (
  <g>
    <NenCan c="#B8A07A" />
    <DongHo x={540} y={860} s={4.2} h={2} m={52} />
    <Dem deep />
    <Glow x={260} y={300} r={700} k={0.2} />
  </g>
);

/* Nồi bánh chưng trên bếp củi ngoài sân, đêm ba mươi */
const CNoiBanhChung: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#0E0C14" />
      <path d="M0 1400 L1080 1400 L1080 1920 L0 1920Z" fill="#3A2A22" />
      {/* bếp gạch, củi, lửa */}
      <rect x={200} y={1300} width={680} height={260} fill="#7A3A2A" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${330 + k * 110} 1480 q${14 + Math.sin(f / 3 + k) * 10} -60 ${Math.sin(f / 4 + k) * 8} -140`} stroke="#FF9A3D" strokeWidth={26} fill="none" strokeLinecap="round" />)}
      {[0, 1, 2].map((k) => <path key={k} d={`M${360 + k * 120} 1470 q8 -40 0 -80`} stroke="#FFF0A0" strokeWidth={12} fill="none" strokeLinecap="round" />)}
      {/* nồi to */}
      <path d="M180 1300 Q170 900 300 860 L780 860 Q910 900 900 1300Z" fill="#4A4A4E" stroke={LINE} strokeWidth={7} />
      <ellipse cx={540} cy={860} rx={250} ry={40} fill="#2A2A2E" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${380 + k * 100} 840 q${18 + Math.sin(f / 16 + k) * 16} -150 0 -300 q-16 -80 8 -200`} stroke="#E8E4DA" strokeWidth={8} fill="none" opacity={0.3} />)}
      <Glow x={540} y={1380} r={800} k={1} />
    </g>
  );
};

/* Sợi lạt giang đứt phựt trong tay buộc bánh, lá dong */
const CLatDut: React.FC = () => (
  <g>
    <NenCan c="#3A5A2A" />
    {/* lá dong xếp */}
    {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={540} cy={1200 - i * 30} rx={460 - i * 20} ry={240} fill={i % 2 ? "#3E7A30" : "#4A8A38"} stroke="#2A4A1E" strokeWidth={3} />)}
    {/* bánh vuông */}
    <rect x={330} y={880} width={420} height={420} fill="#3E7A30" stroke={LINE} strokeWidth={6} />
    {/* sợi lạt đứt hai đầu bật ra */}
    <path d="M330 1090 L520 1090 Q560 1080 590 1040" stroke="#E8D8A8" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M750 1090 L640 1090 Q610 1110 600 1160" stroke="#E8D8A8" strokeWidth={14} fill="none" strokeLinecap="round" />
    {/* hai bàn tay già siết */}
    <path d="M120 1180 Q240 1060 330 1090 L360 1140 Q260 1200 160 1300Z" fill="#D8B090" stroke={LINE} strokeWidth={5} />
    <path d="M960 1180 Q840 1060 750 1090 L720 1140 Q820 1200 920 1300Z" fill="#D8B090" stroke={LINE} strokeWidth={5} />
    <path d="M560 1000 l20 -40 M620 1010 l30 -30 M580 1180 l-20 40" stroke="#FFF0C0" strokeWidth={5} />
  </g>
);

const CLOSEUP14_LIST: Record<string, [string, React.FC]> = {
  homGo: ["cái hòm gỗ lim khóa đồng trong bóng tối, rung theo ba tiếng gõ", CHomGo],
  homIm: ["cái hòm im lìm trong bóng tối (không gõ)", CHomIm],
  khoaMon: ["ổ khóa đồng sáng bóng, mòn vẹt chỗ tra chìa", CKhoaMon],
  luocToc: ["lược sừng vướng một sợi tóc rất dài thõng qua mép bàn", CLuocToc],
  tayChan: ["bàn tay trắng tái vuốt mép chăn đỏ ở cằm người nằm", CTayChan],
  vetBatHuong: ["mặt bàn thờ phủ bụi, vòng tròn sạch cạnh bát hương (vừa nhấc đi một bát hương)", CVetBatHuong],
  napHom: ["nắp hòm hé khe tối rồi hạ xuống, khóa vẫn khóa", CNapHom],
  gamGiuong: ["gầm giường tối om, ván phản nảy theo tiếng gõ", CGamGiuong],
  vongBui: ["soi đèn gầm giường: lớp bụi, một vòng sạch bằng chỗ người ngồi co gối", CVongBui],
  tayBung: ["bàn tay đặt lên bụng trong chăn đỏ, đêm", CTayBung],
  dongHo3: ["đồng hồ quả lắc chỉ gần ba giờ sáng", CDongHo3],
  noiBanhChung: ["nồi bánh chưng trên bếp củi ngoài sân đêm ba mươi", CNoiBanhChung],
  latDut: ["sợi lạt đứt phựt trong hai bàn tay già buộc bánh chưng", CLatDut],
};
export const CLOSEUP14 = Object.keys(CLOSEUP14_LIST);
export const CLOSEUP14_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP14_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup14: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP14_LIST[item]?.[1];
  return C ? <C /> : null;
};
