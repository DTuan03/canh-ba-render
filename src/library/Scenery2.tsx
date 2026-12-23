import React from "react";
import { useCurrentFrame } from "remotion";
import { LINE } from "./Character";
import { Cloud, H, W } from "./Backgrounds";

/* Bối cảnh cho chuyện ma bến sông + cảnh cận đồ vật. 1080x1920. */

const Ripples: React.FC<{ y0: number; y1: number; color: string }> = ({ y0, y1, color }) => {
  const f = useCurrentFrame();
  const rows = Math.floor((y1 - y0) / 55);
  return (
    <g>
      {Array.from({ length: rows }).map((_, i) => {
        const y = y0 + 30 + i * 55;
        const dx = (f * (0.8 + (i % 3) * 0.3) + i * 90) % 300;
        return Array.from({ length: 5 }).map((__, k) => (
          <path key={`${i}-${k}`} d={`M${k * 300 - dx} ${y} q30 -10 60 0`} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
        ));
      })}
    </g>
  );
};

/** Cây gạo già: thân sần, rễ trồi, cành thưa. */
const GaoTree: React.FC<{ x: number; base: number }> = ({ x, base }) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 30) * 3;
  return (
    <g transform={`translate(${x} ${base})`}>
      {/* rễ */}
      {[-150, -90, 70, 140].map((dx, i) => (
        <path key={i} d={`M${dx * 0.3} -30 Q${dx * 0.8} -10 ${dx} 30`} stroke="#6E4E3C" strokeWidth={22 - i * 2} fill="none" strokeLinecap="round" />
      ))}
      <path d="M-70 0 Q-80 -400 -40 -820 L40 -820 Q80 -400 70 0Z" fill="#7A5A45" stroke={LINE} strokeWidth={5} />
      {/* vết sần */}
      {[-700, -560, -420, -300, -180, -80].map((y, i) => (
        <path key={i} d={`M${(i % 2 ? -30 : -10)} ${y} q14 8 26 0`} stroke="#5E4434" strokeWidth={4} fill="none" />
      ))}
      <g transform={`translate(${sway} 0)`}>
        <path d="M-30 -760 Q-180 -860 -300 -820 M20 -780 Q160 -900 300 -860 M0 -810 Q-20 -980 40 -1060 M-20 -600 Q-180 -640 -260 -600" stroke="#6E4E3C" strokeWidth={18} fill="none" strokeLinecap="round" />
        {[
          [-300, -830, 80],
          [-180, -900, 90],
          [40, -1060, 90],
          [180, -930, 100],
          [300, -860, 80],
          [-260, -610, 60],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#5E7A4E" : "#4E6A42"} stroke={LINE} strokeWidth={4} />
        ))}
      </g>
    </g>
  );
};

/** Bến sông có cây gạo già, bát hương, bậc đá.
 *  variant: "flood" nước tràn bậc đá · "named" có bài vị cạnh bát hương · "nobowl" không bát hương */
export const RiverBank: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const flood = variant.includes("flood");
  const waterTop = 820;
  const waterBottom = flood ? 1420 : 1330;
  return (
    <g>
      <rect width={W} height={H} fill="#E3D6B4" />
      <Cloud x={80} y={260} />
      <Cloud x={600} y={420} s={0.7} />
      {/* bờ bên kia */}
      <path d="M0 790 Q300 740 600 780 Q850 810 1080 770 L1080 840 L0 840Z" fill="#7E9068" stroke={LINE} strokeWidth={4} />
      {[60, 140, 920, 1000].map((x, i) => (
        <path key={i} d={`M${x} 790 L${x + 6} ${640 - i * 20}`} stroke="#5E7A4E" strokeWidth={8} />
      ))}
      {/* mặt sông */}
      <rect y={waterTop} width={W} height={waterBottom - waterTop} fill="#5E8A9E" />
      <Ripples y0={waterTop} y1={waterBottom} color="#9CC2D0" />
      {/* bờ bên này */}
      <path d={`M0 ${waterBottom - 20} Q500 ${waterBottom - 60} 1080 ${waterBottom - 10} L1080 ${H} L0 ${H}Z`} fill="#9C7A58" stroke={LINE} strokeWidth={5} />
      {/* bậc đá */}
      {[0, 1, 2, 3].map((i) => {
        const y = waterBottom - 40 + i * 70;
        const submerged = flood && i < 2;
        return (
          <g key={i} opacity={submerged ? 0.35 : 1}>
            <path d={`M${120 + i * 20} ${y} L${430 - i * 10} ${y} L${440 - i * 10} ${y + 46} L${110 + i * 20} ${y + 46}Z`} fill="#A8A090" stroke={LINE} strokeWidth={4} />
            <path d={`M${180 + i * 20} ${y + 10} l40 20`} stroke="#857D6E" strokeWidth={3} />
          </g>
        );
      })}
      {flood && <rect y={waterBottom - 70} width={480} height={60} fill="#5E8A9E" opacity={0.55} />}
      <GaoTree x={760} base={waterBottom + 40} />
      {/* bát hương dưới gốc */}
      {!variant.includes("nobowl") && (
        <g transform={`translate(640 ${waterBottom + 90})`}>
          <path d="M-34 -20 L34 -20 L26 16 L-26 16Z" fill="#D8CBB0" stroke={LINE} strokeWidth={3} />
          <path d="M-20 -16 l10 14 M8 -18 l-6 16" stroke="#8C7E66" strokeWidth={2} />
          {[-10, 0, 10].map((x) => (
            <line key={x} x1={x} y1={-20} x2={x * 1.3} y2={-70} stroke="#B8322C" strokeWidth={3} />
          ))}
          {variant.includes("named") && (
            <g transform="translate(70 -40)">
              <rect x={-22} y={-60} width={44} height={84} rx={6} fill="#C98B4E" stroke={LINE} strokeWidth={3} />
              <path d="M-10 -44 h20 M-10 -30 h20 M-10 -16 h20 M-10 -2 h20" stroke="#5A3B27" strokeWidth={3} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/** Dưới nước: tối, tia sáng mờ từ trên, bọt khí. */
export const Underwater: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="uw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2F5468" />
          <stop offset="55%" stopColor="#13283A" />
          <stop offset="100%" stopColor="#060D16" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#uw)" />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${300 + i * 220 + Math.sin(f / 40 + i) * 30} 0 L${360 + i * 220} 0 L${220 + i * 260} 1300 L${120 + i * 260} 1300Z`}
          fill="#9CC2D0"
          opacity={0.07}
        />
      ))}
      {Array.from({ length: 26 }).map((_, i) => {
        const x = (i * 137) % W;
        const speed = 2 + (i % 5);
        const y = H - ((f * speed + i * 211) % (H + 200));
        const r = 4 + (i % 4) * 3;
        return <circle key={i} cx={x + Math.sin(f / 10 + i) * 10} cy={y} r={r} fill="none" stroke="#BFE0EA" strokeWidth={2} opacity={0.5} />;
      })}
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={`p${i}`} cx={(i * 263) % W} cy={(i * 409 + f * 0.6) % H} r={2} fill="#9CC2D0" opacity={0.25} />
      ))}
    </g>
  );
};

/** Sân nhà nhìn từ cổng vào: tường nhà, cửa, bậc cửa, sân gạch.
 *  variant: "footprints" vệt chân ướt từ cổng lên bậc cửa rồi quay ra · "bowl" bát cơm cắm đũa ở bậc cửa · "open" cửa mở */
export const HomeYard: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const steps: [number, number, boolean][] = [];
  if (variant.includes("footprints")) {
    for (let i = 0; i < 9; i++) steps.push([470 + (i % 2) * 50 - i * 6, 1860 - i * 62, false]);
    for (let i = 0; i < 6; i++) steps.push([600 + (i % 2) * 50 + i * 14, 1340 + i * 70, true]);
  }
  return (
    <g>
      <rect width={W} height={H} fill="#D9C9A6" />
      {/* mái hiên */}
      <path d="M-40 360 L1120 360 L1080 460 L0 460Z" fill="#A9473A" stroke={LINE} strokeWidth={5} />
      <rect y={460} width={W} height={800} fill="#E6D8BC" stroke={LINE} strokeWidth={4} />
      {[120, 960].map((x) => (
        <rect key={x} x={x - 18} y={460} width={36} height={800} fill="#8A5A36" stroke={LINE} strokeWidth={4} />
      ))}
      {/* cửa */}
      <rect x={360} y={640} width={360} height={600} fill={variant.includes("open") ? "#2A1E18" : "#7A4E36"} stroke={LINE} strokeWidth={5} />
      {!variant.includes("open") && <line x1={540} y1={640} x2={540} y2={1240} stroke={LINE} strokeWidth={4} />}
      <rect x={180} y={700} width={120} height={140} fill="#7E9BB0" stroke={LINE} strokeWidth={4} />
      <rect x={780} y={700} width={120} height={140} fill="#7E9BB0" stroke={LINE} strokeWidth={4} />
      {/* bậc cửa */}
      <rect x={300} y={1240} width={480} height={50} fill="#B8AE9A" stroke={LINE} strokeWidth={4} />
      <rect x={260} y={1290} width={560} height={50} fill="#A8A090" stroke={LINE} strokeWidth={4} />
      {/* sân gạch */}
      <rect y={1340} width={W} height={H - 1340} fill="#B9674A" />
      {Array.from({ length: 8 }).map((_, r) => (
        <g key={r}>
          <line x1={0} x2={W} y1={1340 + r * 80} y2={1340 + r * 80} stroke="#9E553C" strokeWidth={3} />
          {Array.from({ length: 7 }).map((__, c) => (
            <line key={c} x1={c * 180 + (r % 2) * 90} x2={c * 180 + (r % 2) * 90} y1={1340 + r * 80} y2={1420 + r * 80} stroke="#9E553C" strokeWidth={3} />
          ))}
        </g>
      ))}
      {/* vệt chân ướt */}
      {steps.map(([x, y, back], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${back ? 180 : 0})`} opacity={0.75}>
          <ellipse cx={0} cy={0} rx={15} ry={24} fill="#4A3A34" />
          {[-12, -5, 2, 9, 15].map((tx, k) => (
            <circle key={k} cx={tx * 0.9} cy={-30 + Math.abs(tx) * 0.3} r={4 - k * 0.3} fill="#4A3A34" />
          ))}
        </g>
      ))}
      {/* bát cơm cắm đũa + nén hương */}
      {variant.includes("bowl") && (
        <g transform="translate(540 1250)">
          <path d="M-46 -30 Q0 20 46 -30Z" fill="#F4F1EA" stroke={LINE} strokeWidth={3} />
          <ellipse cx={0} cy={-34} rx={40} ry={12} fill="#FFFFFF" stroke={LINE} strokeWidth={2} />
          <line x1={-6} y1={-36} x2={-10} y2={-120} stroke="#8A5A36" strokeWidth={5} />
          <line x1={6} y1={-36} x2={10} y2={-120} stroke="#8A5A36" strokeWidth={5} />
          <line x1={70} y1={-10} x2={74} y2={-110} stroke="#B8322C" strokeWidth={3} />
          {[0, 1].map((k) => {
            const t = ((f + k * 40) % 80) / 80;
            return <path key={k} d={`M74 ${-115 - t * 120} q10 -15 0 -30 q-10 -15 0 -30`} stroke="#E8DCCB" strokeWidth={3} fill="none" opacity={0.6 * (1 - t)} />;
          })}
        </g>
      )}
    </g>
  );
};

/* ---------- Cảnh cận đồ vật (không có người) ---------- */

const Glow: React.FC<{ color: string; cy?: number }> = ({ color, cy = 960 }) => (
  <>
    <defs>
      <radialGradient id={`cg${color.slice(1)}`} cx="50%" cy={`${(cy / H) * 100}%`} r="60%">
        <stop offset="0%" stopColor={color} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cg${color.slice(1)})`} />
  </>
);

const Marble = () => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1000)">
      {/* bàn tay ngửa */}
      <path d="M-260 120 Q-280 -20 -160 -40 L170 -40 Q290 -20 270 120 Q0 220 -260 120Z" fill="#F3D7BE" stroke={LINE} strokeWidth={6} />
      {[-140, -60, 20, 100].map((x) => (
        <path key={x} d={`M${x} -40 Q${x + 20} -140 ${x + 50} -40`} fill="#F3D7BE" stroke={LINE} strokeWidth={5} />
      ))}
      <circle cx={0} cy={-60} r={110} fill="#4FA38C" stroke={LINE} strokeWidth={6} opacity={0.92} />
      <circle cx={-35} cy={-100} r={32} fill="#FFFFFF" opacity={0.7} />
      <path d={`M-60 -20 Q0 ${-90 + Math.sin(f / 15) * 10} 70 -40`} stroke="#2E7A66" strokeWidth={10} fill="none" opacity={0.8} />
    </g>
  );
};

const Comb: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1000) rotate(-12)">
      <path d="M-300 -60 Q0 -130 300 -60 L300 0 L-300 0Z" fill="#7A5236" stroke={LINE} strokeWidth={6} opacity={0.95} />
      {Array.from({ length: 30 }).map((_, i) => (
        <rect key={i} x={-290 + i * 20} y={0} width={10} height={130 - Math.abs(i - 15) * 2} rx={4} fill="#7A5236" stroke={LINE} strokeWidth={2} />
      ))}
      <path d="M-220 -70 Q0 -115 220 -70" stroke="#A9805C" strokeWidth={8} fill="none" />
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 25) % 75) / 75;
        return <path key={k} d={`M${-120 + k * 110} ${140 + t * 160} q-8 14 0 18 q8 -4 0 -18Z`} fill="#9CC2D0" stroke={LINE} strokeWidth={2} opacity={1 - t} />;
      })}
    </g>
  );
};

const Radio: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1000)">
      <line x1={180} y1={-160} x2={320} y2={-520} stroke={LINE} strokeWidth={8} />
      <rect x={-300} y={-180} width={600} height={360} rx={30} fill="#8A5A36" stroke={LINE} strokeWidth={7} />
      <rect x={-260} y={-140} width={300} height={280} rx={16} fill="#5A3B27" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={-240} x2={20} y1={-110 + i * 30} y2={-110 + i * 30} stroke="#3A2618" strokeWidth={6} />
      ))}
      <rect x={80} y={-130} width={180} height={70} fill="#E9D9A6" stroke={LINE} strokeWidth={4} />
      <line x1={100 + ((f * 3) % 140)} y1={-128} x2={100 + ((f * 3) % 140)} y2={-62} stroke="#B8322C" strokeWidth={4} />
      <circle cx={130} cy={60} r={40} fill="#C9A26B" stroke={LINE} strokeWidth={4} />
      <circle cx={225} cy={60} r={40} fill="#C9A26B" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M${320 + k * 40} ${-40 - k * 20} q20 ${40 + k * 20} 0 ${80 + k * 40}`} stroke="#E9D9A6" strokeWidth={5} fill="none" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 4 + k))} />
      ))}
    </g>
  );
};

const SinkingLamp: React.FC = () => {
  const f = useCurrentFrame();
  const y = 700 + Math.min(f, 90) * 4;
  return (
    <g transform={`translate(540 ${y}) rotate(${15 + Math.sin(f / 10) * 8})`}>
      <path d="M-60 80 L60 80 L44 0 L-44 0Z" fill="#B88A3E" stroke={LINE} strokeWidth={5} />
      <path d="M-44 0 Q-60 -110 0 -140 Q60 -110 44 0Z" fill="#C9D6DC" stroke={LINE} strokeWidth={5} opacity={0.8} />
      <path d="M0 -60 Q12 -30 0 -20 Q-12 -30 0 -60Z" fill="#555" opacity={0.6} />
      {Array.from({ length: 6 }).map((_, i) => {
        const t = ((f + i * 12) % 60) / 60;
        return <circle key={i} cx={-30 + i * 12} cy={-160 - t * 400} r={6 + i} fill="none" stroke="#BFE0EA" strokeWidth={2} opacity={1 - t} />;
      })}
    </g>
  );
};

const Hand: React.FC = () => {
  const f = useCurrentFrame();
  const reach = Math.min(f, 60) * 3;
  return (
    <g transform={`translate(${560 + Math.sin(f / 18) * 10} ${1500 - reach})`} opacity={0.8}>
      <path d="M-50 600 L-40 60 L40 60 L50 600Z" fill="#DCE6EE" />
      <path d="M-60 60 Q-70 -40 -40 -80 L40 -80 Q70 -40 60 60Z" fill="#E4ECF2" stroke="#9FB2C2" strokeWidth={4} />
      {[-36, -12, 12, 36].map((x, i) => (
        <rect key={x} x={x - 9} y={-200 + Math.abs(i - 1.5) * 18} width={18} height={130 - Math.abs(i - 1.5) * 18} rx={9} fill="#E4ECF2" stroke="#9FB2C2" strokeWidth={3} />
      ))}
      <rect x={-92} y={-90} width={18} height={90} rx={9} fill="#E4ECF2" stroke="#9FB2C2" strokeWidth={3} transform="rotate(-30 -83 -45)" />
    </g>
  );
};

const IncenseBowl: React.FC<{ named?: boolean }> = ({ named }) => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1150)">
      <path d="M-260 -120 L260 -120 L200 140 L-200 140Z" fill="#D8CBB0" stroke={LINE} strokeWidth={7} />
      <path d="M-160 -100 l60 80 l-20 60 M120 -110 l-30 90" stroke="#8C7E66" strokeWidth={5} fill="none" />
      <ellipse cx={0} cy={-120} rx={260} ry={40} fill="#B8AE9A" stroke={LINE} strokeWidth={6} />
      {[-90, -30, 30, 90].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={-130} x2={x * 1.2} y2={-520} stroke="#B8322C" strokeWidth={8} />
          {i < 3 && <circle cx={x * 1.2} cy={-524} r={7} fill="#F6B53C" />}
        </g>
      ))}
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 30) % 90) / 90;
        return <path key={k} d={`M${-36 + k * 36} ${-540 - t * 300} q24 -30 0 -60 q-24 -30 0 -60`} stroke="#E8DCCB" strokeWidth={6} fill="none" opacity={0.5 * (1 - t)} />;
      })}
      {named && (
        <g transform="translate(380 -260)">
          <rect x={-90} y={-260} width={180} height={400} rx={20} fill="#C98B4E" stroke={LINE} strokeWidth={7} />
          <rect x={-66} y={-230} width={132} height={340} rx={10} fill="none" stroke="#8A5A36" strokeWidth={5} />
          <text x={0} y={-150} textAnchor="middle" fontFamily="-apple-system, Helvetica, Arial" fontWeight={900} fontSize={30} fill="#4A2A18">NGUYỄN</text>
          <text x={0} y={-70} textAnchor="middle" fontFamily="-apple-system, Helvetica, Arial" fontWeight={900} fontSize={30} fill="#4A2A18">THỊ</text>
          <text x={0} y={10} textAnchor="middle" fontFamily="-apple-system, Helvetica, Arial" fontWeight={900} fontSize={30} fill="#4A2A18">LỤA</text>
        </g>
      )}
    </g>
  );
};

const Tablet: React.FC = () => (
  <g transform="translate(540 960)">
    <path d="M-220 -480 Q0 -560 220 -480 L220 420 L-220 420Z" fill="#C98B4E" stroke={LINE} strokeWidth={8} />
    <rect x={-170} y={-420} width={340} height={780} rx={14} fill="none" stroke="#8A5A36" strokeWidth={7} />
    {Array.from({ length: 10 }).map((_, i) => (
      <path key={i} d={`M-150 ${-380 + i * 76} q150 ${i % 2 ? 14 : -14} 300 0`} stroke="#B27A44" strokeWidth={3} fill="none" opacity={0.5} />
    ))}
    {["NGUYỄN", "THỊ", "LỤA"].map((t, i) => (
      <text key={t} x={0} y={-160 + i * 200} textAnchor="middle" fontFamily="-apple-system, Helvetica, Arial" fontWeight={900} fontSize={78} fill="#4A2A18">
        {t}
      </text>
    ))}
  </g>
);

const Footprints: React.FC = () => (
  <g>
    <rect y={0} width={W} height={760} fill="#A8A090" stroke={LINE} strokeWidth={6} />
    <rect y={760} width={W} height={1160} fill="#B9674A" />
    {Array.from({ length: 6 }).map((_, r) => (
      <line key={r} x1={0} x2={W} y1={760 + r * 200} y2={760 + r * 200} stroke="#9E553C" strokeWidth={5} />
    ))}
    {[
      [420, 1700, 0],
      [600, 1380, 0],
      [440, 1060, 0],
      [600, 760, 180],
      [700, 1080, 180],
    ].map(([x, y, rot], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(3.2)`} opacity={0.8}>
        <ellipse cx={0} cy={0} rx={15} ry={26} fill="#3E302B" />
        {[-12, -5, 2, 9, 15].map((tx, k) => (
          <circle key={k} cx={tx * 0.9} cy={-32 + Math.abs(tx) * 0.3} r={4 - k * 0.3} fill="#3E302B" />
        ))}
        <ellipse cx={0} cy={0} rx={22} ry={34} fill="#5E8A9E" opacity={0.25} />
      </g>
    ))}
  </g>
);

const RiceBowl: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1150)">
      <path d="M-300 -60 Q0 260 300 -60Z" fill="#F4F1EA" stroke={LINE} strokeWidth={7} />
      <path d="M-240 40 Q0 120 240 40" stroke="#5E8A9E" strokeWidth={10} fill="none" />
      <ellipse cx={0} cy={-70} rx={270} ry={60} fill="#FFFFFF" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 30 }).map((_, i) => (
        <ellipse key={i} cx={-200 + ((i * 53) % 400)} cy={-80 + ((i * 29) % 40)} rx={9} ry={5} fill="#EDE8DC" />
      ))}
      <line x1={-30} y1={-80} x2={-60} y2={-700} stroke="#8A5A36" strokeWidth={16} strokeLinecap="round" />
      <line x1={30} y1={-80} x2={60} y2={-700} stroke="#8A5A36" strokeWidth={16} strokeLinecap="round" />
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 30) % 90) / 90;
        return <path key={k} d={`M${-20 + k * 20} ${-140 - t * 300} q20 -25 0 -50 q-20 -25 0 -50`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.35 * (1 - t)} />;
      })}
    </g>
  );
};

/** Cảnh cận một đồ vật. variant = tên đồ vật. */
export const Closeup: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const item = variant.split(/\s+/)[0];
  const tone: Record<string, string> = {
    biVe: "#C9A97A",
    luoc: "#3E5670",
    batCom: "#8A6A4A",
    dauChan: "#8A6A4A",
    batHuong: "#6E5A48",
    batHuongTen: "#9A7A4A",
    baiVi: "#9A7A4A",
    radio: "#7A5A3E",
    denChim: "#13283A",
    banTay: "#0E1E2C",
  };
  if (item === "dauChan") return <Footprints />;
  return (
    <g>
      <Glow color={tone[item] ?? "#555"} />
      {item === "biVe" && <Marble />}
      {item === "luoc" && <Comb />}
      {item === "batCom" && <RiceBowl />}
      {item === "batHuong" && <IncenseBowl />}
      {item === "batHuongTen" && <IncenseBowl named />}
      {item === "baiVi" && <Tablet />}
      {item === "radio" && <Radio />}
      {item === "denChim" && <SinkingLamp />}
      {item === "banTay" && <Hand />}
    </g>
  );
};

/** Nền thương hiệu CANH BA: trời đêm, trăng khuyết, sao, mái làng và cây gạo in bóng.
 *  variant "dawn" = trời hửng sáng (kết video, gà gáy). */
export const CanhBaSky: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const dawn = variant.includes("dawn");
  return (
    <g>
      <defs>
        <linearGradient id="cbSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dawn ? "#2A3558" : "#070B1A"} />
          <stop offset="60%" stopColor={dawn ? "#6A5A78" : "#121A36"} />
          <stop offset="100%" stopColor={dawn ? "#E8A86A" : "#1E2850"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#cbSky)" />
      {Array.from({ length: 60 }).map((_, i) => {
        const x = (i * 157) % W, y = (i * 263) % 1100;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(f / (8 + (i % 7)) + i));
        return <circle key={i} cx={x} cy={y} r={i % 9 === 0 ? 3 : 1.6} fill="#F6EED0" opacity={(dawn ? 0.25 : 0.85) * tw} />;
      })}
      {/* trăng khuyết */}
      <g transform="translate(760 420)" opacity={dawn ? 0.5 : 1}>
        <circle r={110} fill="#F6E7B0" opacity={0.12} />
        <circle r={78} fill="#F6E7B0" />
        <circle cx={32} cy={-18} r={70} fill={dawn ? "#3A4168" : "#0B1124"} />
      </g>
      {/* mái làng + cây gạo in bóng */}
      <path d="M0 1500 L120 1440 L240 1500 L240 1560 L360 1470 L520 1560 L640 1500 L760 1540 L900 1450 L1080 1530 L1080 1920 L0 1920Z" fill="#05070F" />
      <g fill="#05070F">
        <rect x={180} y={1060} width={46} height={420} />
        {[
          [120, 1020, 90],
          [230, 960, 110],
          [320, 1050, 80],
          [160, 1110, 70],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      {[0, 1].map((k) => {
        const t = ((f + k * 60) % 120) / 120;
        return <ellipse key={k} cx={((f * 1.2 + k * 500) % 1500) - 200} cy={1480 - k * 60} rx={420} ry={70} fill="#9DB0C8" opacity={0.12 * (1 - Math.abs(t - 0.5))} />;
      })}
    </g>
  );
};
