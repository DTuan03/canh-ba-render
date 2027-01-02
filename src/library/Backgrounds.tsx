import React from "react";
import { useCurrentFrame } from "remotion";
import { LINE } from "./Character";

export const W = 1080;
export const H = 1920;
export const FLOOR_Y = 1260;

/* ---------- Mảnh dùng chung ---------- */

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.42 }) => (
  <>
    <defs>
      <radialGradient id="vig" cx="50%" cy="48%" r="72%">
        <stop offset="50%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={strength} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#vig)" />
  </>
);

export const Cloud: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#D9B48F" }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 40 C0 0 60 0 60 30 C60 -10 130 -10 130 30 C150 10 190 30 170 50 C140 70 100 40 90 60"
    fill="none"
    stroke={color}
    strokeWidth={6}
    strokeLinecap="round"
  />
);

export const WoodFloor: React.FC<{ y?: number; color?: string; line?: string }> = ({ y = FLOOR_Y, color = "#9A6B47", line = "#86593A" }) => (
  <g>
    <rect y={y} width={W} height={H - y} fill={color} />
    {Array.from({ length: 12 }).map((_, i) => {
      const yy = y + 20 + i * i * 6 + i * 26;
      return <line key={i} x1={0} x2={W} y1={yy} y2={yy} stroke={line} strokeWidth={3} />;
    })}
    {Array.from({ length: 9 }).map((_, i) => (
      <line key={`v${i}`} x1={540 + (i - 4) * 70} y1={y} x2={540 + (i - 4) * 260} y2={H} stroke={line} strokeWidth={2} opacity={0.5} />
    ))}
    <defs>
      <linearGradient id="floorShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#000" stopOpacity={0.22} />
        <stop offset="25%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.18} />
      </linearGradient>
    </defs>
    <rect y={y} width={W} height={H - y} fill="url(#floorShade)" />
    <rect y={y - 6} width={W} height={12} fill="#6E4A31" stroke={LINE} strokeWidth={3} />
  </g>
);

/** Ngọn nến có lửa chập chờn + khói bay. */
export const Candle: React.FC<{ x: number; y: number; seed: number; smoke?: boolean }> = ({ x, y, seed, smoke = true }) => {
  const f = useCurrentFrame() + seed * 13;
  const flick = 1 + Math.sin(f / 2.3) * 0.12 + Math.sin(f / 5.1) * 0.08;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={-46} r={30 * flick} fill="#FFC86B" opacity={0.14} />
      <rect x={-9} y={-30} width={18} height={56} fill="#F4EEDD" stroke={LINE} strokeWidth={3} />
      <g transform={`translate(0 -32) scale(${0.9 + flick * 0.1} ${flick})`}>
        <path d="M0 -26 Q11 -8 0 0 Q-11 -8 0 -26Z" fill="#F6B53C" stroke={LINE} strokeWidth={2} />
      </g>
      {smoke &&
        [0, 1, 2].map((k) => {
          const t = ((f + k * 30) % 90) / 90;
          return (
            <path
              key={k}
              d={`M0 ${-70 - t * 160} q${12 * Math.sin(t * 6 + k)} -18 0 -36 q${-12 * Math.sin(t * 6 + k)} -18 0 -36`}
              stroke="#E8DCCB"
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
              opacity={0.55 * (1 - t)}
            />
          );
        })}
    </g>
  );
};

/** Đèn lồng đỏ đung đưa. */
export const Lantern: React.FC<{ x: number; y: number; seed: number }> = ({ x, y, seed }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 22 + seed) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <line x1={0} y1={-90} x2={0} y2={-38} stroke={LINE} strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={44} ry={40} fill="#D9473A" stroke={LINE} strokeWidth={3} />
      <path d="M-22 -36 Q-30 0 -22 36 M22 -36 Q30 0 22 36 M0 -40 L0 40" stroke="#A8322A" strokeWidth={2.5} fill="none" />
      <rect x={-18} y={-46} width={36} height={10} fill="#E9B949" stroke={LINE} strokeWidth={2.5} />
      <rect x={-18} y={36} width={36} height={10} fill="#E9B949" stroke={LINE} strokeWidth={2.5} />
      
    </g>
  );
};

export const Pillar: React.FC<{ x: number; w?: number; top?: number; bottom?: number }> = ({ x, w = 70, top = 0, bottom = FLOOR_Y }) => (
  <g>
    <rect x={x} y={top} width={w} height={bottom - top} fill="#B83A2E" stroke={LINE} strokeWidth={4} />
    <rect x={x + 10} y={top} width={8} height={bottom - top} fill="#D25A48" />
    <rect x={x - 8} y={bottom - 40} width={w + 16} height={40} fill="#8A5A3A" stroke={LINE} strokeWidth={4} />
    {[260, 520].map((yy) => (
      <rect key={yy} x={x - 4} y={yy} width={w + 8} height={14} fill="#E3B23C" stroke={LINE} strokeWidth={3} />
    ))}
  </g>
);

/* ---------- Bối cảnh ---------- */

const Spotlight: React.FC<{ cold?: boolean }> = ({ cold }) => (
  <g>
    <defs>
      <radialGradient id="spot" cx="50%" cy="62%" r="60%">
        <stop offset="0%" stopColor={cold ? "#3E5670" : "#5A3E52"} />
        <stop offset="70%" stopColor={cold ? "#152232" : "#24182A"} />
        <stop offset="100%" stopColor={cold ? "#080E16" : "#120B16"} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#spot)" />
  </g>
);

/** Xưởng mộc: tường ván, xà nhà, cửa sổ có nắng, giá dụng cụ, bàn chạm. */
const Workshop: React.FC<{ night?: boolean; variant?: string }> = ({ night, variant }) => {
  const f = useCurrentFrame();
  const lamp = 1 + Math.sin(f / 3) * 0.06 + Math.sin(f / 7.3) * 0.05;
  return (
    <g>
      <rect width={W} height={H} fill="#D9B98E" />
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={i} x1={i * 120 + 30} x2={i * 120 + 30} y1={0} y2={FLOOR_Y} stroke="#C4A176" strokeWidth={5} />
      ))}
      {/* Xà ngang */}
      <rect y={110} width={W} height={56} fill="#6E4A31" stroke={LINE} strokeWidth={4} />
      <rect y={0} width={W} height={110} fill="#5A3B27" />
      {/* Cửa sổ chấn song + vệt nắng */}
      <g transform="translate(120 360)">
        <rect width={260} height={300} fill={night ? "#22305A" : "#F6E8B8"} stroke={LINE} strokeWidth={6} />
        {night && <circle cx={180} cy={90} r={44} fill="#F6E7B0" />}
        {[52, 104, 156, 208].map((x) => (
          <rect key={x} x={x - 6} y={0} width={12} height={300} fill="#6E4A31" stroke={LINE} strokeWidth={2} />
        ))}
      </g>
      {!night && <path d="M120 660 L380 660 L700 1260 L260 1260Z" fill="#FFF3C9" opacity={0.28} />}
      {/* Giá dụng cụ */}
      <g transform="translate(600 330)">
        <rect x={0} y={0} width={360} height={20} fill="#6E4A31" stroke={LINE} strokeWidth={3} />
        <rect x={0} y={190} width={360} height={20} fill="#6E4A31" stroke={LINE} strokeWidth={3} />
        {/* cưa */}
        <path d="M30 20 L150 20 L150 70 L30 110Z" fill="#B9C2CC" stroke={LINE} strokeWidth={3} />
        <rect x={140} y={18} width={40} height={30} rx={8} fill="#8A5A36" stroke={LINE} strokeWidth={3} />
        {/* đục treo */}
        {[220, 260, 300, 330].map((x, k) => (
          <g key={x}>
            <rect x={x} y={20} width={14} height={50 + k * 6} rx={4} fill="#A07448" stroke={LINE} strokeWidth={2} />
            <rect x={x + 3} y={70 + k * 6} width={8} height={40} fill="#B9C2CC" stroke={LINE} strokeWidth={2} />
          </g>
        ))}
        {/* hũ, cuộn dây */}
        <rect x={40} y={130} width={60} height={60} rx={12} fill="#7A8A6A" stroke={LINE} strokeWidth={3} />
        <circle cx={180} cy={160} r={30} fill="#C9A26B" stroke={LINE} strokeWidth={3} />
        <circle cx={180} cy={160} r={10} fill="#8A5A36" stroke={LINE} strokeWidth={2} />
        <rect x={250} y={140} width={90} height={50} fill="#B07A4A" stroke={LINE} strokeWidth={3} />
      </g>
      {/* Bàn chạm + tấm gỗ */}
      <g transform="translate(300 980)">
        {(
          <g transform="translate(40 -150)">
            <rect width={400} height={150} rx={6} fill="#C98B4E" stroke={LINE} strokeWidth={5} />
            <rect x={18} y={18} width={364} height={114} rx={4} fill="none" stroke="#9C6634" strokeWidth={4} />
            {variant === "carved" && (
              <g stroke="#7A4A22" strokeWidth={5} fill="none" strokeLinecap="round">
                <path d="M60 75 Q100 30 140 75 Q180 120 220 75 Q260 30 300 75 Q330 105 350 75" />
                <circle cx={200} cy={75} r={22} />
                <path d="M80 100 q20 -16 40 0 M280 100 q20 -16 40 0" />
              </g>
            )}
            {variant === "cracked" && (
              <path d="M210 0 L190 40 L222 70 L196 108 L214 150" stroke={LINE} strokeWidth={7} fill="none" strokeLinejoin="round" />
            )}
            {variant === "plank" && (
              <g stroke="#9C6634" strokeWidth={4} fill="none" strokeLinecap="round">
                <path d="M60 75 Q100 30 140 75" />
              </g>
            )}
          </g>
        )}
        <rect x={0} y={0} width={480} height={36} fill="#8A5A36" stroke={LINE} strokeWidth={4} />
        <rect x={20} y={36} width={30} height={240} fill="#6E4A31" stroke={LINE} strokeWidth={4} />
        <rect x={430} y={36} width={30} height={240} fill="#6E4A31" stroke={LINE} strokeWidth={4} />
      </g>
      <WoodFloor />
      {/* Phoi bào trên sàn */}
      {[
        [180, 1400],
        [820, 1460],
        [640, 1720],
        [300, 1800],
        [920, 1820],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} q20 -24 40 0 q-20 10 -30 -4`} fill="none" stroke="#E7C48F" strokeWidth={5} strokeLinecap="round" />
      ))}
      {night && (
        <>
          <rect width={W} height={H} fill="#0E1638" opacity={0.55} />
          {/* Đèn dầu trên bàn */}
          <g transform="translate(760 940)">
            <defs>
              <radialGradient id="lampGlow">
                <stop offset="0%" stopColor="#FFC979" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#FFB25A" stopOpacity={0} />
              </radialGradient>
            </defs>
            <circle cx={0} cy={-40} r={420 * lamp} fill="url(#lampGlow)" />
            <path d="M-26 40 L26 40 L18 0 L-18 0Z" fill="#B88A3E" stroke={LINE} strokeWidth={3} />
            <path d="M-20 0 Q-26 -50 0 -64 Q26 -50 20 0Z" fill="#F6E7C8" stroke={LINE} strokeWidth={3} opacity={0.9} />
            <g transform={`translate(0 -24) scale(1 ${lamp})`}>
              <path d="M0 -26 Q10 -8 0 0 Q-10 -8 0 -26Z" fill="#F6B53C" />
            </g>
          </g>
        </>
      )}
    </g>
  );
};

/** Sân đình: cây đa, mái đình cong, cột đỏ, sân gạch. */
const DinhOutside: React.FC = () => {
  const f = useCurrentFrame();
  const leaf = Math.sin(f / 20) * 4;
  return (
    <g>
      <rect width={W} height={H} fill="#EBD7AE" />
      <circle cx={880} cy={260} r={80} fill="#F4DE9E" />
      <Cloud x={420} y={200} />
      <Cloud x={700} y={420} s={0.7} />
      {/* Đình */}
      <g transform="translate(360 560)">
        <path d="M-60 170 Q-40 60 120 40 L520 40 Q680 60 700 170 Q660 140 620 150 L20 150 Q-20 140 -60 170Z" fill="#8E3B2E" stroke={LINE} strokeWidth={5} />
        <path d="M60 40 Q320 -40 580 40Z" fill="#A9473A" stroke={LINE} strokeWidth={5} />
        <rect x={20} y={150} width={600} height={360} fill="#E3CFA6" stroke={LINE} strokeWidth={5} />
        {[40, 200, 380, 540].map((x) => (
          <rect key={x} x={x} y={150} width={40} height={360} fill="#B83A2E" stroke={LINE} strokeWidth={4} />
        ))}
        <rect x={250} y={200} width={140} height={60} fill="#E3B23C" stroke={LINE} strokeWidth={4} />
        <rect x={250} y={290} width={140} height={220} fill="#5A3B27" stroke={LINE} strokeWidth={4} />
        <rect x={-20} y={510} width={680} height={30} fill="#BDB2A0" stroke={LINE} strokeWidth={4} />
      </g>
      {/* Cây đa */}
      <g transform="translate(70 40)">
        <path d="M150 1260 Q170 900 140 700 L240 700 Q220 900 260 1260Z" fill="#7A5A45" stroke={LINE} strokeWidth={5} />
        {[170, 200, 230].map((x) => (
          <path key={x} d={`M${x} 720 Q${x - 10} 900 ${x + 6} 1100`} stroke="#5E4434" strokeWidth={4} fill="none" />
        ))}
        <g transform={`translate(${leaf} 0)`}>
          {[
            [60, 560, 150],
            [210, 480, 170],
            [360, 590, 140],
            [140, 680, 120],
            [300, 700, 120],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#5E8A57" : "#4E7A4A"} stroke={LINE} strokeWidth={5} />
          ))}
        </g>
      </g>
      {/* Sân gạch */}
      <rect y={1100} width={W} height={H - 1100} fill="#B9674A" />
      {Array.from({ length: 11 }).map((_, r) => (
        <g key={r}>
          <line x1={0} x2={W} y1={1100 + r * 80} y2={1100 + r * 80} stroke="#9E553C" strokeWidth={3} />
          {Array.from({ length: 7 }).map((__, c) => (
            <line key={c} x1={c * 180 + (r % 2) * 90} x2={c * 180 + (r % 2) * 90} y1={1100 + r * 80} y2={1180 + r * 80} stroke="#9E553C" strokeWidth={3} />
          ))}
        </g>
      ))}
    </g>
  );
};

/** Trong đình: cột đỏ, hoành phi, đèn lồng, ban thờ, nến có khói. */
const DinhInside: React.FC<{ variant?: string }> = ({ variant }) => (
  <g>
    <rect width={W} height={H} fill="#8E3B2E" />
    <rect x={180} y={0} width={720} height={FLOOR_Y} fill="#7A3026" />
    {Array.from({ length: 8 }).map((_, i) => (
      <line key={i} x1={200 + i * 90} x2={200 + i * 90} y1={0} y2={FLOOR_Y} stroke="#6E2A22" strokeWidth={4} />
    ))}
    {/* Hoành phi */}
    <g transform="translate(290 150)">
      <rect width={500} height={150} rx={10} fill={variant === "new" ? "#E9B949" : "#6E2A22"} stroke={LINE} strokeWidth={6} strokeDasharray={variant === "new" ? undefined : "18 14"} />
      {variant === "new" && (
        <>
          <rect x={18} y={18} width={464} height={114} rx={6} fill="none" stroke="#9C6A1E" strokeWidth={4} />
          <text x={250} y={98} textAnchor="middle" fontFamily="-apple-system, Helvetica, Arial" fontWeight={900} fontSize={62} fill="#8E2A1E" letterSpacing={8}>
            PHÚC ĐỨC
          </text>
        </>
      )}
      {variant === "empty" && <rect x={30} y={30} width={440} height={90} rx={6} fill="#5E241D" opacity={0.6} />}
    </g>
    {/* Khám thờ */}
    <g transform="translate(340 420)">
      <path d="M0 360 L40 0 L360 0 L400 360Z" fill="#9A4434" stroke={LINE} strokeWidth={5} />
      <rect x={110} y={90} width={180} height={200} fill="#4A1E18" stroke="#E3B23C" strokeWidth={8} />
      <path d="M140 200 Q200 150 260 200 L260 270 L140 270Z" fill="#E3B23C" stroke={LINE} strokeWidth={4} />
    </g>
    {/* Ban thờ */}
    <rect x={250} y={780} width={580} height={40} fill="#E3B23C" stroke={LINE} strokeWidth={5} />
    <rect x={280} y={820} width={520} height={440} fill="#C0453A" stroke={LINE} strokeWidth={5} />
    <rect x={320} y={860} width={440} height={360} fill="none" stroke="#E3B23C" strokeWidth={4} />
    <Candle x={340} y={754} seed={1} />
    <Candle x={740} y={754} seed={2} />
    {/* Bát hương */}
    <g transform="translate(540 760)">
      <path d="M-40 -30 L40 -30 L30 18 L-30 18Z" fill="#C9A26B" stroke={LINE} strokeWidth={3} />
      {[-14, 0, 14].map((x) => (
        <line key={x} x1={x} y1={-30} x2={x * 1.4} y2={-110} stroke="#B8322C" strokeWidth={4} />
      ))}
    </g>
    <Pillar x={40} />
    <Pillar x={970} />
    <Lantern x={210} y={320} seed={0} />
    <Lantern x={870} y={320} seed={1.6} />
    <WoodFloor color="#8A5A3C" line="#7A4C30" />
  </g>
);

const PaperEnd: React.FC = () => (
  <g>
    <rect width={W} height={H} fill="#EBDDBE" />
    <Cloud x={40} y={140} s={1.2} />
    <Cloud x={720} y={1180} s={1.1} />
  </g>
);

export { Spotlight, Workshop, DinhOutside, DinhInside, PaperEnd };
