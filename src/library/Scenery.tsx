import React from "react";
import { useCurrentFrame } from "remotion";
import { LINE } from "./Character";
import { Candle, Cloud, FLOOR_Y, H, W, WoodFloor } from "./Backgrounds";

/* Bối cảnh làng quê dùng chung cho nhiều chủ đề. Tất cả 1080x1920. */

const Sky: React.FC<{ color?: string; sun?: boolean }> = ({ color = "#EBD7AE", sun = true }) => (
  <g>
    <rect width={W} height={H} fill={color} />
    {sun && <circle cx={860} cy={280} r={80} fill="#F4DE9E" />}
    <Cloud x={120} y={230} />
    <Cloud x={620} y={420} s={0.7} />
  </g>
);

const Bamboo: React.FC<{ x: number; h?: number; seed?: number }> = ({ x, h = 900, seed = 0 }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 26 + seed) * 6;
  return (
    <g transform={`translate(${x} ${1150 - h}) skewX(${sway * 0.3})`}>
      <rect x={-9} y={0} width={18} height={h} fill="#7FA05A" stroke={LINE} strokeWidth={3} />
      {Array.from({ length: Math.floor(h / 110) }).map((_, i) => (
        <g key={i}>
          <line x1={-9} x2={9} y1={i * 110 + 60} y2={i * 110 + 60} stroke={LINE} strokeWidth={3} />
          <path d={`M9 ${i * 110 + 60} q60 -10 90 30 q-50 -6 -90 -30Z`} fill="#6E9446" stroke={LINE} strokeWidth={2} />
          <path d={`M-9 ${i * 110 + 90} q-60 -10 -90 30 q50 -6 90 -30Z`} fill="#6E9446" stroke={LINE} strokeWidth={2} />
        </g>
      ))}
    </g>
  );
};

/** Đường làng dẫn tới cổng làng, hai bên lũy tre. */
const VillageRoad: React.FC = () => (
  <g>
    <Sky />
    <rect y={760} width={W} height={H - 760} fill="#7E9B5E" />
    <Bamboo x={70} h={760} seed={1} />
    <Bamboo x={150} h={640} seed={2} />
    <Bamboo x={950} h={720} seed={3} />
    <Bamboo x={1030} h={600} seed={4} />
    <path d={`M470 760 L610 760 L980 ${H} L100 ${H}Z`} fill="#C2B08F" stroke={LINE} strokeWidth={4} />
    <g transform="translate(540 600)">
      <path d="M-130 0 Q0 -80 130 0Z" fill="#A9473A" stroke={LINE} strokeWidth={4} />
      <rect x={-100} y={0} width={26} height={170} fill="#E3CFA6" stroke={LINE} strokeWidth={4} />
      <rect x={74} y={0} width={26} height={170} fill="#E3CFA6" stroke={LINE} strokeWidth={4} />
      <rect x={-74} y={20} width={148} height={40} fill="#E3B23C" stroke={LINE} strokeWidth={3} />
    </g>
  </g>
);

/** Cánh đồng lúa. variant: "ripe" = lúa chín vàng. */
const RiceField: React.FC<{ ripe?: boolean }> = ({ ripe }) => {
  const f = useCurrentFrame();
  const top = ripe ? "#E3B23C" : "#8DB35A";
  const dark = ripe ? "#C9952B" : "#6E9446";
  return (
    <g>
      <Sky color={ripe ? "#F2DFB2" : "#E6E3C4"} />
      <path d="M0 820 Q260 660 520 800 Q780 670 1080 790 L1080 900 L0 900Z" fill="#A7B98A" stroke={LINE} strokeWidth={4} />
      <rect y={880} width={W} height={H - 880} fill={top} />
      {Array.from({ length: 14 }).map((_, r) => {
        const y = 920 + r * 75;
        const sway = Math.sin(f / 12 + r) * 6;
        return Array.from({ length: 12 }).map((__, c) => {
          const x = c * 95 + (r % 2) * 45;
          return (
            <path key={`${r}-${c}`} d={`M${x} ${y + 30} Q${x + 4 + sway} ${y} ${x + 10 + sway} ${y - 18}`} stroke={dark} strokeWidth={5} fill="none" strokeLinecap="round" />
          );
        });
      })}
      <path d="M0 1300 L1080 1240 L1080 1270 L0 1330Z" fill="#9E7E57" stroke={LINE} strokeWidth={3} />
    </g>
  );
};

/** Bến sông có con đò, nước gợn sóng. */
const River: React.FC = () => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 14) * 6;
  return (
    <g>
      <Sky />
      <path d="M0 860 Q300 800 600 850 Q850 890 1080 840 L1080 920 L0 920Z" fill="#7E9B5E" stroke={LINE} strokeWidth={4} />
      <rect y={900} width={W} height={500} fill="#6FA3B8" />
      {Array.from({ length: 8 }).map((_, i) => {
        const y = 940 + i * 55;
        const dx = (f * (1 + (i % 3) * 0.4) + i * 90) % 300;
        return Array.from({ length: 5 }).map((__, k) => (
          <path key={`${i}-${k}`} d={`M${k * 300 - dx} ${y} q30 -12 60 0`} stroke="#A9D0DE" strokeWidth={4} fill="none" strokeLinecap="round" />
        ));
      })}
      {/* Con đò */}
      <g transform={`translate(700 ${1080 + bob})`}>
        <path d="M-200 0 Q0 70 200 0 L170 -20 L-170 -20Z" fill="#7A4E36" stroke={LINE} strokeWidth={5} />
        <path d="M-90 -20 Q0 -110 90 -20Z" fill="#C9A26B" stroke={LINE} strokeWidth={4} />
        <line x1={180} y1={-20} x2={250} y2={-220} stroke={LINE} strokeWidth={6} />
      </g>
      {/* Bờ đất phía trước */}
      <path d={`M0 1360 Q540 1300 1080 1380 L1080 ${H} L0 ${H}Z`} fill="#B48A5E" stroke={LINE} strokeWidth={4} />
      <rect x={60} y={1300} width={260} height={30} fill="#8A5A36" stroke={LINE} strokeWidth={4} />
    </g>
  );
};

/** Chợ quê: sạp lá, thúng rau quả, mái che. */
const Market: React.FC = () => (
  <g>
    <Sky />
    <rect y={900} width={W} height={H - 900} fill="#C4A27A" />
    {[0, 1, 2].map((i) => {
      const x = 40 + i * 350;
      return (
        <g key={i} transform={`translate(${x} 700)`}>
          <path d="M-20 80 L160 0 L340 80Z" fill={["#C0533F", "#5E8A57", "#D9A441"][i]} stroke={LINE} strokeWidth={5} />
          <rect x={10} y={80} width={14} height={300} fill="#6E4A31" stroke={LINE} strokeWidth={3} />
          <rect x={296} y={80} width={14} height={300} fill="#6E4A31" stroke={LINE} strokeWidth={3} />
          <rect x={0} y={300} width={320} height={40} fill="#A07448" stroke={LINE} strokeWidth={4} />
          {[40, 120, 200, 270].map((bx, k) => (
            <g key={k} transform={`translate(${bx} 300)`}>
              <path d="M-30 0 L30 0 L24 -36 L-24 -36Z" fill="#C99A5B" stroke={LINE} strokeWidth={3} />
              <circle cx={-10} cy={-44} r={13} fill={["#E3B23C", "#7DB35A", "#D9473A", "#F08A3C"][k]} stroke={LINE} strokeWidth={2} />
              <circle cx={10} cy={-46} r={13} fill={["#E3B23C", "#7DB35A", "#D9473A", "#F08A3C"][(k + 1) % 4]} stroke={LINE} strokeWidth={2} />
            </g>
          ))}
        </g>
      );
    })}
    {Array.from({ length: 6 }).map((_, r) => (
      <line key={r} x1={0} x2={W} y1={1250 + r * 110} y2={1250 + r * 110} stroke="#AE8C64" strokeWidth={3} />
    ))}
  </g>
);

/** Cổng chùa: mái cong, chuông, cây bồ đề, bậc đá. */
const Pagoda: React.FC = () => (
  <g>
    <Sky />
    <g transform="translate(540 520)">
      <path d="M-360 160 Q-330 70 -200 60 L200 60 Q330 70 360 160 Q320 130 280 140 L-280 140 Q-320 130 -360 160Z" fill="#7A3A2E" stroke={LINE} strokeWidth={5} />
      <path d="M-220 60 Q0 -40 220 60Z" fill="#8E3B2E" stroke={LINE} strokeWidth={5} />
      <path d="M-260 330 Q-230 250 -140 240 L140 240 Q230 250 260 330 Q230 310 200 318 L-200 318 Q-230 310 -260 330Z" fill="#7A3A2E" stroke={LINE} strokeWidth={5} />
      <rect x={-240} y={140} width={480} height={100} fill="#E8DCC4" stroke={LINE} strokeWidth={5} />
      <rect x={-220} y={318} width={440} height={300} fill="#E8DCC4" stroke={LINE} strokeWidth={5} />
      <path d="M-70 618 L-70 440 Q0 380 70 440 L70 618Z" fill="#5A3B27" stroke={LINE} strokeWidth={4} />
      <rect x={-90} y={160} width={180} height={56} fill="#E3B23C" stroke={LINE} strokeWidth={4} />
      {/* chuông */}
      <path d="M-170 380 Q-170 330 -140 330 Q-110 330 -110 380 L-100 420 L-180 420Z" fill="#B88A3E" stroke={LINE} strokeWidth={3} />
    </g>
    <rect y={1140} width={W} height={H - 1140} fill="#BDB2A0" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={300 - i * 40} y={1140 + i * 40} width={480 + i * 80} height={40} fill="#A89D8A" stroke={LINE} strokeWidth={3} />
    ))}
    {Array.from({ length: 8 }).map((_, r) => (
      <line key={r} x1={0} x2={W} y1={1280 + r * 85} y2={1280 + r * 85} stroke="#A89D8A" strokeWidth={3} />
    ))}
    {/* cây bồ đề */}
    <g transform="translate(900 300)">
      <path d="M40 840 Q60 600 30 420 L110 420 Q90 600 120 840Z" fill="#7A5A45" stroke={LINE} strokeWidth={5} />
      {[
        [0, 300, 140],
        [140, 260, 150],
        [60, 160, 130],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#5E8A57" : "#4E7A4A"} stroke={LINE} strokeWidth={5} />
      ))}
    </g>
  </g>
);

/** Gian nhà quê: tường vôi, bàn thờ nhỏ, phản gỗ, cửa sổ, nón treo. variant "night" có đèn dầu. */
const HomeInside: React.FC<{ night?: boolean }> = ({ night }) => {
  const f = useCurrentFrame();
  const lamp = 1 + Math.sin(f / 3) * 0.06 + Math.sin(f / 7.3) * 0.05;
  return (
    <g>
      <rect width={W} height={H} fill="#E3D3B4" />
      <rect y={0} width={W} height={120} fill="#6E4A31" />
      <rect y={120} width={W} height={30} fill="#8A5A36" stroke={LINE} strokeWidth={4} />
      {/* cửa sổ */}
      <g transform="translate(90 380)">
        <rect width={240} height={280} fill={night ? "#22305A" : "#BFD9C2"} stroke={LINE} strokeWidth={6} />
        {night && <circle cx={170} cy={80} r={36} fill="#F6E7B0" />}
        {[48, 96, 144, 192].map((x) => (
          <rect key={x} x={x - 5} y={0} width={10} height={280} fill="#6E4A31" stroke={LINE} strokeWidth={2} />
        ))}
      </g>
      {/* nón lá treo */}
      <path d="M520 330 L440 420 Q520 440 600 420Z" fill="#E1C68A" stroke={LINE} strokeWidth={4} />
      <line x1={520} y1={300} x2={520} y2={330} stroke={LINE} strokeWidth={3} />
      {/* bàn thờ treo */}
      <g transform="translate(700 420)">
        <rect width={280} height={24} fill="#8E3B2E" stroke={LINE} strokeWidth={4} />
        <rect x={100} y={-110} width={80} height={110} fill="#5A3B27" stroke="#E3B23C" strokeWidth={5} />
        <path d="M110 -20 L170 -20 L162 0 L118 0Z" fill="#C9A26B" stroke={LINE} strokeWidth={2} />
        <Candle x={40} y={-2} seed={3} smoke={false} />
        <Candle x={240} y={-2} seed={5} smoke={false} />
      </g>
      {/* phản gỗ */}
      <g transform="translate(560 1000)">
        <rect width={460} height={40} fill="#8A5A36" stroke={LINE} strokeWidth={4} />
        <rect x={20} y={40} width={30} height={200} fill="#6E4A31" stroke={LINE} strokeWidth={4} />
        <rect x={410} y={40} width={30} height={200} fill="#6E4A31" stroke={LINE} strokeWidth={4} />
        <path d="M40 0 L120 -30 L200 0Z" fill="#B5605E" stroke={LINE} strokeWidth={3} />
      </g>
      <WoodFloor y={FLOOR_Y} color="#A6825C" line="#94704C" />
      {night && (
        <>
          <rect width={W} height={H} fill="#0E1638" opacity={0.55} />
          <defs>
            <radialGradient id="homeLamp">
              <stop offset="0%" stopColor="#FFC979" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#FFB25A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <g transform="translate(900 960)">
            <circle cx={0} cy={-40} r={420 * lamp} fill="url(#homeLamp)" />
            <path d="M-22 40 L22 40 L16 0 L-16 0Z" fill="#B88A3E" stroke={LINE} strokeWidth={3} />
            <path d="M-18 0 Q-24 -46 0 -58 Q24 -46 18 0Z" fill="#F6E7C8" stroke={LINE} strokeWidth={3} opacity={0.9} />
            <g transform={`translate(0 -22) scale(1 ${lamp})`}>
              <path d="M0 -24 Q9 -8 0 0 Q-9 -8 0 -24Z" fill="#F6B53C" />
            </g>
          </g>
        </>
      )}
    </g>
  );
};

/** Lớp phủ đêm dùng cho mọi bối cảnh ngoài trời (variant "night"). */
export const NightOverlay: React.FC = () => (
  <g>
    {/* nhuộm xanh (multiply) rồi làm tối → màu đêm trăng, không bị xám */}
    <rect width={W} height={H} fill="#3A4F86" style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} fill="#050A1A" opacity={0.4} />
    <circle cx={860} cy={280} r={70} fill="#F6E7B0" opacity={0.95} />
    <circle cx={860} cy={280} r={180} fill="#F6E7B0" opacity={0.08} />
  </g>
);

export { VillageRoad, RiceField, River, Market, Pagoda, HomeInside };

/** Sương mù trôi chậm (variant "fog" trên mọi bối cảnh). */
export const Fog: React.FC<{ y?: number; night?: boolean }> = ({ y = 900, night }) => {
  const f = useCurrentFrame();
  const bands = [
    { y: y, h: 220, speed: 0.6, o: 0.45 },
    { y: y + 260, h: 260, speed: -0.4, o: 0.35 },
    { y: y + 560, h: 300, speed: 0.3, o: 0.3 },
  ];
  return (
    <g>
      <defs>
        <radialGradient id="fogPuff">
          <stop offset="0%" stopColor={night ? "#9DB0C8" : "#E8EEF4"} stopOpacity={1} />
          <stop offset="100%" stopColor={night ? "#9DB0C8" : "#E8EEF4"} stopOpacity={0} />
        </radialGradient>
      </defs>
      {bands.map((b, i) =>
        Array.from({ length: 5 }).map((_, k) => {
          const x = ((k * 420 + f * b.speed * 2 + i * 150) % 2100) - 520;
          return <ellipse key={`${i}-${k}`} cx={x} cy={b.y + Math.sin(k + i) * 40} rx={420} ry={b.h / 2} fill="url(#fogPuff)" opacity={night ? b.o * 0.65 : b.o} />;
        }),
      )}
    </g>
  );
};
