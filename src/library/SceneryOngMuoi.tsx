import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Ông Hoàng Mười và con quỷ ngồi ngai Thánh" (12/12/2026). Làng Bãi Lau ven sông Lam (dựng), rú Đá Đen bên kia sông.
 * Ông Hoàng Mười vẽ theo 2B-2: quan trẻ phong nhã, áo vàng thêu rồng, khăn xếp vàng thêu chữ Thọ, cầm quạt, giắt bút
 * (luatminhkhue.vn: giá Ông Mười "khoác áo vàng, đội khăn xếp thêu chữ Thọ, cầm quạt và bút"). Không giận dữ, uy mà nhã. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const VANG = "#E8B830";
const VANG_D = "#B88418";
const VANG_N = "#F6D878";
const DO = "#B8241E";

/* quạt giấy mở: tâm ở (0,0), xòe lên trên, bán kính r */
const Quat: React.FC<{ r?: number; glow?: boolean; tho?: boolean; f?: number }> = ({ r = 120, glow, tho = true, f = 0 }) => {
  const ribs = 9;
  return (
    <g>
      {glow && <circle cx={0} cy={-r * 0.6} r={r * 1.6} fill="#FFF0B0" opacity={0.25 + 0.08 * Math.sin(f / 5)} />}
      <path d={`M0 0 L${-r * 0.94} ${-r * 0.34} A${r} ${r} 0 0 1 ${r * 0.94} ${-r * 0.34}Z`} fill={glow ? "#FFF4C8" : "#F4E2A8"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: ribs }).map((_, i) => {
        const a = (-160 + (140 / (ribs - 1)) * i) * (Math.PI / 180);
        return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke={VANG_D} strokeWidth={2} />;
      })}
      {tho &&
        [0, 1, 2, 3].map((k) => (
          <path key={k} d={`M${-r * 0.5 + k * r * 0.3} ${-r * 0.62} l0 ${r * 0.22}`} stroke={glow ? "#E07A10" : "#5A3A20"} strokeWidth={glow ? 6 : 4} strokeLinecap="round" opacity={0.85} />
        ))}
      <circle cx={0} cy={0} r={8} fill={VANG_D} stroke={LINE} strokeWidth={2} />
    </g>
  );
};

/* ---------- ÔNG HOÀNG MƯỜI ----------
 * (x, y) = gấu áo. s=1 cao ~1130px. plain: ông khách áo the vàng nhạt (không rồng, không hào quang).
 * pose: "quat" (tay phải cầm quạt mở trước ngực) · "chi" (quạt chỉ ra xa) · "but" (tay phải giơ cao cầm bút). appear: hiện dần. */
export const OngHoangMuoi: React.FC<{ x: number; y: number; s?: number; flip?: boolean; plain?: boolean; pose?: "quat" | "chi" | "but"; appear?: boolean }> = ({
  x,
  y,
  s = 1,
  flip = false,
  plain = false,
  pose = "quat",
  appear = false,
}) => {
  const f = useCurrentFrame();
  const a = appear ? interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" }) : 1;
  const sway = Math.sin(f / 26) * 6;
  const breathe = 1 + Math.sin(f / 30) * 0.02;
  const ao = plain ? "#E8D8A0" : VANG;
  const aoD = plain ? "#C8B478" : VANG_D;
  const vien = plain ? "#A88A50" : DO;
  const rong = (k: number, flipR = 1) => (
    <g transform={`scale(${k * flipR} ${k})`}>
      <path d="M-80 60 Q-40 -10 0 30 Q40 70 70 0 Q90 -40 60 -70" stroke={DO} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M-80 60 Q-40 -10 0 30 Q40 70 70 0 Q90 -40 60 -70" stroke="#F06A40" strokeWidth={4} fill="none" strokeDasharray="2 10" strokeLinecap="round" />
      <circle cx={58} cy={-78} r={15} fill={DO} stroke={LINE} strokeWidth={3} />
      <path d="M70 -86 q22 -8 30 -30 M72 -74 q24 4 34 -8" stroke={DO} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-82 62 q-18 10 -30 -6 q14 -4 18 -18" stroke={DO} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="ohmGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFBEA" stopOpacity={0.95} />
          <stop offset="40%" stopColor="#FFE08A" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#E0A030" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="ohmRobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={plain ? "#F0E2B0" : "#F2C440"} />
          <stop offset="100%" stopColor={aoD} />
        </linearGradient>
      </defs>
      {!plain && <ellipse cx={x} cy={y - 560 * s} rx={520 * s * breathe} ry={780 * s * breathe} fill="url(#ohmGlow)" />}
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
        {!plain && (
          <>
            <circle cx={0} cy={-1000} r={190} fill="#FFF6DA" opacity={0.3} />
            <circle cx={0} cy={-1000} r={190} fill="none" stroke={VANG} strokeWidth={7} opacity={0.9} />
            <circle cx={0} cy={-1000} r={212} fill="none" stroke="#FFF0B0" strokeWidth={2} opacity={0.6} strokeDasharray="6 12" />
          </>
        )}
        {/* vạt áo */}
        <path d={`M-150 -760 Q-230 -400 ${-260 + sway} 0 Q0 ${30 + sway * 0.5} ${260 + sway} 0 Q230 -400 150 -760 Q0 -800 -150 -760Z`} fill="url(#ohmRobe)" stroke={LINE} strokeWidth={5} />
        <path d={`M${-260 + sway} 0 Q0 ${30 + sway * 0.5} ${260 + sway} 0`} stroke={vien} strokeWidth={14} fill="none" />
        {!plain && (
          <>
            {[-180, -90, 0, 90, 180].map((cx) => (
              <path key={cx} d={`M${cx - 40 + sway * 0.6} -40 q20 -30 40 0 q20 30 40 0`} stroke={DO} strokeWidth={5} fill="none" />
            ))}
            <g transform="translate(-60 -260)">{rong(1.1)}</g>
            <g transform="translate(90 -470)">{rong(0.8, -1)}</g>
          </>
        )}
        {/* đai */}
        <rect x={-170} y={-640} width={340} height={40} rx={10} fill={plain ? "#8A6A40" : DO} stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-620} r={18} fill={VANG_N} stroke={LINE} strokeWidth={3} />
        {/* bút giắt đai (khi không cầm) */}
        {pose !== "but" && (
          <g transform="translate(110 -660) rotate(20)">
            <rect x={-7} y={-10} width={14} height={120} fill="#5A3A20" stroke={LINE} strokeWidth={3} />
            <path d="M-7 110 L7 110 L0 140Z" fill="#1A1418" />
          </g>
        )}
        {/* thân trên */}
        <path d="M-150 -640 Q-160 -820 -110 -900 Q0 -930 110 -900 Q160 -820 150 -640Z" fill="url(#ohmRobe)" stroke={LINE} strokeWidth={5} />
        <path d="M-60 -910 L0 -760 L60 -910" fill="#F4F1EA" stroke={LINE} strokeWidth={4} />
        <path d="M-96 -906 L0 -730 L96 -906" stroke={vien} strokeWidth={18} fill="none" strokeLinejoin="round" />
        {/* tay trái chắp sau / buông */}
        <path d="M-130 -880 Q-260 -720 -250 -520 L-170 -520 Q-170 -680 -110 -780Z" fill="url(#ohmRobe)" stroke={LINE} strokeWidth={5} />
        <path d="M-254 -528 L-166 -528" stroke={vien} strokeWidth={10} />
        <ellipse cx={-210} cy={-500} rx={30} ry={26} fill="#F0D8C0" stroke={LINE} strokeWidth={4} />
        {/* tay phải */}
        {pose === "quat" && (
          <g>
            <path d="M130 -880 Q240 -760 200 -640 L130 -660 Q160 -740 110 -800Z" fill="url(#ohmRobe)" stroke={LINE} strokeWidth={5} />
            <g transform={`translate(150 -640) rotate(${-20 + Math.sin(f / 14) * 10})`}>
              <Quat r={150} f={f} />
            </g>
            <ellipse cx={160} cy={-640} rx={26} ry={22} fill="#F0D8C0" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {pose === "chi" && (
          <g transform={`rotate(${Math.sin(f / 40) * 2} 130 -880)`}>
            <path d="M120 -890 Q300 -880 420 -800 L400 -730 Q290 -790 120 -780Z" fill="url(#ohmRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={440} cy={-770} rx={28} ry={24} fill="#F0D8C0" stroke={LINE} strokeWidth={4} />
            <g transform="translate(460 -780) rotate(60)">
              <Quat r={130} f={f} glow={!plain} />
            </g>
          </g>
        )}
        {pose === "but" && (
          <g>
            <path d="M110 -890 Q230 -980 290 -1100 L230 -1130 Q170 -1010 100 -800Z" fill="url(#ohmRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={268} cy={-1130} rx={26} ry={24} fill="#F0D8C0" stroke={LINE} strokeWidth={4} />
            <g transform="translate(272 -1140) rotate(-30)">
              <rect x={-7} y={-150} width={14} height={150} fill="#5A3A20" stroke={LINE} strokeWidth={3} />
              <path d="M-8 -150 L8 -150 L0 -190Z" fill="#1A1418" />
              <circle cx={0} cy={-196} r={14 + Math.sin(f / 4) * 3} fill="#FFD040" opacity={0.85} />
            </g>
          </g>
        )}
        {/* cổ, mặt: trẻ, phong nhã, mắt sáng, môi hơi cười */}
        <rect x={-24} y={-950} width={48} height={50} fill="#F0D8C0" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-1010} rx={74} ry={88} fill="#F4E0CC" stroke={LINE} strokeWidth={5} />
        <path d="M-46 -1004 q16 -6 30 2" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M12 -1002 q16 -6 30 2" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={-28} cy={-998} r={5} fill="#1F1A24" />
        <circle cx={28} cy={-996} r={5} fill="#1F1A24" />
        <path d="M-54 -1030 q22 -12 42 -4" stroke="#2A2224" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M10 -1034 q22 -8 44 4" stroke="#2A2224" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M2 -988 q-6 18 4 22" stroke="#B88A6A" strokeWidth={3} fill="none" />
        <path d="M-18 -958 q18 10 36 0" stroke="#A0453A" strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* khăn xếp vàng, chữ Thọ (vòng tròn đỏ cách điệu) */}
        <path d="M-84 -1040 Q-92 -1110 -50 -1132 Q0 -1146 50 -1132 Q92 -1110 84 -1040 Q0 -1068 -84 -1040Z" fill={ao} stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${-86 + i * 3} ${-1052 - i * 20} Q0 ${-1080 - i * 22} ${86 - i * 3} ${-1052 - i * 20}`} stroke={aoD} strokeWidth={4} fill="none" />
        ))}
        <circle cx={0} cy={-1086} r={20} fill={plain ? "#C8B478" : DO} stroke={LINE} strokeWidth={3} />
        <path d="M-10 -1094 L10 -1094 M0 -1102 L0 -1070 M-10 -1080 L10 -1080 M-8 -1072 L8 -1072" stroke={plain ? "#8A6A40" : VANG_N} strokeWidth={3} />
      </g>
    </g>
  );
};

/* ---------- QUỶ ĐÁ (tinh rú Đá Đen) ----------
 * (x, y) = chân. s=1 cao ~1200px. Da đen bóng như đá ướt, vảy, sừng đá, mắt đỏ, tay dài móng nhọn. */
const QuyDa: React.FC<{ x: number; y: number; s?: number; lui?: number }> = ({ x, y, s = 1, lui = 0 }) => {
  const f = useCurrentFrame();
  const th = Math.sin(f / 10) * 8;
  return (
    <g transform={`translate(${x + lui * 60} ${y}) scale(${s}) rotate(${lui * 6})`}>
      <ellipse cx={0} cy={-620} rx={520} ry={680} fill="#FF2A10" opacity={0.08} />
      {/* thân */}
      <path d={`M-240 0 Q-300 -400 -220 -760 Q-120 -980 0 -990 Q120 -980 220 -760 Q300 -400 240 0Z`} fill="#16141A" stroke="#000" strokeWidth={8} />
      {Array.from({ length: 22 }).map((_, i) => {
        const cx = -180 + (i % 6) * 72 + ((i / 6) | 0) % 2 * 30;
        const cy = -180 - ((i / 6) | 0) * 150;
        return <path key={i} d={`M${cx - 30} ${cy} q30 -26 60 0`} stroke="#3A3640" strokeWidth={6} fill="none" />;
      })}
      <path d="M-200 -300 Q0 -260 200 -300" stroke="#2A2630" strokeWidth={10} fill="none" />
      {/* tay dài, móng */}
      <path d={`M-200 -760 Q-420 ${-560 + th} -440 ${-260 + th}`} stroke="#16141A" strokeWidth={70} strokeLinecap="round" fill="none" />
      <path d={`M200 -760 Q420 ${-600 - th} 470 ${-330 - th}`} stroke="#16141A" strokeWidth={70} strokeLinecap="round" fill="none" />
      {[-30, 0, 30].map((d) => (
        <g key={d}>
          <path d={`M${-440 + d * 0.6} ${-230 + th} l${d * 0.4 - 6} 80`} stroke="#5A5660" strokeWidth={12} strokeLinecap="round" />
          <path d={`M${470 + d * 0.6} ${-300 - th} l${d * 0.4 + 6} 80`} stroke="#5A5660" strokeWidth={12} strokeLinecap="round" />
        </g>
      ))}
      {/* đầu, sừng đá */}
      <path d="M-150 -980 Q-170 -1160 0 -1190 Q170 -1160 150 -980Z" fill="#1C1A20" stroke="#000" strokeWidth={8} />
      <path d="M-120 -1120 L-220 -1330 L-70 -1160Z" fill="#3A3640" stroke="#000" strokeWidth={6} />
      <path d="M120 -1120 L220 -1330 L70 -1160Z" fill="#3A3640" stroke="#000" strokeWidth={6} />
      {/* mắt đỏ */}
      {[-56, 56].map((dx) => (
        <g key={dx}>
          <ellipse cx={dx} cy={-1080} rx={30} ry={18} fill="#FF3A1A" />
          <ellipse cx={dx} cy={-1080} rx={10} ry={16} fill="#FFE070" />
          <circle cx={dx} cy={-1080} r={70} fill="#FF3A1A" opacity={0.18 + 0.06 * Math.sin(f / 6)} />
        </g>
      ))}
      {/* miệng răng đá */}
      <path d="M-90 -1010 Q0 -960 90 -1010 L80 -990 L60 -1010 L40 -985 L20 -1010 L0 -985 L-20 -1010 L-40 -985 L-60 -1010 L-80 -990Z" fill="#B8B0A0" stroke="#000" strokeWidth={4} />
    </g>
  );
};

const Mua: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.45 * k}>
      {Array.from({ length: 60 }).map((_, i) => {
        const x = (i * 97 + f * 6) % 1200 - 60;
        const y = (i * 151 + f * 38) % 2000 - 60;
        return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 46} stroke="#C8D0E0" strokeWidth={3} />;
      })}
    </g>
  );
};

const Set: React.FC<{ x: number; f: number; every?: number }> = ({ x, f, every = 50 }) => {
  const on = f % every < 6;
  if (!on) return null;
  return (
    <g>
      <rect width={W} height={H} fill="#E8F0FF" opacity={0.18} />
      <path d={`M${x} 0 L${x - 40} 220 L${x + 20} 240 L${x - 50} 520 L${x + 10} 540 L${x - 30} 800`} stroke="#F8FCFF" strokeWidth={10} fill="none" />
      <path d={`M${x} 0 L${x - 40} 220 L${x + 20} 240 L${x - 50} 520 L${x + 10} 540 L${x - 30} 800`} stroke="#A8C8FF" strokeWidth={28} fill="none" opacity={0.35} />
    </g>
  );
};

const Lau: React.FC<{ x: number; y: number; s?: number; c: string; f: number }> = ({ x, y, s = 1, c, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-30, -10, 10, 30].map((d, i) => (
      <g key={d} transform={`rotate(${Math.sin(f / 30 + i + x) * 5} ${d} 0)`}>
        <path d={`M${d} 0 Q${d + 6} -120 ${d + 14} -220`} stroke="#8A8A6A" strokeWidth={4} fill="none" />
        <path d={`M${d + 14} -220 q14 -30 6 -70 q-16 30 -6 70Z`} fill={c} />
      </g>
    ))}
  </g>
);

/* ---------- BÃI LAU · SÔNG LAM · RÚ ĐÁ ĐEN ----------
 * Rú Đá Đen bên kia sông (trái trên, có hang), sông Lam giữa khung (y 900–1350), bờ bên này dưới: bãi lau trái, quán nước lá phải.
 * Người đứng bờ y≈1760 size 600 · ngồi quán sit x≈0.74 y≈1640.
 * variants: day · dusk · night · storm (mây đen, mưa) · trang (trăng tròn) · may (mây đen phủ rú) · lu (sóng đen dâng) · khongQuan
 * · khach (ông khách áo the vàng đứng bên quán) · khachDi (ghế trống, chén chè bốc khói, vệt vàng trên sông) · thuyen (thuyền rồng vàng)
 * · ong (Ông Mười đứng mũi thuyền, quạt) · ongChi (Ông chỉ quạt) · ongBut (Ông giơ bút) · ongGan (Ông to, gần) · amBinh (âm binh cờ vàng)
 * · quy (con quỷ bị gió cuốn đập vào rú) · tran (trăn đá quấn rú) · xich (xích vàng trói trăn) · set (sét) · sup (rú sụp lấp hang)
 * · hon (ba đốm sáng trắng bay lên) · gio (gió vàng) · den (đèn hoa trên sông, kết) · hien (Ông hiện dần) */
export const BaiLau: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const dusk = has("dusk");
  const storm = has("storm");
  const night = !day && !dusk;
  const ongAny = has("ong") || has("ongChi") || has("ongBut") || has("ongGan");
  const golden = ongAny || has("thuyen") || has("khachDi");
  const sky = day ? ["#A8C8E0", "#E8E4D0"] : dusk ? ["#5A4A6A", "#E8A870"] : storm ? ["#0E0E16", "#24222E"] : golden ? ["#1A1A2A", "#4A3A30"] : ["#10142A", "#2A2E44"];
  const rock = day ? "#3A3638" : "#1A181E";
  const water = day ? "#6A8A90" : dusk ? "#7A6A70" : "#1E2A36";
  const bank = day ? "#8A8460" : dusk ? "#6A5A48" : "#24221E";
  const sup = has("sup");
  const lu = has("lu");
  const luH = lu ? Math.sin(f / 12) * 20 : 0;
  return (
    <g>
      <defs>
        <linearGradient id="blSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#blSky)" />
      {(has("trang") || (night && !storm)) && <circle cx={860} cy={260} r={70} fill="#F4ECD0" opacity={has("may") ? 0.5 : 0.9} />}
      {/* rú Đá Đen */}
      <path d={sup ? "M40 920 L160 600 L300 520 L460 560 L620 640 L760 920Z" : "M40 920 L150 560 L250 640 L340 300 L430 420 L520 340 L640 640 L760 920Z"} fill={rock} stroke="#000" strokeWidth={6} />
      {!sup && <path d="M260 700 L330 520 M440 620 L500 470 M180 820 L230 700" stroke="#3A3640" strokeWidth={6} />}
      {/* hang */}
      {!sup ? (
        <g>
          <ellipse cx={420} cy={830} rx={70} ry={80} fill="#050406" stroke="#000" strokeWidth={5} />
          {night && <ellipse cx={420} cy={840} rx={40} ry={46} fill="#FF3A1A" opacity={0.12 + 0.05 * Math.sin(f / 8)} />}
        </g>
      ) : (
        <g>
          {[
            [360, 860, 60],
            [430, 840, 70],
            [500, 870, 50],
            [400, 800, 45],
          ].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#2A2830" stroke="#000" strokeWidth={4} />)}
          <ellipse cx={420} cy={760} rx={300} ry={120} fill="#5A5660" opacity={Math.max(0, 0.5 - f / 300)} />
        </g>
      )}
      {/* mây đen phủ rú */}
      {(has("may") || storm) &&
        [0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={100 + k * 180 + Math.sin(f / 40 + k) * 20} cy={360 + (k % 2) * 60} rx={200} ry={90} fill="#08080C" opacity={0.8} />)}
      {/* trăn đá quấn rú */}
      {(has("tran") || has("xich")) && !sup && (
        <g>
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M${120 + k * 40} ${820 - k * 170} Q400 ${700 - k * 190 + Math.sin(f / 10 + k) * 10} ${680 - k * 40} ${800 - k * 170}`} stroke="#2A2630" strokeWidth={80 - k * 10} fill="none" strokeLinecap="round" />
          ))}
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M${120 + k * 40} ${820 - k * 170} Q400 ${700 - k * 190 + Math.sin(f / 10 + k) * 10} ${680 - k * 40} ${800 - k * 170}`} stroke="#4A4650" strokeWidth={6} strokeDasharray="20 24" fill="none" />
          ))}
          <g transform={`translate(${560 + Math.sin(f / 14) * 10} 300)`}>
            <path d="M-90 0 Q-60 -80 40 -70 Q120 -50 110 10 Q60 50 -70 40Z" fill="#2A2630" stroke="#000" strokeWidth={6} />
            <circle cx={50} cy={-30} r={14} fill="#FF3A1A" />
            <circle cx={50} cy={-30} r={50} fill="#FF3A1A" opacity={0.2} />
            <path d="M110 10 l40 -6 M110 10 l40 14" stroke="#C83020" strokeWidth={5} />
          </g>
          {[0, 1, 2, 3, 4].map((k) => (
            <circle key={k} cx={620 + k * 40 + ((f * 2) % 60)} cy={260 - k * 50 - ((f * 1.5) % 80)} r={40 + k * 12} fill="#1A1820" opacity={0.5} />
          ))}
        </g>
      )}
      {has("xich") && !sup && (
        <g>
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M${100 + k * 60} ${780 - k * 160} L${700 - k * 30} ${600 - k * 150}`} stroke={VANG} strokeWidth={14} strokeDasharray="26 10" opacity={0.95} />
          ))}
          <Glow x={400} y={600} r={360} k={0.4} />
        </g>
      )}
      {has("quy") && <QuyDa x={480} y={900} s={0.45} lui={Math.min(1, f / 30)} />}
      {/* sông Lam */}
      <path d={`M0 ${900 - luH} Q540 ${880 - luH} 1080 ${900 - luH} L1080 1360 Q540 1340 0 1360Z`} fill={water} />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = ((i * 157 + f * (lu ? 6 : 1.5)) % 1300) - 100;
        return <path key={i} d={`M${x} ${940 + (i % 6) * 66} q40 ${lu ? -20 : -6} 80 0`} stroke={night ? "#4A5A6A" : "#C8D8D8"} strokeWidth={lu ? 7 : 4} fill="none" opacity={0.6} />;
      })}
      {lu && <path d={`M0 ${1000 + luH} Q300 ${700 + luH} 600 ${900 + luH} Q850 ${760 - luH} 1080 ${960}`} stroke="#0A0E14" strokeWidth={120} fill="none" opacity={0.85} />}
      {/* vệt vàng / thuyền rồng */}
      {(has("khachDi") || has("thuyen") || ongAny) && (
        <path d="M80 1150 Q540 1120 1000 1160" stroke={VANG_N} strokeWidth={has("khachDi") ? 26 : 16} opacity={0.4 + 0.1 * Math.sin(f / 10)} fill="none" />
      )}
      {has("amBinh") &&
        Array.from({ length: 18 }).map((_, i) => {
          const x = 60 + (i % 9) * 120;
          const yy = 1020 + ((i / 9) | 0) * 60;
          return (
            <g key={i} opacity={0.75}>
              <line x1={x} y1={yy} x2={x} y2={yy - 130} stroke="#4A3A20" strokeWidth={5} />
              <path d={`M${x} ${yy - 130} l${50 + Math.sin(f / 9 + i) * 8} 16 l-50 18Z`} fill={VANG} stroke={LINE} strokeWidth={2} />
              <ellipse cx={x} cy={yy - 20} rx={18} ry={30} fill="#F0E8C0" opacity={0.5} />
            </g>
          );
        })}
      {(has("thuyen") || ongAny) && (
        <g transform={`translate(${ has("ongGan") ? 540 : 600} ${1200 + Math.sin(f / 20) * 6})`}>
          <path d="M-300 0 Q0 60 300 0 L260 -50 L-260 -50Z" fill={VANG} stroke={LINE} strokeWidth={5} />
          <path d="M-300 0 Q-360 -80 -330 -170 Q-300 -200 -280 -160 Q-300 -110 -260 -50" fill={VANG} stroke={LINE} strokeWidth={5} />
          <circle cx={-318} cy={-158} r={8} fill={DO} />
          <path d="M300 0 Q350 -60 340 -120" stroke={VANG} strokeWidth={18} fill="none" strokeLinecap="round" />
          {[-200, -100, 0, 100, 200].map((dx) => <path key={dx} d={`M${dx - 30} -24 q30 -20 60 0`} stroke={DO} strokeWidth={5} fill="none" />)}
          <Glow x={0} y={-30} r={300} k={0.6} />
        </g>
      )}
      {has("ong") && <OngHoangMuoi x={600} y={1160} s={0.46} pose="quat" appear={has("hien")} />}
      {has("ongChi") && <OngHoangMuoi x={640} y={1160} s={0.46} pose="chi" flip appear={has("hien")} />}
      {has("ongBut") && <OngHoangMuoi x={660} y={1160} s={0.46} pose="but" appear={has("hien")} />}
      {has("ongGan") && <OngHoangMuoi x={540} y={2060} s={1.15} pose="chi" flip />}
      {/* bờ bên này */}
      <path d="M0 1360 Q540 1330 1080 1360 L1080 1920 L0 1920Z" fill={bank} />
      {!has("ongGan") &&
        [40, 110, 180, 250, 320, 60, 140].map((x, i) => <Lau key={i} x={x} y={1440 + (i % 3) * 60 + (i > 4 ? 200 : 0)} s={1 + (i % 2) * 0.2} c={night ? "#B8B8A8" : "#F4F0E4"} f={f} />)}
      {/* quán nước lá */}
      {!has("khongQuan") && !has("ongGan") && (
        <g transform="translate(820 1500)">
          <path d="M-230 -260 L0 -360 L230 -260 Z" fill={night ? "#4A4030" : "#9A8450"} stroke={LINE} strokeWidth={5} />
          <line x1={-200} y1={-260} x2={-200} y2={60} stroke="#5A4030" strokeWidth={12} />
          <line x1={200} y1={-260} x2={200} y2={60} stroke="#5A4030" strokeWidth={12} />
          <rect x={-180} y={0} width={240} height={20} fill="#7A5A38" stroke={LINE} strokeWidth={3} />
          <rect x={-170} y={20} width={14} height={60} fill="#5A4030" />
          <rect x={40} y={20} width={14} height={60} fill="#5A4030" />
          <path d="M-120 -10 L-90 -10 L-94 0 L-116 0Z M-60 -14 Q-40 -40 -20 -14Z" fill="#E8E0C8" stroke={LINE} strokeWidth={2} />
          {has("khachDi") &&
            [0, 1, 2].map((k) => <path key={k} d={`M${-104 + k * 6} -14 Q${-110 + Math.sin(f / 10 + k) * 10} -80 ${-100 + k * 6} -140`} stroke="#F0F0E8" strokeWidth={3} fill="none" opacity={0.6} />)}
          {/* ghế băng */}
          <rect x={80} y={30} width={140} height={14} fill="#7A5A38" stroke={LINE} strokeWidth={3} />
        </g>
      )}
      {has("khach") && <OngHoangMuoi x={930} y={1600} s={0.36} plain pose="quat" flip />}
      {has("hon") &&
        [0, 1, 2].map((k) => {
          const yy = 1300 - ((f * 2 + k * 60) % 900);
          return (
            <g key={k} opacity={0.8}>
              <circle cx={300 + k * 220 + Math.sin(f / 20 + k) * 30} cy={yy} r={40} fill="#F4F8FF" opacity={0.3} />
              <circle cx={300 + k * 220 + Math.sin(f / 20 + k) * 30} cy={yy} r={14} fill="#FFFFFF" />
            </g>
          );
        })}
      {has("gio") &&
        Array.from({ length: 10 }).map((_, i) => {
          const x = 1080 - ((f * 22 + i * 130) % 1300);
          return <path key={i} d={`M${x} ${700 + i * 70} q-120 -40 -260 0`} stroke={VANG_N} strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />;
        })}
      {has("den") &&
        Array.from({ length: 10 }).map((_, i) => {
          const x = ((i * 120 + f * 0.8) % 1200) - 60;
          const yy = 1000 + (i % 4) * 80;
          return (
            <g key={i}>
              <circle cx={x} cy={yy} r={26} fill="#FFC860" opacity={0.25} />
              <path d={`M${x - 14} ${yy + 6} L${x + 14} ${yy + 6} L${x + 8} ${yy - 12} L${x - 8} ${yy - 12}Z`} fill="#F0A040" />
            </g>
          );
        })}
      {has("set") && <Set x={380} f={f} every={40} />}
      {storm && <Mua k={1} />}
      {night && !golden && <rect width={W} height={H} fill="#06081A" opacity={0.15} />}
    </g>
  );
};

/* ---------- MIẾU BÃI LAU (ngoài) ----------
 * Miếu cổ giữa khung (cửa mở, trong có rèm đỏ, ngai), cây đa trái, sân dưới. Người đứng sân y≈1780 size 600; đứng chắn cửa x≈0.5 y≈1560 size 460.
 * variants: day · night · le (kiệu hoa đỏ, cô dâu trùm khăn đỏ) · duoc (đuốc quanh sân) · mat (mắt đỏ sau rèm) · quy (quỷ hiện cao hơn mái)
 * · quyLui (với quy: quỷ bị gió đẩy lùi) · gio (gió vàng thổi từ dưới lên vào miếu) · song (sóng đen dựng sau miếu) · songDung (sóng khựng, ánh vàng)
 * · sang (miếu sáng, quạt vàng trên ngai, bát hương) · kieuThat (kiệu rước dâu thật, ban ngày) */
export const MieuBaiLau: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day") || has("kieuThat");
  const night = !day;
  const sang = has("sang");
  const sky = day ? ["#B8D0E0", "#ECE6D2"] : ["#0E1022", "#2A2438"];
  const quyUp = has("quy") ? interpolate(f, [0, 40], [300, 0], { extrapolateRight: "clamp" }) : 0;
  return (
    <g>
      <defs>
        <linearGradient id="mblSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#mblSky)" />
      {night && <circle cx={860} cy={220} r={64} fill="#F4ECD0" opacity={0.85} />}
      {/* sông + rú xa */}
      <path d="M560 860 L660 640 L740 720 L820 560 L940 860Z" fill="#1A181E" opacity={0.8} />
      <rect x={0} y={860} width={W} height={120} fill={day ? "#7A9AA0" : "#1E2A36"} />
      {/* sóng đen sau miếu */}
      {(has("song") || has("songDung")) && (
        <g>
          <path d={`M0 980 Q200 ${has("songDung") ? 420 : 500 + Math.sin(f / 8) * 40} 540 ${has("songDung") ? 380 : 440 + Math.sin(f / 9) * 40} Q880 ${has("songDung") ? 420 : 520} 1080 980Z`} fill="#0A0E16" stroke="#2A3A4A" strokeWidth={6} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M${100 + k * 230} ${600 + (k % 2) * 50} q60 -40 120 0`} stroke="#5A6A7A" strokeWidth={6} fill="none" />)}
          {has("songDung") && <rect x={0} y={380} width={W} height={600} fill={VANG_N} opacity={0.12} />}
        </g>
      )}
      {/* cây đa trái */}
      <path d="M120 1260 Q100 1000 150 820 L210 820 Q250 1000 230 1260Z" fill="#3A2E26" stroke={LINE} strokeWidth={5} />
      {[
        [170, 640, 200],
        [60, 760, 140],
        [300, 720, 150],
      ].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={day ? (i % 2 ? "#4A7A48" : "#3A6A40") : i % 2 ? "#1A2A22" : "#14221C"} stroke={LINE} strokeWidth={3} />)}
      {[140, 190, 240].map((x, i) => <path key={x} d={`M${x} 820 Q${x + Math.sin(f / 30 + i) * 8} 960 ${x - 6} 1100`} stroke="#3A2E26" strokeWidth={5} fill="none" />)}
      {/* quỷ hiện cao hơn mái (vẽ sau miếu cho thân khuất) */}
      {has("quy") && <QuyDa x={560} y={1260 + quyUp} s={0.78} lui={has("quyLui") ? Math.min(1, f / 30) * -1.2 : 0} />}
      {/* miếu */}
      <g transform="translate(560 1280)">
        <rect x={-260} y={-320} width={520} height={320} fill={day ? "#C8B08A" : "#5A4A3A"} stroke={LINE} strokeWidth={6} />
        {/* mái cong rêu */}
        <path d="M-340 -320 Q-300 -340 -260 -400 L260 -400 Q300 -340 340 -320 Q360 -350 380 -360 L360 -300 L-360 -300 L-380 -360 Q-360 -350 -340 -320Z" fill={day ? "#7A5A48" : "#3A2A24"} stroke={LINE} strokeWidth={6} />
        <path d="M-260 -400 Q0 -470 260 -400" stroke={LINE} strokeWidth={5} fill={day ? "#8A6A54" : "#44322A"} />
        {[-200, -120, -40, 40, 120, 200].map((x) => <line key={x} x1={x} y1={-400} x2={x + 10} y2={-320} stroke="#2A1E18" strokeWidth={3} opacity={0.5} />)}
        <path d="M-200 -400 Q-150 -410 -120 -400" stroke="#4A6A3A" strokeWidth={10} opacity={0.6} />
        {/* cửa mở: trong là rèm đỏ, ngai */}
        <rect x={-110} y={-260} width={220} height={260} fill={sang ? "#FFE4A0" : "#120A0A"} stroke={LINE} strokeWidth={5} />
        {!has("quy") && (
          <g>
            <path d={`M-110 -260 Q-60 ${-150 + Math.sin(f / 14) * 6} -100 0 L-110 0Z`} fill={DO} opacity={sang ? 0.6 : 0.9} />
            <path d={`M110 -260 Q60 ${-150 - Math.sin(f / 14) * 6} 100 0 L110 0Z`} fill={DO} opacity={sang ? 0.6 : 0.9} />
            <rect x={-40} y={-120} width={80} height={110} fill={sang ? VANG : "#3A2018"} stroke={LINE} strokeWidth={3} />
          </g>
        )}
        {has("mat") &&
          [-26, 26].map((dx) => (
            <g key={dx}>
              <ellipse cx={dx} cy={-170} rx={14} ry={8} fill="#FF3A1A" opacity={0.6 + 0.4 * Math.sin(f / 7)} />
              <circle cx={dx} cy={-170} r={30} fill="#FF3A1A" opacity={0.15} />
            </g>
          ))}
        {sang && (
          <g>
            <g transform="translate(0 -130)">
              <Quat r={60} glow f={f} />
            </g>
            <Glow x={0} y={-150} r={220} k={0.6} />
          </g>
        )}
        {/* câu đối, bậc */}
        <rect x={-200} y={-250} width={40} height={200} fill="#8A2018" stroke={LINE} strokeWidth={3} />
        <rect x={160} y={-250} width={40} height={200} fill="#8A2018" stroke={LINE} strokeWidth={3} />
        {[0, 1, 2].map((k) => <rect key={k} x={-280 - k * 20} y={k * 24} width={560 + k * 40} height={24} fill={day ? "#A89A80" : "#3A3430"} stroke={LINE} strokeWidth={3} />)}
      </g>
      {/* sân */}
      <path d="M0 1350 L1080 1350 L1080 1920 L0 1920Z" fill={day ? "#9A8A68" : "#2A2620"} />
      {/* đuốc quanh sân */}
      {(has("duoc") || has("le")) &&
        [80, 980, 300, 780].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i < 2 ? 1500 : 1420})`}>
            <line x1={0} y1={0} x2={0} y2={-180} stroke="#4A3626" strokeWidth={10} />
            <path d={`M-20 -180 Q-24 ${-230 - Math.sin(f / 3 + i) * 10} 0 ${-262 - Math.sin(f / 4 + i) * 14} Q24 -230 20 -180Z`} fill="#FFA040" />
            <circle cx={0} cy={-210} r={90} fill="#FFA040" opacity={0.15} />
          </g>
        ))}
      {/* kiệu hoa đỏ, cô dâu trùm khăn đỏ */}
      {(has("le") || has("kieuThat")) && (
        <g transform={`translate(${has("kieuThat") ? 540 : 300} 1640)`}>
          <rect x={-170} y={-40} width={340} height={40} fill={DO} stroke={LINE} strokeWidth={4} />
          <line x1={-260} y1={-10} x2={260} y2={-10} stroke="#6A3A20" strokeWidth={16} />
          <path d="M-140 -40 L-140 -320 L140 -320 L140 -40" fill="none" stroke={VANG_D} strokeWidth={8} />
          <path d="M-160 -320 Q0 -400 160 -320Z" fill={DO} stroke={LINE} strokeWidth={4} />
          <path d="M-140 -320 Q-120 -180 -140 -40 M140 -320 Q120 -180 140 -40" stroke="#E8506A" strokeWidth={10} fill="none" opacity={0.6} />
          {/* cô dâu */}
          <path d="M-60 -40 Q-70 -180 -40 -220 L40 -220 Q70 -180 60 -40Z" fill={has("kieuThat") ? "#C83A3A" : "#A82020"} stroke={LINE} strokeWidth={3} />
          {has("kieuThat") ? (
            <g>
              <circle cx={0} cy={-250} r={36} fill="#F2D4B8" stroke={LINE} strokeWidth={3} />
              <path d="M-16 -244 q6 4 12 0 M6 -244 q6 4 12 0" stroke={LINE} strokeWidth={3} fill="none" />
              <path d="M-12 -230 q12 10 24 0" stroke="#A0453A" strokeWidth={3} fill="none" />
              <path d="M-40 -270 Q0 -310 40 -270 L36 -256 Q0 -286 -36 -256Z" fill={VANG} />
            </g>
          ) : (
            <path d="M-50 -210 Q-56 -300 0 -310 Q56 -300 50 -210 Q0 -190 -50 -210Z" fill="#C82020" stroke={LINE} strokeWidth={3} />
          )}
          {!has("kieuThat") && <path d="M-30 -120 q4 -6 8 0 M22 -120 q4 -6 8 0" stroke="#F2D4B8" strokeWidth={5} opacity={0.6 + 0.4 * Math.sin(f / 3)} />}
        </g>
      )}
      {/* gió vàng */}
      {has("gio") &&
        Array.from({ length: 12 }).map((_, i) => {
          const yy = 1900 - ((f * 26 + i * 160) % 1600);
          return <path key={i} d={`M${380 + (i % 4) * 100} ${yy} q40 -120 0 -240`} stroke={VANG_N} strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />;
        })}
      {has("gio") && <Glow x={540} y={1700} r={420} k={0.5} />}
      {night && !sang && <rect width={W} height={H} fill="#06081A" opacity={0.12} />}
    </g>
  );
};

/* ---------- TRONG MIẾU: ngai giữa trên bệ, rèm đỏ hai bên, tường gỗ.
 * Quỳ trước ngai: kneel x≈0.3 y≈1780 size 560; ngồi đồng trước ngai: sit x≈0.5 y≈1720.
 * variants: toi (tối, đèn dầu đỏ) · bong (khối đen mắt đỏ trên ngai) · tay (bàn tay đen đưa nén vàng) · dep (ba đôi dép dưới gầm ngai)
 * · khe (nhìn qua khe cửa: hai cánh cửa tối che hai bên) · sang (sáng, quạt vàng trên ngai, bát hương) */
export const TrongMieu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sang = has("sang");
  return (
    <g>
      <rect width={W} height={H} fill={sang ? "#6A4A2A" : "#1A0E0C"} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 180} y={0} width={10} height={1400} fill="#000" opacity={0.25} />)}
      <rect x={0} y={1300} width={W} height={620} fill={sang ? "#5A4030" : "#140C0A"} />
      {/* rèm */}
      <path d={`M0 0 L320 0 Q260 ${600 + Math.sin(f / 20) * 10} 180 1300 L0 1300Z`} fill={DO} opacity={sang ? 0.8 : 0.7} />
      <path d={`M1080 0 L760 0 Q820 ${600 - Math.sin(f / 20) * 10} 900 1300 L1080 1300Z`} fill={DO} opacity={sang ? 0.8 : 0.7} />
      {/* bệ, ngai */}
      <rect x={280} y={1100} width={520} height={200} fill={sang ? "#8A5A30" : "#2A1810"} stroke={LINE} strokeWidth={5} />
      <g transform="translate(540 1100)">
        <path d="M-170 0 L-170 -520 Q-170 -600 -100 -620 L100 -620 Q170 -600 170 -520 L170 0Z" fill={sang ? VANG : "#4A3418"} stroke={LINE} strokeWidth={6} />
        <path d="M-120 -40 L-120 -480 L120 -480 L120 -40Z" fill={sang ? "#D8A030" : "#2A1C10"} stroke={LINE} strokeWidth={4} />
        <path d="M-200 -620 Q0 -700 200 -620" stroke={sang ? VANG_D : "#3A2A14"} strokeWidth={20} fill="none" />
        {has("bong") && (
          <g>
            <path d={`M-200 0 Q-260 -400 -180 -760 Q0 -900 180 -760 Q260 -400 200 0Z`} fill="#050406" opacity={0.95} />
            {[-50, 50].map((dx) => (
              <g key={dx}>
                <ellipse cx={dx} cy={-700} rx={24} ry={12} fill="#FF3A1A" opacity={0.7 + 0.3 * Math.sin(f / 6)} />
                <circle cx={dx} cy={-700} r={60} fill="#FF3A1A" opacity={0.15} />
              </g>
            ))}
          </g>
        )}
        {sang && (
          <g>
            <g transform="translate(0 -300)">
              <Quat r={110} glow f={f} />
            </g>
            <path d="M-50 -20 L-60 -90 L60 -90 L50 -20Z" fill="#8A6A3A" stroke={LINE} strokeWidth={4} transform="translate(0 0)" />
          </g>
        )}
      </g>
      {has("tay") && (
        <g transform={`translate(${Math.sin(f / 20) * 10} 0)`}>
          <path d="M600 600 Q460 860 340 1180" stroke="#0A0808" strokeWidth={60} fill="none" strokeLinecap="round" />
          {[-24, 0, 24].map((d) => <path key={d} d={`M${340 + d} 1190 l${d * 0.5} 60`} stroke="#3A3640" strokeWidth={12} strokeLinecap="round" />)}
          <path d="M300 1240 L380 1240 L370 1270 L310 1270Z" fill={VANG} stroke={LINE} strokeWidth={3} />
          <Glow x={340} y={1250} r={90} k={0.5} />
        </g>
      )}
      {has("dep") &&
        [380, 520, 660].map((x, i) => (
          <g key={x} transform={`translate(${x} 1270)`}>
            <ellipse cx={-18} cy={0} rx={16} ry={34} fill="#B8A070" stroke={LINE} strokeWidth={3} transform="rotate(80)" />
            <ellipse cx={18} cy={6} rx={16} ry={34} fill="#B8A070" stroke={LINE} strokeWidth={3} transform="rotate(100)" />
            {i === 1 && <path d="M40 -10 l60 -10" stroke="#D8D8E0" strokeWidth={5} />}
          </g>
        ))}
      {/* đèn dầu đỏ */}
      {!sang && (
        <g>
          <circle cx={220} cy={1080} r={14} fill="#FF7A30" />
          <Glow x={220} y={1080} r={240} k={0.4} />
        </g>
      )}
      {sang && <Glow x={540} y={800} r={520} k={0.5} />}
      {has("khe") && (
        <g>
          <rect x={0} y={0} width={380} height={H} fill="#050304" />
          <rect x={700} y={0} width={380} height={H} fill="#050304" />
          <rect x={370} y={0} width={14} height={H} fill="#2A1A10" />
          <rect x={696} y={0} width={14} height={H} fill="#2A1A10" />
        </g>
      )}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

const MatQuy: React.FC = () => {
  const f = useCurrentFrame();
  const mo = interpolate(f, [20, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#120606" />
      {Array.from({ length: 9 }).map((_, i) => (
        <path key={i} d={`M${i * 130} 0 Q${i * 130 + 40 + Math.sin(f / 12 + i) * 20} 960 ${i * 130} 1920`} stroke="#5A0E0E" strokeWidth={70} fill="none" opacity={0.9} />
      ))}
      {[380, 700].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={900} rx={90} ry={50 * mo} fill="#FF3A1A" />
          <ellipse cx={x} cy={900} rx={22} ry={46 * mo} fill="#FFE070" />
          <circle cx={x} cy={900} r={200} fill="#FF3A1A" opacity={0.15 * mo} />
        </g>
      ))}
    </g>
  );
};

const QuatTho: React.FC = () => {
  const f = useCurrentFrame();
  const sang = interpolate(f, [10, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#14100A" />
      <Glow x={540} y={900} r={700} k={0.3 + sang * 0.6} />
      <g transform="translate(540 1300)">
        <Quat r={560} glow={sang > 0.3} tho={false} f={f} />
        {/* bài thơ: các cột chữ cháy sáng dần */}
        {Array.from({ length: 7 }).map((_, k) => {
          const a = (-148 + k * 20) * (Math.PI / 180);
          const on = sang * 7 > k;
          return (
            <g key={k}>
              {[0, 1, 2, 3].map((j) => {
                const rr = 260 + j * 64;
                return <rect key={j} x={Math.cos(a) * rr - 14} y={Math.sin(a) * rr - 14} width={28} height={28} rx={4} fill={on ? "#FF9A20" : "#4A3020"} opacity={on ? 0.95 : 0.7} />;
              })}
            </g>
          );
        })}
      </g>
      {/* tay cầm quạt */}
      <path d="M440 1920 Q480 1500 510 1330 L590 1330 Q610 1500 660 1920Z" fill="#6A5A44" stroke={LINE} strokeWidth={5} />
      <ellipse cx={550} cy={1320} rx={60} ry={44} fill="#D8A47A" stroke={LINE} strokeWidth={5} />
    </g>
  );
};

const ChuLenh: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [5, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const L = 2600;
  return (
    <g>
      <NenCan c="#0A0A16" />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={200 + i * 260} cy={300 + (i % 2) * 80} rx={260} ry={100} fill="#16162A" opacity={0.9} />)}
      {/* chữ 令 bằng lửa vàng: mái, chấm, nét ngang, bộ 卩 */}
      <g fill="none" stroke="#FFC830" strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)}>
        <path d="M540 360 L180 820 M540 360 L900 820 M480 760 L600 840 M300 1000 L780 1000 L740 1100 M540 1000 L540 1560" />
      </g>
      <g fill="none" stroke="#FFF2B0" strokeWidth={14} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)}>
        <path d="M540 360 L180 820 M540 360 L900 820 M480 760 L600 840 M300 1000 L780 1000 L740 1100 M540 1000 L540 1560" />
      </g>
      <Glow x={540} y={900} r={600} k={0.5 * k} />
      {Array.from({ length: 16 }).map((_, i) => (
        <circle key={i} cx={200 + ((i * 137) % 700)} cy={1700 - ((f * 4 + i * 90) % 1400)} r={5} fill="#FFD060" opacity={0.7 * k} />
      ))}
    </g>
  );
};

const VangDa: React.FC = () => {
  const f = useCurrentFrame();
  const da = interpolate(f, [20, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const mix = (a: string, b: string) => (da < 0.5 ? a : b);
  return (
    <g>
      <NenCan c="#1A120C" />
      <Glow x={540} y={900} r={500} k={0.5 * (1 - da)} />
      {/* chum sành */}
      <path d="M280 1700 Q200 1300 340 1000 L740 1000 Q880 1300 800 1700Z" fill="#6A4A30" stroke={LINE} strokeWidth={6} />
      <ellipse cx={540} cy={1000} rx={210} ry={50} fill="#3A2A1C" stroke={LINE} strokeWidth={5} />
      {/* nén vàng chất đầy, hóa đá đen dần */}
      {[
        [460, 980],
        [560, 970],
        [640, 990],
        [500, 930],
        [600, 920],
        [550, 870],
      ].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x - 50} ${y} L${x + 50} ${y} L${x + 36} ${y - 40} L${x - 36} ${y - 40}Z`} fill={mix(VANG, "#1E1C22")} stroke={LINE} strokeWidth={3} />
          <path d={`M${x - 30} ${y - 40} Q${x} ${y - 70} ${x + 30} ${y - 40}`} fill={mix(VANG_N, "#2A2830")} stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      <rect x={0} y={0} width={W} height={H} fill="#000" opacity={da * 0.2} />
    </g>
  );
};

const TayVang: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#0E0808" />
      <path d={`M1100 200 Q800 ${600 + Math.sin(f / 20) * 20} 600 1000`} stroke="#060404" strokeWidth={130} fill="none" strokeLinecap="round" />
      {[-60, -20, 20, 60].map((d) => <path key={d} d={`M${600 + d} 1020 q${d * 0.4} 100 ${d * 0.2 - 20} 180`} stroke="#3A3640" strokeWidth={24} strokeLinecap="round" fill="none" />)}
      {/* nén vàng rơi vào hai bàn tay người già */}
      <path d="M470 1280 L630 1280 L610 1220 L490 1220Z" fill={VANG} stroke={LINE} strokeWidth={4} />
      <path d="M500 1220 Q550 1180 600 1220" fill={VANG_N} stroke={LINE} strokeWidth={4} />
      <Glow x={550} y={1250} r={200} k={0.6} />
      <path d="M260 1500 Q400 1320 560 1310 Q720 1320 840 1500 L820 1560 Q560 1420 280 1560Z" fill="#B88A64" stroke={LINE} strokeWidth={5} />
      <path d="M200 1920 L280 1540 L820 1540 L900 1920Z" fill="#5A1E18" stroke={LINE} strokeWidth={5} />
    </g>
  );
};

const CLOSEUP_OM_LIST: Record<string, [string, React.FC]> = {
  matQuy: ["sau tấm rèm đỏ, hai con mắt đỏ mở ra", MatQuy],
  tayVang: ["bàn tay đen dài móng đá đặt nén vàng vào tay ông từ", TayVang],
  quatTho: ["quạt giấy vàng mở ra, bài thơ cháy sáng từng chữ", QuatTho],
  chuLenh: ["chữ Lệnh (令) viết bằng lửa vàng trên trời đêm", ChuLenh],
  vangDa: ["chum vàng hóa thành đá đen", VangDa],
};
export const CLOSEUP_OM = Object.keys(CLOSEUP_OM_LIST);
export const CLOSEUP_OM_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_OM_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupOM: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_OM_LIST[item]?.[1];
  return C ? <C /> : null;
};
