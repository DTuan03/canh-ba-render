import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Đêm con tà ngồi giá Đức Ông" (13/12/2026). Một làng đất Trần, 2012 (dựng).
 * Đức Thánh Trần hiện HƯ ẢNH (khói hương dồn lại): vị tướng áo bào đỏ, mũ cánh chuồn, râu dài, gươm; uy nghi, không giận dữ, không nhập ai.
 * Con tà: thân đen gầy dài, tóc rối rủ, mắt đỏ, bò trên trần; bóng là kẻ cưỡi ngựa đen. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const DO = "#B8241E";
const DO_N = "#E85A3A";
const VANG = "#E8B830";

/* con dấu vuông (ấn): cạnh a, tâm (0,0) */
export const ConDau: React.FC<{ a?: number; c?: string; glow?: boolean }> = ({ a = 120, c = DO, glow }) => (
  <g>
    {glow && <rect x={-a * 0.9} y={-a * 0.9} width={a * 1.8} height={a * 1.8} rx={a * 0.2} fill={DO_N} opacity={0.25} />}
    <rect x={-a / 2} y={-a / 2} width={a} height={a} rx={a * 0.06} fill="none" stroke={c} strokeWidth={a * 0.08} />
    <path
      d={`M${-a * 0.3} ${-a * 0.3} L${a * 0.3} ${-a * 0.3} M0 ${-a * 0.3} L0 ${a * 0.32} M${-a * 0.3} ${-a * 0.05} L${a * 0.3} ${-a * 0.05} M${-a * 0.28} ${a * 0.18} L${-a * 0.08} ${a * 0.32} M${a * 0.28} ${a * 0.18} L${a * 0.08} ${a * 0.32} M${-a * 0.32} ${-a * 0.18} L${-a * 0.18} ${-a * 0.18} M${a * 0.18} ${-a * 0.18} L${a * 0.32} ${-a * 0.18}`}
      stroke={c}
      strokeWidth={a * 0.07}
      strokeLinecap="square"
    />
  </g>
);

/* ---------- ĐỨC THÁNH TRẦN (hư ảnh) ----------
 * (x, y) = gấu áo. s=1 cao ~1150px. pose: "dung" (gươm dựng trước ngực) · "chem" (gươm vung ngang). appear: hiện dần từ khói. ghost: độ trong. */
export const DucThanhTran: React.FC<{ x: number; y: number; s?: number; pose?: "dung" | "chem"; appear?: boolean; ghost?: number }> = ({
  x,
  y,
  s = 1,
  pose = "dung",
  appear = false,
  ghost = 0.9,
}) => {
  const f = useCurrentFrame();
  const a = (appear ? interpolate(f, [0, 60], [0, 1], { extrapolateRight: "clamp" }) : 1) * ghost;
  const sway = Math.sin(f / 26) * 6;
  const swing = pose === "chem" ? interpolate(f % 60, [0, 14, 60], [-60, 40, 40]) : 0;
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="dttGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFE8D8" stopOpacity={0.8} />
          <stop offset="45%" stopColor="#F08050" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#B83020" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="dttRobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D8402C" />
          <stop offset="85%" stopColor="#8A1A14" />
          <stop offset="100%" stopColor="#8A1A14" stopOpacity={0} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 580 * s} rx={560 * s} ry={800 * s} fill="url(#dttGlow)" />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {/* chân tan vào khói */}
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-180 + i * 90 + Math.sin(f / 20 + i) * 20} cy={-40 - (i % 2) * 30} rx={120} ry={46} fill="#D8C8C0" opacity={0.35} />)}
        {/* áo bào */}
        <path d={`M-170 -760 Q-260 -400 ${-280 + sway} -40 Q0 ${-10 + sway * 0.5} ${280 + sway} -40 Q260 -400 170 -760 Q0 -800 -170 -760Z`} fill="url(#dttRobe)" stroke={LINE} strokeWidth={5} />
        {/* bổ tử thêu (ô vuông ngực) và vân mây */}
        <rect x={-90} y={-560} width={180} height={150} fill="#C83020" stroke={VANG} strokeWidth={6} />
        <path d="M-60 -480 q30 -40 60 0 q30 40 60 0" stroke={VANG} strokeWidth={6} fill="none" />
        {[-170, -60, 60, 170].map((cx) => <path key={cx} d={`M${cx - 40 + sway * 0.6} -150 q20 -30 40 0 q20 30 40 0`} stroke={VANG} strokeWidth={5} fill="none" opacity={0.8} />)}
        {/* đai ngọc */}
        <path d="M-180 -640 Q0 -600 180 -640 L180 -606 Q0 -566 -180 -606Z" fill="#3A2A20" stroke={VANG} strokeWidth={4} />
        {[-140, -70, 0, 70, 140].map((cx) => <rect key={cx} x={cx - 14} y={-632 + Math.abs(cx) * 0.06} width={28} height={20} fill={VANG} />)}
        {/* vai, thân trên */}
        <path d="M-170 -640 Q-190 -830 -120 -910 Q0 -940 120 -910 Q190 -830 170 -640Z" fill="url(#dttRobe)" stroke={LINE} strokeWidth={5} />
        <path d="M-70 -920 Q0 -860 70 -920" stroke={VANG} strokeWidth={10} fill="none" />
        {/* tay trái chắp sau */}
        <path d="M-150 -880 Q-280 -720 -260 -520 L-180 -520 Q-180 -680 -120 -780Z" fill="url(#dttRobe)" stroke={LINE} strokeWidth={5} />
        {/* tay phải + gươm */}
        {pose === "dung" ? (
          <g>
            <path d="M150 -880 Q210 -760 80 -680 L40 -740 Q120 -790 110 -830Z" fill="url(#dttRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={60} cy={-700} rx={30} ry={26} fill="#E8C8A8" stroke={LINE} strokeWidth={4} />
            <g transform="translate(60 -700)">
              <rect x={-12} y={-40} width={24} height={90} fill="#3A2A20" stroke={LINE} strokeWidth={3} />
              <rect x={-50} y={-56} width={100} height={18} fill={VANG} stroke={LINE} strokeWidth={3} />
              <path d="M-14 -56 L-14 -560 L0 -600 L14 -560 L14 -56Z" fill="#E8EEF4" stroke={LINE} strokeWidth={4} />
              <line x1={0} y1={-70} x2={0} y2={-560} stroke="#A8B4C0" strokeWidth={3} />
            </g>
          </g>
        ) : (
          <g transform={`rotate(${swing} 150 -880)`}>
            <path d="M140 -890 Q320 -880 460 -800 L440 -730 Q300 -790 130 -780Z" fill="url(#dttRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={470} cy={-770} rx={30} ry={26} fill="#E8C8A8" stroke={LINE} strokeWidth={4} />
            <g transform="translate(480 -770) rotate(-70)">
              <rect x={-12} y={-30} width={24} height={80} fill="#3A2A20" />
              <path d="M-14 -40 L-14 -560 L0 -600 L14 -560 L14 -40Z" fill="#FFF0E0" stroke={LINE} strokeWidth={4} />
              <path d="M0 -40 L0 -600" stroke="#FF8040" strokeWidth={16} opacity={0.5} />
            </g>
          </g>
        )}
        {/* mặt: chính trực, mắt nghiêm, râu dài */}
        <rect x={-26} y={-960} width={52} height={50} fill="#E8C8A8" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-1020} rx={78} ry={92} fill="#EED2B4" stroke={LINE} strokeWidth={5} />
        <path d="M-56 -1046 L-14 -1036 M14 -1036 L56 -1046" stroke="#1A1418" strokeWidth={8} strokeLinecap="round" />
        <path d="M-46 -1012 q14 -6 28 0 M18 -1012 q14 -6 28 0" stroke={LINE} strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={-32} cy={-1010} r={5} fill="#1A1418" />
        <circle cx={32} cy={-1010} r={5} fill="#1A1418" />
        <path d="M0 -1000 q-8 22 4 28" stroke="#B88A6A" strokeWidth={3} fill="none" />
        <path d="M-40 -968 Q0 -984 40 -968" stroke="#1A1418" strokeWidth={8} fill="none" strokeLinecap="round" />
        {[-24, -8, 8, 24].map((d, i) => <path key={d} d={`M${d} -950 Q${d * 1.4 + Math.sin(f / 18 + i) * 6} -860 ${d * 0.8} -760`} stroke="#1A1418" strokeWidth={7} fill="none" strokeLinecap="round" />)}
        {/* mũ cánh chuồn */}
        <path d="M-80 -1060 Q-84 -1140 -40 -1150 L40 -1150 Q84 -1140 80 -1060Z" fill="#141016" stroke={LINE} strokeWidth={5} />
        <rect x={-60} y={-1190} width={120} height={50} rx={14} fill="#141016" stroke={LINE} strokeWidth={4} />
        <ellipse cx={-150} cy={-1110} rx={80} ry={22} fill="#141016" stroke={VANG} strokeWidth={3} transform={`rotate(-8 -150 -1110)`} />
        <ellipse cx={150} cy={-1110} rx={80} ry={22} fill="#141016" stroke={VANG} strokeWidth={3} transform={`rotate(8 150 -1110)`} />
        <circle cx={0} cy={-1100} r={12} fill={VANG} />
      </g>
    </g>
  );
};

/* ---------- CON TÀ ---------- (x, y) = tâm thân. mode: "tran" (bò ngược trên trần) · "lao" (lao chéo xuống) · "roi" (rơi nằm sàn) */
const ConTa: React.FC<{ x: number; y: number; s?: number; mode?: "tran" | "lao" | "roi"; khung?: boolean }> = ({ x, y, s = 1, mode = "tran", khung }) => {
  const f = useCurrentFrame();
  const jit = khung ? Math.sin(f * 1.7) * 6 : 0;
  const cr = mode === "tran" ? Math.sin(f / 6) * 14 : 0;
  const rot = mode === "tran" ? 180 : mode === "lao" ? 150 : 90;
  return (
    <g transform={`translate(${x + jit} ${y}) scale(${s}) rotate(${rot})`}>
      <ellipse cx={0} cy={0} rx={300} ry={160} fill="#FF2A10" opacity={0.06} />
      {/* thân gầy dài */}
      <path d="M-40 -260 Q-70 -60 -40 200 L40 200 Q70 -60 40 -260Z" fill="#08070A" stroke="#000" strokeWidth={5} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-30 ${-200 + i * 50} q30 -10 60 0`} stroke="#22202A" strokeWidth={4} fill="none" />)}
      {/* tứ chi như thạch sùng */}
      {[
        [-30, -180, -1, cr],
        [30, -180, 1, -cr],
        [-30, 160, -1, -cr],
        [30, 160, 1, cr],
      ].map(([sx, sy, side, c], i) => (
        <g key={i}>
          <path d={`M${sx} ${sy} Q${sx + side * 150} ${sy + c - 40} ${sx + side * 200} ${sy + c + (sy < 0 ? -110 : 110)}`} stroke="#08070A" strokeWidth={26} fill="none" strokeLinecap="round" />
          {[-14, 0, 14].map((d) => <path key={d} d={`M${sx + side * 200} ${sy + c + (sy < 0 ? -110 : 110)} l${side * 30 + d} ${sy < 0 ? -26 : 26}`} stroke="#3A3640" strokeWidth={8} strokeLinecap="round" />)}
        </g>
      ))}
      {/* đầu, tóc rủ */}
      <ellipse cx={0} cy={-320} rx={70} ry={86} fill="#0C0B10" stroke="#000" strokeWidth={5} />
      {Array.from({ length: 9 }).map((_, i) => {
        const dx = -60 + i * 15;
        return <path key={i} d={`M${dx} -380 Q${dx * 1.6 + Math.sin(f / 9 + i) * 12} -520 ${dx * 2.2} ${-640 - (i % 3) * 40}`} stroke="#050407" strokeWidth={10} fill="none" strokeLinecap="round" />;
      })}
      {[-28, 28].map((dx) => (
        <g key={dx}>
          <ellipse cx={dx} cy={-306} rx={16} ry={10} fill="#FF3A1A" />
          <circle cx={dx} cy={-306} r={42} fill="#FF3A1A" opacity={0.18 + 0.06 * Math.sin(f / 5)} />
        </g>
      ))}
      <path d="M-30 -262 Q0 -240 30 -262" stroke="#B8B0A0" strokeWidth={6} fill="none" />
    </g>
  );
};

/* bóng kẻ cưỡi ngựa đen (trên vách/cuối giường). (x, y) = chân ngựa. */
const BongNgua: React.FC<{ x: number; y: number; s?: number; op?: number; dut?: boolean }> = ({ x, y, s = 1, op = 0.85, dut }) => {
  const f = useCurrentFrame();
  const breathe = Math.sin(f / 14) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <g transform={dut ? `translate(-30 ${Math.min(80, f * 2)}) rotate(-6)` : undefined}>
        {/* ngựa */}
        <path d={`M-260 -300 Q-200 -380 -40 -380 Q120 -380 200 -420 L260 -540 Q300 -560 320 -520 L300 -440 Q290 -380 230 -330 L240 -300 Q220 -240 180 -250 L160 -300 Q60 -290 -120 -290 Q-200 -280 -230 -250 Z`} fill="#050407" />
        {[-200, -120, 120, 190].map((lx, i) => <path key={lx} d={`M${lx} -290 L${lx + (i % 2 ? 12 : -10)} ${-150 + breathe} L${lx + (i % 2 ? 4 : -2)} 0`} stroke="#050407" strokeWidth={22} strokeLinecap="round" fill="none" />)}
        <path d={`M-260 -300 Q-330 -240 -320 -120 Q-300 -180 -250 -260`} fill="#050407" />
      </g>
      {/* người cưỡi, cúi xuống */}
      <g transform={dut ? `translate(20 ${-Math.min(60, f * 1.5)}) rotate(8)` : undefined}>
        <path d={`M-60 -380 Q-80 -520 0 -600 Q60 -640 110 -600 Q140 -540 80 -500 Q40 -440 40 -380Z`} fill="#050407" />
        <circle cx={140 + breathe} cy={-560} r={46} fill="#050407" />
        <path d="M40 -520 Q120 -460 160 -400" stroke="#050407" strokeWidth={24} strokeLinecap="round" fill="none" />
      </g>
      {dut && <path d={`M-340 -380 L360 -420`} stroke="#FF8040" strokeWidth={14} opacity={Math.max(0, 1 - f / 40)} />}
    </g>
  );
};

/* ---------- ĐIỆN BÀ LỤA (trong) ----------
 * Ban thờ giữa sau (y 700–1240), cờ Lục bộ đỏ trên ban thờ, vách trái trống (bóng), trần dầm (y 0–420), chiếu dưới.
 * Bà đồng ngồi giữa: sit x≈0.5 y≈1500 size 500 · cung văn cuối điện: sit x≈0.86 y≈1760 size 520 · sản phụ quỳ trái: kneel x≈0.18 y≈1800 size 540 · người quỳ: kneel x≈0.3/0.7 y≈1840 back.
 * variants: sang (đèn led nhấp nháy, sáng) · toi (chỉ nến) · khoi (khói hương dày) · coRoi (cờ rơi trùm bát hương) · nuoc (bát vỡ, vũng nước trên chiếu) · bong (bóng cưỡi ngựa đen trên vách trái)
 * · bongDut (bóng bị chém đứt) · ta (tà bò trên trần) · taLao (tà lao xuống, khựng giữa không trung) · taRoi (tà rơi sàn) · thanh (hư ảnh Đức Thánh Trần sau ban thờ) · thanhChem (Ngài vung gươm)
 * · hien (Ngài hiện dần) · chem (vệt lửa đỏ chém qua điện) · xich (xích đỏ quấn tà, lửa) · tro (tro đen bay ra cửa) · an (ánh đỏ của ấn ở tay cung văn, góc phải) · ngoai (ngoài điện ban đêm, cửa đóng) */
export const DienLua: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("ngoai"))
    return (
      <g>
        <rect width={W} height={H} fill="#0E1022" />
        <circle cx={820} cy={240} r={70} fill="#F4ECD0" opacity={0.85} />
        <rect x={140} y={760} width={800} height={600} fill="#3A2A24" stroke={LINE} strokeWidth={6} />
        <path d="M60 780 Q100 760 140 680 L940 680 Q980 760 1020 780 L1000 820 L80 820Z" fill="#2A1A18" stroke={LINE} strokeWidth={6} />
        <rect x={380} y={940} width={320} height={420} fill="#1A100C" stroke={LINE} strokeWidth={5} />
        <line x1={540} y1={940} x2={540} y2={1360} stroke="#000" strokeWidth={6} />
        <path d="M470 1150 L610 1150" stroke="#8A8A90" strokeWidth={8} />
        <rect x={200} y={900} width={120} height={60} fill={DO} opacity={0.7} />
        <rect x={0} y={1360} width={W} height={560} fill="#1E1A18" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${880 + i * 40} 700 l0 -200 l${60 + Math.sin(f / 10 + i) * 6} 20 l-60 24`} fill={DO} stroke={LINE} strokeWidth={2} opacity={0.8} />)}
        <rect width={W} height={H} fill="#06081A" opacity={0.15} />
      </g>
    );
  const toi = has("toi") || !has("sang");
  const sang = has("sang");
  return (
    <g>
      <rect width={W} height={H} fill={toi ? "#160C0A" : "#4A2A1E"} />
      {/* trần, dầm */}
      <rect x={0} y={0} width={W} height={420} fill={toi ? "#0E0806" : "#3A2016"} />
      {[60, 180, 300].map((y) => <rect key={y} x={0} y={y} width={W} height={26} fill={toi ? "#1E120C" : "#5A3420"} />)}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={140 + i * 260} y={0} width={30} height={420} fill={toi ? "#1A100A" : "#4A2C1A"} />)}
      {/* vách trái phẳng (chỗ bóng) */}
      <rect x={0} y={420} width={300} height={900} fill={toi ? "#2A1C16" : "#8A6A50"} />
      {/* ban thờ */}
      <g>
        <rect x={300} y={520} width={480} height={720} fill={toi ? "#3A120E" : "#8A2018"} stroke={LINE} strokeWidth={5} />
        <path d="M290 520 Q540 440 790 520" fill={toi ? "#5A3A10" : VANG} stroke={LINE} strokeWidth={5} />
        {/* khám, tượng mờ */}
        <rect x={420} y={600} width={240} height={300} fill={toi ? "#1A0806" : "#5A1410"} stroke={VANG} strokeWidth={5} />
        <path d="M500 900 Q490 760 540 720 Q590 760 580 900Z" fill={toi ? "#4A3010" : "#C89030"} opacity={0.8} />
        <circle cx={540} cy={700} r={30} fill={toi ? "#4A3010" : "#C89030"} opacity={0.8} />
        {/* bàn thờ dưới, bát hương, nến */}
        <rect x={330} y={980} width={420} height={60} fill={toi ? "#4A2A10" : "#B88A30"} stroke={LINE} strokeWidth={4} />
        <path d="M500 980 L490 940 L590 940 L580 980Z" fill="#8A6A3A" stroke={LINE} strokeWidth={3} />
        {[380, 700].map((cx) => (
          <g key={cx}>
            <rect x={cx - 10} y={900} width={20} height={80} fill="#E8D8C0" />
            <path d={`M${cx} 900 Q${cx - 10} 880 ${cx} ${860 - Math.sin(f / 3 + cx) * 6} Q${cx + 10} 880 ${cx} 900Z`} fill="#FFA040" />
            <Glow x={cx} y={880} r={toi ? 260 : 150} k={toi ? 0.7 : 0.4} />
          </g>
        ))}
        {/* cờ Lục bộ */}
        {!has("coRoi") ? (
          <g transform="translate(720 960)">
            <line x1={0} y1={0} x2={0} y2={-300} stroke="#5A3A20" strokeWidth={6} />
            <path d={`M0 -300 L${-120 + Math.sin(f / 12) * 6} -270 L0 -220Z`} fill={DO} stroke={LINE} strokeWidth={3} />
            <path d="M-50 -270 l20 0 M-40 -280 l0 24" stroke={VANG} strokeWidth={4} />
          </g>
        ) : (
          <g>
            <line x1={690} y1={980} x2={800} y2={1000} stroke="#5A3A20" strokeWidth={6} />
            <path d="M480 990 Q540 940 600 990 L620 1040 L470 1040Z" fill={DO} stroke={LINE} strokeWidth={3} />
          </g>
        )}
      </g>
      {/* vách phải cửa */}
      <rect x={780} y={420} width={300} height={900} fill={toi ? "#241814" : "#7A5A44"} />
      <rect x={880} y={620} width={160} height={620} fill={has("tro") ? "#2A2E44" : "#0C0806"} stroke={LINE} strokeWidth={4} />
      {/* đèn led */}
      {sang &&
        Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx={310 + i * 31} cy={515 - Math.sin((i / 15) * Math.PI) * 70} r={7} fill={["#FF4040", "#40FF60", "#4080FF", "#FFE040"][(i + Math.floor(f / 6)) % 4]} />
        ))}
      {/* sàn, chiếu */}
      <rect x={0} y={1240} width={W} height={680} fill={toi ? "#1E1410" : "#6A4A32"} />
      <path d="M120 1300 L960 1300 L1040 1900 L40 1900Z" fill={toi ? "#5A4A2A" : "#C8B070"} opacity={toi ? 0.6 : 1} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={120 + i * 105} y1={1300} x2={40 + i * 125} y2={1900} stroke="#8A7A40" strokeWidth={3} opacity={0.6} />)}
      {/* khói */}
      {(has("khoi") || has("thanh") || has("thanhChem")) &&
        [0, 1, 2, 3].map((i) => <path key={i} d={`M${540 + (i - 1.5) * 40} 940 Q${520 + Math.sin(f / 20 + i) * 60} 700 ${540 + (i - 1.5) * 80} 420`} stroke="#D8D0C8" strokeWidth={18} fill="none" opacity={0.18} />)}
      {/* bóng ngựa đen trên vách */}
      {(has("bong") || has("bongDut")) && <BongNgua x={150} y={1240} s={0.48} dut={has("bongDut")} />}
      {/* Đức Thánh Trần sau ban thờ */}
      {(has("thanh") || has("thanhChem")) && (
        <g>
          <DucThanhTran x={540} y={1080} s={0.74} pose={has("thanhChem") ? "chem" : "dung"} appear={has("hien")} />
          {/* bàn thờ dưới che chân */}
          <rect x={330} y={980} width={420} height={60} fill={toi ? "#4A2A10" : "#B88A30"} stroke={LINE} strokeWidth={4} />
        </g>
      )}
      {has("chem") && <path d={`M40 ${760 - f * 0} Q540 700 1040 640`} stroke="#FF8040" strokeWidth={30} opacity={Math.max(0.2, 1 - f / 50)} strokeLinecap="round" fill="none" />}
      {/* tà */}
      {has("ta") && <ConTa x={560 + Math.sin(f / 30) * 120} y={300} s={0.6} mode="tran" />}
      {has("taLao") && <ConTa x={400} y={880} s={0.62} mode="lao" khung />}
      {has("taRoi") && <ConTa x={560} y={1360} s={0.5} mode="roi" />}
      {has("xich") && (
        <g>
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={560} cy={1330 + i * 12} rx={170 - i * 10} ry={40} fill="none" stroke={DO} strokeWidth={14} strokeDasharray="24 10" />)}
          {Array.from({ length: 8 }).map((_, i) => (
            <path key={i} d={`M${440 + i * 34} 1360 Q${430 + i * 34 + Math.sin(f / 3 + i) * 10} ${1260 - (i % 3) * 30} ${444 + i * 34} ${1180 - Math.abs(Math.sin(f / 4 + i)) * 60}`} stroke={i % 2 ? "#FF8030" : "#FFC040"} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.85} />
          ))}
          <Glow x={560} y={1300} r={420} k={0.8} />
        </g>
      )}
      {has("tro") &&
        Array.from({ length: 22 }).map((_, i) => {
          const t = ((f * 1.4 + i * 23) % 120) / 120;
          return <circle key={i} cx={560 + t * 420 + Math.sin(i) * 40} cy={1300 - t * 380 + Math.sin(f / 6 + i) * 20} r={6 + (i % 3) * 3} fill="#1A1614" opacity={1 - t} />;
        })}
      {has("an") && <Glow x={930} y={1300} r={320} k={0.9} />}
      {toi && <rect width={W} height={H} fill="#000" opacity={0.18} />}
    </g>
  );
};

/* ---------- BUỒNG VỢ CHỒNG DUYÊN (đêm): giường trái, cửa sổ, nôi tre phải, cửa ra ngoài phải.
 * Nằm/ngồi giường: sit x≈0.32 y≈1560 size 520 · đứng y≈1780 size 600. variants: day · ngua (bóng cưỡi ngựa đen cuối giường) · noi (nôi tự đung đưa nghiêng về cửa) · dau (tờ dấu đỏ treo đầu giường) */
export const BuongDuyen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const noi = has("noi") ? Math.sin(f / 9) * 9 + 6 : 0;
  return (
    <g>
      <rect width={W} height={H} fill={day ? "#D8CCB4" : "#1A1820"} />
      {/* cửa sổ */}
      <rect x={140} y={420} width={260} height={320} fill={day ? "#C8E0EC" : "#2A3450"} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={160 + i * 55} y1={420} x2={160 + i * 55} y2={740} stroke="#3A3030" strokeWidth={6} />)}
      {!day && <circle cx={330} cy={520} r={34} fill="#F4ECD0" opacity={0.7} />}
      {/* cửa ra ngoài phải */}
      <rect x={840} y={560} width={200} height={760} fill={day ? "#7A5A40" : "#0A0808"} stroke={LINE} strokeWidth={5} />
      {/* sàn */}
      <rect x={0} y={1320} width={W} height={600} fill={day ? "#A88A6A" : "#24201E"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1360 + i * 100} x2={W} y2={1360 + i * 100} stroke="#000" strokeWidth={2} opacity={0.2} />)}
      {/* giường */}
      <rect x={60} y={1180} width={560} height={60} fill="#5A3A24" stroke={LINE} strokeWidth={5} />
      <rect x={60} y={1120} width={560} height={70} fill={day ? "#E8D8E8" : "#5A4A5A"} stroke={LINE} strokeWidth={4} />
      <rect x={50} y={900} width={30} height={420} fill="#5A3A24" stroke={LINE} strokeWidth={3} />
      <rect x={600} y={1000} width={30} height={320} fill="#5A3A24" stroke={LINE} strokeWidth={3} />
      {has("dau") && (
        <g transform="translate(130 960)">
          <rect x={-60} y={-70} width={120} height={140} fill="#F4E8D0" stroke={LINE} strokeWidth={3} />
          <ConDau a={80} />
        </g>
      )}
      {/* nôi tre */}
      <g transform={`translate(760 1240) rotate(${noi} 0 -280)`}>
        <line x1={0} y1={-280} x2={0} y2={-120} stroke="#8A7A50" strokeWidth={5} />
        <path d="M-120 -120 Q0 -40 120 -120 L100 -40 Q0 0 -100 -40Z" fill="#C8A868" stroke={LINE} strokeWidth={4} />
        {[-80, -40, 0, 40, 80].map((x) => <line key={x} x1={x} y1={-110} x2={x * 0.85} y2={-30} stroke="#8A6A38" strokeWidth={3} />)}
      </g>
      <line x1={760} y1={960} x2={760} y2={0} stroke="#3A3030" strokeWidth={4} />
      {has("ngua") && <BongNgua x={560} y={1500} s={0.62} op={0.9} />}
      {!day && <rect width={W} height={H} fill="#06081A" opacity={0.2} />}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

const TayChi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#120806" />
      <Glow x={200} y={400} r={500} k={0.5} />
      {/* bụng bầu áo hoa bên phải */}
      <ellipse cx={860} cy={1240} rx={360} ry={460} fill="#C8A0B0" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={700 + (i % 3) * 140} cy={1000 + i * 110} r={18} fill="#E8D0D8" />)}
      {/* khăn đỏ, hai đốm đỏ */}
      <path d="M-40 0 L520 0 Q560 400 480 760 L-40 820Z" fill="#8A1A14" stroke={LINE} strokeWidth={6} />
      {[200, 320].map((x) => <circle key={x} cx={x} cy={560} r={14} fill="#FF3A1A" opacity={0.6 + 0.4 * Math.sin(f / 5)} />)}
      {/* cánh tay chỉ, móng đen */}
      <path d={`M100 1300 Q300 ${1200 + Math.sin(f / 15) * 10} 520 1180`} stroke="#D8B090" strokeWidth={90} fill="none" strokeLinecap="round" />
      <path d={`M520 1180 l90 -20`} stroke="#D8B090" strokeWidth={34} strokeLinecap="round" />
      <path d="M606 1160 l24 -6" stroke="#0A0808" strokeWidth={26} strokeLinecap="round" />
      <path d="M100 1300 Q300 1200 520 1180" stroke="#8A1A14" strokeWidth={30} fill="none" opacity={0.4} />
    </g>
  );
};

const VetMong: React.FC = () => (
  <g>
    <NenCan c="#B8A080" />
    {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={i * 360} x2={W} y2={i * 360} stroke="#7A6448" strokeWidth={6} />)}
    {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={i * 360} y1={0} x2={i * 360} y2={H} stroke="#7A6448" strokeWidth={6} />)}
    {[
      [300, 600, -10],
      [640, 860, 8],
      [380, 1200, -6],
      [720, 1480, 12],
    ].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <path d="M-90 60 Q-110 -80 0 -100 Q110 -80 90 60 L50 60 Q60 -40 0 -50 Q-60 -40 -50 60Z" fill="#3A2A1A" opacity={0.9} />
        <ellipse cx={0} cy={10} rx={30} ry={14} fill="#4A3A26" opacity={0.6} />
        {[0, 1, 2].map((k) => <circle key={k} cx={-60 + k * 60} cy={90} r={8} fill="#3A2A1A" opacity={0.6} />)}
      </g>
    ))}
    <rect width={W} height={H} fill="#1A1020" opacity={0.25} />
  </g>
);

const AnDo: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [5, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#100604" />
      <Glow x={540} y={760} r={700} k={0.3 + 0.7 * k} />
      {/* tay áo đỏ giơ ấn */}
      <path d="M380 1920 Q420 1400 470 1100 L620 1100 Q660 1400 720 1920Z" fill="#B8241E" stroke={LINE} strokeWidth={6} />
      <ellipse cx={545} cy={1090} rx={110} ry={70} fill="#C89A74" stroke={LINE} strokeWidth={5} />
      {/* ấn gỗ: chuôi + mặt */}
      <rect x={500} y={880} width={90} height={190} fill="#5A3A20" stroke={LINE} strokeWidth={5} />
      <rect x={380} y={560} width={330} height={330} rx={14} fill="#4A2A14" stroke={LINE} strokeWidth={6} />
      <g transform="translate(545 725)">
        <rect x={-150} y={-150} width={300} height={300} fill={`rgba(255,${80 + 80 * k},40,${0.25 + 0.6 * k})`} />
        <ConDau a={250} c={k > 0.5 ? "#FFF0C0" : "#FF8040"} />
      </g>
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={420 + (i * 71) % 260} cy={560 - ((f * 5 + i * 60) % 500)} r={6} fill="#FFC060" opacity={0.7 * k} />)}
    </g>
  );
};

const DauNguc: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [10, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <g>
      <NenCan c="#2A2026" />
      <Glow x={540} y={1100} r={500} k={0.25} />
      {/* đầu em bé ngủ (trên), ngực trần (giữa), tã quấn hai bên */}
      <ellipse cx={540} cy={300} rx={250} ry={230} fill="#F4D0BC" stroke={LINE} strokeWidth={6} />
      <path d="M440 300 q30 18 60 0 M580 300 q30 18 60 0" stroke={LINE} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={540} cy={390} rx={24} ry={14} fill="#D88A8A" />
      <ellipse cx={430} cy={350} rx={30} ry={16} fill="#F0A8A8" opacity={0.6} />
      <ellipse cx={650} cy={350} rx={30} ry={16} fill="#F0A8A8" opacity={0.6} />
      <path d="M180 1920 Q120 900 300 560 Q540 480 780 560 Q960 900 900 1920Z" fill="#F2C8B0" stroke={LINE} strokeWidth={6} />
      <path d="M0 1920 L0 700 Q120 640 300 600 Q200 1100 260 1920Z" fill="#E8E0F0" stroke={LINE} strokeWidth={5} />
      <path d="M1080 1920 L1080 700 Q960 640 780 600 Q880 1100 820 1920Z" fill="#E8E0F0" stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={100 + (i % 2) * 60} cy={900 + i * 220} r={16} fill="#C8B8E0" />)}
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={960 + (i % 2) * 50} cy={860 + i * 230} r={16} fill="#C8B8E0" />)}
      <g transform="translate(540 1080)" opacity={k}>
        <rect x={-160} y={-160} width={320} height={320} fill="#FF6040" opacity={0.08} />
        <ConDau a={250} c="#C82A20" />
      </g>
    </g>
  );
};

const ThanhTranGan: React.FC = () => (
  <g>
    <NenCan c="#140806" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + i * 220} 1920 Q${150 + i * 220} 1200 ${260 + i * 200} 400`} stroke="#D8D0C8" strokeWidth={40} fill="none" opacity={0.1} />)}
    <DucThanhTran x={540} y={2520} s={2.0} pose="dung" ghost={0.95} />
  </g>
);

const CLOSEUP_TT_LIST: Record<string, [string, React.FC]> = {
  tayChi: ["tay bà đồng móng đen chỉ vào bụng bầu; dưới khăn đỏ hai đốm mắt đỏ", TayChi],
  vetMong: ["nền gạch dưới chân giường, vết bùn hình móng ngựa", VetMong],
  anDo: ["ấn gỗ giơ cao, mặt ấn rực đỏ như than, nét chữ sáng lòa", AnDo],
  dauNguc: ["ngực đứa bé, vết đỏ hình con dấu vuông hiện dần", DauNguc],
  thanhTranGan: ["cận hư ảnh Đức Thánh Trần: mũ cánh chuồn, râu dài, gươm dựng trước ngực", ThanhTranGan],
};
export const CLOSEUP_TT = Object.keys(CLOSEUP_TT_LIST);
export const CLOSEUP_TT_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_TT_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupTT: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_TT_LIST[item]?.[1];
  return C ? <C /> : null;
};
