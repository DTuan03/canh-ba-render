import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";

/* Bối cảnh tập "Cây sào của bác Tư" (bến sông Mây mùa lũ 1998, hồi ức 1973):
 * bến lũ có khúc nước xoáy và gốc gạo vạch sơn đỏ, nhà bác Tư, dưới nước, cảnh cận đồ vật,
 * và Mẫu Thoải hiện hình MỘT lần (docs/DINH-HUONG-KENH.md mục 2B-2): áo trắng viền vàng, mũ vàng có tua, quạt trắng,
 * tay bắt ấn, hào quang, sen trắng; khác hẳn hình cô Lụa (cô gái áo cánh trắng, tóc xõa). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const FLOOD = "#8A7A5E";
const FLOOD_L = "#A89878";

/** Mưa chéo. */
const Rain: React.FC<{ o?: number }> = ({ o = 0.5 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o}>
      {Array.from({ length: 90 }).map((_, i) => {
        const x = (i * 97 + f * 9) % (W + 200) - 100;
        const y = ((i * 211) % H + f * 38) % (H + 100) - 50;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke="#CFE0EA" strokeWidth={2.5} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Đêm mưa bão, không trăng: phủ xanh tối, thỉnh thoảng một ánh chớp. */
const Storm: React.FC = () => {
  const f = useCurrentFrame();
  const flash = f % 150 < 4 ? 0.35 : 0;
  return (
    <g>
      <rect width={W} height={H} fill="#4A5A80" style={{ mixBlendMode: "multiply" }} />
      <rect width={W} height={H} fill="#03060E" opacity={0.22} />
      <rect width={W} height={H} fill="#DDE6F0" opacity={flash} />
    </g>
  );
};

/** Khúc nước xoáy: các vòng xoắn quay chậm. */
const Whirl: React.FC<{ x: number; y: number; s?: number; strong?: boolean }> = ({ x, y, s = 1, strong }) => {
  const f = useCurrentFrame();
  const rot = (f * (strong ? 2.2 : 1.1)) % 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.32})`}>
      <ellipse cx={0} cy={0} rx={300} ry={300} fill="#5E5040" opacity={0.55} />
      <g transform={`rotate(${rot})`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <path
            key={i}
            d={`M0 0 Q${60 + i * 50} ${-40 - i * 30} ${120 + i * 40} ${40 + i * 20} T${200 + i * 30} ${180 + i * 20}`}
            transform={`rotate(${i * 72})`}
            stroke="#C9BCA0"
            strokeWidth={10}
            fill="none"
            strokeLinecap="round"
            opacity={0.75}
          />
        ))}
      </g>
      <ellipse cx={0} cy={0} rx={60} ry={60} fill="#2E2418" opacity={0.8} />
    </g>
  );
};

/** Con đò nhỏ có bát hương mũi đò. lit = hương đang cháy. */
const Boat: React.FC<{ x: number; y: number; s?: number; tilt?: number; lit?: boolean; pole?: boolean }> = ({ x, y, s = 1, tilt = 0, lit, pole = true }) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 12) * 6;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${tilt + Math.sin(f / 18) * 2}) scale(${s})`}>
      <path d="M-240 0 Q0 80 240 0 L210 -26 L-210 -26Z" fill="#6E4A30" stroke={LINE} strokeWidth={6} />
      <path d="M-200 -26 L200 -26" stroke="#8A5E3A" strokeWidth={8} />
      <path d="M-100 -26 Q0 -120 100 -26Z" fill="#B8935E" stroke={LINE} strokeWidth={5} />
      {/* bát hương mũi đò */}
      <g transform="translate(-190 -34)">
        <path d="M-18 -16 L18 -16 L14 8 L-14 8Z" fill="#D8CBB0" stroke={LINE} strokeWidth={3} />
        {[-6, 0, 6].map((dx) => (
          <line key={dx} x1={dx} y1={-16} x2={dx * 1.2} y2={-44} stroke={lit ? "#B8322C" : "#7A6A5A"} strokeWidth={2.5} />
        ))}
        {lit && <circle cx={0} cy={-46} r={4} fill="#F6A04A" />}
      </g>
      {pole && <line x1={180} y1={-26} x2={300} y2={-330} stroke="#B9A57A" strokeWidth={10} strokeLinecap="round" />}
    </g>
  );
};

/** Cây gạo đầu bến có vạch sơn đỏ (mức lũ năm 1973). */
const GaoMark: React.FC<{ x: number; base: number; markY: number }> = ({ x, base, markY }) => (
  <g>
    <g transform={`translate(${x} ${base})`}>
      {[-150, -90, 70, 140].map((dx, i) => (
        <path key={i} d={`M${dx * 0.3} -30 Q${dx * 0.8} -10 ${dx} 30`} stroke="#5E4434" strokeWidth={22 - i * 2} fill="none" strokeLinecap="round" />
      ))}
      <path d="M-80 0 Q-90 -420 -46 -900 L46 -900 Q90 -420 80 0Z" fill="#6E5040" stroke={LINE} strokeWidth={6} />
      {[-760, -620, -480, -340, -200].map((y, i) => (
        <path key={i} d={`M${i % 2 ? -34 : -14} ${y} q14 8 26 0`} stroke="#4E3828" strokeWidth={4} fill="none" />
      ))}
      <path d="M-40 -860 Q-200 -960 -330 -920 M30 -880 Q180 -1000 320 -950 M0 -900 Q-10 -1060 50 -1140" stroke="#5E4434" strokeWidth={20} fill="none" strokeLinecap="round" />
      {[
        [-320, -930, 90],
        [-190, -1000, 95],
        [50, -1140, 95],
        [190, -1020, 105],
        [320, -950, 85],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#4E6A42" : "#425A38"} stroke={LINE} strokeWidth={4} />
      ))}
    </g>
    {/* vạch sơn đỏ */}
    <rect x={x - 84} y={markY - 9} width={168} height={18} fill="#B8322C" stroke={LINE} strokeWidth={3} />
  </g>
);

/** Bến sông Mây mùa lũ, nhìn từ bờ: khúc xoáy giữa sông, gốc gạo có vạch đỏ, bậc đá.
 *  variant: whirl (xoáy rõ) · boatFar (đò vòng xa) · boatIn (đò giữa xoáy) · lit (hương mũi đò cháy) · glow (vầng trắng dưới xoáy)
 *  · high (nước chạm vạch, bậc đá ngập) · calm (mặt sông lặng) · rain · nopole (đò không có sào) */
export const BenLu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const high = has("high");
  const waterTop = 760;
  const waterBottom = high ? 1480 : 1380;
  const markY = 1190;
  const glowA = has("glow") ? interpolate(f, [0, 40], [0, 1], { extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <rect width={W} height={H} fill={has("rain") ? "#8E969A" : "#D6CCB0"} />
      {/* bờ bên kia, tre */}
      <path d="M0 740 Q300 700 600 735 Q850 760 1080 725 L1080 790 L0 790Z" fill="#6E7E5A" stroke={LINE} strokeWidth={4} />
      {[40, 120, 200, 860, 940, 1020].map((x, i) => (
        <path key={i} d={`M${x} 740 q${-10 + (i % 3) * 8} -150 ${10 + (i % 2) * 14} -260`} stroke="#4E6A42" strokeWidth={10} fill="none" />
      ))}
      {/* mặt sông lũ */}
      <rect y={waterTop} width={W} height={waterBottom - waterTop} fill={has("calm") ? "#7E8A7A" : FLOOD} />
      {Array.from({ length: 11 }).map((_, i) => {
        const y = waterTop + 40 + i * 58;
        if (y > waterBottom - 20) return null;
        const dx = (f * (has("calm") ? 0.4 : 2 + (i % 3)) + i * 120) % 320;
        return Array.from({ length: 5 }).map((__, k) => (
          <path key={`${i}-${k}`} d={`M${k * 320 - dx} ${y} q40 -12 80 0`} stroke={FLOOD_L} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
        ));
      })}
      {(has("whirl") || has("boatIn") || has("glow")) && !has("calm") && <Whirl x={470} y={1010} s={1.3} strong={has("boatIn")} />}
      {has("calm") && <ellipse cx={520} cy={1010} rx={260} ry={60} fill="#9AA894" opacity={0.6} />}
      {/* vầng trắng dưới xoáy */}
      {glowA > 0 && (
        <g opacity={glowA}>
          <defs>
            <radialGradient id="benluglow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.95} />
              <stop offset="50%" stopColor="#DDEEF6" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#DDEEF6" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={520} cy={1010} rx={420} ry={170} fill="url(#benluglow)" />
        </g>
      )}
      {has("boatFar") && <Boat x={230} y={880} s={0.6} lit={has("lit")} pole={!has("nopole")} />}
      {has("boatIn") && <Boat x={500} y={985} s={0.85} tilt={-8} lit={has("lit")} pole={!has("nopole")} />}
      {/* bờ bên này + bậc đá */}
      <path d={`M0 ${waterBottom - 20} Q500 ${waterBottom - 50} 1080 ${waterBottom - 10} L1080 ${H} L0 ${H}Z`} fill="#8A6A4A" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => {
        const y = 1340 + i * 70;
        const sub = y < waterBottom - 10;
        return (
          <g key={i} opacity={sub ? 0.35 : 1}>
            <path d={`M${110 + i * 20} ${y} L${420 - i * 10} ${y} L${430 - i * 10} ${y + 46} L${100 + i * 20} ${y + 46}Z`} fill="#A8A090" stroke={LINE} strokeWidth={4} />
          </g>
        );
      })}
      {high && <rect y={waterBottom - 70} width={500} height={60} fill={FLOOD} opacity={0.6} />}
      <GaoMark x={960} base={waterBottom + 60} markY={high ? waterBottom - 60 - 0 : markY} />
      {high && <rect x={876} y={waterBottom - 52} width={168} height={14} fill={FLOOD} opacity={0.8} />}
      {has("rain") && <Rain />}
      {has("rain") && <rect width={W} height={H} fill="#1A2430" opacity={0.18} />}
      {has("storm") && <Storm />}
    </g>
  );
};

/** Nhà bác Tư nhìn từ ngõ: mái rạ, vách đất, cửa liếp.
 *  variant: roofPole (cây sào cũ gác trên mái) · poleDoor (cây sào dựng ở cửa) · rain · shut (cửa đóng, khe sáng đèn) */
export const NhaBacTu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  return (
    <g>
      <rect width={W} height={H} fill={has("rain") ? "#8E969A" : "#D6CCB0"} />
      <rect y={1320} width={W} height={H - 1320} fill="#8A6A4A" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path key={i} d={`M${i * 150 - 30} 1320 q-10 -240 30 -420`} stroke="#4E6A42" strokeWidth={12} fill="none" />
      ))}
      {/* vách đất */}
      <rect x={140} y={760} width={800} height={580} fill="#B08A60" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M${180 + (i * 67) % 720} ${800 + ((i * 131) % 480)} q20 6 40 0`} stroke="#8A6A44" strokeWidth={4} fill="none" />
      ))}
      {/* mái rạ */}
      <path d="M80 790 L540 470 L1000 790Z" fill="#B89A5A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={i} x1={120 + i * 55} y1={780} x2={540 + (i - 8) * 18} y2={500} stroke="#9A7C42" strokeWidth={3} />
      ))}
      {has("roofPole") && <line x1={180} y1={700} x2={900} y2={590} stroke="#C9BC94" strokeWidth={14} strokeLinecap="round" />}
      {/* cửa liếp */}
      <rect x={440} y={940} width={200} height={400} fill={has("shut") ? "#3A2A1E" : "#6E5236"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={440 + i * 34} y1={940} x2={440 + i * 34} y2={1340} stroke="#4E3826" strokeWidth={3} />
      ))}
      {has("shut") && <rect x={536} y={950} width={8} height={380} fill="#F6C86A" opacity={0.5} />}
      {has("poleDoor") && <line x1={680} y1={1350} x2={760} y2={560} stroke="#C9BC94" strokeWidth={14} strokeLinecap="round" />}
      {/* cửa sổ nhỏ */}
      <rect x={220} y={960} width={140} height={110} fill="#2E2218" stroke={LINE} strokeWidth={5} />
      {has("rain") && <Rain />}
      {has("rain") && <rect width={W} height={H} fill="#1A2430" opacity={0.18} />}
      {has("storm") && <Storm />}
    </g>
  );
};

/** Mẫu Thoải, theo hình tượng điện thờ (tượng, tranh thờ người làm kênh gửi 02/12/2026):
 *  áo trắng viền vàng điểm hoa vàng, mũ vàng (ngọn lửa giữa, cánh hai bên, tua rủ), chuỗi ngọc,
 *  một tay giơ lên bắt ấn, một tay cầm quạt trắng; hào quang, sen trắng và sóng nước. Hiện dần, không nói. */
export const MauThoai: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 45], [0, 1], { extrapolateRight: "clamp" });
  const wave = Math.sin(f / 24) * 8;
  const breathe = 1 + Math.sin(f / 30) * 0.02;
  const GOLD = "#E3B23C";
  const GOLD_D = "#B8862A";
  const flower = (fx: number, fy: number, r = 12) => (
    <g key={`${fx}-${fy}`} transform={`translate(${fx} ${fy})`}>
      {[0, 72, 144, 216, 288].map((d) => (
        <ellipse key={d} cx={0} cy={-r * 0.7} rx={r * 0.45} ry={r * 0.7} fill={GOLD} transform={`rotate(${d})`} />
      ))}
      <circle r={r * 0.35} fill={GOLD_D} />
    </g>
  );
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="mauthoaiglow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.95} />
          <stop offset="45%" stopColor="#E6F2F8" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#BFE0EA" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="mauthoairobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E8F0F4" />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 320 * s} rx={580 * s * breathe} ry={860 * s * breathe} fill="url(#mauthoaiglow)" />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {/* hào quang sau đầu */}
        <circle cx={0} cy={-760} r={190} fill="#FFF6DA" opacity={0.35} />
        <circle cx={0} cy={-760} r={190} fill="none" stroke={GOLD} strokeWidth={7} opacity={0.85} />
        {/* dải lụa hồng nhạt rủ từ mũ */}
        <path d={`M-92 -790 Q${-120 + wave * 0.3} -650 -110 -470`} stroke="#F2C9CF" strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d={`M92 -790 Q${120 - wave * 0.3} -650 110 -470`} stroke="#F2C9CF" strokeWidth={18} fill="none" strokeLinecap="round" />
        {/* thân áo trắng: tà loe, viền vàng */}
        <path d={`M-120 -590 Q-220 -300 -270 ${170 + wave * 0.5} Q0 ${230} 270 ${170 - wave * 0.5} Q220 -300 120 -590 Q0 -620 -120 -590Z`} fill="url(#mauthoairobe)" stroke={LINE} strokeWidth={5} />
        <path d={`M-270 ${170 + wave * 0.5} Q0 230 270 ${170 - wave * 0.5}`} stroke={GOLD} strokeWidth={14} fill="none" />
        {/* cổ áo giao lĩnh viền vàng rộng */}
        <path d="M-96 -600 L0 -400 L96 -600" stroke={GOLD} strokeWidth={22} fill="none" strokeLinejoin="round" />
        <path d="M0 -400 L0 190" stroke={GOLD} strokeWidth={8} opacity={0.75} />
        {/* chuỗi ngọc */}
        {[0, 1].map((row) =>
          Array.from({ length: 13 }).map((_, i) => {
            const t = (i - 6) / 6;
            return <circle key={`${row}-${i}`} cx={t * (78 + row * 26)} cy={-560 + row * 36 + (1 - t * t) * (60 + row * 30)} r={7} fill="#FFFFFF" stroke="#C9C2B4" strokeWidth={2} />;
          }),
        )}
        {/* hoa vàng điểm trên áo */}
        {[
          [-160, -120],
          [150, -60],
          [-190, 60],
          [180, 110],
          [-60, 40],
          [80, -230],
        ].map(([fx, fy]) => flower(fx, fy))}
        {/* sóng nước ở gấu áo */}
        {[-150, -40, 70, 180].map((dx) => (
          <path key={dx} d={`M${dx - 50} 140 q25 -22 50 0 q25 22 50 0`} stroke="#9CC2D0" strokeWidth={6} fill="none" />
        ))}
        {/* tay trái giơ lên bắt ấn */}
        <path d="M-110 -540 Q-250 -420 -230 -300 L-150 -290 Q-150 -380 -96 -440Z" fill="#F7FBFD" stroke={LINE} strokeWidth={5} />
        <path d="M-236 -306 L-146 -296" stroke={GOLD} strokeWidth={10} />
        <path d="M-214 -300 L-200 -410 Q-196 -430 -182 -428 L-178 -360 L-172 -440 Q-166 -458 -152 -452 L-152 -350 Q-150 -320 -170 -296Z" fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
        <circle cx={-198} cy={-338} r={9} fill="#F3DCC8" stroke={LINE} strokeWidth={3} />
        {/* tay phải cầm quạt trắng trước bụng */}
        <path d="M110 -540 Q250 -360 160 -180 L80 -200 Q150 -340 96 -440Z" fill="#F7FBFD" stroke={LINE} strokeWidth={5} />
        <path d="M156 -186 L84 -206" stroke={GOLD} strokeWidth={10} />
        <g transform="translate(70 -170) rotate(-20)">
          <path d="M0 0 L-200 -150 A250 250 0 0 1 130 -210Z" fill="#FBFDFE" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 9 }).map((_, i) => {
            const ang = (-143 + i * 10.5) * (Math.PI / 180);
            return <line key={i} x1={0} y1={0} x2={Math.cos(ang) * 248} y2={Math.sin(ang) * 248} stroke="#D6DEE2" strokeWidth={3} />;
          })}
          {Array.from({ length: 8 }).map((_, i) => {
            const ang = (-138 + i * 10.5) * (Math.PI / 180);
            return <circle key={i} cx={Math.cos(ang) * 200} cy={Math.sin(ang) * 200} r={8} fill="none" stroke="#B9C6CE" strokeWidth={3} />;
          })}
          <circle r={10} fill={GOLD} stroke={LINE} strokeWidth={3} />
          <ellipse cx={14} cy={10} rx={34} ry={22} fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
        </g>
        {/* cổ, mặt */}
        <rect x={-22} y={-640} width={44} height={50} fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-730} rx={74} ry={90} fill="#F6E3D2" stroke={LINE} strokeWidth={5} />
        <path d="M-74 -735 Q-78 -800 -50 -818 L50 -818 Q78 -800 74 -735 Q66 -786 0 -796 Q-66 -786 -74 -735Z" fill="#1F1A24" />
        <path d="M-44 -726 q16 9 32 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M12 -726 q16 9 32 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-48 -754 q20 -10 38 -4" stroke="#5A4636" strokeWidth={3} fill="none" />
        <path d="M10 -758 q20 -6 38 4" stroke="#5A4636" strokeWidth={3} fill="none" />
        <path d="M-12 -680 q12 7 24 0" stroke="#C0453A" strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* hoa tai */}
        {[-74, 74].map((ex) => <circle key={ex} cx={ex} cy={-700} r={7} fill="#BFE0EA" stroke={LINE} strokeWidth={2} />)}
        {/* mũ vàng: vành, mũ vảy, ngọn lửa giữa, cánh hai bên, tua rủ */}
        <path d="M-104 -806 Q0 -840 104 -806 L96 -836 Q0 -872 -96 -836Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
        <path d="M-92 -838 Q-80 -930 0 -940 Q80 -930 92 -838 Q0 -872 -92 -838Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 6 - (r % 2) }).map((__, i) => (
            <path key={`${r}-${i}`} d={`M${-70 + i * 28 + (r % 2) * 14} ${-850 - r * 16} q7 -8 14 0`} stroke={GOLD_D} strokeWidth={3} fill="none" />
          )),
        )}
        <path d="M0 -930 Q-40 -980 -20 -1030 Q-6 -1000 0 -1060 Q6 -1000 20 -1030 Q40 -980 0 -930Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-960} r={9} fill="#E0612C" stroke={LINE} strokeWidth={2} />
        {[-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 86} -870 Q${d * 150} -900 ${d * 170} -960 Q${d * 140} -930 ${d * 120} -950 Q${d * 120} -910 ${d * 92} -890Z`} fill={GOLD} stroke={LINE} strokeWidth={4} />
            <line x1={d * 100} y1={-820} x2={d * 104} y2={-700} stroke={GOLD} strokeWidth={4} />
            <circle cx={d * 104} cy={-694} r={9} fill="#9CC2D0" stroke={LINE} strokeWidth={2} />
            <path d={`M${d * 104} -685 l${d * -8} 30 M${d * 104} -685 l0 34 M${d * 104} -685 l${d * 8} 30`} stroke={GOLD} strokeWidth={3} />
          </g>
        ))}
        {/* sen trắng dưới chân */}
        {[-230, 230].map((lx) => (
          <g key={lx} transform={`translate(${lx} 230)`}>
            <ellipse cx={0} cy={20} rx={90} ry={22} fill="#5E8A57" stroke={LINE} strokeWidth={3} />
            {[-40, -14, 14, 40].map((px, i) => (
              <path key={px} d={`M${px * 0.5} 10 Q${px - 20} ${-60 - (i % 2) * 20} ${px * 0.6} -90 Q${px + 20} ${-60 - (i % 2) * 20} ${px * 0.5} 10Z`} fill={i % 2 ? "#FFFFFF" : "#F6E3E6"} stroke={LINE} strokeWidth={3} />
            ))}
          </g>
        ))}
      </g>
    </g>
  );
};

/** Dưới nước (đêm lũ). variant: murky (đục, tối hơn) · glow (vầng trắng) · mau (Mẫu Thoải hiện) · calm (lặng, vầng trắng chìm dần) */
export const DuoiNuoc: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sink = has("calm") ? interpolate(f, [0, 60], [1, 0.15], { extrapolateRight: "clamp" }) : 1;
  return (
    <g>
      <defs>
        <linearGradient id="dnuoc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A4434" />
          <stop offset="55%" stopColor="#1E1C16" />
          <stop offset="100%" stopColor="#08080A" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dnuoc)" />
      {Array.from({ length: 6 }).map((_, i) => (
        <path
          key={i}
          d={`M${-200 + ((f * (3 + i) + i * 260) % 1500)} ${200 + i * 280} q160 -60 320 0 q160 60 320 0`}
          stroke="#6E6450"
          strokeWidth={10}
          fill="none"
          opacity={0.35}
        />
      ))}
      {Array.from({ length: 30 }).map((_, i) => {
        const x = (i * 137) % W;
        const y = H - ((f * (2 + (i % 5)) + i * 211) % (H + 200));
        return <circle key={i} cx={x + Math.sin(f / 10 + i) * 10} cy={y} r={3 + (i % 4) * 3} fill="none" stroke="#C9BCA0" strokeWidth={2} opacity={0.4} />;
      })}
      {has("murky") && <rect width={W} height={H} fill="#050506" opacity={0.45} />}
      {(has("glow") || has("calm")) && (
        <g opacity={sink}>
          <defs>
            <radialGradient id="dnglow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.9} />
              <stop offset="60%" stopColor="#DDEEF6" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#DDEEF6" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={540} cy={has("calm") ? 1300 + (1 - sink) * 400 : 1000} rx={520} ry={700} fill="url(#dnglow)" />
        </g>
      )}
      {has("mau") && <MauThoai x={540} y={1500} s={1.05} />}
    </g>
  );
};

/* ---------- Cận cảnh đồ vật ---------- */
const Bg: React.FC<{ c: string }> = ({ c }) => (
  <>
    <defs>
      <radialGradient id={`cg5${c.slice(1)}`} cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#0A0A10" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#cg5${c.slice(1)})`} />
  </>
);

/** Bát hương mũi đò, cận. state: cold (lạnh, mạng nhện) · milk (vệt nước trắng quanh chân hương) · lit (ba nén hương, khói thẳng) */
const BoatCenser: React.FC<{ state: "cold" | "milk" | "lit" }> = ({ state }) => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1180)">
      <rect x={-540} y={60} width={1080} height={200} fill="#6E4A30" stroke={LINE} strokeWidth={6} />
      {[-300, -100, 100, 300].map((x) => <line key={x} x1={x} y1={60} x2={x} y2={260} stroke="#5A3A24" strokeWidth={4} />)}
      <path d="M-200 -120 L200 -120 L160 60 L-160 60Z" fill="#D8CBB0" stroke={LINE} strokeWidth={6} />
      <ellipse cx={0} cy={-120} rx={200} ry={40} fill="#9A8C74" stroke={LINE} strokeWidth={5} />
      {state === "milk" && <ellipse cx={0} cy={-118} rx={170} ry={30} fill="#F6F8F6" opacity={0.85} />}
      {[-60, -20, 30, 70].map((dx, i) => (
        <line key={dx} x1={dx} y1={-120} x2={dx * 1.15} y2={-260 - (i % 2) * 30} stroke="#7A6A5A" strokeWidth={5} />
      ))}
      {state === "cold" && (
        <g stroke="#E3E6E8" strokeWidth={2} opacity={0.7} fill="none">
          <path d="M-60 -260 L70 -230 M-60 -260 L30 -120 M-20 -250 L60 -170" />
          <path d="M-30 -230 q30 10 60 -5 M-40 -200 q40 12 80 -8 M-45 -170 q45 14 90 -10" />
        </g>
      )}
      {state === "lit" &&
        [-40, 0, 40].map((dx, i) => (
          <g key={dx}>
            <line x1={dx} y1={-120} x2={dx} y2={-360} stroke="#B8322C" strokeWidth={6} />
            <circle cx={dx} cy={-362} r={7} fill="#F6A04A" />
            <path d={`M${dx} -370 q${10 + i * 4} ${-60 - (f % 30)} 0 -160 q-10 -60 0 -200`} stroke="#E6E6E6" strokeWidth={4} fill="none" opacity={0.5} />
          </g>
        ))}
    </g>
  );
};

/** Nén hương châm rồi dập: tàn đỏ tắt dần, khói đứt. */
const SnuffedIncense: React.FC = () => {
  const f = useCurrentFrame();
  const glow = interpolate(f, [0, 30, 50], [1, 1, 0], { extrapolateRight: "clamp" });
  return (
    <g>
      <path d="M200 1500 Q360 1360 480 1240 L560 1290 Q440 1400 320 1560Z" fill="#B88A6A" stroke={LINE} strokeWidth={5} />
      <line x1={520} y1={1270} x2={700} y2={760} stroke="#B8322C" strokeWidth={10} />
      <circle cx={700} cy={756} r={10} fill="#F6A04A" opacity={glow} />
      <circle cx={700} cy={756} r={10} fill="#3A3A3A" opacity={1 - glow} />
      <path d="M704 740 q20 -60 0 -120 q-20 -60 6 -120" stroke="#E6E6E6" strokeWidth={4} fill="none" opacity={0.5 * glow} />
      <path d="M760 820 Q860 760 820 700 L780 690 Q800 740 740 780Z" fill="#B88A6A" stroke={LINE} strokeWidth={5} opacity={1 - glow} />
    </g>
  );
};

/** Nón mê trẻ con: ướt (mục, nhỏ nước) hoặc khô cong. inHand = trong tay bác. */
const SmallHat: React.FC<{ dry?: boolean; inHand?: boolean }> = ({ dry, inHand }) => {
  const f = useCurrentFrame();
  return (
    <g transform="translate(540 1040)">
      {!inHand && <rect x={-540} y={120} width={1080} height={200} fill="#6E4A30" stroke={LINE} strokeWidth={6} />}
      <g transform={dry ? "rotate(-6)" : ""}>
        <path d={dry ? "M-260 60 Q-150 -40 0 -160 Q150 -40 260 50 Q0 100 -260 60Z" : "M-280 70 Q-160 -40 0 -170 Q160 -40 280 70 Q0 110 -280 70Z"} fill={dry ? "#D9C9A0" : "#8E7E5E"} stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 7 }).map((_, i) => (
          <path key={i} d={`M${-220 + i * 70} ${60} L0 -160`} stroke={dry ? "#B9A57A" : "#6E5E44"} strokeWidth={3} />
        ))}
        {!dry && <path d="M-180 40 l30 -20 l20 30 M100 30 l20 -30 l30 20" stroke="#3A2E22" strokeWidth={6} fill="none" />}
      </g>
      {!dry &&
        [-120, 60, 190].map((x, i) => (
          <circle key={x} cx={x} cy={100 + ((f * 4 + i * 40) % 160)} r={7} fill="#BFE0EA" opacity={0.7} />
        ))}
      {inHand && (
        <g>
          <path d="M-420 240 Q-300 120 -240 70 L-180 120 Q-260 200 -330 300Z" fill="#B88A6A" stroke={LINE} strokeWidth={5} />
          <path d="M420 240 Q300 120 240 70 L180 120 Q260 200 330 300Z" fill="#B88A6A" stroke={LINE} strokeWidth={5} />
        </g>
      )}
    </g>
  );
};

/** Hàng dấu chân trẻ con ướt trên ván đò. */
const WetPrints: React.FC = () => (
  <g>
    <rect x={0} y={600} width={W} height={900} fill="#6E4A30" stroke={LINE} strokeWidth={6} />
    {[700, 880, 1060, 1240].map((y) => <line key={y} x1={0} y1={y} x2={W} y2={y} stroke="#5A3A24" strokeWidth={5} />)}
    {Array.from({ length: 6 }).map((_, i) => {
      const x = 300 + (i % 2) * 140 + i * 60;
      const y = 1400 - i * 150;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(-20)`} opacity={0.85}>
          <ellipse cx={0} cy={0} rx={26} ry={44} fill="#3E2A1A" />
          {[-18, -6, 6, 18].map((dx, k) => <circle key={k} cx={dx} cy={-54 + Math.abs(dx) * 0.3} r={7} fill="#3E2A1A" />)}
          <ellipse cx={-6} cy={-6} rx={12} ry={22} fill="#9CB4BE" opacity={0.35} />
        </g>
      );
    })}
  </g>
);

/** Bàn tay nhỏ trắng lạnh nắm cổ chân dưới nước. */
const HandOnAnkle: React.FC = () => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 10) * 8;
  return (
    <g>
      <path d={`M380 0 L380 900 Q380 1000 470 1040 L640 1080 Q700 1090 690 1030 L600 960 L600 0Z`} fill="#8A6A52" stroke={LINE} strokeWidth={6} transform={`translate(${sway} 0)`} />
      <path d="M380 300 L600 300" stroke="#4E3E2E" strokeWidth={30} opacity={0.6} />
      <g transform={`translate(${sway} 0)`}>
        <path d="M200 1500 Q300 1200 400 820 L470 820 Q420 1100 330 1520Z" fill="#C9D4D8" stroke={LINE} strokeWidth={5} opacity={0.9} />
        <path d="M380 840 Q460 780 560 790 Q600 800 590 830 Q540 840 520 860 Q580 870 600 900 Q560 920 500 900 Q450 900 400 880Z" fill="#DDE6EA" stroke={LINE} strokeWidth={5} />
      </g>
      <rect width={W} height={H} fill="#1E1C16" opacity={0.25} />
    </g>
  );
};

/** Đầu sào trong nước, bàn tay nhỏ nắm lấy. */
const PoleHand: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 40, 70], [0, 1, 0], { extrapolateRight: "clamp" });
  return (
    <g>
      <line x1={700} y1={0} x2={480} y2={1100} stroke="#C9BC94" strokeWidth={34} strokeLinecap="round" />
      <g opacity={0.3 + 0.7 * t} transform={`translate(${-40 + t * 40} ${60 - t * 60})`}>
        <path d="M300 1700 Q380 1400 450 1140 L520 1150 Q470 1420 400 1720Z" fill="#DDE6EA" stroke={LINE} strokeWidth={5} opacity={0.9} />
        <path d="M430 1160 Q470 1080 540 1090 Q560 1110 540 1130 Q570 1150 540 1170 Q500 1180 460 1180Z" fill="#EEF3F5" stroke={LINE} strokeWidth={5} />
      </g>
      <ellipse cx={500} cy={1100} rx={300} ry={300} fill="#FFFFFF" opacity={0.12} />
    </g>
  );
};

/** Bàn tay run nắm mái chèo. */
const ShakyOar: React.FC = () => {
  const f = useCurrentFrame();
  const j = Math.sin(f * 2.3) * 4;
  return (
    <g transform={`translate(${j} 0)`}>
      <line x1={540} y1={0} x2={540} y2={1920} stroke="#9A7A52" strokeWidth={60} />
      <path d="M380 900 Q460 840 620 860 Q700 900 690 980 Q620 1020 520 1010 Q420 1000 380 960Z" fill="#B88A6A" stroke={LINE} strokeWidth={6} />
      {[880, 920, 960].map((y) => <path key={y} d={`M560 ${y} q60 -6 110 10`} stroke={LINE} strokeWidth={4} fill="none" />)}
      <path d="M380 920 L100 1100" stroke="#6E5A48" strokeWidth={90} strokeLinecap="round" />
    </g>
  );
};

/** Củ khoai rơi trên bậc đá. */
const DroppedYam: React.FC = () => (
  <g>
    <rect x={0} y={900} width={W} height={300} fill="#A8A090" stroke={LINE} strokeWidth={6} />
    <rect x={0} y={1200} width={W} height={720} fill="#8A7A5E" />
    <path d="M380 1040 Q520 960 680 1010 Q740 1060 660 1110 Q500 1150 400 1110 Q340 1080 380 1040Z" fill="#8E5A6E" stroke={LINE} strokeWidth={6} />
    <path d="M600 1010 Q640 1050 600 1100" fill="#F2D6A0" stroke={LINE} strokeWidth={3} />
    <path d="M0 1200 Q300 1170 600 1210 Q850 1240 1080 1200" stroke="#A89878" strokeWidth={8} fill="none" />
  </g>
);

/** Vạch sơn đỏ trên thân cây gạo, nước liếm sát. */
const RedMark: React.FC = () => {
  const f = useCurrentFrame();
  const lap = Math.sin(f / 12) * 14;
  return (
    <g>
      <rect x={300} y={0} width={480} height={H} fill="#6E5040" stroke={LINE} strokeWidth={6} />
      {[200, 420, 640, 1300, 1600].map((y, i) => <path key={y} d={`M${360 + (i % 2) * 200} ${y} q30 14 60 0`} stroke="#4E3828" strokeWidth={6} fill="none" />)}
      <rect x={300} y={900} width={480} height={50} fill="#B8322C" stroke={LINE} strokeWidth={4} />
      <rect x={0} y={960 + lap} width={W} height={H} fill={FLOOD} opacity={0.92} />
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={i} d={`M${(i * 200 + f * 3) % 1300 - 200} ${990 + lap + i * 40} q40 -12 80 0`} stroke={FLOOD_L} strokeWidth={5} fill="none" />
      ))}
    </g>
  );
};

/** Giọt nước nhỏ xuống nền đất tối. */
const Drip: React.FC = () => {
  const f = useCurrentFrame();
  const y = 300 + ((f * 18) % 900);
  return (
    <g>
      <rect x={0} y={1300} width={W} height={620} fill="#2A2018" />
      <ellipse cx={540} cy={1300} rx={140} ry={24} fill="#4E5A62" opacity={0.6} />
      <path d={`M540 ${y - 30} q-14 24 0 36 q14 -12 0 -36Z`} fill="#BFD4DE" />
      <ellipse cx={540} cy={1300} rx={30 + ((f * 3) % 120)} ry={6 + ((f * 3) % 120) / 6} fill="none" stroke="#BFD4DE" strokeWidth={3} opacity={0.5} />
    </g>
  );
};

const TONE5: Record<string, string> = {
  batHuongLanh: "#3A3A40",
  batHuongSua: "#4A4E54",
  batHuongKhoi: "#5A4A3A",
  huongTat: "#1E1E26",
  nonMeUot: "#3A3428",
  nonMeKho: "#6E5A40",
  dauChanDo: "#4A4A50",
  tayCoChan: "#2A2620",
  dauSao: "#2A2A30",
  tayMaiCheo: "#4A4036",
  khoaiRoi: "#5A5246",
  vachDo: "#5A5A60",
  giotNuoc: "#14141A",
};
export const CLOSEUP5 = Object.keys(TONE5);
export const CLOSEUP5_LABELS: Record<string, string> = {
  batHuongLanh: "bát hương mũi đò lạnh, mạng nhện",
  batHuongSua: "bát hương mũi đò có vệt nước trắng như sữa quanh chân hương",
  batHuongKhoi: "bát hương mũi đò thắp ba nén, khói bay thẳng",
  huongTat: "nén hương châm rồi bị dập tắt",
  nonMeUot: "nón mê trẻ con mục, ướt, trong hai tay",
  nonMeKho: "nón mê trẻ con khô cong trên ván mũi đò",
  dauChanDo: "hàng dấu chân trẻ con ướt trên ván đò",
  tayCoChan: "bàn tay nhỏ trắng lạnh nắm cổ chân dưới nước",
  dauSao: "đầu sào dưới nước, bàn tay nhỏ nắm lấy",
  tayMaiCheo: "bàn tay run bần bật nắm mái chèo",
  khoaiRoi: "củ khoai rơi trên bậc đá",
  vachDo: "vạch sơn đỏ trên gốc gạo, nước lũ liếm sát",
  giotNuoc: "giọt nước nhỏ tách xuống nền đất tối",
};

export const Closeup5: React.FC<{ item: string }> = ({ item }) => (
  <g>
    <Bg c={TONE5[item]} />
    {item === "batHuongLanh" && <BoatCenser state="cold" />}
    {item === "batHuongSua" && <BoatCenser state="milk" />}
    {item === "batHuongKhoi" && <BoatCenser state="lit" />}
    {item === "huongTat" && <SnuffedIncense />}
    {item === "nonMeUot" && <SmallHat inHand />}
    {item === "nonMeKho" && <SmallHat dry />}
    {item === "dauChanDo" && <WetPrints />}
    {item === "tayCoChan" && <HandOnAnkle />}
    {item === "dauSao" && <PoleHand />}
    {item === "tayMaiCheo" && <ShakyOar />}
    {item === "khoaiRoi" && <DroppedYam />}
    {item === "vachDo" && <RedMark />}
    {item === "giotNuoc" && <Drip />}
  </g>
);
