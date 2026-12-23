import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";

/* Bối cảnh tập "Đêm vỡ đê" (Gia Lâm, lũ tháng 8 năm 1971). Theo luật hình docs/DINH-HUONG-KENH.md mục 02:
 * ba lớp, đồ vật đúng thời (bao tải đất, mõ gỗ, đèn bão, điếm canh đê), ánh sáng có nguồn, chuyển động nhỏ (nước lũ, mưa, nước nhỏ giọt).
 * Đêm tự vẽ để ánh đèn, đuốc và bóng người đàn bà bế con nằm TRÊN lớp tối. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- Đồ vật dùng chung ---------- */

/** Bao tải đất buộc miệng. wet: ướt sẫm, nhỏ nước · burst: rách bục, bùn và tóc tràn ra */
export const BaoDat: React.FC<{ x: number; y: number; s?: number; r?: number; wet?: boolean; dry?: boolean }> = ({ x, y, s = 1, r = 0, wet, dry }) => {
  const f = useCurrentFrame();
  const c = wet ? "#5E5440" : dry ? "#B8A47A" : "#9A8660";
  const d = wet ? "#463E2E" : dry ? "#8E7A54" : "#7A6A48";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={0} cy={34} rx={96} ry={14} fill="#000" opacity={0.25} />
      <path d="M-90 30 Q-104 -20 -70 -46 Q0 -64 70 -46 Q104 -20 90 30 Q0 46 -90 30Z" fill={c} stroke={LINE} strokeWidth={4} />
      <path d="M70 -46 Q96 -50 108 -36 Q100 -24 88 -28" fill={c} stroke={LINE} strokeWidth={3} />
      <path d="M86 -42 l10 14" stroke="#6A5A3A" strokeWidth={4} />
      {/* sợi đan bao tải */}
      {[-50, -20, 10, 40].map((xx) => <path key={xx} d={`M${xx} -52 Q${xx + 4} -6 ${xx} 36`} stroke={d} strokeWidth={2} fill="none" opacity={0.7} />)}
      {[-26, -4, 18].map((yy) => <path key={yy} d={`M-90 ${yy} Q0 ${yy - 8} 90 ${yy}`} stroke={d} strokeWidth={2} fill="none" opacity={0.6} />)}
      {wet && [0, 1, 2].map((i) => {
        const t = ((f * 2.2 + i * 31) % 90) / 90;
        return <ellipse key={i} cx={-50 + i * 50} cy={36 + t * 40} rx={4} ry={7} fill="#8AA0B4" opacity={(1 - t) * 0.85} />;
      })}
    </g>
  );
};

/** Cái kẹp tóc nhựa đỏ của bé Na. */
export const KepToc: React.FC<{ x: number; y: number; s?: number; r?: number; mud?: boolean }> = ({ x, y, s = 1, r = 0, mud }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 0 Q-30 -26 0 -8 Q30 -26 60 0 Q30 22 0 8 Q-30 22 -60 0Z" fill={mud ? "#8A3A2E" : "#D8343A"} stroke={LINE} strokeWidth={4} />
    <path d="M-40 -2 Q-20 -12 0 -2 Q20 -12 40 -2" stroke="#F0848A" strokeWidth={4} fill="none" opacity={mud ? 0.4 : 0.9} />
    <circle cx={0} cy={0} r={9} fill={mud ? "#6A2A22" : "#F6C04A"} stroke={LINE} strokeWidth={3} />
    {mud && <path d="M-50 4 Q-20 18 10 6 L30 14 Q0 24 -40 14Z" fill="#4A3A26" opacity={0.85} />}
  </g>
);

/** Đèn bão. */
const DenBao: React.FC<{ x: number; y: number; s?: number; glow?: number; flame?: number }> = ({ x, y, s = 1, glow = 1, flame = 1 }) => {
  const f = useCurrentFrame();
  const fl = flame * (1 + Math.sin(f / 3) * 0.08 + Math.sin(f / 7) * 0.05);
  return (
    <g>
      <circle cx={x} cy={y - 40 * s} r={360 * s * glow} fill="#FFB860" opacity={0.1 * glow} />
      <circle cx={x} cy={y - 40 * s} r={170 * s * glow} fill="#FFC870" opacity={0.18 * glow} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-26 -118 Q0 -150 26 -118" stroke="#3A3530" strokeWidth={5} fill="none" />
        <rect x={-30} y={-112} width={60} height={14} rx={4} fill="#B8322C" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-56} rx={34} ry={44} fill="#FFF0C8" opacity={0.55} stroke={LINE} strokeWidth={3} />
        {flame > 0.05 && <path d={`M0 ${-40 - 30 * fl} Q${-12 * fl} -48 0 -36 Q${12 * fl} -48 0 ${-40 - 30 * fl}Z`} fill="#FF9A3D" />}
        {flame > 0.05 && <path d={`M0 ${-40 - 16 * fl} Q${-6 * fl} -46 0 -38 Q${6 * fl} -46 0 ${-40 - 16 * fl}Z`} fill="#FFF4B0" />}
        <line x1={-34} y1={-98} x2={-34} y2={-14} stroke="#3A3530" strokeWidth={4} />
        <line x1={34} y1={-98} x2={34} y2={-14} stroke="#3A3530" strokeWidth={4} />
        <path d="M-40 -14 L40 -14 L34 14 L-34 14Z" fill="#B8322C" stroke={LINE} strokeWidth={4} />
      </g>
    </g>
  );
};

/** Đuốc. */
const Duoc: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 4 + seed) * 6;
  return (
    <g>
      <circle cx={x} cy={y - 90 * s} r={200 * s} fill="#FF9A3D" opacity={0.14} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <line x1={0} y1={0} x2={6} y2={-90} stroke="#4A3626" strokeWidth={8} />
        <path d={`M6 -80 Q${-30 + w} -130 ${4 + w} -190 Q${36 + w} -130 6 -80Z`} fill="#FF7A2D" />
        <path d={`M6 -88 Q${-12 + w} -120 ${4 + w} -156 Q${20 + w} -120 6 -88Z`} fill="#FFE08A" />
      </g>
    </g>
  );
};

const Mua: React.FC<{ n?: number; heavy?: boolean }> = ({ n = 50, heavy }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={heavy ? 0.32 : 0.22}>
      {Array.from({ length: n }).map((_, i) => {
        const x = (i * 157 + f * 16) % (W + 300) - 150;
        const y = (i * 263 + f * (heavy ? 50 : 32)) % (H + 200) - 100;
        return <line key={i} x1={x} y1={y} x2={x - 24} y2={y + (heavy ? 74 : 48)} stroke="#C8D4E0" strokeWidth={3} />;
      })}
    </g>
  );
};

/** Lớp đêm tự vẽ. */
const Dem: React.FC<{ storm?: boolean; moon?: boolean }> = ({ storm, moon }) => (
  <g>
    <rect width={W} height={H} fill="#5468A0" style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} fill="#040814" opacity={storm ? 0.3 : 0.22} />
    {moon && <circle cx={860} cy={220} r={50} fill="#E8E2C0" opacity={0.8} />}
    {moon && <circle cx={860} cy={220} r={150} fill="#E8E2C0" opacity={0.06} />}
  </g>
);

/* ---------- Người đàn bà bế con (vong chị Dịu) ---------- */

/** Đàn bà áo cánh sẫm ướt sũng, tóc dài bết che mặt, bế đứa bé áo hoa trên hông; nước nhỏ không ngớt.
 *  mode: back (quay lưng, nhìn ra sông) · front (quay mặt, tóc che kín mặt) · lean (đứng cạnh giường, cúi xuống) */
export const MaDiu: React.FC<{ x: number; y: number; s?: number; mode?: "back" | "front" | "lean"; id?: string; fade?: boolean }> = ({ x, y, s = 1, mode = "back", id = "md", fade = true }) => {
  const f = useCurrentFrame();
  const a = fade ? interpolate(f, [0, 30], [0.5, 0.95], clamp) : 0.95;
  const AO = "#4E5A62";
  const SK = "#DCE6EA";
  const TOC = "#121416";
  const sway = Math.sin(f / 22) * 3;
  const lean = mode === "lean" ? 14 : 0;
  return (
    <g opacity={a} transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0%" stopColor="#C8DCE8" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#B8CCD8" stopOpacity={0} />
        </radialGradient>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={6} />
        </filter>
      </defs>
      <ellipse cx={0} cy={-260} rx={260} ry={340} fill={`url(#${id}-halo)`} />
      <g transform={`rotate(${lean + sway * 0.3} 0 0)`}>
        {/* quần đen, chân trần, bùn */}
        <path d="M-56 -4 L-40 -230 L44 -230 L60 -4 L18 -4 L4 -170 L-12 -4Z" fill="#1A1C1E" stroke={LINE} strokeWidth={4} />
        <ellipse cx={-36} cy={-2} rx={24} ry={10} fill={SK} stroke={LINE} strokeWidth={3} />
        <ellipse cx={40} cy={-2} rx={24} ry={10} fill={SK} stroke={LINE} strokeWidth={3} />
        <path d="M-56 -30 Q-40 -50 -16 -30 M20 -36 Q40 -54 60 -32" stroke="#4A3A26" strokeWidth={10} fill="none" opacity={0.8} />
        {/* áo cánh dính vào người */}
        <path d="M-74 -220 Q-82 -330 -50 -400 Q0 -424 50 -400 Q82 -330 74 -220 Q0 -200 -74 -220Z" fill={AO} stroke={LINE} strokeWidth={5} />
        <path d="M-40 -390 Q-50 -300 -44 -226 M36 -390 Q46 -300 40 -226" stroke="#20262A" strokeWidth={4} fill="none" />
        {/* đứa bé trên hông trái (phía người xem nhìn: bên phải khi front) */}
        <g transform={mode === "back" ? "translate(-40 -300)" : "translate(48 -300)"}>
          <path d="M-46 30 Q-56 -50 -20 -80 Q20 -92 44 -60 Q60 -10 40 40 Q0 56 -46 30Z" fill="#7A8A9A" stroke={LINE} strokeWidth={4} />
          {[[-20, -40], [10, -20], [24, 10], [-14, 10]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={6} fill="#C8A0A8" opacity={0.6} />)}
          <ellipse cx={4} cy={-110} rx={38} ry={40} fill={mode === "back" ? SK : TOC} stroke={LINE} strokeWidth={4} />
          {mode !== "back" && <path d="M-30 -120 Q4 -160 36 -116" stroke={TOC} strokeWidth={10} fill="none" />}
          {mode !== "back" && <KepToc x={-10} y={-138} s={0.32} r={-20} />}
          {/* chân bé buông thõng */}
          <path d="M-20 40 L-26 96 M18 44 L22 98" stroke={SK} strokeWidth={16} strokeLinecap="round" />
        </g>
        {/* tay ôm con */}
        <path d={mode === "back" ? "M-70 -360 Q-100 -290 -40 -250" : "M70 -360 Q100 -290 40 -250"} stroke={AO} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d={mode === "back" ? "M70 -360 Q80 -290 60 -230" : "M-70 -360 Q-80 -290 -60 -220"} stroke={AO} strokeWidth={28} fill="none" strokeLinecap="round" />
        {mode !== "back" && <ellipse cx={-62} cy={-210} rx={14} ry={18} fill={SK} stroke={LINE} strokeWidth={3} />}
        {/* cổ, đầu */}
        <rect x={-16} y={-436} width={32} height={30} fill={SK} stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-476} rx={50} ry={56} fill={mode === "back" ? TOC : SK} stroke={LINE} strokeWidth={4} />
        {/* tóc dài bết nước, buông xuống tận eo; mặt trước bị tóc che */}
        <path d={`M-52 -500 Q-70 -400 -64 -${300 - sway} Q-40 -280 -20 -300 Q-30 -400 -40 -480 Z`} fill={TOC} />
        <path d={`M52 -500 Q70 -400 64 -${296 + sway} Q40 -280 20 -300 Q30 -400 40 -480 Z`} fill={TOC} />
        {mode === "back" && <path d={`M-50 -480 Q-60 -360 -${30 + sway} -280 L${30 - sway} -280 Q60 -360 50 -480 Q0 -520 -50 -480Z`} fill={TOC} />}
        {mode !== "back" && (
          <g>
            <path d={`M-48 -506 Q0 -540 48 -506 Q56 -440 ${36 + sway} -360 L${18 + sway} -350 L4 -380 L-14 -346 L-${34 - sway} -362 Q-56 -440 -48 -506Z`} fill={TOC} />
            {/* chỉ một khe hở tóc: mảng da xám, không thấy mắt */}
            <path d="M-6 -470 Q2 -440 -4 -400" stroke={SK} strokeWidth={6} fill="none" opacity={0.6} filter={`url(#${id}-blur)`} />
          </g>
        )}
        {/* nước nhỏ tong tỏng từ tóc, vạt áo, chân bé */}
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((f * 2.4 + i * 29) % 100) / 100;
          const px = [-60, -20, 30, 64, 70][i];
          const py = [-300, -210, -214, -296, -200][i];
          return <ellipse key={i} cx={px} cy={py + t * 200} rx={4} ry={8} fill="#9AB0C8" opacity={(1 - t) * 0.8} />;
        })}
      </g>
      <ellipse cx={0} cy={4} rx={110} ry={14} fill="#1A2028" opacity={0.55} />
    </g>
  );
};

/* ---------- Điếm canh đê ---------- */

/** Điếm canh đê gạch nhỏ, mái ngói, cửa gỗ; mõ gỗ lớn treo ở hiên. lit: đèn bão trong điếm · locked: cửa khóa · swing: mõ đung đưa · altar: bát hương tạm trên bậc */
const Diem: React.FC<{ x: number; y: number; s?: number; lit?: boolean; locked?: boolean; swing?: boolean; altar?: boolean; clip?: boolean; old?: boolean }> = ({ x, y, s = 1, lit, locked, swing, altar, clip, old }) => {
  const f = useCurrentFrame();
  const rot = swing ? Math.sin(f / 5) * 10 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={220} ry={26} fill="#000" opacity={0.25} />
      <rect x={-170} y={-230} width={300} height={230} fill={old ? "#9A6A54" : "#A65E44"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 9 }).map((_, r) => (
        <g key={r}>
          <line x1={-170} y1={-24 - r * 24} x2={130} y2={-24 - r * 24} stroke="#6E3A28" strokeWidth={2} />
          {[-140, -90, -40, 10, 60, 110].map((bx, k) => <line key={k} x1={bx + (r % 2) * 25} y1={-24 - r * 24} x2={bx + (r % 2) * 25} y2={-r * 24} stroke="#6E3A28" strokeWidth={2} />)}
        </g>
      ))}
      {/* cửa */}
      <rect x={-100} y={-170} width={110} height={170} fill={lit ? "#5A3A1E" : "#2A1E16"} stroke={LINE} strokeWidth={4} />
      {lit && <rect x={-90} y={-160} width={90} height={150} fill="#FFC870" opacity={0.55} />}
      {!lit && <line x1={-45} y1={-170} x2={-45} y2={0} stroke={LINE} strokeWidth={3} />}
      {locked && (
        <g>
          <path d="M-60 -96 L-30 -96" stroke="#5A5A5E" strokeWidth={6} />
          <rect x={-56} y={-92} width={22} height={26} rx={3} fill="#7A7A80" stroke={LINE} strokeWidth={3} />
          <path d="M-52 -92 Q-45 -110 -38 -92" stroke="#7A7A80" strokeWidth={4} fill="none" />
        </g>
      )}
      {/* cửa sổ nhỏ */}
      <rect x={40} y={-170} width={60} height={60} fill={lit ? "#FFC870" : "#1A1410"} opacity={lit ? 0.7 : 1} stroke={LINE} strokeWidth={4} />
      {[55, 70, 85].map((xx) => <line key={xx} x1={xx} y1={-170} x2={xx} y2={-110} stroke={LINE} strokeWidth={3} />)}
      {/* mái ngói */}
      <path d="M-210 -226 L170 -226 L120 -330 L-160 -330Z" fill="#7A3A2A" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={-190 + i * 48} y1={-226} x2={-150 + i * 38} y2={-330} stroke="#5A2A1E" strokeWidth={3} />)}
      <path d="M-170 -332 L130 -332" stroke="#5A2A1E" strokeWidth={10} />
      {/* hiên: cột tre và mõ */}
      <line x1={190} y1={-240} x2={190} y2={0} stroke="#6A4E34" strokeWidth={12} />
      <line x1={130} y1={-226} x2={200} y2={-226} stroke="#6A4E34" strokeWidth={10} />
      <g transform={`rotate(${rot} 176 -226)`}>
        <line x1={176} y1={-226} x2={176} y2={-196} stroke="#3A3026" strokeWidth={4} />
        <g transform="translate(176 -150)">
          <rect x={-22} y={-50} width={44} height={110} rx={20} fill="#8A5A34" stroke={LINE} strokeWidth={4} />
          <rect x={-6} y={-36} width={12} height={82} rx={6} fill="#2A1A10" />
        </g>
      </g>
      {lit && <DenBao x={-45} y={-20} s={0.5} glow={0.9} />}
      {altar && (
        <g transform="translate(-140 -6)">
          <rect x={-40} y={-30} width={80} height={30} fill="#7A6A5A" stroke={LINE} strokeWidth={3} />
          <path d="M-26 -30 L26 -30 Q22 -6 0 -2 Q-22 -6 -26 -30Z" fill="#7A5236" stroke={LINE} strokeWidth={3} />
          {[-10, 0, 10].map((dx) => <line key={dx} x1={dx} y1={-32} x2={dx + 2} y2={-80} stroke="#9A3A22" strokeWidth={3} />)}
          {clip && <KepToc x={22} y={-34} s={0.3} r={10} />}
        </g>
      )}
    </g>
  );
};

/* ---------- Bối cảnh chính: đê sông Đuống mùa lũ ---------- */

/** Đê đất sông Đuống tháng 8 năm 1971: mặt đê chạy chéo từ tiền cảnh vào xa, nước lũ đỏ ngầu dâng gần mặt đê bên trái,
 *  làng Đông Bãi thấp bên phải, điếm canh đê có mõ gỗ. Đêm tự vẽ.
 *  variant: night · rain · storm · sandbags · torches · lamp · boil · breach · flooded · roof · ghost · ghostFoot · locked · altar · clip ·
 *           dry · kerb · sacksRow · old */
export const DeLu: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const storm = has("storm");
  const dry = has("dry") || has("kerb");
  const flooded = has("flooded") || has("roof");
  const sky = storm ? ["#2E343C", "#4A5058"] : dry ? ["#B4CCDC", "#EEE6D0"] : ["#7A8690", "#B8B4A6"];
  const water = dry ? "#8A9A8E" : "#9A5A3A";
  const waterTop = dry ? 1180 : 760;
  return (
    <g>
      <defs>
        <linearGradient id="dl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="dl-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dry ? "#9AACA4" : "#B4704A"} />
          <stop offset="100%" stopColor={dry ? "#6A7A70" : "#6A3A24"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dl-sky)" />
      {/* mây thấp chạy */}
      {!dry && [0, 1, 2].map((i) => {
        const xx = ((f * (storm ? 1.6 : 0.5) + i * 420) % 1500) - 300;
        return <ellipse key={i} cx={xx} cy={160 + i * 110} rx={320} ry={60} fill={storm ? "#22282E" : "#6A747C"} opacity={0.6} />;
      })}
      {/* hậu cảnh: bờ bên kia, lũy tre mờ */}
      <path d="M0 740 Q120 700 240 724 Q380 690 520 720 Q700 690 860 716 Q980 696 1080 712 L1080 770 L0 770Z" fill={storm ? "#2A3430" : "#4E5E4A"} opacity={0.85} />
      {/* sông: nước lũ đỏ ngầu, xoáy, rác trôi (bên trái mặt đê) */}
      <path d={`M0 ${waterTop} L1080 ${waterTop} L1080 ${dry ? 1240 : 900} L600 ${dry ? 1300 : 1000} L0 ${dry ? 1600 : 1500}Z`} fill="url(#dl-water)" />
      {dry && <path d="M0 1380 L600 1180 L1080 1150 L1080 1240 L600 1300 L0 1600Z" fill="#8E7A58" />}
      {Array.from({ length: 18 }).map((_, i) => {
        const t = ((f * (storm ? 3 : 1.6) + i * 37) % 600) / 600;
        const yy = waterTop + 24 + (i % 9) * (dry ? 8 : 70);
        const xx = 1100 - t * 1300 + (i % 3) * 60;
        return <path key={i} d={`M${xx} ${yy} q40 -${dry ? 4 : 16} 90 0 q40 ${dry ? 4 : 16} 80 0`} stroke={dry ? "#C8D4D0" : "#F0C49C"} strokeWidth={6} fill="none" opacity={0.6} />;
      })}
      {!dry && [[180, 900], [330, 1080], [120, 1250]].map(([cx, cy], i) => {
        const r = Math.sin(f / 14 + i) * 6;
        return <g key={i} opacity={0.45}><ellipse cx={cx} cy={cy} rx={90 + r} ry={20} fill="none" stroke="#F0C49C" strokeWidth={4} /><ellipse cx={cx} cy={cy} rx={44 - r} ry={10} fill="none" stroke="#F0C49C" strokeWidth={4} /></g>;
      })}
      {!dry && [0, 1].map((i) => {
        const t = ((f * 1.2 + i * 300) % 600) / 600;
        const xx = 1120 - t * 1300;
        const yy = 860 + i * 260;
        return (
          <g key={i} transform={`translate(${xx} ${yy}) rotate(${t * 80})`}>
            <line x1={-80} y1={0} x2={80} y2={10} stroke="#4A3A28" strokeWidth={12} />
            <path d="M-40 0 l-20 -30 M30 6 l14 -26" stroke="#4A3A28" strokeWidth={6} />
          </g>
        );
      })}
      {/* làng bên phải, thấp hơn mặt đê: ruộng, mái tranh, mái ngói, cây */}
      <path d="M560 1000 L1080 900 L1080 1920 L820 1920 Z" fill={dry ? "#9AAE6A" : "#6E7A4A"} />
      {[[980, 1000, 0.8], [860, 1120, 1], [1010, 1260, 1.1], [900, 1420, 1.25]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x={-60} y={-40} width={120} height={50} fill={i % 2 ? "#B8A47A" : "#A6644A"} stroke={LINE} strokeWidth={3} />
          <path d={`M-80 -36 L0 -96 L80 -36Z`} fill={i % 2 ? "#A08A52" : "#7A3A2A"} stroke={LINE} strokeWidth={3} />
          {!night && !flooded && i % 2 === 0 && <path d={`M30 -80 q${Math.sin(f / 30 + i) * 12} -50 6 -110`} stroke="#E8E4DA" strokeWidth={8} fill="none" opacity={0.3} />}
        </g>
      ))}
      {[[1050, 1080], [800, 1250], [1060, 1520]].map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x} y2={y - 120} stroke="#5A4636" strokeWidth={12} />
          <circle cx={x} cy={y - 150} r={60} fill={dry ? "#5E8A44" : "#3E5A34"} stroke={LINE} strokeWidth={3} />
        </g>
      ))}
      {/* làng ngập: nước lũ phủ cả vùng thấp, chỉ còn nóc nhà, ngọn cây */}
      {flooded && (
        <g>
          <path d="M560 1010 L1080 920 L1080 1920 L820 1920 Z" fill="url(#dl-water)" opacity={0.96} />
          {[[980, 990, 0.8], [860, 1090, 1], [1010, 1220, 1.1]].map(([x, y, s], i) => (
            <path key={i} d={`M${x - 70 * s} ${y + 10} L${x} ${y - 50 * s} L${x + 70 * s} ${y + 10}Z`} fill={i % 2 ? "#A08A52" : "#7A3A2A"} stroke={LINE} strokeWidth={3} />
          ))}
          {[0, 1, 2, 3].map((i) => {
            const t = ((f * 2 + i * 50) % 200) / 200;
            return <path key={i} d={`M${700 + t * 400} ${1100 + i * 180} q30 -10 60 0`} stroke="#D8A07A" strokeWidth={4} fill="none" opacity={0.5} />;
          })}
        </g>
      )}
      {/* mặt đê đất: từ tiền cảnh chạy chéo vào xa */}
      <path d="M-40 1920 L0 1500 L560 990 L640 1000 L860 1920Z" fill={dry ? "#A08A62" : "#7A6446"} stroke={LINE} strokeWidth={5} />
      {/* mái đê phía đồng (bên phải mặt đê) */}
      <path d="M640 1000 L860 1920 L960 1920 L700 1000Z" fill={dry ? "#8A9A5A" : "#5E6A3E"} />
      {/* kè đá mái đê phía sông (năm 1992) */}
      {has("kerb") && (
        <g>
          <path d="M0 1500 L560 990 L540 1060 L0 1600Z" fill="#9A9890" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 56} y1={1500 - i * 51} x2={i * 54} y2={1600 - i * 54} stroke="#6A6860" strokeWidth={3} />)}
          <path d="M0 1550 L550 1025" stroke="#6A6860" strokeWidth={3} />
        </g>
      )}
      {/* vệt bánh xe, rãnh nước trên mặt đê */}
      <path d="M200 1920 L590 1000 M520 1920 L610 1000" stroke={dry ? "#8A7450" : "#5A4A32"} strokeWidth={6} fill="none" opacity={0.6} />
      {!dry && [[300, 1700, 80], [480, 1480, 60], [560, 1260, 40]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.2} fill="#9AA6AE" opacity={0.45} />)}
      {/* hàng bao tải đất dọc mép sông */}
      {has("sandbags") && [[60, 1520, 1.1], [190, 1400, 0.95], [310, 1290, 0.82], [410, 1196, 0.7], [490, 1120, 0.6]].map(([x, y, s], i) => (
        <g key={i}>
          <BaoDat x={x} y={y} s={s} r={-30} wet={!dry} />
          <BaoDat x={x + 40 * s} y={y - 50 * s} s={s * 0.9} r={-32} wet={!dry} />
        </g>
      ))}
      {/* điếm canh đê (mặt đê, xa vừa) */}
      <Diem x={720} y={1200} s={0.95} lit={has("lamp")} locked={has("locked")} swing={has("swing")} altar={has("altar") || has("clip")} clip={has("clip")} old={has("old")} />
      {/* mạch sủi chân đê phía đồng */}
      {has("boil") && (
        <g transform="translate(900 1560)">
          <ellipse cx={0} cy={0} rx={110} ry={30} fill="#8A5A3A" stroke={LINE} strokeWidth={3} />
          {[0, 1, 2].map((i) => {
            const r = ((f * 1.6 + i * 30) % 90);
            return <ellipse key={i} cx={0} cy={0} rx={20 + r} ry={6 + r * 0.26} fill="none" stroke="#D8A07A" strokeWidth={3} opacity={(1 - r / 90) * 0.8} />;
          })}
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={-30 + i * 20} cy={-6 - ((f * 3 + i * 17) % 30)} r={6} fill="#C88A60" opacity={0.7} />)}
        </g>
      )}
      {/* đê vỡ: lỗ hổng xa, nước đổ ầm ầm sang phía làng */}
      {has("breach") && (
        <g>
          <path d="M470 1080 L560 990 L640 1000 L660 1080 Q600 1120 520 1110Z" fill="#9A5A3A" stroke={LINE} strokeWidth={4} />
          <path d={`M560 1040 Q700 ${1080 + Math.sin(f / 4) * 10} 820 1180 Q920 1260 1080 1280 L1080 1100 Q900 1060 700 1010Z`} fill="#B4704A" opacity={0.95} />
          {Array.from({ length: 8 }).map((_, i) => {
            const t = ((f * 4 + i * 25) % 200) / 200;
            return <path key={i} d={`M${580 + t * 480} ${1040 + t * 200 + (i % 3) * 20} q30 -16 60 0`} stroke="#F0D0B0" strokeWidth={5} fill="none" opacity={0.7 - t * 0.5} />;
          })}
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={600 + i * 20} cy={1030 - ((f * 5 + i * 13) % 60)} r={10} fill="#E8D0B8" opacity={0.5} />)}
        </g>
      )}
      {/* chị Dịu bế con trên nóc nhà giữa nước */}
      {has("roof") && (
        <g transform="translate(900 1350)">
          <path d="M-150 20 L0 -90 L150 20Z" fill="#A08A52" stroke={LINE} strokeWidth={4} />
          <path d="M-150 20 L150 20" stroke={LINE} strokeWidth={4} />
          <g transform="translate(0 -84) scale(0.32)">
            <path d="M-50 0 L-40 -220 L44 -220 L50 0Z" fill="#2E3436" stroke={LINE} strokeWidth={8} />
            <ellipse cx={0} cy={-260} rx={46} ry={50} fill="#C9A88A" stroke={LINE} strokeWidth={8} />
            <path d="M-46 -280 Q0 -330 46 -280" stroke="#121416" strokeWidth={22} fill="none" />
            <ellipse cx={50} cy={-190} rx={40} ry={44} fill="#C9A88A" stroke={LINE} strokeWidth={8} />
            <path d={`M-40 -200 L-110 -${300 + Math.sin(f / 5) * 30}`} stroke="#2E3436" strokeWidth={26} strokeLinecap="round" />
          </g>
          <path d={`M-200 ${30 + Math.sin(f / 6) * 6} Q0 ${10 + Math.sin(f / 8) * 8} 200 ${30 + Math.sin(f / 7) * 6} L200 60 L-200 60Z`} fill="#9A5A3A" />
        </g>
      )}
      {/* hàng bao khô dưới chân điếm, kẹp đỏ trên bao cuối */}
      {has("sacksRow") && (
        <g>
          {[[300, 1640], [440, 1520], [560, 1410]].map(([x, y], i) => <BaoDat key={i} x={x} y={y} s={1.15 - i * 0.12} r={-30} dry />)}
          {[[350, 1570], [480, 1460]].map(([x, y], i) => <BaoDat key={`t${i}`} x={x} y={y} s={1.0 - i * 0.12} r={-30} dry />)}
          <KepToc x={490} y={1410} s={0.9} r={-20} />
        </g>
      )}
      {/* tiền cảnh: cỏ mép đê, cọc tre */}
      <path d="M-40 1920 L-40 1600 Q40 1700 120 1920Z" fill={dry ? "#7A9A4A" : "#4A5A34"} />
      <line x1={1010} y1={1920} x2={1000} y2={1660} stroke="#6A5434" strokeWidth={16} />

      {night && <Dem storm={storm} moon={!storm && !has("rain")} />}
      {storm && !night && <rect width={W} height={H} fill="#0A0E14" opacity={0.18} />}
      {has("lamp") && night && <circle cx={680} cy={1100} r={220} fill="#FFC870" opacity={0.1} />}
      {has("torches") && [[140, 1640, 0.9], [360, 1420, 0.75], [470, 1250, 0.6]].map(([x, y, s], i) => <Duoc key={i} x={x} y={y} s={s} seed={i} />)}
      {has("ghost") && <MaDiu x={470} y={1200} s={0.62} mode="back" id="mdDe" />}
      {has("ghostFoot") && <MaDiu x={920} y={1720} s={0.75} mode="front" id="mdChan" />}
      {(has("rain") || storm) && <Mua heavy={storm} />}
      {storm && f % 100 >= 97 && <rect width={W} height={H} fill="#E8F0FF" opacity={0.25} />}
    </g>
  );
};

/* ---------- Buồng ngủ nhà ông Khiêm ---------- */

/** Buồng nhà gạch năm 1971: giường gỗ mắc màn, bàn nhỏ có đèn dầu, cửa sổ chấn song, cửa buồng. Người nằm trên giường là actor (lie, y≈1500, x≈0.45).
 *  variant: night · lampOut · ghost · sacksRing · sackFloor (một bao đất giữa buồng) · sackDoor · sackBed (sát chân giường) · footprints · calm · fever */
export const BuongDem: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night") || has("lampOut");
  const lamp = !has("lampOut");
  return (
    <g>
      {/* tường vôi cũ, chân tường ẩm mốc */}
      <rect width={W} height={H} fill="#C8BCA4" />
      <rect y={1080} width={W} height={60} fill="#A89A80" />
      <path d="M0 1020 Q200 990 300 1040 Q500 1000 700 1050 Q900 1010 1080 1040 L1080 1140 L0 1140Z" fill="#8E866E" opacity={0.6} />
      {/* cửa sổ chấn song, ngoài trời tối có mưa */}
      <rect x={640} y={340} width={300} height={360} fill="#1E2632" stroke={LINE} strokeWidth={6} />
      {[690, 740, 790, 840, 890].map((x) => <line key={x} x1={x} y1={340} x2={x} y2={700} stroke="#4A3A2A" strokeWidth={10} />)}
      <rect x={620} y={700} width={340} height={26} fill="#6A4E34" stroke={LINE} strokeWidth={4} />
      {/* lịch tờ, ảnh Bác (không vẽ mặt), nón treo */}
      <rect x={120} y={360} width={150} height={200} fill="#EDE4D0" stroke={LINE} strokeWidth={4} />
      <rect x={140} y={380} width={110} height={40} fill="#B8322C" />
      <path d="M140 450 L250 450 M140 480 L250 480 M140 510 L220 510" stroke="#8A7A62" strokeWidth={4} />
      <path d="M390 520 L470 440 L550 520Z" fill="#E4D49A" stroke={LINE} strokeWidth={4} />
      <line x1={470} y1={440} x2={470} y2={420} stroke={LINE} strokeWidth={3} />
      {/* cửa buồng bên trái (tối) */}
      <rect x={-20} y={560} width={150} height={760} fill="#2A2018" stroke={LINE} strokeWidth={5} />
      <rect x={-20} y={560} width={150} height={760} fill="#000" opacity={0.3} />
      {/* nền gạch đỏ */}
      <path d="M0 1320 L1080 1320 L1080 1920 L0 1920Z" fill="#9A5A44" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1360 + i * 100} x2={1080} y2={1360 + i * 100} stroke="#6E3A2A" strokeWidth={3} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 140 - 40} y1={1320} x2={i * 170 - 200} y2={1920} stroke="#6E3A2A" strokeWidth={3} />)}
      {/* giường gỗ: chân, khung, chiếu */}
      <rect x={130} y={1380} width={30} height={170} fill="#5A3A22" stroke={LINE} strokeWidth={4} />
      <rect x={880} y={1380} width={30} height={170} fill="#5A3A22" stroke={LINE} strokeWidth={4} />
      <rect x={100} y={1320} width={840} height={70} fill="#7A4E2E" stroke={LINE} strokeWidth={5} />
      <rect x={110} y={1290} width={820} height={40} fill="#D8C68E" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={130 + i * 58} y1={1292} x2={130 + i * 58} y2={1328} stroke="#B8A06A" strokeWidth={3} />)}
      {/* gối, chăn */}
      <rect x={140} y={1250} width={140} height={50} rx={20} fill="#E8E0CC" stroke={LINE} strokeWidth={4} />
      {/* màn tuyn vén một bên */}
      <path d="M100 760 L940 760 L960 1300 L860 1300 Q820 1000 760 760" fill="#E8EEF0" opacity={0.22} stroke="#C8D0D4" strokeWidth={3} />
      <path d="M100 760 L120 1300 M940 760 L960 1300" stroke="#C8D0D4" strokeWidth={3} opacity={0.6} />
      <line x1={100} y1={760} x2={940} y2={760} stroke="#C8D0D4" strokeWidth={4} opacity={0.7} />
      {/* bàn nhỏ, đèn dầu */}
      <rect x={960} y={1180} width={120} height={22} fill="#6A4A2E" stroke={LINE} strokeWidth={4} />
      <line x1={980} y1={1200} x2={980} y2={1320} stroke="#6A4A2E" strokeWidth={10} />
      <g transform="translate(1020 1180)">
        <path d="M-26 0 Q-30 -40 0 -44 Q30 -40 26 0Z" fill="#B8C8C0" opacity={0.8} stroke={LINE} strokeWidth={3} />
        <path d="M-12 -44 L-14 -110 Q0 -124 14 -110 L12 -44" fill="#EAF2EE" opacity={0.5} stroke={LINE} strokeWidth={3} />
        {lamp && <path d={`M0 ${-60 - 18 * (1 + Math.sin(f / 3) * 0.1)} Q-8 -66 0 -56 Q8 -66 0 ${-60 - 18 * (1 + Math.sin(f / 3) * 0.1)}Z`} fill="#FF9A3D" />}
        {!lamp && <path d={`M0 -60 q${Math.sin(f / 10) * 10} -60 4 -140`} stroke="#B8B8B8" strokeWidth={4} fill="none" opacity={0.4} />}
      </g>
      {/* vết chân bùn lớn nhỏ từ cửa vào đến giường */}
      {has("footprints") && [[140, 1880], [230, 1800], [300, 1720], [390, 1640], [450, 1560]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={26} ry={44} fill="#4A3A26" opacity={0.8} transform={`rotate(${-30} ${x} ${y})`} />
          <ellipse cx={x + 70} cy={y + 30} rx={12} ry={22} fill="#4A3A26" opacity={0.8} transform={`rotate(${-30} ${x + 70} ${y + 30})`} />
        </g>
      ))}
      {/* bao đất: giữa buồng · cửa buồng · sát chân giường · vây quanh giường */}
      {has("sackFloor") && <BaoDat x={560} y={1760} s={1.2} wet />}
      {has("sackDoor") && <BaoDat x={120} y={1440} s={1.1} wet r={6} />}
      {has("sackBed") && <BaoDat x={760} y={1480} s={1.1} wet r={-4} />}
      {has("sacksRing") && (
        <g>
          {[[60, 1480], [190, 1560], [330, 1600], [480, 1620], [630, 1610], [780, 1580], [920, 1520], [1020, 1440]].map(([x, y], i) => <BaoDat key={i} x={x} y={y} s={0.95} wet r={(i - 4) * 4} />)}
          {[[110, 1420], [260, 1500], [420, 1540], [580, 1550], [730, 1530], [880, 1470]].map(([x, y], i) => <BaoDat key={`b${i}`} x={x} y={y} s={0.85} wet r={(i - 3) * 5} />)}
        </g>
      )}
      {night && (
        <g>
          <rect width={W} height={H} fill="#5468A0" style={{ mixBlendMode: "multiply" }} />
          <rect width={W} height={H} fill="#040814" opacity={lamp ? 0.18 : 0.32} />
        </g>
      )}
      {night && lamp && (
        <g>
          <circle cx={1020} cy={1110} r={420} fill="#FFB860" opacity={0.12} />
          <circle cx={1020} cy={1110} r={160} fill="#FFC870" opacity={0.2} />
        </g>
      )}
      {has("calm") && <rect width={W} height={H} fill="#FFE8B8" opacity={0.08} />}
      {has("ghost") && <MaDiu x={660} y={1600} s={0.95} mode="lean" id="mdBuong" />}
      {/* mưa ngoài cửa sổ */}
      <g opacity={0.35}>
        {Array.from({ length: 10 }).map((_, i) => {
          const y = 340 + ((i * 53 + f * 26) % 360);
          return <line key={i} x1={650 + i * 28} y1={y} x2={644 + i * 28} y2={Math.min(y + 30, 700)} stroke="#9AAAC0" strokeWidth={3} />;
        })}
      </g>
    </g>
  );
};

/* ---------- Ngõ nhà ông Khiêm dưới chân đê ---------- */

/** Nhà gạch mái ngói dưới chân đê (nhà duy nhất trong xóm xây gạch), sân gạch, cây xoan đầu ngõ, hậu cảnh là mái đê.
 *  variant: night · rain · sacks (bao đất xếp quanh nền nhà) · sacksHide (bao giấu dưới rơm sau nhà) · ghost (bóng dưới gốc xoan) · flood (nước tới bậc) · lamp · day */
export const NgoKhiem: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const sky = night || has("rain") ? ["#6A747E", "#A8A89C"] : ["#B4C4CC", "#ECE4CC"];
  return (
    <g>
      <defs>
        <linearGradient id="nk-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#nk-sky)" />
      {/* mái đê sau nhà: bờ đất cao chắn ngang trời */}
      <path d="M0 620 L1080 560 L1080 980 L0 980Z" fill="#6E7A4A" />
      <path d="M0 620 L1080 560" stroke="#5A4A32" strokeWidth={14} />
      {[[120, 610], [520, 588], [900, 566]].map(([x, y], i) => <line key={i} x1={x} y1={y} x2={x} y2={y - 60} stroke="#5A4A32" strokeWidth={8} />)}
      {/* nhà gạch mái ngói */}
      <rect x={300} y={760} width={680} height={380} fill="#B06A4E" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, r) => <line key={r} x1={300} y1={790 + r * 30} x2={980} y2={790 + r * 30} stroke="#7A3E2C" strokeWidth={2} />)}
      <path d="M240 770 L1040 770 L960 590 L320 590Z" fill="#7A3A2A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={260 + i * 56} y1={770} x2={330 + i * 46} y2={590} stroke="#5A2A1E" strokeWidth={3} />)}
      {/* cửa, cửa sổ */}
      <rect x={560} y={880} width={170} height={260} fill="#3A2A1E" stroke={LINE} strokeWidth={5} />
      {has("lamp") && <rect x={575} y={895} width={140} height={230} fill="#FFC870" opacity={0.5} />}
      <rect x={380} y={890} width={110} height={110} fill="#2A2018" stroke={LINE} strokeWidth={5} />
      <rect x={800} y={890} width={110} height={110} fill="#2A2018" stroke={LINE} strokeWidth={5} />
      {/* hè, bậc */}
      <rect x={280} y={1140} width={720} height={40} fill="#8A7A6A" stroke={LINE} strokeWidth={4} />
      <rect x={540} y={1180} width={210} height={30} fill="#8A7A6A" stroke={LINE} strokeWidth={4} />
      {/* bao đất xếp quanh nền nhà */}
      {has("sacks") && [[320, 1150], [420, 1160], [870, 1160], [960, 1150], [370, 1110], [910, 1110]].map(([x, y], i) => <BaoDat key={i} x={x} y={y} s={0.6} r={i % 2 ? 6 : -6} />)}
      {has("sacksHide") && (
        <g>
          {[[1020, 1100], [1060, 1060], [1000, 1040]].map(([x, y], i) => <BaoDat key={i} x={x} y={y} s={0.6} />)}
          <path d="M940 1120 Q1000 960 1080 980 L1080 1130Z" fill="#C8A85A" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={950 + i * 16} y1={1110} x2={980 + i * 12} y2={990} stroke="#A08A44" strokeWidth={3} />)}
        </g>
      )}
      {/* sân gạch */}
      <path d="M0 1180 L1080 1180 L1080 1920 L0 1920Z" fill={has("rain") || night ? "#8A5A48" : "#B06E54"} />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1240 + i * 100} x2={1080} y2={1240 + i * 100} stroke="#7A3E2C" strokeWidth={3} />)}
      {/* cây xoan đầu ngõ (trái), hàng rào tre */}
      <path d="M150 1700 Q130 1300 170 900" stroke="#5A4636" strokeWidth={34} fill="none" />
      <path d="M160 1100 Q80 1000 40 920 M170 1000 Q260 900 300 840" stroke="#5A4636" strokeWidth={14} fill="none" />
      {[[60, 860, 120], [200, 780, 140], [320, 820, 100], [120, 720, 90]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x + Math.sin(f / 30 + i) * 6} cy={y} rx={r} ry={r * 0.7} fill="#4E6E3A" opacity={0.9} stroke={LINE} strokeWidth={3} />
      ))}
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 34} y1={1700} x2={i * 34 + 4} y2={1520} stroke="#8A7A4E" strokeWidth={8} />)}
      <line x1={0} y1={1580} x2={300} y2={1570} stroke="#8A7A4E" strokeWidth={6} />
      {/* nước lũ tràn tới bậc */}
      {has("flood") && (
        <path d={`M0 ${1190 + Math.sin(f / 9) * 6} Q540 ${1180 + Math.sin(f / 11) * 8} 1080 ${1190 + Math.sin(f / 8) * 6} L1080 1920 L0 1920Z`} fill="#9A5A3A" opacity={0.92} />
      )}
      {night && <Dem storm={has("rain")} />}
      {has("lamp") && night && <circle cx={645} cy={1010} r={260} fill="#FFC870" opacity={0.12} />}
      {has("ghost") && <MaDiu x={190} y={1680} s={0.62} mode="front" id="mdXoan" />}
      {has("rain") && <Mua />}
    </g>
  );
};

/* ---------- Cận cảnh ---------- */

const Bg: React.FC<{ c: string; light?: string; lx?: number; ly?: number }> = ({ c, light = "#FFE0A8", lx = 540, ly = 900 }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    <ellipse cx={lx} cy={ly} rx={720} ry={640} fill={light} opacity={0.16} />
    <defs>
      <radialGradient id="v11vig" cx="50%" cy="50%" r="70%">
        <stop offset="55%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.8} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill="url(#v11vig)" />
  </g>
);

/** Nhìn từ trên xuống: ông Khiêm nằm ngửa, mắt mở trừng, một bao đất ướt đè trên ngực; nước bùn rỉ xuống chiếu. */
const BaoNguc: React.FC = () => {
  const f = useCurrentFrame();
  const breath = Math.sin(f / 9) * 4;
  const SKIN = "#C99A78";
  const SKD = "#A67A5A";
  return (
    <g>
      {/* phản gỗ, chiếu cói */}
      <rect width={W} height={H} fill="#3A2A1E" />
      {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={i * 180} y1={0} x2={i * 180} y2={H} stroke="#2A1E14" strokeWidth={6} />)}
      <rect x={110} y={90} width={860} height={1860} fill="#C4AA74" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={110} y1={110 + i * 46} x2={970} y2={110 + i * 46} stroke="#A88E5A" strokeWidth={4} />)}
      {Array.from({ length: 8 }).map((_, i) => <line key={`v${i}`} x1={190 + i * 100} y1={90} x2={190 + i * 100} y2={1950} stroke="#B49A64" strokeWidth={3} opacity={0.6} />)}
      <rect x={110} y={90} width={860} height={1860} fill="none" stroke="#7A3A2A" strokeWidth={14} opacity={0.7} />
      {/* màn tuyn buông hai bên */}
      {[0, 1].map((k) => (
        <g key={k} opacity={0.35}>
          <path d={k ? `M1080 0 L960 0 Q${930 + Math.sin(f / 30) * 8} 900 970 1920 L1080 1920Z` : `M0 0 L120 0 Q${150 + Math.sin(f / 30) * 8} 900 110 1920 L0 1920Z`} fill="#E8ECF0" />
          {[0, 1, 2].map((i) => <line key={i} x1={k ? 990 + i * 26 : 20 + i * 26} y1={0} x2={k ? 1000 + i * 24 : 30 + i * 24} y2={1920} stroke="#FFFFFF" strokeWidth={3} />)}
        </g>
      ))}
      {/* vũng bùn nước loang ra chiếu quanh người */}
      <path d="M240 760 Q160 1000 230 1260 Q300 1400 380 1300 Q300 1050 330 820Z M840 760 Q930 1020 860 1280 Q790 1380 720 1290 Q800 1050 760 820Z" fill="#4A3A26" opacity={0.55} />
      {/* gối */}
      <path d="M330 180 Q540 130 750 180 Q790 260 750 340 Q540 380 330 340 Q290 260 330 180Z" fill="#DCD2BC" stroke={LINE} strokeWidth={5} />
      <path d="M380 210 Q540 180 700 210" stroke="#BFB49A" strokeWidth={4} fill="none" />
      {/* cổ */}
      <rect x={490} y={500} width={100} height={110} fill={SKD} stroke={LINE} strokeWidth={5} />
      {/* đầu, nhìn từ trên xuống, mặt ngửa lên */}
      <ellipse cx={420} cy={380} rx={22} ry={40} fill={SKIN} stroke={LINE} strokeWidth={4} />
      <ellipse cx={660} cy={380} rx={22} ry={40} fill={SKIN} stroke={LINE} strokeWidth={4} />
      <ellipse cx={540} cy={380} rx={122} ry={148} fill={SKIN} stroke={LINE} strokeWidth={5} />
      <path d="M418 330 Q420 225 540 222 Q660 225 662 330 Q640 270 540 268 Q440 270 418 330Z" fill="#1E1A16" stroke={LINE} strokeWidth={4} />
      {/* lông mày dựng lên vì sợ */}
      <path d="M462 318 Q492 296 522 312 M558 312 Q588 296 618 318" stroke="#1E1A16" strokeWidth={10} fill="none" strokeLinecap="round" />
      {/* mắt trợn, tròng nhỏ */}
      {[492, 588].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={356} rx={30} ry={24} fill="#F4F0E6" stroke={LINE} strokeWidth={4} />
          <circle cx={x + Math.sin(f / 7) * 2} cy={352} r={7} fill="#140E0A" />
          <path d={`M${x - 26} 374 Q${x} 384 ${x + 26} 374`} stroke={SKD} strokeWidth={3} fill="none" />
        </g>
      ))}
      <path d="M540 368 L532 420 Q540 428 550 420" stroke={SKD} strokeWidth={5} fill="none" />
      {/* miệng há ra hớp hơi */}
      <ellipse cx={540} cy={470} rx={30} ry={18 + Math.abs(Math.sin(f / 9)) * 8} fill="#3A1C18" stroke={LINE} strokeWidth={4} />
      {/* râu lún phún, mồ hôi */}
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={470 + (i % 7) * 23} cy={490 + Math.floor(i / 7) * 18} r={2.5} fill="#5A4636" />)}
      {[[440, 300], [640, 290], [610, 420], [455, 430]].map(([x, y], i) => {
        const t = ((f + i * 20) % 60) / 60;
        return <path key={i} d={`M${x} ${y + t * 30} q-7 12 0 18 q7 -6 0 -18Z`} fill="#BCD4E8" opacity={0.85 - t * 0.5} />;
      })}
      {/* chân trong chăn */}
      <path d="M250 1300 Q540 1240 830 1300 L870 1950 L210 1950Z" fill="#6E3A30" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${280 + i * 150} 1330 Q${300 + i * 150} 1600 ${270 + i * 150} 1950`} stroke="#542A22" strokeWidth={6} fill="none" />)}
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={300 + (i % 5) * 120} cy={1420 + Math.floor(i / 5) * 260} r={14} fill="#A8644A" opacity={0.7} />)}
      {/* thân, áo may ô */}
      <path d={`M300 640 Q540 ${590 + breath} 780 640 L800 1330 Q540 1360 280 1330Z`} fill="#DAD4C6" stroke={LINE} strokeWidth={5} />
      <path d="M470 600 Q540 680 610 600" stroke={LINE} strokeWidth={5} fill={SKD} />
      {/* bắp tay sát sườn */}
      <path d="M300 660 Q230 760 240 900" stroke={LINE} strokeWidth={84} strokeLinecap="round" fill="none" />
      <path d="M300 660 Q230 760 240 900" stroke={SKIN} strokeWidth={74} strokeLinecap="round" fill="none" />
      <path d="M780 660 Q850 760 840 900" stroke={LINE} strokeWidth={84} strokeLinecap="round" fill="none" />
      <path d="M780 660 Q850 760 840 900" stroke={SKIN} strokeWidth={74} strokeLinecap="round" fill="none" />
      {/* bao đất ướt đè ngực */}
      <BaoDat x={540} y={930 + breath} s={3.3} r={-4} wet />
      {/* mấy sợi tóc dài đen ướt lòi ra từ đường may bao */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${640 + i * 14} ${1010 + breath} q${30 + i * 8} ${90 + i * 20} ${-10 + i * 12} ${220 + i * 40} q-20 60 ${10 + i * 6} ${110 + i * 10}`} stroke="#0E0C0A" strokeWidth={6} fill="none" opacity={0.9} strokeLinecap="round" />
      ))}
      {/* cẳng tay gập lên, hai bàn tay bấu mép bao cố đẩy ra */}
      {[[240, 900, 300, 1010], [840, 900, 780, 1010]].map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <path d={`M${x1} ${y1} L${x2} ${y2 + breath}`} stroke={LINE} strokeWidth={70} strokeLinecap="round" />
          <path d={`M${x1} ${y1} L${x2} ${y2 + breath}`} stroke={SKIN} strokeWidth={60} strokeLinecap="round" />
          <g transform={`translate(${x2} ${y2 + breath - 20})`}>
            <path d={i ? "M-40 -10 Q-10 -60 30 -30 Q50 0 30 30 Q0 50 -36 30Z" : "M40 -10 Q10 -60 -30 -30 Q-50 0 -30 30 Q0 50 36 30Z"} fill={SKIN} stroke={LINE} strokeWidth={4} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M${i ? -10 + k * 12 : 10 - k * 12} -34 q${i ? 4 : -4} -24 ${i ? 14 : -14} -30`} stroke={LINE} strokeWidth={3} fill="none" />)}
          </g>
        </g>
      ))}
      {/* ánh đèn dầu ấm từ góc trên phải, lạnh và tối ở dưới */}
      <rect width={W} height={H} fill="#22305A" opacity={0.28} style={{ mixBlendMode: "multiply" }} />
      <ellipse cx={980} cy={160} rx={700} ry={620} fill="#FFB860" opacity={0.12 + Math.sin(f / 5) * 0.015} />
      <defs>
        <radialGradient id="bnVig" cx="50%" cy="34%" r="72%">
          <stop offset="45%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.85} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bnVig)" />
    </g>
  );
};

/** Đê vỡ nhìn từ phía đồng, đêm bão: nước lũ đổ ầm qua lỗ hổng, bao đất lăn, chớp rạch trời, nóc nhà xóm dưới ngập dần. */
const DeVo: React.FC = () => {
  const f = useCurrentFrame();
  const flash = f % 45 < 3 || (f % 45 >= 6 && f % 45 < 8);
  const rise = Math.min(f / 135, 1) * 60;
  return (
    <g>
      <defs>
        <linearGradient id="dvSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141A26" />
          <stop offset="100%" stopColor="#3A4250" />
        </linearGradient>
        <linearGradient id="dvFall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C88058" />
          <stop offset="100%" stopColor="#7A4228" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dvSky)" />
      {[0, 1, 2, 3].map((i) => {
        const xx = ((f * 3 + i * 360) % 1500) - 300;
        return <ellipse key={i} cx={xx} cy={120 + i * 120} rx={360} ry={70} fill="#0E121A" opacity={0.7} />;
      })}
      {/* chớp */}
      {flash && <polyline points="760,0 710,200 770,220 650,520" fill="none" stroke="#F4F2FF" strokeWidth={10} strokeLinejoin="bevel" />}
      {/* sông bên kia đê, cao ngang mặt đê */}
      <rect x={0} y={640} width={W} height={300} fill="#8A4E32" />
      {Array.from({ length: 12 }).map((_, i) => {
        const xx = ((f * 6 + i * 140) % 1300) - 150;
        return <path key={i} d={`M${xx} ${670 + (i % 4) * 60} q40 -14 90 0 q40 14 80 0`} stroke="#E8B48C" strokeWidth={5} fill="none" opacity={0.6} />;
      })}
      {/* thân đê hai bên lỗ vỡ */}
      <path d="M-20 880 L300 870 Q340 900 330 960 L270 1220 L-20 1240Z" fill="#6E5640" stroke={LINE} strokeWidth={6} />
      <path d="M1100 880 L780 870 Q740 900 752 960 L820 1220 L1100 1240Z" fill="#6E5640" stroke={LINE} strokeWidth={6} />
      <path d="M-20 880 L300 870 L300 900 L-20 912Z M1100 880 L780 870 L780 900 L1100 912Z" fill="#8A7050" />
      {/* vết nứt, đất sạt */}
      <path d="M300 900 l-40 60 l20 50 l-50 90 M780 900 l40 70 l-24 40 l50 80" stroke="#2A1E14" strokeWidth={6} fill="none" />
      {/* bao đất còn trên mép, cọc tre gãy */}
      <BaoDat x={200} y={860} s={0.9} r={-4} wet />
      <BaoDat x={880} y={860} s={0.9} r={6} wet />
      <line x1={330} y1={960} x2={400} y2={800} stroke="#8A7240" strokeWidth={14} />
      <line x1={750} y1={960} x2={700} y2={810} stroke="#8A7240" strokeWidth={14} />
      {/* thác nước đổ qua lỗ vỡ, xòe ra xuống đồng */}
      <path d={`M300 880 Q540 ${860 + Math.sin(f / 3) * 8} 780 880 L760 960 Q900 1400 1100 1600 L1100 1920 L-20 1920 L-20 1600 Q180 1400 320 960Z`} fill="url(#dvFall)" />
      {Array.from({ length: 22 }).map((_, i) => {
        const t = ((f * 5 + i * 41) % 300) / 300;
        const lane = (i % 7) / 6 - 0.5;
        const x = 540 + lane * (380 + t * 900);
        const y = 900 + t * 1050;
        return <path key={i} d={`M${x} ${y} q${lane * 30} 40 ${lane * 50} 110`} stroke="#F8E2C8" strokeWidth={10 - t * 4} fill="none" strokeLinecap="round" opacity={0.85 - t * 0.4} />;
      })}
      {/* bọt tung trắng ở miệng lỗ */}
      {Array.from({ length: 16 }).map((_, i) => {
        const t = ((f * 3 + i * 23) % 60) / 60;
        return <circle key={i} cx={320 + i * 30 + Math.sin(i * 3) * 20} cy={880 - t * 120} r={14 - t * 8} fill="#F4E4D0" opacity={(1 - t) * 0.8} />;
      })}
      {/* bao đất bị cuốn lăn xuống */}
      {[0, 1, 2].map((i) => {
        const t = ((f * 1.6 + i * 70) % 200) / 200;
        return <BaoDat key={i} x={460 + i * 90 + (i - 1) * t * 260} y={940 + t * 820} s={0.9 + t * 0.6} r={t * 260 * (i % 2 ? 1 : -1)} wet />;
      })}
      {/* xóm dưới: nhà tranh hai bên, nước dâng */}
      {[[140, 1500, 1.3, "#A08A52"], [950, 1440, 1.2, "#7A3A2A"], [70, 1760, 1.0, "#A08A52"]].map(([x, y, s, c], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x={-90} y={-30} width={180} height={90} fill="#B8A47A" stroke={LINE} strokeWidth={4} />
          <path d="M-120 -24 L0 -120 L120 -24Z" fill={c as string} stroke={LINE} strokeWidth={4} />
        </g>
      ))}
      <path d={`M-20 ${1560 - rise} Q200 ${1540 - rise + Math.sin(f / 6) * 8} 420 ${1580 - rise} L420 1920 L-20 1920Z M660 ${1520 - rise} Q880 ${1500 - rise + Math.sin(f / 7) * 8} 1100 ${1530 - rise} L1100 1920 L660 1920Z`} fill="#8A4E32" opacity={0.95} />
      {/* bè tre, nón lá trôi */}
      {[0, 1].map((i) => {
        const t = ((f * 2 + i * 150) % 300) / 300;
        return (
          <g key={i} transform={`translate(${540 + (i ? 1 : -1) * t * 420} ${1100 + t * 700}) rotate(${t * 120})`}>
            {i ? <path d="M-50 10 L0 -24 L50 10Z" fill="#D8C28A" stroke={LINE} strokeWidth={4} /> : <rect x={-80} y={-8} width={160} height={16} fill="#5A4430" stroke={LINE} strokeWidth={3} />}
          </g>
        );
      })}
      {/* đuốc người hộ đê chạy trên mặt đê hai bên */}
      <Duoc x={110} y={860} s={0.7} seed={1} />
      <Duoc x={980} y={860} s={0.7} seed={2} />
      <rect width={W} height={H} fill="#1A2440" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
      <Mua heavy n={70} />
      {flash && <rect width={W} height={H} fill="#E8F0FF" opacity={0.3} />}
    </g>
  );
};

/** Cái mõ gỗ trong điếm khóa cửa, tự đung đưa; dây treo, bụi rơi; ánh trăng qua chấn song. */
const MoDiem: React.FC = () => {
  const f = useCurrentFrame();
  const rot = Math.sin(f / 4) * 14;
  return (
    <g>
      <Bg c="#1A1E26" light="#B8C8D8" lx={760} ly={500} />
      {/* tường gạch trong điếm */}
      {Array.from({ length: 22 }).map((_, r) => (
        <g key={r}>
          <line x1={0} y1={r * 90} x2={1080} y2={r * 90} stroke="#2A2A30" strokeWidth={3} />
          {Array.from({ length: 6 }).map((_, k) => <line key={k} x1={k * 200 + (r % 2) * 100} y1={r * 90} x2={k * 200 + (r % 2) * 100} y2={r * 90 + 90} stroke="#2A2A30" strokeWidth={3} />)}
        </g>
      ))}
      {/* chấn song cửa sổ, vệt trăng */}
      <rect x={680} y={300} width={240} height={260} fill="#3A4656" stroke={LINE} strokeWidth={6} />
      {[720, 760, 800, 840, 880].map((x) => <line key={x} x1={x} y1={300} x2={x} y2={560} stroke="#1A1410" strokeWidth={10} />)}
      <path d="M680 560 L920 560 L700 1600 L240 1600Z" fill="#B8C8D8" opacity={0.08} />
      {/* xà, dây, mõ */}
      <rect x={0} y={180} width={1080} height={50} fill="#4A3626" stroke={LINE} strokeWidth={5} />
      <g transform={`rotate(${rot} 480 230)`}>
        <line x1={480} y1={230} x2={480} y2={560} stroke="#5A4A36" strokeWidth={8} />
        <g transform="translate(480 900)">
          <rect x={-120} y={-340} width={240} height={680} rx={110} fill="#8A5A34" stroke={LINE} strokeWidth={6} />
          <rect x={-34} y={-280} width={68} height={560} rx={34} fill="#20140C" />
          {[-200, -60, 80, 220].map((yy) => <path key={yy} d={`M-110 ${yy} Q0 ${yy + 20} 110 ${yy}`} stroke="#6A4224" strokeWidth={4} fill="none" />)}
        </g>
      </g>
      {/* dùi mõ rơi dưới đất, không ai cầm */}
      <line x1={620} y1={1700} x2={900} y2={1640} stroke="#6A4A2E" strokeWidth={22} strokeLinecap="round" />
      {/* bụi rơi */}
      {Array.from({ length: 10 }).map((_, i) => {
        const t = ((f * 2 + i * 23) % 140) / 140;
        return <circle key={i} cx={300 + i * 40} cy={240 + t * 1300} r={4} fill="#C8C0B0" opacity={(1 - t) * 0.6} />;
      })}
    </g>
  );
};

/** Gầm chạn bếp: những bao đất ướt sũng, nước nhỏ thành vũng. */
const BaoChan: React.FC = () => (
  <g>
    <Bg c="#2A241C" light="#FFB860" lx={200} ly={400} />
    <rect x={0} y={0} width={1080} height={520} fill="#4A3624" stroke={LINE} strokeWidth={5} />
    {[100, 360, 620, 880].map((x) => <rect key={x} x={x} y={80} width={160} height={200} fill="#3A2A1C" stroke={LINE} strokeWidth={4} />)}
    <rect x={0} y={500} width={1080} height={40} fill="#5A4430" stroke={LINE} strokeWidth={4} />
    <line x1={60} y1={540} x2={60} y2={1500} stroke="#4A3624" strokeWidth={34} />
    <line x1={1020} y1={540} x2={1020} y2={1500} stroke="#4A3624" strokeWidth={34} />
    <rect x={0} y={1400} width={1080} height={520} fill="#6A4A3A" />
    <ellipse cx={540} cy={1560} rx={460} ry={70} fill="#2A3038" opacity={0.75} />
    <BaoDat x={330} y={1320} s={2.1} wet r={4} />
    <BaoDat x={740} y={1330} s={2.1} wet r={-4} />
    <BaoDat x={540} y={1100} s={1.9} wet />
  </g>
);

/** Nền gạch: hai hàng vết chân bùn, một to một nhỏ, từ cửa đi vào. */
const DauChanBun: React.FC = () => (
  <g>
    <Bg c="#9A5A44" light="#FFE0A8" lx={540} ly={300} />
    {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={i * 220} x2={1080} y2={i * 220} stroke="#6E3A2A" strokeWidth={4} />)}
    {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={i * 220} y1={0} x2={i * 220 - 120} y2={1920} stroke="#6E3A2A" strokeWidth={4} />)}
    {[0, 1, 2, 3, 4].map((i) => {
      const y = 1820 - i * 360;
      const x = 380 + (i % 2) * 90;
      return (
        <g key={i}>
          <path d={`M${x - 30} ${y} q-14 -90 20 -150 q40 -10 44 50 q4 60 -24 100Z`} fill="#3E2E1E" opacity={0.9} />
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x - 16 + k * 14} cy={y - 166 + Math.abs(k - 1) * 4} r={8 - k * 0.8} fill="#3E2E1E" opacity={0.9} />)}
          {/* chân trẻ con, nhỏ, đi sát bên */}
          <path d={`M${x + 200} ${y + 40} q-8 -50 12 -84 q24 -6 26 28 q2 34 -14 56Z`} fill="#3E2E1E" opacity={0.9} />
          {[0, 1, 2, 3].map((k) => <circle key={k} cx={x + 206 + k * 9} cy={y - 52} r={4} fill="#3E2E1E" opacity={0.9} />)}
        </g>
      );
    })}
  </g>
);

/** Kẹp tóc đỏ mắc trên hàng rào tre, nước rút còn ngấn bùn. */
const KepRao: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#8A8E86" light="#F4EEDC" lx={540} ly={500} />
      <rect y={1260} width={W} height={660} fill="#6A5A3E" />
      <path d="M0 1000 L1080 1000" stroke="#5A4A32" strokeWidth={30} opacity={0.5} />
      {[140, 320, 500, 680, 860, 1040].map((x) => <rect key={x} x={x - 26} y={300} width={52} height={1300} fill="#A08A5A" stroke={LINE} strokeWidth={5} />)}
      {[[0, 600], [0, 1100]].map(([x, y], i) => <rect key={i} x={x} y={y} width={1080} height={36} fill="#8A744A" stroke={LINE} strokeWidth={4} />)}
      {/* ngấn bùn nước lũ cao đến đây */}
      <path d="M0 980 Q540 960 1080 990 L1080 1600 L0 1600Z" fill="#5A4430" opacity={0.45} />
      {/* rác lũ mắc: rơm, túi */}
      <path d="M200 1090 q60 -30 120 6 M640 1094 q50 -26 110 10" stroke="#B8A06A" strokeWidth={8} fill="none" />
      <KepToc x={520 + Math.sin(f / 30) * 4} y={630} s={2.6} r={-14} mud />
    </g>
  );
};

/** Bát hương tạm trong điếm (cái bát ăn cơm cắm hương), kẹp tóc đỏ đặt cạnh. */
const KepBatHuong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#3A2E24" light="#FFB860" lx={540} ly={800} />
      <rect y={1200} width={W} height={720} fill="#7A6A5A" stroke={LINE} strokeWidth={5} />
      <g transform="translate(500 1240)">
        <path d="M-200 -160 L200 -160 Q180 -20 0 0 Q-180 -20 -200 -160Z" fill="#E8E2D6" stroke={LINE} strokeWidth={6} />
        <path d="M-180 -120 Q0 -90 180 -120" stroke="#5A7AA0" strokeWidth={6} fill="none" />
        <ellipse cx={0} cy={-160} rx={200} ry={30} fill="#D8D0C0" stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-160} rx={170} ry={20} fill="#8A8070" />
        {[-50, 0, 50].map((dx, i) => (
          <g key={i}>
            <line x1={dx} y1={-170} x2={dx + (i - 1) * 10} y2={-560} stroke="#9A3A22" strokeWidth={8} />
            <circle cx={dx + (i - 1) * 10} cy={-564} r={10} fill="#FF7A3D" />
            <path d={`M${dx + (i - 1) * 10} -574 q${Math.sin(f / 18 + i) * 30} -200 ${-10 + i * 10} -460`} stroke="#E8E2D6" strokeWidth={6} fill="none" opacity={0.28} />
          </g>
        ))}
      </g>
      <KepToc x={820} y={1270} s={1.8} r={8} />
    </g>
  );
};

/** Chỗ mép sông: bao cuối cùng bục ra, trong đất có cái kẹp tóc đỏ. */
const KepBao: React.FC = () => (
  <g>
    <Bg c="#3A3428" light="#C8D4E0" lx={540} ly={300} />
    <rect y={0} width={W} height={700} fill="#4A3A2E" />
    <path d="M0 700 Q540 640 1080 700 L1080 1920 L0 1920Z" fill="#6A5038" />
    <BaoDat x={540} y={1000} s={3.4} r={-8} wet />
    <path d="M300 1160 Q540 1260 800 1150 Q760 1420 540 1460 Q320 1420 300 1160Z" fill="#4A3826" stroke={LINE} strokeWidth={4} />
    <KepToc x={560} y={1300} s={1.9} r={20} mud />
  </g>
);

/** Cổ tay thằng Tâm: năm vết bầm tím nhỏ như ngón tay trẻ con. */
const CoTayTam: React.FC = () => (
  <g>
    <Bg c="#C8BCA4" light="#FFF4D8" lx={540} ly={700} />
    <path d="M-40 1060 Q300 980 700 1000 L1120 960 L1120 1260 L700 1220 Q300 1240 -40 1300Z" fill="#E0B898" stroke={LINE} strokeWidth={6} />
    <path d="M700 1000 Q860 940 980 1000 Q1060 1100 980 1200 Q860 1260 700 1220" fill="#E0B898" stroke={LINE} strokeWidth={6} />
    {[[420, 1050], [480, 1040], [540, 1044], [600, 1056], [470, 1240]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y + 40} rx={22} ry={34} fill="#6A5A8A" opacity={0.7} transform={`rotate(${i === 4 ? 70 : 10} ${x} ${y + 40})`} />
    ))}
    <path d="M200 1100 q20 6 40 0 M760 1110 q20 6 40 0" stroke="#C09878" strokeWidth={3} fill="none" />
  </g>
);

/** Cổ chân ông Khiêm: năm vết ngón tay trẻ con tím bầm, bùn còn bám. */
const CoChan: React.FC = () => (
  <g>
    <Bg c="#B8A890" light="#FFF4D8" lx={540} ly={700} />
    <path d="M360 -20 L700 -20 L680 1100 Q760 1260 960 1340 Q1000 1440 900 1480 L300 1480 Q260 1300 340 1100Z" fill="#C99A78" stroke={LINE} strokeWidth={6} />
    {[[400, 960], [460, 930], [520, 924], [580, 934], [640, 980]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={22} ry={40} fill="#5A4A7A" opacity={0.65} transform={`rotate(${(i - 2) * 6} ${x} ${y})`} />
    ))}
    <path d="M320 1300 Q500 1260 700 1320 Q800 1400 900 1420" stroke="#4A3A26" strokeWidth={30} fill="none" opacity={0.6} />
    <rect y={1480} width={W} height={440} fill="#9A5A44" />
  </g>
);

/** Bao thứ ba mươi bảy bục ra: không phải đất, mà bùn và một nắm tóc dài. */
const BaoVo: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 30], [0, 1], clamp);
  return (
    <g>
      <Bg c="#2A2620" light="#FFB060" lx={300} ly={300} />
      <BaoDat x={540} y={900} s={4} r={-4} wet />
      <path d={`M380 1000 Q540 ${1000 + 260 * t} 700 1000 Q760 ${1200 + 300 * t} 540 ${1300 + 300 * t} Q300 ${1200 + 300 * t} 380 1000Z`} fill="#3A2E20" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M${440 + i * 14} 1040 Q${420 + i * 18 + Math.sin(f / 10 + i) * 10} ${1260 + 200 * t} ${380 + i * 26} ${1360 + 360 * t}`} stroke="#0E0E10" strokeWidth={5} fill="none" opacity={0.9} />
      ))}
    </g>
  );
};

/** Mạch sủi chân đê: nước đục sủi tăm từ một lỗ nhỏ, loang ra. */
const MachSui: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#3A3626" light="#FFB860" lx={200} ly={400} />
      <rect width={W} height={H} fill="#5E5A3A" opacity={0.6} />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={(i * 71) % 1080} y1={300 + ((i * 131) % 1500)} x2={(i * 71) % 1080 + 6} y2={260 + ((i * 131) % 1500)} stroke="#4A5A34" strokeWidth={5} />)}
      <ellipse cx={540} cy={1060} rx={360} ry={150} fill="#8A5A3A" stroke={LINE} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => {
        const r = ((f * 2 + i * 30) % 120);
        return <ellipse key={i} cx={540} cy={1060} rx={40 + r * 2.6} ry={14 + r * 1.1} fill="none" stroke="#E0B08A" strokeWidth={5} opacity={(1 - r / 120) * 0.8} />;
      })}
      {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={480 + (i % 4) * 40} cy={1040 - ((f * 4 + i * 17) % 60)} r={12} fill="#D8A07A" opacity={0.7} />)}
      <DenBao x={860} y={760} s={1.1} />
    </g>
  );
};

/** Hàng bao đất khô xếp ngay ngắn, cái kẹp tóc đỏ đặt trên bao cuối, nắng sớm. */
const BaoKho: React.FC = () => (
  <g>
    <Bg c="#C8BC9A" light="#FFF0C8" lx={800} ly={300} />
    <rect y={0} width={W} height={760} fill="#B8CCD8" />
    <path d="M0 760 L1080 700 L1080 1920 L0 1920Z" fill="#A08A62" />
    {[[200, 1500, 1.6], [480, 1380, 1.4], [720, 1270, 1.2], [920, 1180, 1.0]].map(([x, y, s], i) => <BaoDat key={i} x={x} y={y} s={s} r={-6} dry />)}
    <KepToc x={940} y={1120} s={1.1} r={-8} />
  </g>
);

/** Ông Khiêm già ngồi trong điếm canh đê, nhìn ra sông; bát hương nhỏ trên bậc; nắng chiều (năm 1992). */
const KhiemGia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Bg c="#8A6A50" light="#FFD8A0" lx={800} ly={600} />
      <rect x={0} y={0} width={240} height={1920} fill="#9A6A54" stroke={LINE} strokeWidth={5} />
      <rect x={240} y={200} width={840} height={900} fill="#D8C8A0" />
      <path d="M240 900 L1080 860 L1080 1100 L240 1100Z" fill="#9AACA4" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${300 + ((f + i * 200) % 700)} ${940 + i * 40} q30 -6 60 0`} stroke="#E0E8E4" strokeWidth={4} fill="none" opacity={0.5} />)}
      <path d="M240 1100 L1080 1100 L1080 1920 L240 1920Z" fill="#8E8270" />
      <rect x={240} y={140} width={840} height={70} fill="#5A3A2A" stroke={LINE} strokeWidth={5} />
      <g transform="translate(160 1400)">
        <rect x={-60} y={-30} width={120} height={30} fill="#7A6A5A" stroke={LINE} strokeWidth={3} />
        <path d="M-30 -30 L30 -30 Q26 -6 0 -2 Q-26 -6 -30 -30Z" fill="#E8E2D6" stroke={LINE} strokeWidth={3} />
        {[-10, 0, 10].map((dx) => <line key={dx} x1={dx} y1={-32} x2={dx + 2} y2={-110} stroke="#9A3A22" strokeWidth={4} />)}
        <KepToc x={44} y={-36} s={0.4} r={6} />
      </g>
    </g>
  );
};

const CLOSEUP11_LIST: Record<string, [string, React.FC]> = {
  baoNguc: ["nhìn từ trên xuống: ông Khiêm nằm ngửa mắt trừng, bao đất ướt đè trên ngực", BaoNguc],
  moDiem: ["mõ gỗ trong điếm khóa cửa tự đung đưa, dùi mõ nằm dưới đất, vệt trăng", MoDiem],
  baoChan: ["gầm chạn bếp: bao đất ướt sũng, nước nhỏ thành vũng", BaoChan],
  dauChanBun: ["nền gạch: hai hàng vết chân bùn, một to một nhỏ", DauChanBun],
  kepRao: ["kẹp tóc nhựa đỏ mắc trên hàng rào tre, ngấn bùn nước lũ", KepRao],
  kepBatHuong: ["bát ăn cơm cắm ba nén hương, kẹp tóc đỏ đặt cạnh", KepBatHuong],
  kepBao: ["bao đất bục ở mép sông, cái kẹp tóc đỏ trong đất", KepBao],
  coTayTam: ["cổ tay trẻ con với năm vết bầm tím nhỏ như ngón tay", CoTayTam],
  coChan: ["cổ chân đàn ông với năm vết ngón tay trẻ con tím bầm", CoChan],
  baoVo: ["bao tải bục ra: bùn và một nắm tóc dài", BaoVo],
  deVo: ["đê vỡ nhìn từ phía đồng: nước lũ đổ ầm qua lỗ hổng, bao đất lăn, chớp, xóm dưới ngập", DeVo],
  machSui: ["mạch sủi chân đê, nước đục sủi tăm loang ra, đèn bão", MachSui],
  baoKho: ["hàng bao đất khô xếp ngay ngắn, kẹp tóc đỏ trên bao cuối, nắng sớm", BaoKho],
  khiemGia: ["trong điếm canh đê nhìn ra sông, bát hương nhỏ với kẹp tóc đỏ, nắng chiều", KhiemGia],
};
export const CLOSEUP11 = Object.keys(CLOSEUP11_LIST);
export const CLOSEUP11_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP11_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup11: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP11_LIST[item]?.[1];
  return C ? <C /> : null;
};
