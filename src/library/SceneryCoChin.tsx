import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Quẻ thứ một nghìn của Cô Chín" (13/12/2026). Thị trấn Đồng Giếng, xứ Thanh, 1996 (dựng).
 * Cô Chín vẽ theo 2B-2: cô gái trẻ, tinh nghịch mà sang, áo hồng đào, khăn vấn hồng, hoa tai, quạt lông trắng viền hồng, hào quang hồng nhạt
 * (luatminhkhue.vn: căn Cô Chín "khoác áo phớt hồng cánh đào khi múa quạt"; USC Dornsife: Cô múa với quạt lông hoặc giỏ hoa). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const HONG = "#F2A0B4";
const HONG_D = "#D87090";
const HONG_N = "#FFD8E2";

/* quạt lông trắng: tâm (0,0), xòe lên */
const QuatLong: React.FC<{ r?: number; f?: number; closed?: boolean }> = ({ r = 130, f = 0, closed }) => {
  if (closed)
    return (
      <g>
        <path d={`M-8 0 L-14 ${-r} Q0 ${-r - 20} 14 ${-r} L8 0Z`} fill="#FFFFFF" stroke={LINE} strokeWidth={4} />
        <path d={`M-14 ${-r} Q0 ${-r - 20} 14 ${-r}`} stroke={HONG_D} strokeWidth={6} fill="none" />
        <circle cx={0} cy={0} r={8} fill={HONG_D} stroke={LINE} strokeWidth={2} />
      </g>
    );
  const n = 11;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const a = -165 + (150 / (n - 1)) * i + Math.sin(f / 9 + i) * 1.5;
        return (
          <g key={i} transform={`rotate(${a + 90})`}>
            <path d={`M0 0 Q${-r * 0.16} ${-r * 0.6} 0 ${-r} Q${r * 0.16} ${-r * 0.6} 0 0Z`} fill="#FFFFFF" stroke="#C8B8C0" strokeWidth={2} />
            <path d={`M0 ${-r * 0.82} Q${-r * 0.08} ${-r * 0.92} 0 ${-r} Q${r * 0.08} ${-r * 0.92} 0 ${-r * 0.82}Z`} fill={HONG} />
            <line x1={0} y1={0} x2={0} y2={-r * 0.9} stroke="#D8C8D0" strokeWidth={1.5} />
          </g>
        );
      })}
      <circle cx={0} cy={0} r={10} fill={HONG_D} stroke={LINE} strokeWidth={2} />
    </g>
  );
};

/* ---------- CÔ CHÍN ----------
 * (x, y) = gấu áo. s=1 cao ~1120px. pose: "quat" (quạt xòe trước ngực) · "khep" (quạt khép chỉ xuống) · "vung" (quạt giơ cao vung ra) · "do" (tay đỡ cằm người trước mặt)
 * appear: hiện dần (chỉ cảnh đầu). */
export const CoChinSongSon: React.FC<{ x: number; y: number; s?: number; flip?: boolean; pose?: "quat" | "khep" | "vung" | "do"; appear?: boolean; fade?: number }> = ({
  x,
  y,
  s = 1,
  flip = false,
  pose = "quat",
  appear = false,
  fade = 1,
}) => {
  const f = useCurrentFrame();
  const a = (appear ? interpolate(f, [0, 45], [0, 1], { extrapolateRight: "clamp" }) : 1) * fade;
  const sway = Math.sin(f / 22) * 8;
  const breathe = 1 + Math.sin(f / 28) * 0.025;
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="ccGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFF4F8" stopOpacity={0.95} />
          <stop offset="40%" stopColor="#FFC8D8" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#F090B0" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="ccRobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8B8C8" />
          <stop offset="100%" stopColor={HONG_D} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 560 * s} rx={500 * s * breathe} ry={760 * s * breathe} fill="url(#ccGlow)" />
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
        <circle cx={0} cy={-990} r={180} fill="#FFF0F4" opacity={0.3} />
        <circle cx={0} cy={-990} r={180} fill="none" stroke={HONG} strokeWidth={6} opacity={0.9} />
        {/* cánh hoa đào bay quanh */}
        {Array.from({ length: 8 }).map((_, i) => {
          const t = (f * 0.012 + i / 8) * Math.PI * 2;
          return <ellipse key={i} cx={Math.cos(t) * 330} cy={-560 + Math.sin(t * 1.3) * 420} rx={12} ry={7} fill={HONG_N} opacity={0.8} transform={`rotate(${f * 3 + i * 40} ${Math.cos(t) * 330} ${-560 + Math.sin(t * 1.3) * 420})`} />;
        })}
        {/* váy, áo dài */}
        <path d={`M-140 -720 Q-210 -380 ${-240 + sway} 0 Q0 ${26 + sway * 0.5} ${240 + sway} 0 Q210 -380 140 -720 Q0 -760 -140 -720Z`} fill="url(#ccRobe)" stroke={LINE} strokeWidth={5} />
        <path d={`M${-240 + sway} 0 Q0 ${26 + sway * 0.5} ${240 + sway} 0`} stroke="#FFFFFF" strokeWidth={12} fill="none" />
        {[-150, -60, 30, 120].map((cx, i) => (
          <g key={cx} transform={`translate(${cx + sway * 0.5} ${-120 - (i % 2) * 140})`}>
            {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-12} rx={8} ry={13} fill={HONG_N} transform={`rotate(${r})`} />)}
            <circle r={5} fill="#E8B030" />
          </g>
        ))}
        {/* đai */}
        <rect x={-150} y={-640} width={300} height={34} rx={10} fill="#C84070" stroke={LINE} strokeWidth={4} />
        <path d={`M40 -606 q10 100 ${-6 + sway * 0.4} 200 M70 -606 q14 90 ${10 + sway * 0.4} 170`} stroke="#C84070" strokeWidth={14} fill="none" strokeLinecap="round" />
        {/* thân trên */}
        <path d="M-140 -630 Q-150 -800 -100 -880 Q0 -910 100 -880 Q150 -800 140 -630Z" fill="url(#ccRobe)" stroke={LINE} strokeWidth={5} />
        <path d="M-50 -890 L0 -770 L50 -890" fill="#FFF6F0" stroke={LINE} strokeWidth={4} />
        <path d="M-84 -886 L0 -742 L84 -886" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinejoin="round" />
        {/* vòng cổ */}
        <path d="M-56 -880 Q0 -820 56 -880" stroke="#E8C060" strokeWidth={6} fill="none" />
        {/* tay trái */}
        {pose === "do" ? (
          <g>
            <path d="M-120 -860 Q-280 -800 -380 -760 L-360 -700 Q-260 -740 -110 -760Z" fill="url(#ccRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={-392} cy={-732} rx={26} ry={22} fill="#F6DCCA" stroke={LINE} strokeWidth={4} />
          </g>
        ) : (
          <g>
            <path d="M-120 -860 Q-240 -700 -220 -520 L-150 -520 Q-160 -660 -100 -760Z" fill="url(#ccRobe)" stroke={LINE} strokeWidth={5} />
            <path d="M-226 -526 L-146 -526" stroke="#FFFFFF" strokeWidth={10} />
            <ellipse cx={-188} cy={-500} rx={26} ry={24} fill="#F6DCCA" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {/* tay phải + quạt */}
        {(pose === "quat" || pose === "do") && (
          <g>
            <path d="M120 -860 Q230 -760 190 -650 L120 -666 Q150 -740 100 -790Z" fill="url(#ccRobe)" stroke={LINE} strokeWidth={5} />
            <g transform={`translate(150 -660) rotate(${-26 + Math.sin(f / 12) * 12})`}>
              <QuatLong r={170} f={f} />
            </g>
            <ellipse cx={158} cy={-656} rx={24} ry={20} fill="#F6DCCA" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {pose === "khep" && (
          <g>
            <path d="M120 -870 Q300 -780 380 -620 L320 -590 Q250 -720 110 -780Z" fill="url(#ccRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={360} cy={-600} rx={26} ry={22} fill="#F6DCCA" stroke={LINE} strokeWidth={4} />
            <g transform="translate(368 -600) rotate(150)">
              <QuatLong r={170} closed />
            </g>
          </g>
        )}
        {pose === "vung" && (
          <g>
            <path d="M110 -880 Q240 -980 310 -1090 L250 -1120 Q180 -1010 100 -800Z" fill="url(#ccRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={288} cy={-1116} rx={24} ry={22} fill="#F6DCCA" stroke={LINE} strokeWidth={4} />
            <g transform={`translate(290 -1120) rotate(${20 + Math.sin(f / 6) * 18})`}>
              <QuatLong r={190} f={f} />
            </g>
          </g>
        )}
        {/* cổ, mặt: trẻ, tinh nghịch, mắt sáng, môi cười */}
        <rect x={-22} y={-940} width={44} height={50} fill="#F6DCCA" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-1000} rx={70} ry={84} fill="#FAE6D6" stroke={LINE} strokeWidth={5} />
        <path d="M-44 -994 q14 -12 28 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M16 -994 q14 -12 28 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={-30} cy={-992} r={5} fill="#1F1A24" />
        <circle cx={30} cy={-992} r={5} fill="#1F1A24" />
        <path d="M-50 -1022 q20 -8 38 -2 M12 -1024 q20 -6 38 2" stroke="#3A2A2A" strokeWidth={4} fill="none" strokeLinecap="round" />
        <ellipse cx={-40} cy={-966} rx={14} ry={8} fill="#F4A0B0" opacity={0.6} />
        <ellipse cx={40} cy={-966} rx={14} ry={8} fill="#F4A0B0" opacity={0.6} />
        <path d="M-18 -950 q18 14 36 0" stroke="#C04A5A" strokeWidth={4} fill="#E87080" strokeLinecap="round" />
        {/* hoa tai */}
        <circle cx={-72} cy={-972} r={8} fill="#E8C060" stroke={LINE} strokeWidth={2} />
        <circle cx={72} cy={-972} r={8} fill="#E8C060" stroke={LINE} strokeWidth={2} />
        {/* tóc + khăn vấn hồng */}
        <path d="M-74 -1010 Q-80 -1070 0 -1080 Q80 -1070 74 -1010 Q40 -1050 0 -1046 Q-40 -1050 -74 -1010Z" fill="#1A1418" />
        <ellipse cx={0} cy={-1086} rx={96} ry={40} fill={HONG} stroke={LINE} strokeWidth={5} />
        {[0, 1, 2].map((i) => <path key={i} d={`M-90 ${-1096 + i * 12} Q0 ${-1124 + i * 14} 90 ${-1096 + i * 12}`} stroke={HONG_D} strokeWidth={3} fill="none" />)}
        <circle cx={70} cy={-1110} r={14} fill={HONG_N} stroke={LINE} strokeWidth={2} />
      </g>
    </g>
  );
};

/* ---------- QUỶ GIẾNG: trắng bệch, tóc như rong đen, tay dài quá gối. (x, y) = chỗ trồi lên (miệng giếng). up 0..1 ---------- */
const QuyGieng: React.FC<{ x: number; y: number; s?: number; up?: number; troi?: number }> = ({ x, y, s = 1, up = 1, troi = 0 }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 9) * 10;
  return (
    <g transform={`translate(${x} ${y + (1 - up) * 700 * s + troi * 700 * s}) scale(${s})`}>
      <ellipse cx={0} cy={-500} rx={420} ry={560} fill="#6AA0B0" opacity={0.08} />
      <path d="M-150 0 Q-190 -300 -130 -560 Q0 -640 130 -560 Q190 -300 150 0Z" fill="#D8E0DA" stroke="#1A2A2A" strokeWidth={7} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-100 + i * 10} ${-460 + i * 90} q100 -20 200 0`} stroke="#A8B8B0" strokeWidth={5} fill="none" />)}
      {/* tay */}
      <path d={`M-130 -520 Q-360 ${-640 + sw} -420 ${-880 + sw}`} stroke="#D0D8D2" strokeWidth={54} fill="none" strokeLinecap="round" />
      <path d={`M130 -520 Q360 ${-660 - sw} 440 ${-900 - sw}`} stroke="#D0D8D2" strokeWidth={54} fill="none" strokeLinecap="round" />
      <path d={`M-130 -520 Q-360 ${-640 + sw} -420 ${-880 + sw}`} stroke="#1A2A2A" strokeWidth={4} fill="none" />
      {[-24, 0, 24].map((d) => (
        <g key={d}>
          <path d={`M${-420 + d * 0.5} ${-900 + sw} l${d * 0.5} -70`} stroke="#B8C4BE" strokeWidth={12} strokeLinecap="round" />
          <path d={`M${440 + d * 0.5} ${-920 - sw} l${d * 0.5} -70`} stroke="#B8C4BE" strokeWidth={12} strokeLinecap="round" />
        </g>
      ))}
      {/* đầu, tóc rong */}
      <ellipse cx={0} cy={-680} rx={110} ry={130} fill="#E2E8E2" stroke="#1A2A2A" strokeWidth={7} />
      {Array.from({ length: 11 }).map((_, i) => {
        const dx = -120 + i * 24;
        return <path key={i} d={`M${dx * 0.8} -790 Q${dx * 1.3 + Math.sin(f / 10 + i) * 14} -600 ${dx * 1.5} ${-380 + (i % 3) * 40}`} stroke="#14201C" strokeWidth={14} fill="none" strokeLinecap="round" />;
      })}
      <path d="M-110 -760 Q0 -840 110 -760 Q60 -800 0 -800 Q-60 -800 -110 -760Z" fill="#14201C" />
      {[-40, 40].map((dx) => (
        <g key={dx}>
          <ellipse cx={dx} cy={-690} rx={22} ry={26} fill="#0A1010" />
          <circle cx={dx} cy={-690} r={6} fill="#E0FFF0" opacity={0.6 + 0.4 * Math.sin(f / 5)} />
        </g>
      ))}
      <path d="M-36 -620 Q0 -590 36 -620 L30 -600 Q0 -580 -30 -600Z" fill="#0A1010" />
      {/* nước chảy ròng ròng */}
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-120 + i * 60} y1={-400 + ((f * 6 + i * 70) % 400)} x2={-120 + i * 60} y2={-370 + ((f * 6 + i * 70) % 400)} stroke="#A8D0E0" strokeWidth={5} opacity={0.6} />)}
    </g>
  );
};

/* ---------- SÂN SAU NHÀ THẦY TƯ: hiên nhà ngói trái, giếng đá cũ giữa phải, bụi chuối phải.
 * Đứng trên thành giếng: x≈0.58 y≈1360 size 440 · người đứng sân y≈1780 size 600 · nấp bụi chuối x≈0.88 · quỳ trong hiên kneel x≈0.16 y≈1380 size 380.
 * variants: day · night · trang (trăng rằm) · soi (nước giếng đen sôi trào) · quy (quỷ trồi lên) · troi (với quy: quỷ bị kéo tụt xuống) · dung (nước đứng im, ánh hồng)
 * · co (Cô Chín trên mái hiên) · coKhep · coVung · coDo (Cô đứng sân đỡ cằm, x 0.62) · hien (Cô hiện dần) · via (đốm sáng hồng bay ra) · to (tơ hồng trói quỷ)
 * · lap (giếng lấp phẳng đất đỏ) · hon (đốm sáng trắng bay về đồng) · mieu (mười năm sau: miếu nhỏ, giếng gạch nước trong) · bong (bóng áo hồng dưới nước) · tay (bàn tay trắng giơ khỏi miệng giếng) */
export const SanGieng: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const mieu = has("mieu");
  const lap = has("lap") || mieu;
  const sky = day ? ["#B8D4E4", "#EEE6D2"] : ["#0E1428", "#2C2A40"];
  const GX = 640;
  const GY = 1330;
  return (
    <g>
      <defs>
        <linearGradient id="sgSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sgSky)" />
      {!day && <circle cx={820} cy={260} r={has("trang") ? 90 : 60} fill="#F6EED6" opacity={0.92} />}
      {!day && has("trang") && <circle cx={820} cy={260} r={180} fill="#F6EED6" opacity={0.08} />}
      {/* mái phố xa */}
      <path d="M380 980 L380 880 L520 820 L660 880 L660 980 M640 980 L640 900 L800 850 L960 900 L960 980 M940 980 L940 860 L1080 820" fill={day ? "#9A7A68" : "#1E1C26"} stroke={day ? "#6A5040" : "#14121A"} strokeWidth={4} />
      <rect x={380} y={980} width={700} height={60} fill={day ? "#C8B898" : "#22202A"} />
      {/* tường rào gạch */}
      <rect x={380} y={1040} width={700} height={150} fill={day ? "#B07A5A" : "#3A2A26"} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={380 + i * 60} y1={1040} x2={380 + i * 60} y2={1190} stroke="#2A1A14" strokeWidth={2} opacity={0.4} />)}
      {/* sân */}
      <rect x={0} y={1190} width={W} height={H - 1190} fill={day ? "#A89070" : "#24201C"} />
      {/* hiên nhà trái (hoặc miếu nhỏ khi mieu) */}
      {!mieu ? (
        <g>
          <rect x={0} y={860} width={380} height={520} fill={day ? "#C8B08A" : "#3A3028"} stroke={LINE} strokeWidth={5} />
          <rect x={60} y={980} width={180} height={400} fill={has("night") || !day ? "#100A08" : "#4A3828"} stroke={LINE} strokeWidth={4} />
          <path d="M-40 880 L0 720 L420 720 L470 880Z" fill={day ? "#8A5A48" : "#2E2220"} stroke={LINE} strokeWidth={6} />
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={i * 80} y1={720} x2={i * 80 - 20} y2={880} stroke="#1A100C" strokeWidth={3} opacity={0.4} />)}
          <line x1={400} y1={880} x2={400} y2={1380} stroke="#4A3626" strokeWidth={18} />
          <rect x={0} y={1370} width={430} height={30} fill={day ? "#8A7A62" : "#2A2420"} stroke={LINE} strokeWidth={3} />
        </g>
      ) : (
        <g transform="translate(260 1380)">
          <rect x={-170} y={-300} width={340} height={300} fill="#E8D8B8" stroke={LINE} strokeWidth={5} />
          <path d="M-240 -290 Q-200 -310 -170 -380 L170 -380 Q200 -310 240 -290 L230 -260 L-230 -260Z" fill="#9A4A3A" stroke={LINE} strokeWidth={5} />
          <rect x={-60} y={-220} width={120} height={220} fill={day ? "#F4C8D0" : "#FFD8E0"} stroke={LINE} strokeWidth={4} />
          <Glow x={0} y={-110} r={200} k={day ? 0.3 : 0.6} />
          <rect x={-140} y={-250} width={30} height={200} fill="#B83040" />
          <rect x={110} y={-250} width={30} height={200} fill="#B83040" />
        </g>
      )}
      {/* bụi chuối phải */}
      <g transform="translate(960 1300)">
        <rect x={-14} y={-200} width={28} height={220} fill="#5A6A3A" />
        {[-60, -20, 20, 60].map((a, i) => (
          <path key={a} d={`M0 -190 Q${a * 3} ${-330 - i * 10} ${a * 4.5 + Math.sin(f / 30 + i) * 10} ${-200 + (i % 2) * 40}`} stroke={day ? "#5A8A40" : "#1E2E1C"} strokeWidth={46} fill="none" strokeLinecap="round" />
        ))}
      </g>
      {/* giếng */}
      {!lap ? (
        <g>
          <ellipse cx={GX} cy={GY} rx={180} ry={52} fill={has("soi") ? "#0A1418" : "#050608"} stroke={LINE} strokeWidth={5} />
          {has("soi") &&
            Array.from({ length: 8 }).map((_, i) => (
              <circle key={i} cx={GX - 140 + i * 40} cy={GY - 4 - Math.abs(Math.sin(f / 4 + i)) * 30} r={10 + (i % 3) * 4} fill="#1A2A30" stroke="#3A5A60" strokeWidth={2} />
            ))}
          {has("dung") && <ellipse cx={GX} cy={GY} rx={160} ry={42} fill={HONG_N} opacity={0.35} />}
          <path d={`M${GX - 180} ${GY} L${GX - 180} ${GY + 130} Q${GX} ${GY + 180} ${GX + 180} ${GY + 130} L${GX + 180} ${GY}`} fill={day ? "#8A8278" : "#3A3834"} stroke={LINE} strokeWidth={5} />
          {[0, 1, 2].map((r) => <path key={r} d={`M${GX - 180} ${GY + 40 + r * 40} Q${GX} ${GY + 90 + r * 40} ${GX + 180} ${GY + 40 + r * 40}`} stroke="#1A1814" strokeWidth={3} fill="none" opacity={0.4} />)}
          <path d={`M${GX - 180} ${GY} Q${GX} ${GY + 52} ${GX + 180} ${GY}`} stroke="#5A6A40" strokeWidth={8} fill="none" opacity={0.6} />
          {/* nắp gỗ mở dựng bên */}
          <rect x={GX + 190} y={GY - 40} width={30} height={160} fill="#6A4A30" stroke={LINE} strokeWidth={3} transform={`rotate(12 ${GX + 200} ${GY})`} />
          {has("tay") && (
            <g transform={`translate(${GX - 20} ${GY + 10 - Math.min(1, f / 40) * 140})`}>
              <path d="M0 140 L0 0" stroke="#D8E0DA" strokeWidth={40} strokeLinecap="round" />
              {[-16, -5, 6, 16].map((d) => <path key={d} d={`M${d} -10 l${d * 0.3} -50`} stroke="#D8E0DA" strokeWidth={10} strokeLinecap="round" />)}
            </g>
          )}
        </g>
      ) : mieu ? (
        <g>
          <path d={`M${GX - 150} ${GY + 20} L${GX - 150} ${GY + 130} Q${GX} ${GY + 170} ${GX + 150} ${GY + 130} L${GX + 150} ${GY + 20}`} fill="#B85A40" stroke={LINE} strokeWidth={5} />
          {[0, 1, 2].map((r) => <path key={r} d={`M${GX - 150} ${GY + 50 + r * 30} Q${GX} ${GY + 90 + r * 30} ${GX + 150} ${GY + 50 + r * 30}`} stroke="#F0D8C8" strokeWidth={3} fill="none" />)}
          <ellipse cx={GX} cy={GY + 20} rx={150} ry={42} fill={day ? "#8AC8D8" : "#2A4A6A"} stroke={LINE} strokeWidth={5} />
          {!day && <circle cx={GX + 30} cy={GY + 16} r={16} fill="#F6EED6" opacity={0.8} />}
          {has("bong") && <ellipse cx={GX - 40} cy={GY + 18} rx={26} ry={14} fill={HONG} opacity={0.35 + 0.25 * Math.sin(f / 10)} />}
        </g>
      ) : (
        <g>
          <ellipse cx={GX} cy={GY + 40} rx={230} ry={70} fill="#8A4A30" />
          <ellipse cx={GX} cy={GY + 40} rx={190} ry={54} fill="#A05A38" />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={GX - 120 + i * 80} cy={GY + 30 + (i % 2) * 20} r={10} fill="#6A3A24" />)}
        </g>
      )}
      {/* quỷ */}
      {has("quy") && (
        <g>
          <QuyGieng x={GX} y={GY + 20} s={0.9} up={has("troi") ? 1 : Math.min(1, f / 40)} troi={has("troi") ? Math.min(1, f / 60) : 0} />
          {/* thành giếng phía trước che chân quỷ */}
          <path d={`M${GX - 180} ${GY} Q${GX} ${GY + 52} ${GX + 180} ${GY} L${GX + 180} ${GY + 130} Q${GX} ${GY + 180} ${GX - 180} ${GY + 130}Z`} fill={day ? "#8A8278" : "#3A3834"} stroke={LINE} strokeWidth={5} />
        </g>
      )}
      {has("to") &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${GX - 170} ${GY - 120 - i * 90 + Math.sin(f / 6 + i) * 6} Q${GX} ${GY - 60 - i * 90} ${GX + 170} ${GY - 130 - i * 90 + Math.sin(f / 5 + i) * 6}`} stroke={HONG} strokeWidth={6} fill="none" opacity={0.9} />
        ))}
      {has("to") && <Glow x={GX} y={GY - 300} r={360} k={0.3} />}
      {has("via") &&
        Array.from({ length: 16 }).map((_, i) => {
          const t = ((f * 1.6 + i * 37) % 300) / 300;
          const cx = GX + Math.sin(i * 2.1) * 520 * t;
          const cy = GY - 40 - t * 1100 + Math.sin(f / 10 + i) * 20;
          return (
            <g key={i} opacity={1 - t * 0.6}>
              <circle cx={cx} cy={cy} r={34} fill={HONG} opacity={0.3} />
              <circle cx={cx} cy={cy} r={11} fill="#FFFFFF" />
            </g>
          );
        })}
      {has("hon") && (
        <g opacity={0.9}>
          <circle cx={GX + 200 + f * 2} cy={1000 - f * 1.5} r={50} fill="#F4F8FF" opacity={0.3} />
          <circle cx={GX + 200 + f * 2} cy={1000 - f * 1.5} r={16} fill="#FFFFFF" />
        </g>
      )}
      {has("co") && <CoChinSongSon x={230} y={790} s={0.4} pose="quat" appear={has("hien")} />}
      {has("coKhep") && <CoChinSongSon x={230} y={790} s={0.4} pose="khep" />}
      {has("coVung") && <CoChinSongSon x={230} y={790} s={0.4} pose="vung" />}
      {has("coDo") && <CoChinSongSon x={540} y={1800} s={0.56} pose="do" />}
      {!day && <rect width={W} height={H} fill="#06081A" opacity={0.12} />}
    </g>
  );
};

/* ---------- PHỐ CHỢ ĐỒNG GIẾNG 1996: dãy nhà ống mái ngói, biển hiệu, xe đạp; hai manh chiếu giữa đường (trái của thầy Tư, phải của cô gái lạ).
 * Ngồi chiếu trái: sit x≈0.28 y≈1660 size 540 · chiếu phải: sit x≈0.72 y≈1660 · đứng giữa x≈0.5 y≈1800 size 600.
 * variants: dong (đám đông xa) · nang (nắng gắt) · trap (cái tráp đổ, lọn tóc buộc chỉ đỏ trên chiếu trái) · chay (với trap: tóc bốc khói cháy) · trong (chiếu phải trống, cái quạt giấy mở) · khongChieu */
export const PhoCho: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const nang = has("nang");
  const chay = has("chay");
  const tro = chay ? Math.min(1, f / 60) : 0;
  return (
    <g>
      <rect width={W} height={H} fill={nang ? "#F4E8C0" : "#D8E4EC"} />
      {nang && <circle cx={900} cy={180} r={110} fill="#FFF6D0" opacity={0.9} />}
      {/* dãy nhà ống */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = i * 220 - 10;
        const h = 560 + (i % 2) * 120;
        const col = ["#E8D8A8", "#D8C0A0", "#E0C8B0", "#C8D0B8", "#E8D0B0"][i];
        return (
          <g key={i}>
            <rect x={x} y={1100 - h} width={220} height={h} fill={col} stroke={LINE} strokeWidth={4} />
            <path d={`M${x - 10} ${1100 - h} L${x + 110} ${1040 - h} L${x + 230} ${1100 - h}Z`} fill="#9A5A40" stroke={LINE} strokeWidth={4} />
            <rect x={x + 40} y={1150 - h} width={60} height={70} fill="#5A7A8A" stroke={LINE} strokeWidth={3} />
            <rect x={x + 120} y={1150 - h} width={60} height={70} fill="#5A7A8A" stroke={LINE} strokeWidth={3} />
            <rect x={x + 20} y={1000 - h * 0.35} width={180} height={50} fill={["#C83A2A", "#2A5A8A", "#C8A02A", "#3A7A4A", "#8A2A5A"][i]} stroke={LINE} strokeWidth={3} />
            <rect x={x + 50} y={940} width={120} height={160} fill="#3A2A22" stroke={LINE} strokeWidth={3} />
          </g>
        );
      })}
      {/* mái bạt chợ */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${i * 380 - 40} 900 L${i * 380 + 340} 900 L${i * 380 + 300} 980 L${i * 380} 980Z`} fill={["#3A6AA0", "#C84A3A", "#4A8A5A"][i]} opacity={0.9} stroke={LINE} strokeWidth={3} />)}
      {/* đường */}
      <rect x={0} y={1100} width={W} height={H - 1100} fill={nang ? "#C8B490" : "#B0A088"} />
      {/* xe đạp dựng */}
      {[120, 900].map((x) => (
        <g key={x} stroke={LINE} strokeWidth={5} fill="none">
          <circle cx={x - 50} cy={1200} r={42} />
          <circle cx={x + 50} cy={1200} r={42} />
          <path d={`M${x - 50} 1200 L${x} 1150 L${x + 50} 1200 M${x} 1150 L${x - 10} 1120 M${x + 30} 1130 L${x + 50} 1200`} />
        </g>
      ))}
      {/* đám đông xa */}
      {has("dong") &&
        Array.from({ length: 14 }).map((_, i) => {
          const x = 40 + i * 76 + Math.sin(i) * 10;
          const y = 1230 + (i % 3) * 20;
          return (
            <g key={i} opacity={0.85}>
              <rect x={x - 22} y={y - 110} width={44} height={110} rx={14} fill={["#6A5A4A", "#3A4A6A", "#8A6A4A", "#4A6A4A"][i % 4]} />
              <circle cx={x} cy={y - 130} r={22} fill="#D8B090" />
              {i % 3 === 0 && <path d={`M${x - 36} ${y - 136} L${x} ${y - 172} L${x + 36} ${y - 136}Z`} fill="#E8D8A0" stroke={LINE} strokeWidth={2} />}
            </g>
          );
        })}
      {/* hai manh chiếu */}
      {!has("khongChieu") && (
        <g>
          <path d="M80 1560 L520 1560 L560 1720 L40 1720Z" fill="#D8C080" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={80 + i * 110} y1={1560} x2={40 + i * 130} y2={1720} stroke="#B89A50" strokeWidth={3} />)}
          <path d="M560 1560 L1000 1560 L1040 1720 L520 1720Z" fill="#E0C890" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={560 + i * 110} y1={1560} x2={520 + i * 130} y2={1720} stroke="#B89A50" strokeWidth={3} />)}
        </g>
      )}
      {has("trap") && (
        <g>
          <g transform="translate(150 1640) rotate(-24)">
            <rect x={-70} y={-50} width={140} height={70} fill="#5A2A1E" stroke={LINE} strokeWidth={4} />
            <rect x={-74} y={-70} width={148} height={24} fill="#7A3A28" stroke={LINE} strokeWidth={4} />
          </g>
          {Array.from({ length: 14 }).map((_, i) => {
            const x = 230 + (i % 7) * 42;
            const y = 1620 + ((i / 7) | 0) * 44;
            return (
              <g key={i} opacity={1 - tro}>
                <path d={`M${x} ${y} q10 -18 4 -36 M${x + 6} ${y} q14 -14 12 -34 M${x - 6} ${y} q6 -20 -4 -34`} stroke="#1A1418" strokeWidth={4} fill="none" />
                <rect x={x - 10} y={y - 4} width={22} height={6} fill="#D02020" />
              </g>
            );
          })}
          {chay &&
            Array.from({ length: 10 }).map((_, i) => {
              const x = 240 + (i % 7) * 40;
              const t = ((f * 1.2 + i * 17) % 90) / 90;
              return <path key={i} d={`M${x} ${1640 - t * 500} q20 -30 0 -60 q-20 -30 0 -60`} stroke="#E8E4E0" strokeWidth={4} fill="none" opacity={(1 - t) * 0.7} />;
            })}
          {chay && tro > 0.3 && <ellipse cx={360} cy={1650} rx={150} ry={20} fill="#3A3634" opacity={tro} />}
        </g>
      )}
      {has("trong") && (
        <g transform="translate(780 1660)">
          <path d="M0 0 L-110 -40 A116 116 0 0 1 110 -40Z" fill="#F4E8C8" stroke={LINE} strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const a = (-160 + i * 23) * (Math.PI / 180);
            return <line key={i} x1={0} y1={0} x2={Math.cos(a) * 116} y2={Math.sin(a) * 116} stroke="#B89A60" strokeWidth={2} />;
          })}
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-50 + k * 28} y={-80} width={14} height={30} rx={3} fill="#5A2A20" />)}
        </g>
      )}
      {nang && <rect width={W} height={H} fill="#FFF0C0" opacity={0.1} />}
    </g>
  );
};

/* ---------- GIAN NHÀ THẦY TƯ: tối, một ngọn nến trên án thấp, cái tráp, ban thờ đỏ lờ mờ.
 * Thầy ngồi sau án: sit x≈0.5 y≈1600 size 560 · khách ngồi trước: sit x≈0.24 y≈1760 back. variants: toc (lọn tóc trong tráp mở) · keo (cái kéo trên án) */
export const NhaThayTu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f / 3) * 0.06;
  return (
    <g>
      <rect width={W} height={H} fill="#140C0A" />
      <rect x={0} y={1300} width={W} height={620} fill="#1E1410" />
      {/* ban thờ đỏ lờ mờ */}
      <rect x={300} y={560} width={480} height={300} fill="#3A1410" stroke="#000" strokeWidth={4} />
      <rect x={340} y={600} width={400} height={40} fill="#5A2018" />
      {[400, 540, 680].map((x) => <rect key={x} x={x - 20} y={700} width={40} height={60} fill="#2A0E0A" />)}
      {/* bùa vàng dán tường */}
      {[120, 900, 180, 860].map((x, i) => <rect key={i} x={x} y={500 + i * 90} width={60} height={140} fill="#C8A030" opacity={0.35} transform={`rotate(${(i % 2 ? 1 : -1) * 6} ${x} 500)`} />)}
      {/* án thấp */}
      <rect x={260} y={1580} width={560} height={40} fill="#3A2214" stroke={LINE} strokeWidth={4} />
      <rect x={290} y={1620} width={30} height={120} fill="#2A1A10" />
      <rect x={760} y={1620} width={30} height={120} fill="#2A1A10" />
      {/* nến */}
      <rect x={640} y={1500} width={26} height={80} fill="#E8E0C8" stroke={LINE} strokeWidth={3} />
      <path d={`M653 1500 Q${640 - Math.sin(f / 4) * 3} ${1470} 653 ${1440 - fl * 10} Q${666 + Math.sin(f / 5) * 3} 1470 653 1500Z`} fill="#FFB040" />
      <Glow x={653} y={1470} r={420 * fl} k={0.75} />
      {/* tráp */}
      <rect x={340} y={1520} width={160} height={60} fill="#5A2A1E" stroke={LINE} strokeWidth={4} />
      {has("toc") ? (
        <g>
          <rect x={336} y={1440} width={168} height={22} fill="#7A3A28" stroke={LINE} strokeWidth={4} transform="rotate(-20 336 1462)" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <path d={`M${360 + i * 28} 1524 q6 -26 0 -44`} stroke="#1A1418" strokeWidth={5} fill="none" />
              <rect x={354 + i * 28} y={1508} width={14} height={5} fill="#D02020" />
            </g>
          ))}
        </g>
      ) : (
        <rect x={336} y={1500} width={168} height={24} fill="#7A3A28" stroke={LINE} strokeWidth={4} />
      )}
      {has("keo") && <path d="M540 1570 l60 -12 M540 1570 l58 6 M540 1570 m-12 -6 a10 10 0 1 0 0.1 0 M540 1570 m-12 8 a10 10 0 1 0 0.1 0" stroke="#C8C8D0" strokeWidth={5} fill="none" />}
      <rect width={W} height={H} fill="#000" opacity={0.15} />
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

const DayGieng: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [10, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#050608" />
      {/* lòng giếng nhìn từ trên xuống */}
      {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={540} cy={960} rx={520 - i * 70} ry={520 - i * 70} fill="none" stroke="#2A2A26" strokeWidth={30} opacity={0.9 - i * 0.1} />)}
      <circle cx={540} cy={960} r={150} fill="#0A1418" />
      {[0, 1, 2].map((i) => <circle key={i} cx={540} cy={960} r={40 + ((f * 1.5 + i * 40) % 120)} fill="none" stroke="#3A5A60" strokeWidth={3} opacity={0.5} />)}
      <circle cx={600} cy={920} r={30} fill="#F6EED6" opacity={0.4} />
      <g transform={`translate(540 ${1100 - up * 260})`} opacity={up}>
        <path d="M0 160 L0 0" stroke="#D8E0DA" strokeWidth={60} strokeLinecap="round" />
        {[-24, -8, 8, 24].map((d) => <path key={d} d={`M${d} -14 l${d * 0.35} -80`} stroke="#D8E0DA" strokeWidth={14} strokeLinecap="round" />)}
        <path d="M-30 -10 Q0 10 30 -10" stroke="#A8B8B0" strokeWidth={3} fill="none" />
      </g>
    </g>
  );
};

const MatAm: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#1A100C" />
      <Glow x={900} y={1500} r={600} k={0.4} />
      <ellipse cx={540} cy={960} rx={520} ry={620} fill="#A87A5A" />
      {/* mắt thường (trái, nhắm hé) và mắt âm (phải, trắng đục) */}
      <path d="M180 860 Q300 820 420 860 Q300 880 180 860Z" fill="#2A1A14" />
      <path d="M140 800 q130 -50 300 -6" stroke="#3A2A20" strokeWidth={18} fill="none" strokeLinecap="round" />
      <ellipse cx={760} cy={860} rx={150} ry={86} fill="#F0F2EC" stroke="#3A2A20" strokeWidth={8} />
      <circle cx={760 + Math.sin(f / 20) * 30} cy={860} r={66} fill="#D8DED8" />
      <circle cx={760 + Math.sin(f / 20) * 30} cy={860} r={30} fill="#C8D0CC" opacity={0.8} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${640 + i * 20} ${820 + i * 18} q40 10 60 -6`} stroke="#C83A3A" strokeWidth={3} fill="none" opacity={0.6} />)}
      <path d="M620 760 q140 -40 300 10" stroke="#3A2A20" strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d="M520 940 Q500 1100 540 1140 Q580 1160 600 1130" stroke="#6A4A34" strokeWidth={8} fill="none" />
      <path d="M380 1300 Q540 1260 700 1300" stroke="#5A2A20" strokeWidth={14} fill="none" />
      <path d="M200 1000 q40 140 120 220 M880 1000 q-30 140 -110 220" stroke="#7A5A44" strokeWidth={5} fill="none" opacity={0.5} />
    </g>
  );
};

const KhongBong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#D8C49A" />
      <rect width={W} height={H} fill="#FFF0C0" opacity={0.2} />
      {/* chân người có bóng đen dài */}
      {[
        [180, 700],
        [420, 520],
        [900, 640],
        [260, 1400],
      ].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x - 30} ${y + 40} L${x + 150} ${y + 340} L${x + 230} ${y + 330} L${x + 30} ${y + 40}Z`} fill="#3A2E20" opacity={0.6} />
          <rect x={x - 34} y={y - 60} width={28} height={100} fill="#3A3A4A" />
          <rect x={x + 6} y={y - 60} width={28} height={100} fill="#3A3A4A" />
          <ellipse cx={x - 20} cy={y + 44} rx={24} ry={10} fill="#4A3A2A" />
          <ellipse cx={x + 20} cy={y + 44} rx={24} ry={10} fill="#4A3A2A" />
        </g>
      ))}
      {/* đôi chân áo hồng, không bóng, đất quanh trắng phau */}
      <ellipse cx={680} cy={1260} rx={190} ry={110} fill="#FFFDF4" opacity={0.85 + 0.1 * Math.sin(f / 8)} />
      <path d="M610 1000 Q600 1150 620 1240 L740 1240 Q760 1150 750 1000Z" fill={HONG} stroke={LINE} strokeWidth={4} />
      <ellipse cx={650} cy={1250} rx={30} ry={12} fill="#6A4A3A" />
      <ellipse cx={720} cy={1250} rx={30} ry={12} fill="#6A4A3A" />
    </g>
  );
};

const QuatChu: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [10, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const r = 500;
  return (
    <g>
      <NenCan c="#C8B490" />
      <rect x={0} y={0} width={W} height={H} fill="#E0C890" opacity={0.5} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={i * 200} x2={W} y2={i * 200 + 120} stroke="#B89A50" strokeWidth={6} opacity={0.4} />)}
      <g transform="translate(540 1300)">
        <path d={`M0 0 L${-r * 0.94} ${-r * 0.34} A${r} ${r} 0 0 1 ${r * 0.94} ${-r * 0.34}Z`} fill="#F6ECD0" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 11 }).map((_, i) => {
          const a = (-160 + 14 * i) * (Math.PI / 180);
          return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke="#C8A870" strokeWidth={3} />;
        })}
        {/* bốn chữ hiện dần bằng mực son */}
        {[
          ["RẰM NÀY,", -330],
          ["CANH BA", -210],
        ].map(([w, y], i) => (
          <text key={i} x={0} y={y as number} textAnchor="middle" fontSize={92} fontWeight={800} fontFamily="'Be Vietnam Pro', sans-serif" fill="#B8202A" opacity={Math.min(1, Math.max(0, k * 2 - i))}>
            {w}
          </text>
        ))}
        <circle cx={0} cy={0} r={18} fill="#8A6A40" stroke={LINE} strokeWidth={3} />
      </g>
    </g>
  );
};

const CoChinGan: React.FC = () => (
  <g>
    <NenCan c="#1A1020" />
    <circle cx={820} cy={300} r={90} fill="#F6EED6" opacity={0.9} />
    <Glow x={540} y={900} r={700} k={0.35} />
    <CoChinSongSon x={540} y={2500} s={2.05} pose="quat" />
  </g>
);

const CLOSEUP_CC_LIST: Record<string, [string, React.FC]> = {
  dayGieng: ["nhìn xuống lòng giếng tối, bàn tay trắng bệch giơ lên khỏi mặt nước đen", DayGieng],
  matAm: ["cận mặt thầy Tư: một mắt thường, một mắt trắng đục", MatAm],
  khongBong: ["giữa trưa nắng, chân người ai cũng có bóng, riêng đôi chân áo hồng không có bóng", KhongBong],
  quatChu: ["cái quạt giấy mở, bốn chữ son hiện dần: Rằm này, canh ba", QuatChu],
  coChinGan: ["cận Cô Chín: mặt trẻ, cười, quạt lông xòe, trăng rằm", CoChinGan],
};
export const CLOSEUP_CC = Object.keys(CLOSEUP_CC_LIST);
export const CLOSEUP_CC_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CC_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCC: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CC_LIST[item]?.[1];
  return C ? <C /> : null;
};
