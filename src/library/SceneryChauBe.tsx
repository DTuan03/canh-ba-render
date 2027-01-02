import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Gốc ngải trên núi Bắc Lệ" (13/12/2026). Chợ biên Lạng Sơn 2002, bản, núi đá (dựng).
 * Chầu Bé vẽ theo 2B-2: cô gái Nùng trẻ, lanh lợi; quả áo lam, khăn xanh lục vấn đầu, đai xanh, kiềng bạc, túi trầu, môi đỏ trầu,
 * hào quang xanh lá; dao quắm (văn chầu: "áo tứ thân khăn lục đội đầu", "quả áo lam, khăn lục vấn đầu, đai xanh kiềng bạc"; luatduonggia.vn, luatminhkhue.vn).
 * Ma ngải: người đàn bà kết bằng rễ cây, mặt là củ ngải đỏ thẫm nứt, tóc dây leo. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const LAM = "#2E5C9A";
const LAM_D = "#1E3E70";
const LUC = "#3E9A5A";
const LUC_N = "#9AE0A8";
const BAC = "#D8DCE4";
const RE = "#6A4A2E";
const CU = "#8A1E22";

/* ---------- CHẦU BÉ BẮC LỆ ----------
 * (x, y) = gấu áo. s=1 cao ~1120px. pose: "dung" (tay cầm túi trầu) · "nho" (nghiêng đầu nhổ trầu) · "dao" (giơ dao quắm) · "chi" (tay chỉ lên trời) · "om" (bế con bé)
 * appear: hiện dần từ sương. */
export const ChauBe: React.FC<{ x: number; y: number; s?: number; flip?: boolean; pose?: "dung" | "nho" | "dao" | "chi" | "om"; appear?: boolean }> = ({
  x,
  y,
  s = 1,
  flip = false,
  pose = "dung",
  appear = false,
}) => {
  const f = useCurrentFrame();
  const a = appear ? interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" }) : 1;
  const sway = Math.sin(f / 22) * 8;
  const breathe = 1 + Math.sin(f / 28) * 0.025;
  const chew = pose === "dung" || pose === "nho" ? Math.abs(Math.sin(f / 5)) * 4 : 0;
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="cbGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#F0FFF4" stopOpacity={0.9} />
          <stop offset="40%" stopColor="#9AE0A8" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#3E9A5A" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="cbRobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A7CC0" />
          <stop offset="100%" stopColor={LAM_D} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 560 * s} rx={500 * s * breathe} ry={760 * s * breathe} fill="url(#cbGlow)" />
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
        <circle cx={0} cy={-990} r={180} fill="#F0FFF4" opacity={0.25} />
        <circle cx={0} cy={-990} r={180} fill="none" stroke={LUC} strokeWidth={6} opacity={0.9} />
        {/* lá rừng bay quanh */}
        {Array.from({ length: 8 }).map((_, i) => {
          const t = (f * 0.011 + i / 8) * Math.PI * 2;
          const cx = Math.cos(t) * 330;
          const cy = -560 + Math.sin(t * 1.3) * 420;
          return <ellipse key={i} cx={cx} cy={cy} rx={16} ry={7} fill={i % 2 ? LUC : LUC_N} opacity={0.85} transform={`rotate(${f * 2 + i * 45} ${cx} ${cy})`} />;
        })}
        {/* váy chàm dài, viền thêu */}
        <path d={`M-140 -640 Q-200 -330 ${-230 + sway} 0 Q0 ${24 + sway * 0.5} ${230 + sway} 0 Q200 -330 140 -640Z`} fill="#1E2A44" stroke={LINE} strokeWidth={5} />
        <path d={`M${-226 + sway} -30 Q0 ${-6 + sway * 0.5} ${226 + sway} -30`} stroke={LUC} strokeWidth={14} fill="none" />
        <path d={`M${-220 + sway} -60 Q0 ${-36 + sway * 0.5} ${220 + sway} -60`} stroke="#E8C060" strokeWidth={5} fill="none" strokeDasharray="14 10" />
        {/* quả áo lam (vạt dài) */}
        <path d={`M-140 -880 Q-170 -600 ${-170 + sway * 0.6} -330 L${170 + sway * 0.6} -330 Q170 -600 140 -880 Q0 -910 -140 -880Z`} fill="url(#cbRobe)" stroke={LINE} strokeWidth={5} />
        {/* hàng cúc bạc chéo kiểu Nùng */}
        <path d="M-30 -880 Q60 -760 70 -620" stroke={LAM_D} strokeWidth={6} fill="none" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-20 + i * 22} cy={-860 + i * 54} r={7} fill={BAC} stroke={LINE} strokeWidth={2} />)}
        {/* đai xanh */}
        <rect x={-150} y={-640} width={300} height={36} rx={10} fill={LUC} stroke={LINE} strokeWidth={4} />
        <path d={`M-60 -606 q-10 110 ${-14 + sway * 0.4} 220 M-30 -606 q-6 96 ${4 + sway * 0.4} 190`} stroke={LUC} strokeWidth={16} fill="none" strokeLinecap="round" />
        {/* túi trầu thêu bên hông */}
        <g transform={`translate(${120 + sway * 0.3} -560)`}>
          <line x1={-60} y1={-80} x2={0} y2={-10} stroke="#C83A30" strokeWidth={5} />
          <path d="M-40 -10 L40 -10 L34 80 Q0 96 -34 80Z" fill="#C83A30" stroke={LINE} strokeWidth={4} />
          <path d="M-26 20 l52 0 M-26 44 l52 0" stroke="#E8C060" strokeWidth={4} />
          {[-20, 0, 20].map((dx) => <line key={dx} x1={dx} y1={86} x2={dx} y2={120} stroke="#E8C060" strokeWidth={4} />)}
        </g>
        {/* kiềng bạc */}
        <path d="M-74 -890 Q0 -830 74 -890" stroke={BAC} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M-74 -890 Q0 -830 74 -890" stroke={LINE} strokeWidth={2} fill="none" />
        {/* tay trái */}
        {pose === "om" ? (
          <g>
            <path d="M-120 -860 Q-200 -720 -60 -640 L-20 -690 Q-120 -740 -90 -790Z" fill="url(#cbRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={-30} cy={-660} rx={24} ry={22} fill="#EED2BC" stroke={LINE} strokeWidth={4} />
          </g>
        ) : (
          <g>
            <path d="M-120 -860 Q-230 -700 -210 -520 L-140 -520 Q-150 -660 -100 -760Z" fill="url(#cbRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={-176} cy={-500} rx={26} ry={24} fill="#EED2BC" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {/* tay phải theo dáng */}
        {(pose === "dung" || pose === "nho") && (
          <g>
            <path d="M120 -860 Q220 -740 170 -640 L110 -660 Q140 -740 100 -790Z" fill="url(#cbRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={140} cy={-640} rx={24} ry={22} fill="#EED2BC" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {pose === "dao" && (
          <g>
            <path d="M110 -880 Q240 -980 300 -1080 L240 -1110 Q180 -1000 100 -800Z" fill="url(#cbRobe)" stroke={LINE} strokeWidth={5} />
            <g transform={`translate(270 -1110) rotate(${-20 + Math.sin(f / 5) * 22})`}>
              <rect x={-12} y={-10} width={24} height={110} rx={6} fill="#5A3A20" stroke={LINE} strokeWidth={3} />
              <path d="M-14 -10 L-18 -220 Q60 -300 110 -230 Q60 -250 20 -200 L14 -10Z" fill="#C8D0D8" stroke={LINE} strokeWidth={4} />
              <path d="M-10 -40 L-12 -200" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />
            </g>
            <ellipse cx={270} cy={-1100} rx={24} ry={22} fill="#EED2BC" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {pose === "chi" && (
          <g>
            <path d="M110 -880 Q170 -1060 190 -1200 L130 -1210 Q120 -1060 90 -800Z" fill="url(#cbRobe)" stroke={LINE} strokeWidth={5} />
            <ellipse cx={162} cy={-1220} rx={22} ry={24} fill="#EED2BC" stroke={LINE} strokeWidth={4} />
            <path d="M166 -1240 l6 -50" stroke="#EED2BC" strokeWidth={14} strokeLinecap="round" />
          </g>
        )}
        {pose === "om" && (
          <g>
            <path d="M120 -860 Q220 -740 120 -640 L70 -690 Q140 -740 100 -790Z" fill="url(#cbRobe)" stroke={LINE} strokeWidth={5} />
            {/* con bé nằm trên tay */}
            <g transform="translate(40 -720) rotate(-8)">
              <rect x={-150} y={-40} width={300} height={90} rx={40} fill="#E8E0F0" stroke={LINE} strokeWidth={4} />
              <circle cx={-170} cy={-10} r={56} fill="#F4D4BC" stroke={LINE} strokeWidth={4} />
              <path d="M-226 -20 Q-200 -80 -130 -50 Q-170 -60 -200 -10Z" fill="#1A1418" />
              <path d="M-186 -6 q10 8 20 0" stroke={LINE} strokeWidth={3} fill="none" />
            </g>
            <ellipse cx={90} cy={-660} rx={24} ry={22} fill="#EED2BC" stroke={LINE} strokeWidth={4} />
          </g>
        )}
        {/* cổ, mặt: trẻ, lanh lợi, mắt sáng, môi đỏ trầu */}
        <rect x={-22} y={-940} width={44} height={50} fill="#EED2BC" stroke={LINE} strokeWidth={4} />
        <g transform={pose === "nho" ? "rotate(-10 0 -1000)" : undefined}>
          <ellipse cx={0} cy={-1000} rx={70} ry={84} fill="#F4DCC8" stroke={LINE} strokeWidth={5} />
          <ellipse cx={-30} cy={-994} rx={9} ry={11} fill="#1F1A24" />
          <ellipse cx={30} cy={-994} rx={9} ry={11} fill="#1F1A24" />
          <circle cx={-27} cy={-998} r={3} fill="#FFFFFF" />
          <circle cx={33} cy={-998} r={3} fill="#FFFFFF" />
          <path d="M-50 -1022 q20 -10 38 -4 M12 -1026 q20 -6 38 4" stroke="#2A2020" strokeWidth={4} fill="none" strokeLinecap="round" />
          <ellipse cx={-42} cy={-966} rx={14} ry={8} fill="#F09090" opacity={0.5} />
          <ellipse cx={42} cy={-966} rx={14} ry={8} fill="#F09090" opacity={0.5} />
          {pose === "nho" ? (
            <ellipse cx={0} cy={-950} rx={16} ry={10} fill="#B01A20" stroke={LINE} strokeWidth={3} />
          ) : (
            <path d={`M-20 ${-952 + chew * 0.3} q20 ${12 + chew} 40 0`} stroke="#8A1018" strokeWidth={5} fill="#C8242A" strokeLinecap="round" />
          )}
          {/* khuyên bạc */}
          <circle cx={-72} cy={-968} r={10} fill="none" stroke={BAC} strokeWidth={4} />
          <circle cx={72} cy={-968} r={10} fill="none" stroke={BAC} strokeWidth={4} />
          {/* tóc + khăn xanh lục vấn đầu */}
          <path d="M-74 -1010 Q-80 -1070 0 -1080 Q80 -1070 74 -1010 Q40 -1050 0 -1046 Q-40 -1050 -74 -1010Z" fill="#1A1418" />
          <ellipse cx={0} cy={-1086} rx={100} ry={44} fill={LUC} stroke={LINE} strokeWidth={5} />
          {[0, 1, 2].map((i) => <path key={i} d={`M-94 ${-1098 + i * 12} Q0 ${-1128 + i * 14} 94 ${-1098 + i * 12}`} stroke="#2A7040" strokeWidth={4} fill="none" />)}
          <path d="M80 -1080 q50 20 60 80 q-30 -30 -60 -40Z" fill={LUC} stroke={LINE} strokeWidth={3} />
        </g>
      </g>
    </g>
  );
};

/* ---------- MA NGẢI ----------
 * (x, y) = chân. s=1 cao ~1100. tay: "om" (vươn ra trước ôm) · "quat" (vung tay rễ). bi: 0..1 bị cuốn (xoắn, mờ). chay: rễ dưới chân cháy khói. */
export const MaNgai: React.FC<{ x: number; y: number; s?: number; flip?: boolean; tay?: "om" | "quat"; bi?: number; chay?: boolean; op?: number }> = ({
  x,
  y,
  s = 1,
  flip = false,
  tay = "om",
  bi = 0,
  chay,
  op = 1,
}) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 8) * 12;
  return (
    <g opacity={op * (1 - bi * 0.5)} transform={`translate(${x} ${y}) rotate(${bi * 200}) scale(${s * (flip ? -1 : 1) * (1 - bi * 0.6)} ${s * (1 - bi * 0.6)})`}>
      <ellipse cx={0} cy={-540} rx={420} ry={600} fill="#3A0A10" opacity={0.18} />
      {/* thân bện bằng rễ */}
      {Array.from({ length: 9 }).map((_, i) => {
        const dx = -120 + i * 30;
        return <path key={i} d={`M${dx * 1.6} 0 Q${dx * 0.6 + Math.sin(f / 14 + i) * 16} -320 ${dx * 0.9} -760`} stroke={i % 2 ? RE : "#4A3020"} strokeWidth={30} fill="none" strokeLinecap="round" />;
      })}
      {/* rễ chân tỏa ra đất */}
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M${-60 + i * 20} 0 Q${-260 + i * 90} 30 ${-380 + i * 130} ${60 + (i % 2) * 30}`} stroke={RE} strokeWidth={12} fill="none" strokeLinecap="round" />
      ))}
      {chay &&
        [0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${-200 + i * 130} 40 Q${-220 + i * 130 + Math.sin(f / 4 + i) * 20} -80 ${-190 + i * 130} ${-180 - (f % 20) * 3}`} stroke="#3A3434" strokeWidth={26} fill="none" opacity={0.45} strokeLinecap="round" />
        ))}
      {/* tay rễ */}
      {tay === "om" ? (
        <g>
          <path d={`M-100 -700 Q-320 ${-640 + w} -420 ${-480 + w}`} stroke={RE} strokeWidth={34} fill="none" strokeLinecap="round" />
          <path d={`M100 -700 Q-80 ${-560 - w} -300 ${-420 - w}`} stroke={RE} strokeWidth={34} fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M-420 ${-480 + w} q${-30 + i * 20} ${40 + i * 10} ${-20 + i * 30} 90`} stroke={RE} strokeWidth={9} fill="none" strokeLinecap="round" />)}
        </g>
      ) : (
        <g>
          <path d={`M-100 -700 Q-360 ${-900 + w} -520 ${-1000 + w}`} stroke={RE} strokeWidth={34} fill="none" strokeLinecap="round" />
          <path d={`M100 -700 Q360 ${-900 - w} 520 ${-1000 - w}`} stroke={RE} strokeWidth={34} fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <path d={`M-520 ${-1000 + w} q${-40 + i * 24} -60 ${-30 + i * 30} -110`} stroke={RE} strokeWidth={9} fill="none" strokeLinecap="round" />
              <path d={`M520 ${-1000 - w} q${40 - i * 24} -60 ${30 - i * 30} -110`} stroke={RE} strokeWidth={9} fill="none" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}
      {/* đầu: củ ngải đỏ thẫm nứt toác */}
      <path d="M-110 -820 Q-130 -980 0 -1020 Q130 -980 110 -820 Q0 -760 -110 -820Z" fill={CU} stroke="#2A0A0A" strokeWidth={7} />
      <path d="M-40 -1000 L-20 -920 L-50 -860 M50 -990 L30 -900 L60 -840" stroke="#3A0606" strokeWidth={6} fill="none" />
      {[-40, 40].map((dx) => (
        <g key={dx}>
          <ellipse cx={dx} cy={-900} rx={20} ry={14} fill="#1A0404" />
          <circle cx={dx} cy={-900} r={6} fill="#FFE070" opacity={0.6 + 0.4 * Math.sin(f / 5)} />
        </g>
      ))}
      <path d="M-40 -840 Q0 -810 40 -840 L34 -826 Q0 -800 -34 -826Z" fill="#1A0404" />
      {/* tóc dây leo */}
      {Array.from({ length: 10 }).map((_, i) => {
        const dx = -110 + i * 24;
        return (
          <g key={i}>
            <path d={`M${dx * 0.8} -990 Q${dx * 1.4 + Math.sin(f / 11 + i) * 18} -820 ${dx * 1.7} ${-600 + (i % 3) * 50}`} stroke="#2A4A1E" strokeWidth={9} fill="none" strokeLinecap="round" />
            <ellipse cx={dx * 1.3} cy={-760 + (i % 3) * 40} rx={14} ry={7} fill="#3A6A2A" transform={`rotate(${i * 30} ${dx * 1.3} ${-760 + (i % 3) * 40})`} />
          </g>
        );
      })}
    </g>
  );
};

/* chậu ngải: tâm đáy (0,0). re: rễ trồi khỏi chậu */
const ChauNgai: React.FC<{ s?: number; re?: boolean; trong?: boolean; rung?: boolean }> = ({ s = 1, re, trong, rung }) => {
  const f = useCurrentFrame();
  const r = rung ? Math.sin(f / 2) * 6 : Math.sin(f / 30) * 2;
  return (
    <g transform={`scale(${s})`}>
      {!trong &&
        [-60, -30, 0, 30, 60].map((a, i) => (
          <path key={i} d={`M0 -120 Q${a * 1.2} -260 ${a * 2.2 + r} ${-380 + Math.abs(a)}`} stroke="#2E6A2A" strokeWidth={26} fill="none" strokeLinecap="round" />
        ))}
      {!trong && [-60, 0, 60].map((a) => <path key={a} d={`M0 -120 Q${a} -220 ${a * 1.8 + r} -330`} stroke="#5AA04A" strokeWidth={6} fill="none" />)}
      <path d="M-110 -130 L110 -130 L80 0 L-80 0Z" fill="#8A5A3A" stroke={LINE} strokeWidth={5} />
      <rect x={-120} y={-150} width={240} height={26} rx={6} fill="#A06A44" stroke={LINE} strokeWidth={4} />
      {re &&
        [0, 1, 2].map((i) => <path key={i} d={`M${-70 + i * 60} -20 Q${-120 + i * 90} 120 ${-60 + i * 70} 320`} stroke={RE} strokeWidth={10} fill="none" strokeLinecap="round" />)}
    </g>
  );
};

/* bé Mây quay lưng trên mép vực: áo ngủ trắng, tóc dài, chân trần. (x, y) = chân */
const BeMayLung: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 18) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glow x={0} y={-200} r={260} k={0.35} />
      <path d={`M-70 -300 Q-90 -120 ${-100 + w} -40 L${100 + w} -40 Q90 -120 70 -300Z`} fill="#F4F0F8" stroke={LINE} strokeWidth={5} />
      <path d="M-60 -300 Q-100 -220 -96 -130 M60 -300 Q100 -220 96 -130" stroke="#F4F0F8" strokeWidth={26} strokeLinecap="round" />
      <ellipse cx={-96} cy={-118} rx={14} ry={16} fill="#F2D0B8" stroke={LINE} strokeWidth={3} />
      <ellipse cx={96} cy={-118} rx={14} ry={16} fill="#F2D0B8" stroke={LINE} strokeWidth={3} />
      <rect x={-40} y={-44} width={24} height={44} fill="#F2D0B8" stroke={LINE} strokeWidth={3} />
      <rect x={16} y={-44} width={24} height={44} fill="#F2D0B8" stroke={LINE} strokeWidth={3} />
      <circle cx={0} cy={-370} r={68} fill="#1A1418" stroke={LINE} strokeWidth={4} />
      <path d={`M-66 -380 Q${-80 + w} -280 ${-56 + w} -210 L${56 + w} -210 Q${80 + w} -280 66 -380Z`} fill="#1A1418" />
    </g>
  );
};

/* ---------- MÉP VỰC NÚI BẮC LỆ (đêm rằm): vách đá trái, mép vực giữa, vực sâu phải, hốc đá trên vách xa, trăng.
 * Con bé trên mép: x≈0.52 y≈1440 size 380 (back) · đứng lối gần y≈1800 size 600.
 * variants: suong · ma (ma ngải sau lưng con bé ôm vai) · maQuat (ma vung tay) · chay (rễ cháy) · chau (Chầu đứng trái) · hien · nho (Chầu nhổ trầu) · dao (Chầu giơ dao, rễ đứt)
 *   · chi (Chầu chỉ trời, lốc cuốn ma về hốc) · om (Chầu bế con bé) · da (đá xanh lấp hốc) · trau (vệt trầu đỏ trên đá) · ngay (ban ngày, đường mòn) */
export const VucNui: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ngay = has("ngay");
  return (
    <g>
      <rect width={W} height={H} fill={ngay ? "#B8C8D0" : "#0C1420"} />
      {!ngay && <circle cx={820} cy={300} r={90} fill="#F4ECD0" opacity={0.9} />}
      {!ngay && <Glow x={820} y={300} r={300} k={0.25} />}
      {/* dãy núi đá xa */}
      <path d="M0 900 L120 620 L220 760 L340 520 L470 740 L600 560 L720 780 L860 600 L1000 760 L1080 680 L1080 1100 L0 1100Z" fill={ngay ? "#7A8A90" : "#18222E"} />
      {/* vách núi gần (trái) có hốc đá */}
      <path d="M0 400 Q160 380 240 520 Q300 700 260 900 Q320 1100 300 1400 L0 1400Z" fill={ngay ? "#5A6058" : "#1E242A"} stroke={LINE} strokeWidth={5} />
      <ellipse cx={150} cy={700} rx={70} ry={52} fill="#05080C" stroke={LINE} strokeWidth={4} />
      {has("da") && (
        <g>
          <ellipse cx={150} cy={700} rx={86} ry={64} fill="#4A8A7A" stroke={LINE} strokeWidth={5} />
          <path d="M100 680 q40 -20 90 0" stroke="#7ACAB0" strokeWidth={6} fill="none" />
          <Glow x={150} y={700} r={200} k={0.5} />
        </g>
      )}
      {/* mỏm đá mép vực */}
      <path d="M0 1400 L300 1400 Q520 1380 700 1460 L760 1520 L720 1920 L0 1920Z" fill={ngay ? "#6A6A60" : "#262A2E"} stroke={LINE} strokeWidth={6} />
      <path d="M700 1460 L760 1520 L740 1600" stroke="#000" strokeWidth={4} fill="none" />
      {/* vực sâu */}
      <rect x={760} y={1500} width={320} height={420} fill="#04060A" />
      {/* cây thông, cỏ trên đá */}
      <path d="M60 1400 l40 -180 l40 180Z M90 1300 l30 -140 l30 140Z" fill="#14201A" />
      {has("trau") && [0, 1, 2].map((i) => <ellipse key={i} cx={400 + i * 50} cy={1520 + (i % 2) * 20} rx={40 - i * 8} ry={14} fill="#B01A20" />)}
      {/* sương */}
      {(has("suong") || has("hien")) &&
        [0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={(i * 340 + f * (0.8 + i * 0.2)) % 1400 - 160} cy={1300 + i * 110} rx={380} ry={60} fill="#C8D4DC" opacity={0.16} />
        ))}
      {has("be") && <BeMayLung x={590} y={1470} s={1.05} />}
      {/* ma ngải */}
      {(has("ma") || has("maQuat") || has("chi")) && (
        <MaNgai
          x={has("chi") ? 600 + interpolate(f, [0, 50], [0, -440], { extrapolateRight: "clamp" }) : 820}
          y={has("chi") ? 1460 + interpolate(f, [0, 50], [0, -760], { extrapolateRight: "clamp" }) : 1480}
          s={0.82}
          flip
          tay={has("maQuat") ? "quat" : "om"}
          chay={has("chay")}
          bi={has("chi") ? interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" }) : 0}
        />
      )}
      {/* rễ quấn quanh chỗ con bé đứng */}
      {(has("ma") || has("maQuat")) &&
        [0, 1, 2].map((i) => <path key={i} d={`M${760 - i * 20} ${1460 - i * 10} Q${640} ${1400 - i * 40} ${560 + i * 30} ${1360 - i * 70}`} stroke={RE} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      {has("dao") &&
        Array.from({ length: 5 }).map((_, i) => {
          const t = Math.min(1, Math.max(0, (f - i * 8) / 20));
          return <path key={i} d={`M${600 + i * 20} ${1320 + i * 30 + t * 120} l${40 + i * 6} ${-30 + t * 60}`} stroke={RE} strokeWidth={10} strokeLinecap="round" opacity={1 - t * 0.6} />;
        })}
      {has("chi") && (
        <g opacity={0.5}>
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={420 - i * 40} cy={1100 - i * 90} rx={260 - i * 30} ry={50} fill="none" stroke="#C8E0D0" strokeWidth={10} strokeDasharray="60 30" transform={`rotate(${f * 6 + i * 30} ${420 - i * 40} ${1100 - i * 90})`} />
          ))}
        </g>
      )}
      {/* Chầu Bé */}
      {(has("chau") || has("nho") || has("dao") || has("chi") || has("om")) && (
        <ChauBe
          x={has("om") ? 470 : 300}
          y={1560}
          s={0.62}
          pose={has("nho") ? "nho" : has("dao") ? "dao" : has("chi") ? "chi" : has("om") ? "om" : "dung"}
          appear={has("hien")}
        />
      )}
      {!ngay && <rect width={W} height={H} fill="#04081A" opacity={0.18} />}
    </g>
  );
};

/* ---------- NHÀ BA TẦNG (ngoài, đêm): mặt tiền nhà ông Khải, ban công tầng ba có chậu ngải, cửa cuốn, xe máy.
 * Đứng ban công: x≈0.5 y≈820 size 360 · đứng sân trước y≈1800 size 600.
 * variants: re (rễ bò xuống tường) · trong (chậu trống) · ngay (ban ngày, xe mới, đông khách) · mo (cửa mở toang, gió) · dem */
export const NhaBaTang: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ngay = has("ngay");
  return (
    <g>
      <rect width={W} height={H} fill={ngay ? "#A8C8E0" : "#0E1424"} />
      {!ngay && <path d="M0 700 L200 520 L380 640 L560 460 L760 620 L960 500 L1080 580 L1080 900 L0 900Z" fill="#141C28" />}
      {/* thân nhà */}
      <rect x={160} y={260} width={760} height={1320} fill={ngay ? "#E8DCC0" : "#3A3A44"} stroke={LINE} strokeWidth={6} />
      <path d="M130 270 L950 270 L920 220 L160 220Z" fill={ngay ? "#B85A3A" : "#4A2A24"} stroke={LINE} strokeWidth={5} />
      {/* ban công tầng ba */}
      <rect x={200} y={640} width={680} height={30} fill={ngay ? "#C8B898" : "#2A2A32"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={220 + i * 56} y1={540} x2={220 + i * 56} y2={640} stroke={ngay ? "#8A7A60" : "#5A5A66"} strokeWidth={6} />)}
      <line x1={200} y1={540} x2={880} y2={540} stroke={ngay ? "#8A7A60" : "#5A5A66"} strokeWidth={8} />
      <rect x={420} y={320} width={240} height={320} fill={has("mo") ? "#05060A" : ngay ? "#8AA8C0" : "#E8C070"} opacity={has("mo") || ngay ? 1 : 0.5} stroke={LINE} strokeWidth={5} />
      <g transform="translate(780 640)">
        <ChauNgai s={0.5} re={has("re")} trong={has("trong")} />
      </g>
      {has("re") && [0, 1, 2, 3].map((i) => <path key={i} d={`M${760 + i * 16} 680 Q${740 + i * 30 + Math.sin(i) * 30} 900 ${770 + i * 20} ${1180 + i * 60}`} stroke={RE} strokeWidth={9} fill="none" strokeLinecap="round" />)}
      {/* tầng hai */}
      {[240, 620].map((x) => <rect key={x} x={x} y={760} width={220} height={260} fill={ngay ? "#8AA8C0" : "#1A1E2A"} stroke={LINE} strokeWidth={5} />)}
      {/* tầng một: cửa cuốn */}
      <rect x={220} y={1140} width={640} height={440} fill={has("mo") ? "#05060A" : ngay ? "#C8C8C8" : "#4A4E58"} stroke={LINE} strokeWidth={5} />
      {!has("mo") && Array.from({ length: 10 }).map((_, i) => <line key={i} x1={220} y1={1170 + i * 40} x2={860} y2={1170 + i * 40} stroke="#2A2E36" strokeWidth={3} />)}
      {/* biển hiệu */}
      <rect x={260} y={1060} width={560} height={64} fill={ngay ? "#C82A20" : "#5A1A14"} stroke={LINE} strokeWidth={4} />
      <text x={540} y={1106} textAnchor="middle" fontSize={40} fontWeight={800} fill="#F4E0A0" fontFamily="sans-serif">
        ĐẠI LÝ KHẢI
      </text>
      {/* sân, đường */}
      <rect x={0} y={1580} width={W} height={340} fill={ngay ? "#8A8A86" : "#1A1C22"} />
      {ngay && (
        <g transform="translate(860 1680)">
          <ellipse cx={-70} cy={60} rx={44} ry={44} fill="#222" />
          <ellipse cx={80} cy={60} rx={44} ry={44} fill="#222" />
          <path d="M-110 30 L-40 -40 L80 -40 L120 30Z" fill="#C82A20" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      {has("mo") &&
        [0, 1, 2, 3].map((i) => <path key={i} d={`M${-200 + ((f * 14 + i * 300) % 1400)} ${1300 + i * 60} q80 -30 160 0`} stroke="#C8D4DC" strokeWidth={6} fill="none" opacity={0.4} />)}
      {!ngay && <rect width={W} height={H} fill="#04081A" opacity={0.2} />}
    </g>
  );
};

/* ---------- PHÒNG BÉ MÂY (đêm): giường trái, cửa ban công phải (thấy núi), gấu bông.
 * Ngồi giường: sit x≈0.32 y≈1560 size 440 child · đứng y≈1780.
 * variants: re (rễ bò vào quấn chân giường) · trong (giường trống, cửa mở) · nui (đốm sáng xanh trên đỉnh núi) · mo (cửa mở, rèm bay) · day */
export const PhongMay: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const day = has("day");
  const mo = has("mo") || has("trong");
  return (
    <g>
      <rect width={W} height={H} fill={day ? "#E8D8E4" : "#1A1828"} />
      {/* cửa ban công phải, thấy núi */}
      <rect x={620} y={420} width={380} height={900} fill={day ? "#B8D0E0" : "#0C1424"} stroke={LINE} strokeWidth={6} />
      <path d="M620 1000 L700 880 L780 940 L860 820 L940 900 L1000 860 L1000 1320 L620 1320Z" fill={day ? "#7A8A90" : "#14202C"} />
      {has("nui") && (
        <g>
          <circle cx={860} cy={812} r={10} fill={LUC_N} />
          <Glow x={860} y={812} r={90} k={0.7 + 0.3 * Math.sin(f / 10)} />
        </g>
      )}
      {!day && <circle cx={720} cy={560} r={40} fill="#F4ECD0" opacity={0.8} />}
      {!mo && <line x1={810} y1={420} x2={810} y2={1320} stroke={LINE} strokeWidth={6} />}
      {/* rèm */}
      <path d={`M600 400 Q${560 + (mo ? Math.sin(f / 6) * 50 : 0)} 860 ${600 + (mo ? Math.sin(f / 5) * 80 : 0)} 1320 L640 1320 L640 400Z`} fill="#E8B8C8" opacity={0.85} />
      {/* sàn */}
      <rect x={0} y={1320} width={W} height={600} fill={day ? "#C8A888" : "#24202A"} />
      {/* giường nhỏ */}
      <rect x={40} y={1180} width={520} height={60} fill="#E8D0D8" stroke={LINE} strokeWidth={5} />
      <rect x={40} y={1130} width={520} height={60} fill={day ? "#F8E8F0" : "#6A5A70"} stroke={LINE} strokeWidth={4} />
      <rect x={30} y={940} width={30} height={380} fill="#C8A0B0" stroke={LINE} strokeWidth={3} />
      <rect x={540} y={1040} width={30} height={280} fill="#C8A0B0" stroke={LINE} strokeWidth={3} />
      {/* gấu bông */}
      <g transform="translate(120 1100)">
        <circle cx={0} cy={0} r={40} fill="#C89A6A" stroke={LINE} strokeWidth={3} />
        <circle cx={-30} cy={-34} r={14} fill="#C89A6A" stroke={LINE} strokeWidth={3} />
        <circle cx={30} cy={-34} r={14} fill="#C89A6A" stroke={LINE} strokeWidth={3} />
      </g>
      {has("re") &&
        [0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${640 + i * 10} ${1330 + i * 20} Q${560 - i * 40} ${1500 + i * 20} ${540 - i * 20} ${1260 + i * 10} Q${480 - i * 30} ${1200} ${420 - i * 40} ${1180}`} stroke={RE} strokeWidth={10} fill="none" strokeLinecap="round" />
        ))}
      {!day && <rect width={W} height={H} fill="#06081A" opacity={0.18} />}
    </g>
  );
};

/* ---------- NHÀ SÀN LÃO SÁNG (bản heo hút): nhà sàn gỗ, củ ngải khô treo chi chít, đường mòn núi đá.
 * Ngồi sàn: sit x≈0.62 y≈1180 size 420 · đứng dưới y≈1800 size 600.
 * variants: chieu · bo (bỏ hoang: cửa đóng, ngải rụng, mạng nhện) · re (vết rễ hằn trên sàn) · bep (trong bếp: bếp lửa, bà cụ ngồi sit x≈0.36 y≈1660; cửa sổ thấy vách núi) */
export const NhaSan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  if (has("bep"))
    return (
      <g>
        <rect width={W} height={H} fill="#1E140E" />
        <rect x={600} y={460} width={380} height={420} fill="#2A3444" stroke={LINE} strokeWidth={6} />
        <path d="M600 760 L680 600 L760 700 L840 540 L920 660 L980 600 L980 880 L600 880Z" fill="#16202A" />
        <ellipse cx={850} cy={620} rx={22} ry={16} fill="#05080C" />
        <rect x={0} y={1300} width={W} height={620} fill="#3A2818" />
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1330 + i * 70} x2={W} y2={1330 + i * 70} stroke="#000" strokeWidth={3} opacity={0.25} />)}
        <g transform="translate(560 1500)">
          {[-60, 0, 60].map((dx) => <ellipse key={dx} cx={dx} cy={30} rx={34} ry={20} fill="#5A5048" stroke={LINE} strokeWidth={3} />)}
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-40 + i * 26} 20 Q${-50 + i * 26 + Math.sin(f / 3 + i) * 8} -40 ${-36 + i * 26} ${-90 - Math.abs(Math.sin(f / 4 + i)) * 40}`} stroke={i % 2 ? "#FF8030" : "#FFC040"} strokeWidth={18} fill="none" strokeLinecap="round" />)}
          <Glow x={0} y={-20} r={420} k={0.8} />
        </g>
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={80 + i * 90} y1={0} x2={80 + i * 90} y2={300 + (i % 2) * 60} stroke="#5A4030" strokeWidth={4} />)}
      </g>
    );
  const bo = has("bo");
  const chieu = has("chieu");
  return (
    <g>
      <rect width={W} height={H} fill={chieu ? "#C89A70" : "#5A6A78"} />
      <path d="M0 720 L140 420 L260 600 L420 360 L560 580 L700 340 L860 560 L1000 400 L1080 520 L1080 1000 L0 1000Z" fill={chieu ? "#7A6A5A" : "#3A4650"} />
      {/* đường mòn */}
      <path d="M0 1920 Q300 1500 420 1300 L560 1300 Q520 1600 700 1920Z" fill="#8A7A5A" />
      <rect x={0} y={1300} width={W} height={620} fill={chieu ? "#5A6A3A" : "#3A4A30"} opacity={0.6} />
      {/* nhà sàn */}
      <g>
        {[300, 460, 620, 780, 900].map((x) => <rect key={x} x={x} y={1100} width={24} height={300} fill="#4A3020" stroke={LINE} strokeWidth={3} />)}
        <rect x={260} y={820} width={700} height={300} fill={bo ? "#4A3A2E" : "#6A4A30"} stroke={LINE} strokeWidth={5} />
        <path d="M200 840 L560 560 L1020 840Z" fill={bo ? "#4A4436" : "#8A7A4A"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={240 + i * 80} y1={830} x2={540 + i * 10} y2={580} stroke="#5A5030" strokeWidth={3} opacity={0.5} />)}
        <rect x={500} y={900} width={160} height={220} fill={bo ? "#3A2A20" : "#140C08"} stroke={LINE} strokeWidth={4} />
        {bo && <line x1={500} y1={900} x2={660} y2={1120} stroke="#8A8A8A" strokeWidth={2} opacity={0.6} />}
        {bo && <path d="M260 820 q40 40 0 80 M260 860 l40 0 M280 820 l0 80" stroke="#C8C8C8" strokeWidth={2} opacity={0.5} />}
        <rect x={240} y={1110} width={740} height={22} fill="#5A3A20" stroke={LINE} strokeWidth={3} />
        {/* củ ngải khô treo */}
        {Array.from({ length: bo ? 4 : 14 }).map((_, i) => {
          const x = 290 + i * (bo ? 180 : 48);
          return (
            <g key={i}>
              <line x1={x} y1={840} x2={x} y2={890 + (i % 3) * 16} stroke="#3A2A18" strokeWidth={2} />
              <ellipse cx={x} cy={906 + (i % 3) * 16} rx={14} ry={20} fill={i % 2 ? "#6A2A1E" : "#8A5A3A"} stroke={LINE} strokeWidth={2} />
            </g>
          );
        })}
        {has("re") && <path d="M580 1120 Q520 1180 600 1260 Q680 1340 560 1400" stroke="#2A1A10" strokeWidth={14} fill="none" opacity={0.7} />}
      </g>
      {bo && <rect width={W} height={H} fill="#1A2030" opacity={0.25} />}
    </g>
  );
};

/* ---------- ĐỀN NHỎ TRÊN SƯỜN NÚI (đêm): ngoai (mái cong, cờ xanh, bậc đá, sương) · trong (ban thờ Chầu, tượng áo lam, mâm oản; quỳ kneel x≈0.5 y≈1800)
 * variants: ngoai · trong · doOan (mâm oản tự đổ, oản lăn) · ngay (ban ngày) · ganh (người gánh trên bậc: đứng x≈0.4 y≈1780) */
export const DenNui: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ngay = has("ngay");
  if (has("trong")) {
    const t = Math.min(1, f / 30);
    return (
      <g>
        <rect width={W} height={H} fill="#1A1410" />
        <rect x={180} y={300} width={720} height={900} fill="#2A3A30" stroke={LINE} strokeWidth={5} />
        <path d="M160 320 Q540 220 920 320" fill="#4A6A3A" stroke={LINE} strokeWidth={5} />
        <rect x={380} y={420} width={320} height={460} fill="#14201A" stroke="#C8A040" strokeWidth={5} />
        <ChauBe x={540} y={860} s={0.36} />
        <rect x={240} y={980} width={600} height={70} fill="#6A4A20" stroke={LINE} strokeWidth={4} />
        {[300, 780].map((cx) => (
          <g key={cx}>
            <rect x={cx - 10} y={900} width={20} height={80} fill="#E8D8C0" />
            <path d={`M${cx} 900 Q${cx - 10} 880 ${cx} ${860 - Math.sin(f / 3 + cx) * 6} Q${cx + 10} 880 ${cx} 900Z`} fill="#FFA040" />
            <Glow x={cx} y={880} r={240} k={0.7} />
          </g>
        ))}
        {/* mâm oản */}
        <g transform={`translate(540 ${has("doOan") ? 980 + t * 20 : 980}) rotate(${has("doOan") ? t * 24 : 0})`}>
          <ellipse cx={0} cy={0} rx={120} ry={22} fill="#C83A30" stroke={LINE} strokeWidth={3} />
          {!has("doOan") && [-60, 0, 60].map((dx) => <path key={dx} d={`M${dx - 30} 0 L${dx - 22} -50 L${dx + 22} -50 L${dx + 30} 0Z`} fill="#F4E8D0" stroke={LINE} strokeWidth={3} />)}
        </g>
        {has("doOan") &&
          [0, 1, 2, 3, 4].map((i) => {
            const k = Math.min(1, Math.max(0, (f - 8 - i * 4) / 40));
            return (
              <g key={i} transform={`translate(${520 + (i - 2) * 50 + k * (i - 2) * 30} ${1000 + k * 760}) rotate(${k * 360 * (i % 2 ? 1 : -1)})`}>
                <path d="M-30 0 L-22 -50 L22 -50 L30 0Z" fill="#F4E8D0" stroke={LINE} strokeWidth={3} />
                <path d="M-16 -36 l32 0" stroke="#3E9A5A" strokeWidth={4} />
              </g>
            );
          })}
        <rect x={0} y={1200} width={W} height={720} fill="#2A2018" />
        {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={1260 + i * 130} x2={W} y2={1260 + i * 130} stroke="#000" strokeWidth={3} opacity={0.3} />)}
        <rect width={W} height={H} fill="#000" opacity={0.12} />
      </g>
    );
  }
  return (
    <g>
      <rect width={W} height={H} fill={ngay ? "#C8D8D8" : "#0C1420"} />
      <path d="M0 800 L160 480 L320 640 L480 380 L640 600 L820 420 L1080 640 L1080 1100 L0 1100Z" fill={ngay ? "#6A7A70" : "#18222A"} />
      {/* đền */}
      <rect x={300} y={760} width={480} height={360} fill={ngay ? "#C8B890" : "#3A3428"} stroke={LINE} strokeWidth={5} />
      <path d="M220 790 Q260 760 300 680 L780 680 Q820 760 860 790 L840 820 L240 820Z" fill={ngay ? "#7A4A30" : "#2A1C16"} stroke={LINE} strokeWidth={5} />
      <path d="M220 790 q-30 -40 -10 -70 M860 790 q30 -40 10 -70" stroke={LINE} strokeWidth={6} fill="none" />
      <rect x={460} y={880} width={160} height={240} fill={ngay ? "#5A3A24" : "#E8B060"} opacity={ngay ? 1 : 0.7} stroke={LINE} strokeWidth={4} />
      {!ngay && <Glow x={540} y={1000} r={260} k={0.5} />}
      {/* cờ xanh */}
      <g transform="translate(860 1120)">
        <line x1={0} y1={0} x2={0} y2={-460} stroke="#5A4A30" strokeWidth={6} />
        <path d={`M0 -460 L${110 + Math.sin(f / 10) * 8} -430 L0 -380Z`} fill={LUC} stroke={LINE} strokeWidth={3} />
      </g>
      {/* bậc đá */}
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={360 - i * 30} y={1120 + i * 100} width={360 + i * 60} height={100} fill={ngay ? "#8A8A80" : "#262A2E"} stroke={LINE} strokeWidth={3} />
      ))}
      <path d="M0 1100 L300 1120 L120 1920 L0 1920Z M1080 1100 L780 1120 L960 1920 L1080 1920Z" fill={ngay ? "#5A6A50" : "#141A18"} />
      {has("lua") && (
        <g>
          <circle cx={820} cy={430} r={9} fill={LUC_N} />
          <Glow x={820} y={430} r={110} k={0.6 + 0.3 * Math.sin(f / 8)} />
        </g>
      )}
      {!ngay &&
        [0, 1, 2].map((i) => <ellipse key={i} cx={(i * 420 + f * 1.2) % 1400 - 160} cy={1200 + i * 200} rx={400} ry={60} fill="#C8D4DC" opacity={0.14} />)}
      {!ngay && <rect width={W} height={H} fill="#04081A" opacity={0.15} />}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

const ReCoTay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#0C1420" />
      <Glow x={540} y={900} r={500} k={0.2} />
      <path d="M-40 1300 Q300 1180 620 1000 L700 1120 Q380 1300 -40 1440Z" fill="#F2D0B8" stroke={LINE} strokeWidth={6} />
      <ellipse cx={690} cy={1050} rx={110} ry={90} fill="#F2D0B8" stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${720 + i * 10} ${980 + i * 36} q70 -10 120 ${10 + i * 6}`} stroke="#F2D0B8" strokeWidth={36} strokeLinecap="round" />)}
      {[0, 1, 2].map((i) => {
        const k = Math.min(1, Math.max(0, (f - i * 10) / 40));
        return <path key={i} d={`M${560 - i * 40} ${1000 + i * 30} Q${640 - i * 40} ${1120 + i * 20} ${520 - i * 40} ${1180 + i * 20}`} stroke={RE} strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray="400" strokeDashoffset={400 * (1 - k)} />;
      })}
      <path d="M560 1000 Q700 860 900 800 Q1000 780 1100 700" stroke={RE} strokeWidth={14} fill="none" strokeLinecap="round" />
    </g>
  );
};

const CuNgai: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#1A120C" />
      <Glow x={540} y={1100} r={520} k={0.35} />
      <g transform="translate(540 1600)">
        <ChauNgai s={2.6} />
      </g>
      {/* củ ngải đỏ thẫm như thịt trồi khỏi đất */}
      <path d="M380 1290 Q360 1180 460 1150 Q560 1120 640 1170 Q720 1230 690 1300Z" fill={CU} stroke="#2A0A0A" strokeWidth={6} />
      <path d="M440 1200 q40 -20 80 10 q40 30 90 0" stroke="#C84A4A" strokeWidth={5} fill="none" opacity={0.6 + 0.3 * Math.sin(f / 8)} />
      <path d="M470 1240 q30 -14 60 6" stroke="#C84A4A" strokeWidth={4} fill="none" />
    </g>
  );
};

const NhoMau: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#14100E" />
      <Glow x={540} y={1300} r={480} k={0.3} />
      <g transform="translate(540 1900)">
        <ChauNgai s={2.4} rung={f > 50} />
      </g>
      {/* ngón tay chích máu */}
      <path d="M1100 520 Q800 560 640 700 L680 780 Q860 680 1100 660Z" fill="#E0B898" stroke={LINE} strokeWidth={6} />
      <ellipse cx={640} cy={740} rx={50} ry={60} fill="#E0B898" stroke={LINE} strokeWidth={6} />
      <circle cx={610} cy={790} r={14} fill="#B0101A" />
      {[0, 1, 2].map((i) => {
        const t = ((f - i * 16) % 60) / 60;
        return f > i * 16 && f < 50 + i * 16 ? <ellipse key={i} cx={605} cy={820 + t * 560} rx={12} ry={18} fill="#B0101A" /> : null;
      })}
    </g>
  );
};

const LichRam: React.FC = () => (
  <g>
    <NenCan c="#3A2E24" />
    <Glow x={540} y={800} r={480} k={0.4} />
    <rect x={260} y={360} width={560} height={720} fill="#F4ECDC" stroke={LINE} strokeWidth={6} />
    <rect x={260} y={360} width={560} height={140} fill="#C82A20" />
    <text x={540} y={460} textAnchor="middle" fontSize={72} fontWeight={800} fill="#F4E0A0" fontFamily="sans-serif">
      THÁNG BẢY
    </text>
    <text x={540} y={830} textAnchor="middle" fontSize={300} fontWeight={800} fill="#2A2020" fontFamily="sans-serif">
      15
    </text>
    <ellipse cx={540} cy={740} rx={210} ry={180} fill="none" stroke="#C82A20" strokeWidth={14} transform="rotate(-8 540 740)" />
    <text x={540} y={1000} textAnchor="middle" fontSize={52} fill="#5A4A40" fontFamily="sans-serif">
      RẰM
    </text>
    {/* chén rượu đổ */}
    <g transform="translate(300 1500) rotate(80)">
      <path d="M-60 -40 L60 -40 L40 40 L-40 40Z" fill="#E8E8F0" stroke={LINE} strokeWidth={4} />
    </g>
    <ellipse cx={440} cy={1560} rx={180} ry={30} fill="#C8B080" opacity={0.5} />
    <rect x={0} y={1460} width={W} height={20} fill="#5A4030" opacity={0.4} />
  </g>
);

const VetTim: React.FC = () => (
  <g>
    <NenCan c="#E8DCE4" />
    <path d="M-40 900 Q400 860 700 980 L720 1200 Q400 1120 -40 1180Z" fill="#F4D4BC" stroke={LINE} strokeWidth={6} />
    <path d="M700 980 Q860 980 980 1120 Q1020 1240 900 1260 L720 1200Z" fill="#F4D4BC" stroke={LINE} strokeWidth={6} />
    {[0, 1].map((i) => <path key={i} d={`M${420 + i * 60} 920 Q${380 + i * 60} 1040 ${440 + i * 60} 1150`} stroke="#6A3A8A" strokeWidth={30} fill="none" opacity={0.65} strokeLinecap="round" />)}
    {[0, 1].map((i) => <path key={i} d={`M${420 + i * 60} 920 Q${380 + i * 60} 1040 ${440 + i * 60} 1150`} stroke="#3A1A4A" strokeWidth={6} fill="none" opacity={0.5} strokeDasharray="12 16" />)}
  </g>
);

const HocDa: React.FC = () => (
  <g>
    <NenCan c="#3A4048" />
    <path d="M0 0 L1080 0 L1080 1920 L0 1920Z" fill="#4A5058" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${(i * 97) % 1080} ${(i * 173) % 1920} l${60 + (i % 3) * 30} ${40 - (i % 2) * 80}`} stroke="#2A3038" strokeWidth={5} />)}
    <ellipse cx={500} cy={1000} rx={300} ry={220} fill="#0A0C10" stroke={LINE} strokeWidth={8} />
    <ellipse cx={500} cy={1060} rx={240} ry={120} fill="#1A1410" />
    {/* đá xanh bị lật nghiêng */}
    <g transform="translate(860 1340) rotate(-28)">
      <ellipse cx={0} cy={0} rx={220} ry={130} fill="#4A8A7A" stroke={LINE} strokeWidth={7} />
      <path d="M-120 -30 q80 -40 200 0" stroke="#7ACAB0" strokeWidth={8} fill="none" />
    </g>
    {/* rễ đứt */}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${380 + i * 50} 1080 q${-10 + i * 6} 60 ${-20 + i * 10} 120`} stroke={RE} strokeWidth={12} strokeLinecap="round" fill="none" />)}
  </g>
);

const KetLa: React.FC = () => (
  <g>
    <NenCan c="#2A2420" />
    <rect x={160} y={420} width={760} height={1000} fill="#5A5A60" stroke={LINE} strokeWidth={8} />
    <rect x={220} y={480} width={640} height={880} fill="#1E1E22" stroke={LINE} strokeWidth={5} />
    <path d="M920 420 L1060 520 L1060 1320 L920 1420Z" fill="#6A6A72" stroke={LINE} strokeWidth={6} />
    <circle cx={1000} cy={900} r={40} fill="#8A8A90" stroke={LINE} strokeWidth={4} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => (
        <g key={`${r}${c}`} transform={`translate(${330 + c * 200} ${640 + r * 270})`}>
          {[0, 1, 2, 3, 4].map((k) => {
            const col = ["#8A6A2A", "#A8803A", "#6A4A24", "#B89048", "#7A5A2A"][(k + r + c) % 5];
            const rot = ((k * 37 + r * 13 + c * 7) % 50) - 25;
            return (
              <g key={k} transform={`translate(${(k % 2) * 10 - 5} ${-k * 12}) rotate(${rot})`}>
                <path d="M-90 0 Q-40 -44 0 -40 Q50 -36 90 0 Q50 36 0 40 Q-40 44 -90 0Z" fill={col} stroke="#3A2410" strokeWidth={3} />
                <path d="M-90 0 L90 0" stroke="#3A2410" strokeWidth={3} />
                {[-50, -10, 30].map((x) => <path key={x} d={`M${x} 0 l18 -24 M${x} 0 l18 24`} stroke="#3A2410" strokeWidth={2} />)}
              </g>
            );
          })}
        </g>
      ))
    )}
    <Glow x={540} y={900} r={420} k={0.25} />
  </g>
);

const ChauBeGan: React.FC = () => (
  <g>
    <NenCan c="#0C1A14" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={540} cy={1500 + i * 120} rx={700} ry={80} fill="#C8D4DC" opacity={0.12} />)}
    <ChauBe x={540} y={2560} s={2.1} pose="dung" />
  </g>
);

const CLOSEUP_CB_LIST: Record<string, [string, React.FC]> = {
  reCoTay: ["cổ tay con bé, sợi rễ cây quấn dần", ReCoTay],
  cuNgai: ["chậu ngải, củ đỏ thẫm như thịt trồi khỏi đất", CuNgai],
  nhoMau: ["ngón tay chích máu nhỏ ba giọt xuống gốc ngải, lá rung", NhoMau],
  lichRam: ["lịch treo tường khoanh đỏ rằm tháng Bảy, chén rượu đổ", LichRam],
  vetTim: ["cổ chân con bé, vết hằn tím như vòng dây", VetTim],
  hocDa: ["hốc đá trên vách, hòn đá xanh bị lật, rễ đứt", HocDa],
  ketLa: ["két sắt mở, toàn lá rừng khô xếp từng xấp", KetLa],
  chauBeGan: ["cận Chầu Bé: khăn xanh lục, kiềng bạc, môi đỏ trầu", ChauBeGan],
};
export const CLOSEUP_CB = Object.keys(CLOSEUP_CB_LIST);
export const CLOSEUP_CB_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_CB_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupCB: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_CB_LIST[item]?.[1];
  return C ? <C /> : null;
};
