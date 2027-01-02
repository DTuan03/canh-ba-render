import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { Ngai, Tuong } from "./SceneryDienThoMe";

/* Đề H2 "Mẹ tôi mất, ba anh em tranh điện thờ" (Khoái Châu, Hưng Yên, 2008–2013).
 * Gian điện tư gia của bà Đào trong vườn nhãn (ghế hầu gỗ của đồng thầy, máy điện thoại bàn, sổ con nhang, hòm công đức),
 * vườn nhãn nhìn ra gian điện (rạp tang, đêm khe cửa sáng), và các cận cảnh (sổ số đỏ, tay nắm chìa khóa, Nokia).
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. Tên cảnh có tiền tố h2 (tránh đụng phiên H1, H3). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GOLD = "#E3B23C";
const GOLD_D = "#B8862A";
const DO = "#B8241E";
const DO_D = "#7E1612";
const LIM = "#4A2A1A"; // gỗ lim sẫm
const LIM_L = "#6A3E26";
const HAND = "'Times New Roman', Georgia, serif";

/* ---------- đồ dùng chung ---------- */

/** Ngọn đèn dầu lạc. */
const DenDau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-22 0 L22 0 L14 -18 L-14 -18Z" fill={GOLD_D} stroke={LINE} strokeWidth={2} />
      <rect x={-4} y={-70} width={8} height={52} fill={GOLD} stroke={LINE} strokeWidth={2} />
      <path d="M-26 -70 Q0 -90 26 -70Z" fill={GOLD} stroke={LINE} strokeWidth={2} />
      <path d={`M0 -80 q${-6 + Math.sin(f / 4) * 3} -12 0 -28 q6 14 0 28Z`} fill="#FFC860" />
    </g>
  );
};

/** Bát hương sứ, ba nén hương đang cháy. */
const BatHuong: React.FC<{ x: number; y: number; s?: number; lit?: boolean }> = ({ x, y, s = 1, lit = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-14, 0, 14].map((dx, k) => (
        <g key={dx}>
          <line x1={dx} y1={-40} x2={dx + (k - 1) * 3} y2={lit ? -120 : -70} stroke="#B03A2A" strokeWidth={4} />
          {lit && <circle cx={dx + (k - 1) * 3} cy={-122} r={4} fill="#FF7A3A" />}
          {lit && <path d={`M${dx + (k - 1) * 3} -126 q${8 + Math.sin(f / 14 + k) * 8} -50 -4 -110 q-12 -50 ${6 + Math.sin(f / 18 + k) * 8} -110`} stroke="#EEE" strokeWidth={4} fill="none" opacity={0.4} />}
        </g>
      ))}
      <path d="M-56 -44 Q-56 10 0 12 Q56 10 56 -44Z" fill="#E8E0CC" stroke={LINE} strokeWidth={3} />
      <ellipse cx={0} cy={-44} rx={56} ry={12} fill="#D8CCB0" stroke={LINE} strokeWidth={3} />
      <path d="M-40 -20 q20 10 40 0 q20 -10 40 0" stroke="#4A6AA8" strokeWidth={3} fill="none" />
    </g>
  );
};

/** Nến sáp đỏ trên đế đồng. */
const Nen: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-26 0 L26 0 L16 -14 L-16 -14Z" fill={GOLD_D} stroke={LINE} strokeWidth={2} />
      <rect x={-10} y={-90} width={20} height={76} fill="#C8302A" stroke={LINE} strokeWidth={2} />
      <path d={`M0 -96 q${-7 + Math.sin(f / 3 + seed) * 4} -14 0 -34 q7 16 0 34Z`} fill="#FFD070" />
      <circle cx={0} cy={-108} r={26} fill="#FFC060" opacity={0.18} />
    </g>
  );
};

/** Ghế hầu của đồng thầy (ghế bành gỗ sơn son, tựa cao chạm hoa, đệm đỏ), nhìn nghiêng, mặt ghế quay sang TRÁI.
 *  (x, y) = giữa chân ghế trên nền. flip: quay sang phải. khan: khăn phủ diện đỏ vắt trên tựa. */
const GheHau: React.FC<{ x: number; y: number; s?: number; flip?: boolean; khan?: boolean; glow?: boolean }> = ({ x, y, s = 1, flip, khan, glow }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {glow && <ellipse cx={0} cy={-200} rx={220} ry={300} fill="#FFE0A0" opacity={0.08} />}
    {/* bóng dưới ghế */}
    <ellipse cx={10} cy={6} rx={170} ry={22} fill="#000" opacity={0.3} />
    {/* chân sau + chân trước */}
    <path d="M100 0 L96 -170 M-110 0 L-104 -170" stroke={LIM} strokeWidth={22} strokeLinecap="round" />
    <path d="M-120 0 L-92 0 M84 0 L112 0" stroke={LINE} strokeWidth={5} />
    {/* thanh giằng */}
    <path d="M-104 -60 L96 -60" stroke={LIM_L} strokeWidth={10} />
    {/* mặt ngồi + đệm đỏ */}
    <path d="M-130 -170 L120 -170 L120 -200 L-130 -200Z" fill={LIM_L} stroke={LINE} strokeWidth={4} />
    <path d="M-120 -200 Q-120 -226 -90 -228 L104 -228 L110 -200Z" fill={DO} stroke={LINE} strokeWidth={3} />
    <path d="M-120 -206 Q0 -196 108 -206" stroke={GOLD} strokeWidth={3} fill="none" />
    {/* tay vịn cuộn */}
    <path d="M-118 -200 L-118 -290 Q-120 -318 -92 -320 L80 -320" stroke={LIM} strokeWidth={18} fill="none" strokeLinecap="round" />
    <circle cx={-108} cy={-306} r={14} fill={GOLD_D} stroke={LINE} strokeWidth={2} />
    {/* tựa cao (phía sau = bên phải), đỉnh cong, chạm vàng */}
    <path d="M96 -170 L100 -520 Q104 -566 130 -572 Q150 -560 138 -520 L126 -170Z" fill={LIM_L} stroke={LINE} strokeWidth={5} />
    <path d="M108 -480 L112 -230" stroke={GOLD} strokeWidth={4} />
    {[-430, -360, -290].map((yy) => <path key={yy} d={`M104 ${yy} q14 -16 26 0 q-12 16 -26 0Z`} fill={GOLD} />)}
    <path d="M100 -540 Q120 -600 150 -560" stroke={GOLD} strokeWidth={6} fill="none" />
    {khan && <path d="M102 -560 Q70 -540 74 -470 Q60 -400 82 -330 L110 -340 Q104 -420 120 -480 Q128 -540 116 -566Z" fill="#D02A22" stroke={LINE} strokeWidth={3} />}
  </g>
);

/** Máy điện thoại bàn màu kem (quay số nút bấm) trên khăn ren. */
const MayBan: React.FC<{ x: number; y: number; s?: number; ring?: boolean }> = ({ x, y, s = 1, ring }) => {
  const f = useCurrentFrame();
  const shake = ring ? Math.sin(f * 1.7) * 2.5 : 0;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${s})`}>
      <path d="M-80 0 L80 0 L70 -14 L-70 -14Z" fill="#F4F0E4" stroke={LINE} strokeWidth={2} opacity={0.9} />
      <path d="M-62 -14 L62 -14 L50 -70 L-50 -70Z" fill="#E8DFC8" stroke={LINE} strokeWidth={3} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-30 + (i % 3) * 22} y={-62 + Math.floor(i / 3) * 11} width={14} height={7} rx={2} fill="#C8BEA4" stroke={LINE} strokeWidth={1} />)}
      <path d="M-70 -76 Q-74 -98 -50 -98 L50 -98 Q74 -98 70 -76 Q40 -84 0 -84 Q-40 -84 -70 -76Z" fill="#EEE6D0" stroke={LINE} strokeWidth={3} />
      <path d="M62 -40 q40 10 30 50 q-6 20 20 30" stroke="#3A3430" strokeWidth={3} fill="none" />
      {ring && <circle cx={52} cy={-26} r={6} fill="#FF5A3A" opacity={0.6 + Math.sin(f / 2) * 0.4} />}
    </g>
  );
};

/** Cuốn sổ bìa xanh dày (đóng, nằm trên chiếu / gối). */
const SoXanh: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = -8 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-12} width={140} height={20} fill="#F2EAD4" stroke={LINE} strokeWidth={2} />
    <rect x={-74} y={-30} width={148} height={22} rx={3} fill="#2E5A7A" stroke={LINE} strokeWidth={3} />
    <rect x={-74} y={-30} width={18} height={40} fill="#22465E" stroke={LINE} strokeWidth={2} />
  </g>
);

/** Hòm công đức sơn đỏ, chữ vàng. */
const HomCongDuc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={150} fill={DO} stroke={LINE} strokeWidth={4} />
    <rect x={-88} y={-166} width={176} height={20} fill={DO_D} stroke={LINE} strokeWidth={3} />
    <rect x={-36} y={-162} width={72} height={8} fill="#1A0A08" />
    <text x={0} y={-66} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={34} fill={GOLD}>CÔNG ĐỨC</text>
    <path d="M-60 -40 L60 -40" stroke={GOLD} strokeWidth={3} />
  </g>
);

/* ---------- GIAN ĐIỆN của bà Đào (nhìn từ trong): khám Tam tòa + ngai + ban Công Đồng lệch trái (giữa x≈400),
 * tường phải phối cảnh có hai cánh cửa gỗ lim (cửa ra vườn), ban phụ trái có máy điện thoại bàn và sổ, ghế hầu bên phải
 * (mặc định quay vào ban, tức sang trái). (đứng giữa gian: y≈1760 size 600; quỳ chiếu: kneel y≈1740; cạnh ghế x≈0.86)
 * variants: (mặc định = ngày, đủ đồ) · night (đêm, đèn dầu lạc, trăng lạnh qua khe cửa) · quay (ghế quay ra cửa)
 *           hau (vấn hầu: nến, khói, sáng ấm, đông người) · khan (khăn phủ diện đỏ rơi dưới chân ghế) · hom (hòm công đức ở cửa)
 *           ring (máy bàn đổ chuông, sáng đèn) · chieu (chiếu + sổ xanh dưới gối của người ngủ) · open (cửa mở, nắng hắt vào) ---------- */
export const H2Dien: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const hau = has("hau");
  const open = has("open");
  const wall = night ? "#2C2430" : hau ? "#8A4A2E" : "#C8A878";
  const wallD = night ? "#1C1620" : hau ? "#5A2C1C" : "#A88A5C";
  const flick = 0.85 + Math.sin(f / 5) * 0.08 + Math.sin(f / 2.3) * 0.04;
  return (
    <g>
      <defs>
        <linearGradient id="h2Wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={wallD} />
          <stop offset="100%" stopColor={wall} />
        </linearGradient>
        <linearGradient id="h2Floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={night ? "#2A2026" : "#7A4A32"} />
          <stop offset="100%" stopColor={night ? "#120C12" : "#3E2418"} />
        </linearGradient>
        <linearGradient id="h2RWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={wallD} />
          <stop offset="100%" stopColor={night ? "#141018" : hau ? "#3A1C12" : "#8A6E48"} />
        </linearGradient>
      </defs>
      {/* tường sau */}
      <rect width={W} height={H} fill="url(#h2Wall)" />
      {/* tường phải phối cảnh */}
      <path d="M820 120 L1080 0 L1080 1920 L820 1400Z" fill="url(#h2RWall)" stroke={LINE} strokeWidth={4} />
      {/* xà, kèo */}
      <rect x={0} y={0} width={W} height={80} fill={night ? "#16100E" : "#3A2418"} />
      {[90, 400, 710].map((x) => <rect key={x} x={x - 14} y={0} width={28} height={130} fill={night ? "#1A1210" : "#4A2E1E"} stroke={LINE} strokeWidth={3} />)}
      {/* hai cánh cửa gỗ lim trên tường phải */}
      <g>
        <path d="M860 520 L1040 470 L1040 1560 L860 1450Z" fill={open ? "#F4E2B0" : LIM} stroke={LINE} strokeWidth={6} />
        {!open && (
          <g>
            <path d="M950 495 L950 1505" stroke="#2A160E" strokeWidth={5} />
            {[640, 900, 1180].map((yy) => <path key={yy} d={`M870 ${yy} L1030 ${yy - 40}`} stroke={LIM_L} strokeWidth={6} />)}
            <circle cx={940} cy={1000} r={8} fill={GOLD_D} stroke={LINE} strokeWidth={2} />
            <circle cx={962} cy={994} r={8} fill={GOLD_D} stroke={LINE} strokeWidth={2} />
            {/* khe sáng giữa hai cánh */}
            <path d="M950 495 L950 1505" stroke={night ? "#9AB0E0" : "#FFF0C8"} strokeWidth={3} opacity={night ? 0.5 : 0.7} />
          </g>
        )}
        {open && <path d="M860 1450 L1040 1560 L560 1920 L120 1920Z" fill="#FFF0C0" opacity={0.18} />}
      </g>
      {/* câu đối, hoành phi đỏ trên khám */}
      <g transform="translate(400 250)">
        <rect x={-240} y={-62} width={480} height={118} rx={10} fill={DO} stroke={LINE} strokeWidth={5} />
        <rect x={-226} y={-50} width={452} height={94} rx={6} fill="none" stroke={GOLD} strokeWidth={4} />
        {[-140, -46, 46, 140].map((dx) => (
          <g key={dx} transform={`translate(${dx} -4)`}>
            <circle r={24} fill="none" stroke={GOLD} strokeWidth={4} />
            <path d="M-13 0 Q0 -20 13 0 Q0 20 -13 0Z" fill={GOLD} />
          </g>
        ))}
      </g>
      {[110, 690].map((x) => (
        <g key={x}>
          <rect x={x - 32} y={380} width={64} height={560} fill={DO} stroke={LINE} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x} cy={430 + k * 110} r={16} fill="none" stroke={GOLD} strokeWidth={4} />)}
        </g>
      ))}
      {/* khám ba pho Tam tòa */}
      <g>
        <rect x={160} y={400} width={480} height={480} fill={DO_D} stroke={LINE} strokeWidth={6} />
        <rect x={178} y={418} width={444} height={444} fill="#4A0C0A" />
        <rect x={190} y={830} width={420} height={36} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
        <rect x={320} y={794} width={160} height={36} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
        <Tuong x={265} y={832} s={0.8} c="#3E7A4E" />
        <Tuong x={535} y={832} s={0.8} c="#EDEFF2" />
        <Tuong x={400} y={796} s={0.95} c={DO} />
        <Glow x={400} y={660} r={300} k={night ? 0.35 : 0.6} />
        <path d="M160 400 L640 400 L640 490 Q520 446 400 526 Q280 446 160 490Z" fill={GOLD} stroke={LINE} strokeWidth={5} />
        <path d="M160 400 L160 880 M640 400 L640 880" stroke={GOLD} strokeWidth={12} />
        <path d="M170 420 Q150 620 196 860 L214 860 Q186 620 226 420Z" fill="#C8302A" stroke={LINE} strokeWidth={3} />
        <path d="M630 420 Q650 620 604 860 L586 860 Q614 620 574 420Z" fill="#C8302A" stroke={LINE} strokeWidth={3} />
      </g>
      {/* ban Công Đồng */}
      <g>
        <rect x={110} y={990} width={580} height={28} fill="#6A3A22" stroke={LINE} strokeWidth={4} />
        <rect x={100} y={1018} width={600} height={300} fill={DO} stroke={LINE} strokeWidth={5} />
        <rect x={100} y={1018} width={600} height={34} fill={GOLD} stroke={LINE} strokeWidth={3} />
        {[190, 320, 480, 610].map((x) => (
          <g key={x} transform={`translate(${x} 1180)`}>
            <circle r={36} fill="none" stroke={GOLD} strokeWidth={5} />
            <path d="M-22 0 Q0 -30 22 0 Q0 30 -22 0Z" fill={GOLD} />
          </g>
        ))}
        <rect x={100} y={1290} width={600} height={28} fill={GOLD} stroke={LINE} strokeWidth={3} />
        <Ngai x={400} y={990} s={0.62} />
        <BatHuong x={400} y={1000} s={0.85} />
        <DenDau x={210} y={990} />
        <DenDau x={590} y={990} />
        {[[150, 990], [650, 990]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d="M-34 0 L34 0 L26 -18 L-26 -18Z" fill={GOLD_D} stroke={LINE} strokeWidth={2} />
            <ellipse cx={0} cy={-22} rx={40} ry={9} fill={GOLD} stroke={LINE} strokeWidth={2} />
            {[[-16, -40, "#E8A030"], [8, -44, "#C83A2A"], [22, -32, "#7AA03A"], [-2, -58, "#E8C040"]].map(([cx, cy, c], k) => (
              <circle key={k} cx={cx as number} cy={cy as number} r={14} fill={c as string} stroke={LINE} strokeWidth={2} />
            ))}
          </g>
        ))}
        <Glow x={210} y={920} r={200} k={0.7 * flick} />
        <Glow x={590} y={920} r={200} k={0.7 * flick} />
      </g>
      {/* ban phụ sát tường phải: khăn ren, máy điện thoại bàn, cuốn sổ */}
      <g>
        <path d="M720 1080 L840 1060 L840 1110 L720 1130Z" fill="#6A3A22" stroke={LINE} strokeWidth={3} />
        <path d="M724 1130 L724 1330 M836 1110 L836 1300" stroke="#4A2818" strokeWidth={12} />
        <path d="M716 1078 L846 1056 L852 1072 L720 1094Z" fill="#F4F0E4" stroke={LINE} strokeWidth={2} />
        <MayBan x={780} y={1072} s={0.75} ring={has("ring")} />
        {has("ring") && <Glow x={780} y={1040} r={160} k={0.6 + Math.sin(f / 2) * 0.3} />}
      </g>
      {/* nền gạch, chiếu đỏ viền */}
      <path d="M0 1330 L820 1330 L1080 1680 L1080 1920 L0 1920Z" fill="url(#h2Floor)" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1360 + i * i * 9} x2={W} y2={1360 + i * i * 9} stroke="#1A0E0C" strokeWidth={3} opacity={0.5} />)}
      {Array.from({ length: 12 }).map((_, i) => <line key={`v${i}`} x1={180 + i * 50} y1={1330} x2={-420 + i * 150} y2={H} stroke="#1A0E0C" strokeWidth={3} opacity={0.4} />)}
      <path d="M150 1400 L680 1400 L780 1860 L40 1860Z" fill={night ? "#6A5838" : "#C8A060"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={170 + i * 44} y1={1404} x2={60 + i * 62} y2={1856} stroke={night ? "#4A3C24" : "#9A7A40"} strokeWidth={2} />)}
      <path d="M150 1400 L680 1400" stroke={DO} strokeWidth={10} />
      {has("chieu") && (
        <g>
          <rect x={200} y={1560} width={150} height={60} rx={20} fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
          <SoXanh x={276} y={1566} s={0.7} r={-4} />
        </g>
      )}
      {/* hòm công đức ở cửa */}
      {has("hom") && <HomCongDuc x={900} y={1600} s={0.9} />}
      {/* ghế hầu: mặc định quay vào ban (sang trái); quay: quay ra cửa (sang phải) */}
      <GheHau x={620} y={1720} s={1.12} flip={has("quay")} khan={has("quay")} glow={has("quay") && night} />
      {has("khan") && (
        <path d="M690 1736 Q740 1694 810 1714 Q880 1698 910 1742 Q850 1774 770 1764 Q710 1774 690 1736Z" fill="#D02A22" stroke={LINE} strokeWidth={3} />
      )}
      {/* vấn hầu: nến hai bên chiếu, khói, mâm lễ */}
      {hau && (
        <g>
          {[[120, 1420], [700, 1420], [70, 1700]].map(([x, y], i) => <Nen key={i} x={x} y={y} s={1.1} seed={i * 3} />)}
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${300 + i * 60} 1000 q${Math.sin(f / 20 + i) * 40} -260 ${-20 + i * 10} -560`} stroke="#F0E6D6" strokeWidth={6} fill="none" opacity={0.22} />
          ))}
          <Glow x={400} y={1300} r={620} k={0.5 * flick} />
        </g>
      )}
      {/* đêm: đèn dầu lạc là nguồn sáng duy nhất, trăng lạnh qua khe cửa */}
      {night && (
        <g>
          <rect width={W} height={H} fill="#06081A" opacity={0.42} />
          <Glow x={210} y={930} r={260} k={0.9 * flick} />
          <Glow x={590} y={930} r={260} k={0.9 * flick} />
          <path d="M950 1505 L960 1508 L700 1920 L640 1920Z" fill="#B4C8FF" opacity={0.12} />
        </g>
      )}
      {!night && !hau && <rect width={W} height={H} fill="#FFF4D8" opacity={0.05} />}
      {/* tiền cảnh: mép cột trái */}
      <rect x={-10} y={0} width={50} height={H} fill={night ? "#120C0E" : "#3A2016"} stroke={LINE} strokeWidth={4} />
    </g>
  );
};

/* ---------- VƯỜN NHÃN nhìn ra GIAN ĐIỆN (nhà nhỏ mái ngói riêng trong vườn, cửa gỗ lim khóa móc đồng, câu đối, hai bậc gạch).
 * Bên trái là góc nhà ba gian. (đứng trước cửa điện: x≈0.62 y≈1760 size 620 back; giữa sân: y≈1780)
 * variants: (ngày) · tang (rạp tang trắng xanh ở nhà chính, khăn trắng, người đi lại xa) · dem (đêm, khe cửa sáng đèn dầu)
 *           locked (ổ khóa đồng đã cài) · rain (mưa) ---------- */
export const H2Vuon: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("dem"); // không dùng chữ "night" để khỏi bị lớp đêm chung phủ tối mất khe cửa
  const tang = has("tang");
  const flick = 0.85 + Math.sin(f / 5) * 0.1;
  return (
    <g>
      <defs>
        <linearGradient id="h2Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={night ? "#1A2650" : tang ? "#9AA4AE" : "#8AB4D8"} />
          <stop offset="100%" stopColor={night ? "#3A4470" : tang ? "#D6D8D4" : "#E4ECE4"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#h2Sky)" />
      {night && <circle cx={860} cy={260} r={46} fill="#E8ECF4" opacity={0.85} />}
      {/* rặng tre xa */}
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M${i * 82} 900 q${-10 + Math.sin(f / 34 + i) * 8} -220 ${18} -380`} stroke={night ? "#101A18" : "#5A7A4A"} strokeWidth={12} fill="none" />
      ))}
      <rect x={0} y={880} width={W} height={60} fill={night ? "#0E1614" : "#6A8A5A"} />
      {/* góc nhà ba gian bên trái: tường vôi, mái ngói, cửa bức bàn */}
      <g>
        <path d="M-40 640 L380 640 L420 760 L-40 760Z" fill={night ? "#2A1612" : "#8A3A2A"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-40 + i * 50} 650 l20 106`} stroke={night ? "#1A0C0A" : "#6A2A1E"} strokeWidth={4} />)}
        <rect x={-20} y={760} width={400} height={500} fill={night ? "#2A2830" : "#E6DCC4"} stroke={LINE} strokeWidth={4} />
        {[40, 170, 300].map((x) => <rect key={x} x={x - 50} y={820} width={100} height={440} fill={night ? "#1A1210" : "#6A4028"} stroke={LINE} strokeWidth={3} />)}
        {night && <rect x={140} y={840} width={60} height={400} fill="#FFC860" opacity={0.25} />}
      </g>
      {/* rạp tang trước nhà chính */}
      {tang && (
        <g>
          <path d="M-30 560 L470 560 L450 660 L-30 660Z" fill="#3A6AA8" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={-20 + i * 100} y={560} width={50} height={100} fill="#F4F0E8" opacity={0.9} />)}
          {[10, 440].map((x) => <line key={x} x1={x} y1={660} x2={x} y2={1330} stroke="#9A9A9A" strokeWidth={10} />)}
          <path d="M30 680 L30 980 M410 680 L410 980" stroke="#F4F0E8" strokeWidth={26} />
          {/* người đội khăn tang xa, bóng mờ */}
          {[[90, 1180], [170, 1200], [260, 1176], [350, 1196]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x + Math.sin(f / 40 + i) * 3} ${y})`} opacity={0.75}>
              <path d="M-26 0 L26 0 L20 -110 L-20 -110Z" fill={i % 2 ? "#3A3440" : "#4A4A52"} />
              <circle cx={0} cy={-130} r={22} fill="#D8B898" />
              <path d="M-26 -136 Q0 -170 26 -136 L30 -120 L-30 -120Z" fill="#F4F0E8" />
            </g>
          ))}
          {/* hương khói trước ban vong */}
          {[0, 1].map((i) => (
            <path key={i} d={`M${220 + i * 18} 1060 q${Math.sin(f / 18 + i) * 26} -160 ${-10} -300`} stroke="#EEE" strokeWidth={5} fill="none" opacity={0.35} />
          ))}
        </g>
      )}
      {/* cây nhãn lớn: thân trái-giữa, tán phủ trên điện */}
      <path d="M440 1500 Q420 1100 440 860 Q450 760 420 640" stroke={night ? "#1A1210" : "#5A4030"} strokeWidth={46} fill="none" />
      <path d="M440 900 Q340 780 260 720" stroke={night ? "#1A1210" : "#5A4030"} strokeWidth={22} fill="none" />
      <ellipse cx={420} cy={520} rx={360} ry={230} fill={night ? "#0E1A14" : "#3E6A36"} />
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2;
        const r = i % 2 ? 0.55 : 1;
        return (
          <ellipse key={i} cx={420 + Math.cos(a) * 300 * r + Math.sin(f / 50 + i) * 4} cy={520 + Math.sin(a) * 180 * r} rx={130} ry={90}
            fill={night ? (i % 3 ? "#13241A" : "#0E1A14") : i % 3 === 0 ? "#355E30" : i % 3 === 1 ? "#4E7A40" : "#5E8A4A"} stroke={LINE} strokeWidth={3} />
        );
      })}
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={`q${i}`} cx={200 + ((i * 137) % 440)} cy={420 + ((i * 89) % 220)} r={9} fill={night ? "#3A3A20" : "#C8A848"} stroke={LINE} strokeWidth={1.5} />
      ))}
      {/* gian điện riêng trong vườn */}
      <g>
        {/* mái ngói cong hai đầu đao */}
        <path d="M480 880 L1100 880 L1100 960 L470 960Z" fill={night ? "#2A100C" : "#9A3A26"} stroke={LINE} strokeWidth={5} />
        <path d="M470 960 Q440 930 450 890 Q480 920 520 930Z" fill={night ? "#2A100C" : "#9A3A26"} stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${500 + i * 52} 890 l14 66`} stroke={night ? "#180806" : "#6A2418"} strokeWidth={4} />)}
        {/* tường vôi vàng */}
        <rect x={500} y={960} width={600} height={720} fill={night ? "#2E2A32" : "#E8C878"} stroke={LINE} strokeWidth={5} />
        {/* câu đối đỏ hai bên cửa */}
        {[560, 1020].map((x) => (
          <g key={x}>
            <rect x={x - 26} y={1040} width={52} height={460} fill={night ? "#4A1410" : DO} stroke={LINE} strokeWidth={3} />
            {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x} cy={1090 + k * 90} r={14} fill="none" stroke={GOLD} strokeWidth={3} />)}
          </g>
        ))}
        {/* biển đỏ trên cửa, hai đèn lồng đỏ dưới hiên */}
        <rect x={660} y={972} width={280} height={44} rx={6} fill={DO} stroke={LINE} strokeWidth={3} />
        {[700, 760, 820, 880].map((x) => <circle key={x} cx={x + 10} cy={994} r={12} fill="none" stroke={GOLD} strokeWidth={3} />)}
        {[590, 1010].map((x, i) => (
          <g key={x} transform={`translate(${x} ${966}) rotate(${Math.sin(f / 22 + i) * 3})`}>
            <line x1={0} y1={0} x2={0} y2={30} stroke="#3A2A20" strokeWidth={3} />
            <ellipse cx={0} cy={70} rx={30} ry={42} fill={night ? "#E8442A" : "#C8302A"} stroke={LINE} strokeWidth={3} />
            {night && <circle cx={0} cy={70} r={60} fill="#FF6A3A" opacity={0.25} />}
            <path d="M-6 112 L-6 130 M6 112 L6 130" stroke={GOLD} strokeWidth={3} />
          </g>
        ))}
        {/* hai cánh cửa gỗ lim */}
        <rect x={620} y={1020} width={360} height={600} fill={LIM} stroke={LINE} strokeWidth={6} />
        <path d="M800 1020 L800 1620" stroke="#24120A" strokeWidth={6} />
        {[1120, 1300, 1480].map((yy) => <path key={yy} d={`M630 ${yy} L970 ${yy}`} stroke={LIM_L} strokeWidth={6} />)}
        {/* khe cửa sáng đèn dầu (đêm) */}
        {night && (
          <g>
            <path d="M800 1024 L800 1616" stroke="#FFD080" strokeWidth={9} opacity={0.85 * flick} />
            <path d="M624 1616 L976 1616" stroke="#FFC860" strokeWidth={5} opacity={0.7 * flick} />
            <path d="M800 1616 L640 1920 L960 1920Z" fill="#FFC860" opacity={0.28 * flick} />
            <Glow x={800} y={1320} r={420} k={1 * flick} />
            <rect x={624} y={1024} width={352} height={592} fill="#FFB850" opacity={0.1 * flick} />
          </g>
        )}
        {/* khoen cài + ổ khóa đồng */}
        <path d="M780 1300 L820 1300" stroke="#8A8A90" strokeWidth={8} />
        {(has("locked") || night) && (
          <g transform="translate(800 1330)">
            <path d="M-16 -6 Q-16 -40 0 -40 Q16 -40 16 -6" stroke="#9A9AA0" strokeWidth={7} fill="none" />
            <rect x={-26} y={-8} width={52} height={60} rx={8} fill={GOLD_D} stroke={LINE} strokeWidth={3} />
            <circle cx={0} cy={18} r={6} fill="#2A1A0A" />
            <rect x={-2} y={18} width={4} height={14} fill="#2A1A0A" />
          </g>
        )}
        {/* bậc gạch */}
        <rect x={590} y={1620} width={420} height={40} fill={night ? "#3A2A28" : "#A85A3A"} stroke={LINE} strokeWidth={4} />
        <rect x={560} y={1660} width={480} height={40} fill={night ? "#2E2220" : "#984A30"} stroke={LINE} strokeWidth={4} />
      </g>
      {/* sân gạch */}
      <path d="M0 1500 L1080 1500 L1080 1920 L0 1920Z" fill={night ? "#2A1E1E" : "#B8604A"} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1520 + i * i * 9} x2={W} y2={1520 + i * i * 9} stroke="#7A3422" strokeWidth={3} opacity={0.5} />)}
      {/* lại vẽ đè bậc gạch phía trước sân */}
      <rect x={560} y={1660} width={480} height={40} fill={night ? "#2E2220" : "#984A30"} stroke={LINE} strokeWidth={4} />
      {/* cây hương đá ngoài trời trước điện */}
      <g transform="translate(470 1660)">
        <rect x={-34} y={-220} width={68} height={220} fill={night ? "#4A4A50" : "#A8A49C"} stroke={LINE} strokeWidth={4} />
        <path d="M-50 -220 L50 -220 L36 -256 L-36 -256Z" fill={night ? "#5A3A30" : "#9A3A26"} stroke={LINE} strokeWidth={3} />
        <rect x={-22} y={-200} width={44} height={50} fill={night ? "#2A2228" : "#E8E0CC"} stroke={LINE} strokeWidth={2} />
        <rect x={-50} y={0} width={100} height={20} fill={night ? "#3A3A40" : "#8A8680"} stroke={LINE} strokeWidth={3} />
      </g>
      {/* tiền cảnh: chum nước trái, cành nhãn rủ góc trên */}
      <g transform="translate(90 1760)">
        <ellipse cx={0} cy={0} rx={100} ry={120} fill={night ? "#2A1E1A" : "#6A4A3A"} stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-110} rx={76} ry={18} fill="#3A2A22" stroke={LINE} strokeWidth={3} />
      </g>
      <path d={`M1080 60 Q900 120 820 ${260 + Math.sin(f / 30) * 6}`} stroke={night ? "#0E0A08" : "#4A3424"} strokeWidth={14} fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={1000 - i * 50} cy={100 + i * 44 + Math.sin(f / 30 + i) * 4} rx={60} ry={30} fill={night ? "#0E1A14" : "#3E6A36"} stroke={LINE} strokeWidth={3} transform={`rotate(-30 ${1000 - i * 50} ${100 + i * 44})`} />
      ))}
      {has("rain") && (
        <g opacity={0.5}>
          {Array.from({ length: 60 }).map((_, i) => {
            const x = (i * 97) % 1100;
            const y = ((i * 131 + f * 38) % 2000) - 80;
            return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 70} stroke="#C8D4E0" strokeWidth={3} />;
          })}
        </g>
      )}
      {night && <rect width={W} height={H} fill="#04061A" opacity={0.12} />}
      {tang && <rect width={W} height={H} fill="#C8CCD4" opacity={0.08} />}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */

const NenCan: React.FC<{ c: string; id: string }> = ({ c, id }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="50%" r="62%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </>
);

const SO_TRAI: [string, string, boolean][] = [
  ["Bà Thìn · xóm Đông", "5 tr", false],
  ["Ông Sửu · xóm Bến", "2 tr 5", false],
  ["Cô Lành · Dạ Trạch", "3 tr", true],
  ["Bà Tơ · xóm Chợ", "1 tr", true],
  ["Anh Quế · Tân Dân", "4 tr", false],
  ["Chị Hậu · xóm Đông", "2 tr", true],
  ["Bà Nhỡ · Hàm Tử", "1 tr 5", false],
  ["Ông Lượng · xóm Bến", "3 tr", true],
];
const SO_PHAI: [string, string, boolean][] = [
  ["Cô Thoa · Bình Minh", "2 tr", false],
  ["Bà Gái · xóm Giữa", "1 tr", true],
  ["Chú Toản · Đông Kết", "5 tr", false],
  ["Bà Mơ · xóm Chợ", "500 nghìn", true],
  ["Chị Huệ · Tân Châu", "3 tr", false],
  ["Ông Cửu · Hàm Tử", "2 tr", true],
  ["Bà Lự · xóm Đông", "1 tr", false],
  ["Cô Nhài · Dạ Trạch", "2 tr 5", false],
];

/** Sổ con nhang mở: mỗi dòng một cái tên, cạnh là con số mực đỏ, vài dòng đã gạch ngang bằng mực đỏ. */
const SoMo: React.FC<{ torch?: boolean }> = ({ torch }) => {
  const f = useCurrentFrame();
  const Page: React.FC<{ x: number; rows: [string, string, boolean][]; flip?: boolean }> = ({ x, rows, flip }) => (
    <g transform={`translate(${x} 560)`}>
      <path d={flip ? "M0 0 L400 -20 L400 820 L0 840Z" : "M0 -20 L400 0 L400 840 L0 820Z"} fill="#EFE4C8" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={20} y1={110 + i * 84} x2={380} y2={110 + i * 84} stroke="#9AB0C8" strokeWidth={2} />)}
      <line x1={286} y1={20} x2={286} y2={820} stroke="#D08A8A" strokeWidth={2} />
      {rows.map(([ten, so, gach], i) => (
        <g key={i} transform={`translate(0 ${100 + i * 84})`}>
          <text x={28} y={0} fontFamily={HAND} fontStyle="italic" fontSize={30} fill="#1E2A4A">{ten}</text>
          <text x={296} y={0} fontFamily={HAND} fontStyle="italic" fontWeight={700} fontSize={32} fill="#B81E1A">{so}</text>
          {gach && <path d="M22 -10 Q200 -16 384 -8" stroke="#B81E1A" strokeWidth={4} fill="none" />}
        </g>
      ))}
    </g>
  );
  return (
    <g>
      <NenCan c={torch ? "#4A3A2A" : "#6A4A2E"} id="h2cuSo" />
      {/* bìa xanh dưới hai trang */}
      <path d="M120 520 L540 560 L960 520 L980 1440 L540 1440 L100 1440Z" fill="#2E5A7A" stroke={LINE} strokeWidth={5} />
      <Page x={130} rows={SO_TRAI} />
      <Page x={550} rows={SO_PHAI} flip />
      <path d="M540 540 L540 1420" stroke="#8A7A5A" strokeWidth={6} />
      <text x={150} y={500} fontFamily={HAND} fontStyle="italic" fontSize={34} fill="#F2E8D0" opacity={0.9}>trang 14</text>
      {torch && <ellipse cx={520 + Math.sin(f / 20) * 20} cy={920} rx={420} ry={360} fill="#FFF6D8" opacity={0.14} />}
      {/* bút mực đỏ */}
      <g transform="translate(820 1480) rotate(-28)">
        <rect x={-14} y={-200} width={28} height={220} rx={10} fill="#8A1A1A" stroke={LINE} strokeWidth={3} />
        <path d="M-14 20 L0 60 L14 20Z" fill={GOLD} stroke={LINE} strokeWidth={2} />
      </g>
    </g>
  );
};

/** Bàn tay phải nắm chặt chiếc chìa khóa đồng: khớp trắng bệch, đầu chìa thò lên trên nắm tay, thân chìa thò dưới. */
const TayKhoa: React.FC = () => {
  const f = useCurrentFrame();
  const tremble = Math.sin(f * 1.3) * 1.5;
  const SK = "#E4BC98";
  return (
    <g>
      <NenCan c="#3A3A48" id="h2cuTay" />
      {/* vải chăn kẻ dưới tay */}
      <path d="M0 1240 Q540 1180 1080 1260 L1080 1920 L0 1920Z" fill="#4A5A7A" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${1300 + i * 100} Q540 ${1240 + i * 100} 1080 ${1320 + i * 100}`} stroke="#3A4868" strokeWidth={8} fill="none" />)}
      <g transform={`translate(${560 + tremble} 960)`}>
        {/* đầu chìa (tay cầm vòng) thò trên nắm tay */}
        <g transform="translate(-30 -300)">
          <path d="M-70 0 Q-70 -110 0 -110 Q70 -110 70 0 Q70 50 30 60 L-30 60 Q-70 50 -70 0Z" fill={GOLD} stroke={LINE} strokeWidth={5} />
          <ellipse cx={0} cy={-20} rx={34} ry={40} fill="#2A2228" stroke={LINE} strokeWidth={4} />
          <path d="M-50 -60 Q-30 -90 10 -92" stroke="#FFF0B0" strokeWidth={6} fill="none" opacity={0.7} />
        </g>
        {/* cổ tay, ống tay áo */}
        <path d="M200 120 L520 260 L520 520 L160 360Z" fill="#5A6A7A" stroke={LINE} strokeWidth={5} />
        <path d="M120 -40 Q260 20 260 200 L150 260 Q80 140 60 60Z" fill={SK} stroke={LINE} strokeWidth={5} />
        {/* nắm tay: bốn ngón gập, khớp trắng */}
        <path d="M-200 -200 Q-230 -40 -170 120 Q-60 200 80 150 Q170 100 160 -60 Q150 -220 20 -240 Q-120 -250 -200 -200Z" fill={SK} stroke={LINE} strokeWidth={6} />
        {[-150, -70, 10, 86].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 36} ${-150 + i * 6} Q${x} ${-196 + i * 4} ${x + 36} ${-150 + i * 6}`} stroke={LINE} strokeWidth={4} fill="none" />
            <ellipse cx={x} cy={-176 + i * 5} rx={22} ry={12} fill="#F8F0EA" opacity={0.95} />
          </g>
        ))}
        {[-110, -30, 50].map((x) => <path key={x} d={`M${x} -140 Q${x + 4} -20 ${x - 10} 100`} stroke="#B88A68" strokeWidth={4} fill="none" />)}
        {/* ngón cái đè ngang */}
        <path d="M-190 -30 Q-60 -90 70 -70 Q110 -60 100 -20 Q-40 -10 -170 40Z" fill="#E8C4A2" stroke={LINE} strokeWidth={5} />
        <ellipse cx={72} cy={-46} rx={20} ry={14} fill="#F2DCC8" stroke={LINE} strokeWidth={2} />
        {/* thân chìa thò dưới nắm tay */}
        <rect x={-54} y={150} width={26} height={200} fill={GOLD_D} stroke={LINE} strokeWidth={4} />
        <path d="M-54 300 L-90 300 L-90 330 L-70 330 L-70 350 L-54 350Z" fill={GOLD_D} stroke={LINE} strokeWidth={3} />
      </g>
      <Glow x={540} y={700} r={500} k={0.25} />
    </g>
  );
};

/** Điện thoại Nokia đen đổ chuông trên đầu giường: màn hình xanh sáng "ĐIỆN MẸ" và số máy bàn. */
const Nokia: React.FC = () => {
  const f = useCurrentFrame();
  const buzz = Math.sin(f * 2.1) * 4;
  const on = 0.75 + Math.sin(f / 3) * 0.25;
  return (
    <g>
      <NenCan c="#1E2232" id="h2cuNokia" />
      <path d="M0 1500 Q540 1440 1080 1520 L1080 1920 L0 1920Z" fill="#2A2A36" />
      <Glow x={540} y={820} r={560} k={0.45 * on} />
      <g transform={`translate(${540 + buzz} 1000) rotate(-6)`}>
        <rect x={-210} y={-520} width={420} height={1000} rx={80} fill="#2A2C32" stroke={LINE} strokeWidth={8} />
        <rect x={-190} y={-500} width={380} height={960} rx={70} fill="#34363E" />
        <rect x={-60} y={-470} width={120} height={14} rx={7} fill="#15161A" />
        {/* màn hình */}
        <rect x={-150} y={-420} width={300} height={260} rx={14} fill="#0E1A10" stroke="#15161A" strokeWidth={6} />
        <rect x={-136} y={-406} width={272} height={232} rx={8} fill="#7ACB8A" opacity={on} />
        <text x={0} y={-350} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={700} fontSize={30} fill="#10301A">Đang gọi đến</text>
        <text x={0} y={-290} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={700} fontSize={46} fill="#10301A">ĐIỆN MẸ</text>
        <text x={0} y={-226} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={700} fontSize={32} fill="#10301A">0321 3 86 72 04</text>
        {/* phím */}
        <path d="M-120 -110 Q0 -150 120 -110 L120 -60 Q0 -90 -120 -60Z" fill="#4A4C54" stroke="#15161A" strokeWidth={3} />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={-130 + (i % 3) * 92} y={-20 + Math.floor(i / 3) * 96} width={76} height={64} rx={20} fill="#4A4C54" stroke="#15161A" strokeWidth={3} />
        ))}
      </g>
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M${300 - k * 40} ${560 - k * 30} q-30 60 0 120 M${780 + k * 40} ${560 - k * 30} q30 60 0 120`} stroke="#9ADCA8" strokeWidth={6} fill="none" opacity={((f / 6 + k) % 3) / 3} />
      ))}
    </g>
  );
};

const CLOSEUP_H2_LIST: Record<string, [string, React.FC]> = {
  h2So: ["Sổ con nhang mở: tên người, con số mực đỏ, vài dòng gạch đỏ", () => <SoMo />],
  h2SoDem: ["Sổ con nhang dưới ánh đèn pin ban đêm", () => <SoMo torch />],
  h2TayKhoa: ["Bàn tay nắm chặt chìa khóa đồng, khớp trắng bệch", TayKhoa],
  h2Nokia: ["Nokia đổ chuông: ĐIỆN MẸ, số máy bàn", Nokia],
};
export const CLOSEUP_H2 = Object.keys(CLOSEUP_H2_LIST);
export const CLOSEUP_H2_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_H2_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupH2: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_H2_LIST[item]?.[1];
  return C ? <C /> : null;
};

