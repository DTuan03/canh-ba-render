import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { AmChe, CHE_GIA, CHE_THAT, ChenChe, CocNap } from "./DoChe";
import { Glow } from "./Scenery12";

/* "Canh hầu tạ lộc, Cô Tám hất chén chè của chủ nhà" (loạt Mười canh hầu, Cô Tám Đồi Chè; Thanh Ba, Phú Thọ, dựng; 15/12/2026).
 * Hai màu xanh kể chuyện: XANH GIẢ (gắt, phát sáng, CHE_GIA) của chè nhuộm, và XANH BÚP (vàng non, dịu) của chè thật, của Cô.
 * Đồi chè (hè, đông đốn trụi, đêm hái vô hình, nở búp), xưởng, mặt tiền xưởng, buồng thằng Bống, gian nhà, hiên, đền vách vôi trắng, chợ, và các cận cảnh. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const FF = "Be Vietnam Pro, sans-serif";
const GIA = CHE_GIA;
const GIA_D = "#128A3A";
const BUP = "#B9D84E";
const BUP_S = "#E4F29A";
const LA = "#5E9A3C";
const DA = "#E2B896";
const GOLD = "#E3B23C";
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });

/* quầng sáng tùy màu */
const Quang: React.FC<{ id: string; x: number; y: number; r: number; c?: string; k?: number }> = ({ id, x, y, r, c = BUP_S, k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={0.7 * k} />
          <stop offset="35%" stopColor={c} stopOpacity={0.3 * k} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * (1 + Math.sin(f / 18) * 0.04)} fill={`url(#${id})`} />
    </g>
  );
};

/* tối bốn góc */
const ToiGoc: React.FC<{ id: string; k?: number }> = ({ id, k = 0.6 }) => (
  <g>
    <defs>
      <radialGradient id={id} cx="50%" cy="48%" r="72%">
        <stop offset="50%" stopColor="#05060A" stopOpacity={0} />
        <stop offset="100%" stopColor="#05060A" stopOpacity={k} />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </g>
);

/* búp chè: một tôm hai lá */
export const Bup: React.FC<{ x: number; y: number; s?: number; r?: number; suong?: boolean }> = ({ x, y, s = 1, r = 0, suong }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 10 Q2 -10 0 -30" stroke="#8DB13C" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M0 -14 Q-34 -22 -42 -58 Q-8 -54 0 -14Z" fill="#8FBF45" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
    <path d="M0 -16 Q32 -20 46 -50 Q12 -56 0 -16Z" fill="#A6CF50" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
    <path d="M-2 -18 Q-22 -32 -34 -50 M4 -20 Q22 -32 36 -44" stroke="#6E9A34" strokeWidth={1.6} fill="none" />
    <path d="M0 -26 Q-11 -52 2 -78 Q13 -52 0 -26Z" fill={BUP_S} stroke={LINE} strokeWidth={2} />
    {suong && (
      <g fill="#FFFFFF" opacity={0.95}>
        <circle cx={-22} cy={-40} r={4} />
        <circle cx={24} cy={-38} r={3.4} />
        <circle cx={2} cy={-56} r={3} />
      </g>
    )}
  </g>
);

/* nắm búp trên mảnh lá chuối: gốc = giữa lá */
const LaChuoi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={26} rx={210} ry={24} fill="#000" opacity={0.25} />
    <path d="M-220 6 Q-120 -46 0 -44 Q130 -46 226 -4 Q120 44 0 42 Q-130 42 -220 6Z" fill="#5FA348" stroke={LINE} strokeWidth={4} />
    <path d="M-214 5 Q0 -12 220 -4" stroke="#C6DC8C" strokeWidth={7} fill="none" />
    {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-180 + i * 29} ${1 - i * 0.4} l${-16 + i} ${i % 2 ? -32 : 30}`} stroke="#3F7E34" strokeWidth={2} />)}
    {[[-84, 4, -58], [-50, -2, -34], [-22, 8, -18], [6, -4, 4], [34, 6, 20], [62, 0, 42], [88, 6, 62], [-36, 18, -70], [20, 20, 76]].map(([bx, by, r], i) => (
      <Bup key={i} x={bx} y={by} r={r} s={1.05} suong />
    ))}
  </g>
);

/* cây cọ trung du */
const Co: React.FC<{ x: number; y: number; h?: number; s?: number; toi?: boolean; i?: number }> = ({ x, y, h = 300, s = 1, toi, i = 0 }) => {
  const f = useCurrentFrame();
  const g1 = toi ? "#141C26" : "#4A7A3A";
  const g2 = toi ? "#1C2832" : "#6A9C48";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-9 0 Q-4 ${-h / 2} -7 ${-h} L7 ${-h} Q6 ${-h / 2} 11 0Z`} fill={toi ? "#151519" : "#7A6248"} stroke={toi ? "none" : LINE} strokeWidth={3} />
      <g transform={`translate(0 ${-h}) rotate(${Math.sin(f / 30 + i) * 2})`}>
        {[-150, -118, -90, -62, -30, 8, 188].map((a, k) => (
          <g key={k} transform={`rotate(${a + 90})`}>
            <path d="M0 0 L0 -58" stroke={g1} strokeWidth={5} />
            {[-52, -34, -17, 0, 17, 34, 52].map((b) => <path key={b} d="M0 -52 L-8 -104 L0 -126 L8 -104Z" fill={k % 2 ? g1 : g2} stroke={toi ? "none" : "#2E4A28"} strokeWidth={1.5} transform={`rotate(${b} 0 -52)`} />)}
          </g>
        ))}
      </g>
    </g>
  );
};

type DoiMode = "he" | "dong" | "dongDem" | "no";
/* quả đồi bát úp, luống chè cuốn vòng. rung: có hàng cành rung như tay ai hái, hàng ấy thấp dần xuống chân đồi. t0: khung bắt đầu nở (mode no) */
const Doi: React.FC<{ cx: number; base: number; rx: number; ry: number; mode: DoiMode; n?: number; rung?: boolean; t0?: number; toc?: number }> = ({ cx, base, rx, ry, mode, n = 11, rung, t0 = 10, toc = 5 }) => {
  const f = useCurrentFrame();
  const C = { he: ["#79A84E", "#3D7A36", "#8DBE55"], dong: ["#A08A64", "#5C4832", "#7A6244"], dongDem: ["#28303E", "#12151F", "#3A4256"], no: ["#2A3A38", "#16221C", "#3A4A40"] }[mode];
  const hang = Math.floor(f / 26) % n;
  return (
    <g>
      <path d={`M${cx - rx} ${base} C${cx - rx} ${base - ry * 1.32} ${cx + rx} ${base - ry * 1.32} ${cx + rx} ${base}Z`} fill={C[0]} stroke={mode === "he" || mode === "dong" ? LINE : "#0C0E14"} strokeWidth={4} />
      {Array.from({ length: n }).map((_, k) => {
        const t = 1 - (k + 0.6) / n; // k = 0 trên đỉnh
        const y = base - ry * 0.97 * t;
        const hw = rx * Math.pow(1 - Math.pow(t, 2.2), 0.5) * 0.955;
        const sag = hw * 0.17;
        const d = `M${cx - hw} ${y} Q${cx} ${y + sag * 2} ${cx + hw} ${y}`;
        const w = (ry / n) * 0.62;
        const r = rung && k === hang ? Math.sin(f * 1.9) * 4 : 0;
        const no = mode === "no" ? ease(f, t0 + (n - k) * toc, t0 + (n - k) * toc + 14) : 0;
        return (
          <g key={k} transform={r ? `translate(${r} ${-Math.abs(r)})` : undefined}>
            <path d={d} stroke={C[1]} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={mode === "he" ? `${w * 0.15} ${w * 0.95}` : undefined} opacity={mode === "he" ? 1 : 0.75} />
            {mode === "he" ? (
              <g>
                <path d={d} stroke={C[1]} strokeWidth={w * 0.8} fill="none" />
                <path d={d} transform={`translate(0 ${-w * 0.3})`} stroke={C[2]} strokeWidth={w * 0.42} fill="none" strokeLinecap="round" strokeDasharray={`1 ${w * 0.62}`} />
              </g>
            ) : (
              <path d={d} transform={`translate(0 ${-w * 0.3})`} stroke={rung && k === hang ? "#8A96B4" : C[2]} strokeWidth={w * 1.1} fill="none" strokeDasharray="3.5 11 3 17" />
            )}
            {no > 0 && (
              <g opacity={no}>
                <path d={d} transform={`translate(0 ${-w * 0.35})`} stroke="#7FB03A" strokeWidth={w * 0.95 * no} fill="none" />
                <path d={d} transform={`translate(0 ${-w * 0.62 - no * 3})`} stroke={BUP} strokeWidth={w * 0.6 * no} fill="none" strokeLinecap="round" strokeDasharray={`1 ${w * 0.68}`} />
                <path d={d} transform={`translate(${w * 0.3} ${-w * 0.95 - no * 4})`} stroke={BUP_S} strokeWidth={w * 0.3 * no} fill="none" strokeLinecap="round" strokeDasharray={`1 ${w * 0.68}`} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ---------- CÔ TÁM ĐỒI CHÈ (hiện hình): thiếu nữ, áo xanh, quầy đen gấu dệt hoa, yếm trắng, khăn vấn xanh, tóc dài buông, khuyên bạc, giỏ búp bên hông.
 * Gốc (x, y) = chân; s = 1 → cao ~ 980. mat: hien | buon | khoc. tay: gio (nâng búp) | vuot (đưa tay ra) ---------- */
export const CoTam: React.FC<{ x: number; y: number; s?: number; mat?: "hien" | "buon" | "khoc"; tay?: "gio" | "vuot"; hien?: boolean; quang?: number; flip?: boolean }> = ({ x, y, s = 1, mat = "buon", tay = "gio", hien = true, quang = 1, flip }) => {
  const f = useCurrentFrame();
  const a = hien ? interpolate(f, [0, 40], [0, 1], clamp) : 1;
  const g = Math.sin(f / 28) * 9;
  const gid = `ctCo${Math.round(x)}${Math.round(y)}`;
  return (
    <g opacity={a}>
      {quang > 0 && <Quang id={`${gid}q`} x={x} y={y - 560 * s} r={900 * s} c="#F2FFC0" k={quang} />}
      <defs>
        <linearGradient id={`${gid}a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5DB96A" />
          <stop offset="100%" stopColor="#2F8A4C" />
        </linearGradient>
      </defs>
      <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
        {/* hào quang mảnh sau đầu: vòng lá búp */}
        <circle cx={0} cy={-800} r={176} fill="#FBFFE0" opacity={0.35} />
        {Array.from({ length: 18 }).map((_, i) => (
          <g key={i} transform={`translate(0 -800) rotate(${i * 20 + f * 0.12})`}>
            <path d="M0 -176 Q-13 -202 0 -226 Q13 -202 0 -176Z" fill={i % 2 ? BUP : BUP_S} opacity={0.85} />
          </g>
        ))}
        {/* tóc dài sau lưng */}
        <path d={`M-76 -830 Q-120 -620 ${-104 + g * 0.5} -330 Q0 -290 ${104 + g * 0.5} -330 Q120 -620 76 -830Z`} fill="#17131C" stroke={LINE} strokeWidth={4} />
        {/* quầy đen */}
        <path d={`M-104 -400 L104 -400 Q150 -180 ${188 + g} 0 Q0 46 ${-188 + g} 0 Q-150 -180 -104 -400Z`} fill="#1B1822" stroke={LINE} strokeWidth={5} />
        {[-60, -20, 22, 64].map((dx) => <path key={dx} d={`M${dx} -380 Q${dx * 1.5} -180 ${dx * 2 + g} 4`} stroke="#34303E" strokeWidth={5} fill="none" />)}
        {/* gấu dệt */}
        <path d={`M${-176 + g} -54 Q0 -8 ${176 + g} -54 L${188 + g} 0 Q0 46 ${-188 + g} 0Z`} fill="#2F8A4C" stroke={LINE} strokeWidth={4} />
        {[-132, -88, -44, 0, 44, 88, 132].map((dx) => <path key={dx} d={`M${dx + g} ${-28 + (1 - Math.abs(dx) / 140) * 18} l13 13 l-13 13 l-13 -13Z`} fill={dx % 88 ? GOLD : "#F4F0E0"} />)}
        {/* vạt áo xanh */}
        <path d={`M-112 -660 Q-140 -470 ${-150 + g * 0.3} -240 Q-70 -214 -8 -236 L-8 -420 L8 -420 L8 -236 Q70 -214 ${150 + g * 0.3} -240 Q140 -470 112 -660 Q0 -700 -112 -660Z`} fill={`url(#${gid}a)`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M${-149 + g * 0.3} -250 Q-70 -224 -8 -246 M8 -246 Q70 -224 ${149 + g * 0.3} -250`} stroke={BUP_S} strokeWidth={9} fill="none" />
        {/* yếm trắng, nẹp áo, cúc bạc */}
        <path d="M-40 -678 Q0 -640 40 -678 L20 -440 L-20 -440Z" fill="#FBF8EE" stroke={LINE} strokeWidth={4} />
        <path d="M-62 -680 L-12 -440 M62 -680 L12 -440" stroke={BUP_S} strokeWidth={11} />
        {[-600, -550, -500].map((yy) => <circle key={yy} cx={-30 - (yy + 500) * -0.1} cy={yy} r={5} fill="#E8ECF0" stroke={LINE} strokeWidth={1.5} />)}
        {/* thắt lưng lá mạ, hai dải buông */}
        <path d="M-124 -442 Q0 -418 124 -442 L126 -402 Q0 -378 -126 -402Z" fill={BUP} stroke={LINE} strokeWidth={4} />
        <path d={`M-18 -396 Q${-30 + g} -300 ${-24 + g} -200 L${0 + g} -200 Q-4 -300 4 -394Z`} fill={BUP} stroke={LINE} strokeWidth={3} />
        <path d={`M6 -396 Q${26 + g} -310 ${34 + g * 1.4} -230 L${56 + g * 1.4} -236 Q40 -320 28 -396Z`} fill="#A6C83E" stroke={LINE} strokeWidth={3} />
        {/* giỏ búp bên hông (trái) */}
        <g transform={`translate(-196 -350) rotate(${-4 + g * 0.2})`}>
          {[-44, -22, 0, 22, 44].map((dx, i) => <Bup key={dx} x={dx} y={-40 + (i % 2) * 8} r={dx * 0.6} s={0.9} />)}
          <path d="M-70 -44 L70 -44 L52 66 Q0 80 -52 66Z" fill="#C99A5B" stroke={LINE} strokeWidth={4} />
          <path d="M-66 -18 Q0 -6 66 -18 M-60 14 Q0 26 60 14 M-55 42 Q0 54 55 42 M-34 -42 L-26 72 M0 -42 L0 76 M34 -42 L26 72" stroke="#8A6234" strokeWidth={3} fill="none" />
        </g>
        {/* tay trái giữ giỏ */}
        <path d="M-104 -652 Q-190 -560 -196 -430 L-140 -412 Q-130 -520 -78 -566Z" fill="#4AA65C" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-198 -440 L-140 -420" stroke={BUP_S} strokeWidth={9} />
        <path d="M-192 -428 Q-204 -396 -180 -386 Q-152 -384 -146 -416Z" fill="#F7DFCB" stroke={LINE} strokeWidth={4} />
        {/* tay phải */}
        {tay === "gio" ? (
          <g transform={`rotate(${Math.sin(f / 30) * 2} 100 -640)`}>
            <path d="M104 -652 Q200 -570 214 -500 L262 -640 L214 -668 L188 -592 Q140 -640 96 -668Z" fill="#4AA65C" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
            <path d="M262 -634 L212 -664" stroke={BUP_S} strokeWidth={9} />
            <path d="M220 -668 Q214 -706 240 -724 L262 -716 Q276 -680 258 -644Z" fill="#F7DFCB" stroke={LINE} strokeWidth={4} />
            <path d="M240 -722 Q238 -746 250 -752 M256 -716 Q266 -736 274 -736" stroke={LINE} strokeWidth={13} strokeLinecap="round" />
            <path d="M240 -722 Q238 -746 250 -752 M256 -716 Q266 -736 274 -736" stroke="#F7DFCB" strokeWidth={7} strokeLinecap="round" />
            <Quang id={`${gid}b`} x={262} y={-790} r={90} c="#FBFFC8" k={0.9} />
            <Bup x={262} y={-748} s={1.15} r={6} />
          </g>
        ) : (
          <g transform={`rotate(${Math.sin(f / 22) * 5} 100 -640)`}>
            <path d="M100 -656 Q220 -640 340 -600 L324 -540 Q210 -570 90 -560Z" fill="#4AA65C" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
            <path d="M340 -604 L324 -536" stroke={BUP_S} strokeWidth={9} />
            <path d="M338 -594 Q380 -596 408 -578 Q400 -552 330 -548Z" fill="#F7DFCB" stroke={LINE} strokeWidth={4} />
            {[[404, -582, 442, -586], [406, -572, 448, -566], [400, -562, 438, -546]].map(([a1, b1, a2, b2], i) => (
              <g key={i} strokeLinecap="round"><path d={`M${a1} ${b1} L${a2} ${b2}`} stroke={LINE} strokeWidth={14} /><path d={`M${a1 - 4} ${b1} L${a2} ${b2}`} stroke="#F7DFCB" strokeWidth={8} /></g>
            ))}
          </g>
        )}
        {/* cổ, mặt trái xoan */}
        <rect x={-21} y={-716} width={42} height={46} fill="#F2D6C0" stroke={LINE} strokeWidth={4} />
        <path d="M-70 -818 Q-72 -744 -34 -712 Q0 -690 34 -712 Q72 -744 70 -818 Q66 -884 0 -888 Q-66 -884 -70 -818Z" fill="#FBE8D8" stroke={LINE} strokeWidth={5} />
        {/* tóc mái rẽ ngôi, khăn vấn xanh */}
        <path d="M-74 -800 Q-84 -880 0 -896 Q84 -880 74 -800 Q62 -850 0 -862 Q-62 -850 -74 -800Z" fill="#17131C" />
        <path d="M-80 -842 Q-74 -924 0 -930 Q74 -924 80 -842 Q44 -886 0 -886 Q-44 -886 -80 -842Z" fill="#3E9A54" stroke={LINE} strokeWidth={4} />
        <path d="M-66 -872 Q0 -914 66 -872 M-50 -898 Q0 -922 50 -898" stroke={BUP_S} strokeWidth={4} fill="none" />
        {[-74, 74].map((dx) => <g key={dx}><circle cx={dx} cy={-776} r={9} fill="none" stroke="#DDE4EA" strokeWidth={4} /></g>)}
        {/* mắt, mày, mũi, miệng */}
        <path d={mat === "hien" ? "M-48 -834 q20 -9 34 -2 M14 -836 q14 -7 34 2" : "M-48 -830 q18 -14 34 -12 M14 -842 q16 -2 34 12"} stroke="#2A2028" strokeWidth={4} fill="none" strokeLinecap="round" />
        {mat === "khoc" ? (
          <path d="M-48 -806 q17 11 34 0 M14 -806 q17 11 34 0" stroke={LINE} strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : (
          <g>
            {[-31, 31].map((dx) => (
              <g key={dx}>
                <path d={`M${dx - 19} -806 Q${dx} -824 ${dx + 19} -806 Q${dx} -795 ${dx - 19} -806Z`} fill="#FFFFFF" stroke={LINE} strokeWidth={3} />
                <circle cx={dx} cy={-808} r={8} fill="#2E2018" />
                <circle cx={dx + 3} cy={-811} r={2.6} fill="#FFFFFF" />
                <path d={`M${dx - 20} -807 Q${dx} -826 ${dx + 20} -807`} stroke={LINE} strokeWidth={5} fill="none" strokeLinecap="round" />
              </g>
            ))}
          </g>
        )}
        {mat !== "hien" &&
          [-34, 34].map((dx, i) => {
            const t = mat === "khoc" ? ((f + i * 22) % 54) / 54 : 0.16;
            return <path key={dx} d={`M${dx} ${-792 + t * 66} q-6 11 0 15 q6 -4 0 -15Z`} fill="#BFE6F4" stroke="#6FA6BC" strokeWidth={1.5} opacity={1 - t * 0.6} />;
          })}
        <path d="M-3 -796 q5 14 -1 21" stroke="#CFA088" strokeWidth={3} fill="none" />
        <path d={mat === "hien" ? "M-18 -746 Q0 -732 18 -746 Q0 -742 -18 -746Z" : "M-15 -742 Q0 -750 15 -742 Q0 -734 -15 -742Z"} fill="#C2504E" stroke="#8A3434" strokeWidth={2.5} />
        <circle cx={-46} cy={-776} r={13} fill="#F2A8A0" opacity={0.45} />
        <circle cx={46} cy={-776} r={13} fill="#F2A8A0" opacity={0.45} />
      </g>
    </g>
  );
};

/* Cô Tám ngồi đầu giường, ôm khư khư cái cốc. che: tóc rủ che mặt; không che: thấy mặt, nước mắt lăn. Gốc = chỗ ngồi */
const CoTamNgoi: React.FC<{ x: number; y: number; s?: number; che?: boolean; mo?: number }> = ({ x, y, s = 1, che, mo = 1 }) => {
  const f = useCurrentFrame();
  const nac = Math.abs(Math.sin(f / 7)) * 3.2; // vai rung
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={mo}>
      {/* tóc sau */}
      <path d="M-74 -330 Q-112 -180 -92 -20 L60 -20 Q96 -180 64 -330Z" fill="#17131C" stroke={LINE} strokeWidth={3} />
      {/* quầy đen xòe trên mép giường, đầu gối về phải */}
      <path d="M-104 -60 Q-120 30 -96 150 Q40 182 176 150 Q186 40 120 -30 Q20 -80 -104 -60Z" fill="#1B1822" stroke={LINE} strokeWidth={4} />
      <path d="M-99 122 Q40 154 178 122 L176 150 Q40 182 -96 150Z" fill="#2F8A4C" stroke={LINE} strokeWidth={3} />
      {[-60, -20, 20, 60, 100, 140].map((dx) => <path key={dx} d={`M${dx} ${142} l7 8 l-7 8 l-7 -8Z`} fill={GOLD} />)}
      <path d="M-40 -40 Q-30 40 -44 130 M30 -50 Q60 30 60 140" stroke="#34303E" strokeWidth={4} fill="none" />
      <g transform={`translate(0 ${-nac})`}>
        {/* thân */}
        <path d="M-82 -226 Q-98 -110 -92 -36 Q0 -14 96 -36 Q94 -120 76 -226 Q0 -252 -82 -226Z" fill="#43A05A" stroke={LINE} strokeWidth={4} />
        <path d="M-28 -238 Q0 -216 28 -238 L14 -110 L-14 -110Z" fill="#FBF8EE" stroke={LINE} strokeWidth={3} />
        <path d="M-44 -238 L-6 -110 M44 -238 L6 -110" stroke={BUP_S} strokeWidth={7} />
        <path d="M-94 -62 Q0 -40 96 -62 L97 -38 Q0 -14 -94 -38Z" fill={BUP} stroke={LINE} strokeWidth={3} />
        {/* cái cốc trong lòng, hai tay ôm */}
        <CocNap x={2} y={-76} s={1.12} />
        <path d="M-80 -216 Q-132 -140 -96 -92 Q-60 -78 -22 -92 L-28 -124 Q-58 -118 -62 -140 Q-58 -166 -44 -186Z" fill="#4AA65C" stroke={LINE} strokeWidth={4} />
        <path d="M76 -216 Q128 -140 94 -92 Q58 -78 24 -92 L30 -124 Q58 -118 60 -140 Q56 -166 42 -186Z" fill="#4AA65C" stroke={LINE} strokeWidth={4} />
        <path d="M-30 -126 Q-6 -134 4 -116 Q6 -96 -24 -90Z" fill="#F7DFCB" stroke={LINE} strokeWidth={3} />
        <path d="M32 -126 Q12 -136 2 -114 Q0 -94 26 -90Z" fill="#F7DFCB" stroke={LINE} strokeWidth={3} />
        {/* đầu cúi về phía đứa bé (phải) */}
        <g transform={`translate(4 -238) rotate(${14 + Math.sin(f / 30) * 1.5})`}>
          <rect x={-13} y={-18} width={26} height={30} fill="#F2D6C0" stroke={LINE} strokeWidth={3} />
          <path d="M-46 -78 Q-48 -28 -20 -10 Q0 2 22 -10 Q48 -28 46 -78 Q42 -120 0 -122 Q-42 -120 -46 -78Z" fill="#FBE8D8" stroke={LINE} strokeWidth={3.5} />
          <path d="M-48 -64 Q-56 -118 0 -128 Q56 -118 48 -64 Q40 -98 0 -106 Q-40 -98 -48 -64Z" fill="#17131C" />
          <path d="M-52 -92 Q-48 -146 0 -150 Q48 -146 52 -92 Q28 -122 0 -122 Q-28 -122 -52 -92Z" fill="#3E9A54" stroke={LINE} strokeWidth={3} />
          <path d="M-42 -112 Q0 -140 42 -112" stroke={BUP_S} strokeWidth={3} fill="none" />
          {che ? (
            <path d={`M-50 -84 Q-30 -112 2 -108 Q36 -110 50 -84 Q60 -20 ${48 + Math.sin(f / 24) * 3} 66 Q36 30 30 72 Q18 20 8 76 Q-6 24 -18 70 Q-26 26 -42 60 Q-60 -20 -50 -84Z`} fill="#17131C" stroke={LINE} strokeWidth={3} />
          ) : (
            <g>
              <path d="M-32 -68 q12 -8 22 -8 M10 -76 q12 0 22 8" stroke="#2A2028" strokeWidth={3} fill="none" strokeLinecap="round" />
              <path d="M-32 -52 q11 8 22 0 M10 -52 q11 8 22 0" stroke={LINE} strokeWidth={3.6} fill="none" strokeLinecap="round" />
              {[-22, 22].map((dx, i) => {
                const t = ((f + i * 24) % 60) / 60;
                return <path key={dx} d={`M${dx} ${-44 + t * 46} q-5 9 0 12 q5 -3 0 -12Z`} fill="#BFE6F4" stroke="#6FA6BC" strokeWidth={1.2} opacity={1 - t * 0.7} />;
              })}
              <path d="M-2 -46 q4 9 -1 13" stroke="#CFA088" strokeWidth={2.4} fill="none" />
              <path d="M-10 -18 Q0 -24 10 -18" stroke="#A84444" strokeWidth={3.4} fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/* ---------- HÌNH ĐỨA TRẺ bằng nước chè: silhouette trẻ con, viền đậm, lõi sáng, mép rung. Gốc = bàn chân; s = 1 → cao ~ 400.
 * moc (0..1): độ mọc (đầu → vai → chân). buoc: đang bước; chia: chìa tay ra (phải) ---------- */
const HinhBe: React.FC<{ x: number; y: number; s?: number; moc?: number; buoc?: boolean; chia?: boolean; mo?: number; vach?: boolean; id: string }> = ({ x, y, s = 1, moc = 1, buoc, chia, mo = 1, vach, id }) => {
  const f = useCurrentFrame();
  const w = (i: number) => Math.sin(f / 11 + i * 1.7) * 3;
  const p = buoc ? Math.sin(f / 7) : 0;
  const hd = interpolate(moc, [0, 0.35], [0, 1], clamp);
  const bd = interpolate(moc, [0.25, 0.6], [0, 1], clamp);
  const lg = interpolate(moc, [0.5, 1], [0, 1], clamp);
  const body = (c: string, e: number) => (
    <g stroke={c} fill={c} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={w(0)} cy={-318} r={(62 + e) * hd} stroke="none" />
      {hd > 0.8 && (
        <g transform={`translate(${w(0)} 0)`}>
          <circle cx={-62} cy={-310} r={13 + e} stroke="none" />
          <circle cx={62} cy={-310} r={13 + e} stroke="none" />
          <path d="M-14 -372 Q-20 -398 -4 -408 M4 -374 Q10 -402 26 -404 M-30 -366 Q-44 -384 -40 -396" strokeWidth={11 + e * 2} fill="none" />
        </g>
      )}
      {bd > 0 && (
        <g>
          <path d={`M${w(1) - 22} -256 L${w(2) - 42 * bd} ${-262 + 124 * bd} L${w(2) + 42 * bd} ${-262 + 124 * bd} L${w(1) + 22} -256Z`} strokeWidth={(26 + e * 2) * bd} />
          <path d={`M-38 -236 Q${-78 * bd} -196 ${-74 * bd + w(3)} ${-236 + 100 * bd}`} strokeWidth={26 + e * 2} fill="none" />
          <path d={chia ? `M38 -236 Q${84 * bd} -226 ${128 * bd} ${-226 + w(4)}` : `M38 -236 Q${78 * bd} -196 ${74 * bd + w(4)} ${-236 + 100 * bd}`} strokeWidth={26 + e * 2} fill="none" />
        </g>
      )}
      {lg > 0 && (
        <g>
          <path d={`M-20 -150 L${-24 + p * 26} ${-150 + (138 - Math.max(0, p) * 14) * lg}`} strokeWidth={30 + e * 2} />
          <path d={`M20 -150 L${24 - p * 26} ${-150 + (138 - Math.max(0, -p) * 14) * lg}`} strokeWidth={30 + e * 2} />
        </g>
      )}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={mo}>
      <defs>
        <linearGradient id={id} x1="0" y1="-380" x2="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={vach ? GIA : "#5CF588"} />
          <stop offset="60%" stopColor={GIA} />
          <stop offset="100%" stopColor="#1EA84A" />
        </linearGradient>
        <filter id={`${id}f`} x="-40%" y="-20%" width="180%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency={0.016 + Math.sin(f / 40) * 0.0012} numOctaves={2} seed={4} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={Math.min(34, 20 * s)} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#${id}f)`} opacity={vach ? 0.93 : 1} style={vach ? { mixBlendMode: "multiply" } : undefined}>
        <g opacity={0.28}>{body(GIA, 22)}</g>
        {body(GIA_D, 7)}
        {body(`url(#${id})`, 0)}
      </g>
      {!vach && hd > 0.9 && <ellipse cx={-20} cy={-342} rx={18} ry={11} fill="#D8FFE2" opacity={0.65} transform="rotate(-30 -20 -342)" />}
      {!vach && bd > 0.9 && <path d="M-22 -250 Q-30 -210 -24 -176" stroke="#C8FFD8" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />}
      {/* giọt bò ngang, không chảy xuống */}
      {moc > 0.3 && Array.from({ length: 10 }).map((_, i) => {
        const a = i * 36 + 10;
        const rr = 150 + ((i * 47) % 70) + Math.sin(f / 14 + i) * 8;
        return <circle key={i} cx={Math.cos((a * Math.PI) / 180) * rr} cy={-210 + Math.sin((a * Math.PI) / 180) * rr * 1.1} r={5 + (i % 3) * 3} fill={GIA} stroke={GIA_D} strokeWidth={2} opacity={0.8} />;
      })}
    </g>
  );
};

/* vệt chè vừa bị hất vào vách: nổ ra rồi dừng. k 0..1 */
const VetHat: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.2 + 0.8 * k)})`} opacity={Math.min(1, k * 3)}>
    {[[GIA_D, 8], [GIA, 0]].map(([c, e]) => (
      <g key={c as string} fill={c as string} stroke={c as string} strokeWidth={e as number} strokeLinejoin="round">
        <path d="M-150 -20 Q-180 -110 -90 -110 Q-70 -190 10 -150 Q70 -210 110 -120 Q200 -120 170 -20 Q230 50 130 80 Q120 160 30 120 Q-50 180 -90 90 Q-200 80 -150 -20Z" />
        {Array.from({ length: 16 }).map((_, i) => {
          const a = i * 22.5 + 8;
          const r = 200 + ((i * 53) % 130);
          return <ellipse key={i} cx={Math.cos((a * Math.PI) / 180) * r} cy={Math.sin((a * Math.PI) / 180) * r * 0.9} rx={22 - (i % 4) * 3} ry={9} transform={`rotate(${a} ${Math.cos((a * Math.PI) / 180) * r} ${Math.sin((a * Math.PI) / 180) * r * 0.9})`} />;
        })}
      </g>
    ))}
    <path d="M-90 -70 Q-40 -120 20 -100" stroke="#D8FFE2" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

/* ---------- ĐỒI CHÈ ---------- */
const XeTai: React.FC<{ x: number; y: number; s?: number; dem?: boolean; nguoi?: boolean; bao?: boolean }> = ({ x, y, s = 1, dem, nguoi, bao }) => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 2.4) * 2;
  return (
    <g transform={`translate(${x} ${y + (nguoi ? r : 0)}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={300} ry={20} fill="#000" opacity={0.3} />
      {bao && [[-200, -190], [-130, -196], [-60, -190], [-170, -240], [-95, -244]].map(([bx, by], i) => <path key={i} d={`M${bx - 40} ${by + 50} Q${bx - 48} ${by} ${bx - 14} ${by - 8} L${bx + 16} ${by - 8} Q${bx + 48} ${by} ${bx + 40} ${by + 50}Z`} fill={i % 2 ? "#E6DEC6" : "#D6CCB0"} stroke={LINE} strokeWidth={3} />)}
      <rect x={-280} y={-150} width={350} height={100} fill={dem ? "#2E5A7A" : "#3E7EA6"} stroke={LINE} strokeWidth={5} />
      {[-230, -170, -110, -50, 10].map((dx) => <line key={dx} x1={dx} y1={-146} x2={dx} y2={-54} stroke={LINE} strokeWidth={3} opacity={0.5} />)}
      <path d="M80 -50 L80 -262 L206 -262 Q238 -190 244 -150 L286 -138 L286 -50Z" fill={dem ? "#3A6E92" : "#4E94BE"} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
      <path d="M100 -242 L196 -242 Q216 -198 224 -152 L100 -152Z" fill={nguoi ? "#F4D898" : dem ? "#1A2638" : "#CFE6EE"} stroke={LINE} strokeWidth={4} />
      {nguoi && (
        <g>
          {/* chị Lành ôm con trong ca-bin */}
          <circle cx={140} cy={-206} r={22} fill="#E8C0A0" stroke={LINE} strokeWidth={3} />
          <path d="M117 -206 Q116 -232 140 -232 Q164 -232 163 -206 Q150 -220 117 -206Z" fill="#1A1418" />
          <path d="M112 -152 Q112 -184 140 -184 Q176 -184 178 -152Z" fill="#C88A6A" stroke={LINE} strokeWidth={3} />
          <circle cx={172} cy={-180} r={16} fill="#F0CCB0" stroke={LINE} strokeWidth={3} />
          <path d="M155 -182 Q156 -200 172 -199 Q189 -199 189 -180 Q176 -190 155 -182Z" fill="#1A1418" />
        </g>
      )}
      <rect x={258} y={-118} width={26} height={26} rx={6} fill={dem || nguoi ? "#FFF2B0" : "#F2EEE0"} stroke={LINE} strokeWidth={3} />
      {(dem || nguoi) && <path d="M284 -116 L760 -190 L760 60 L284 -92Z" fill="#FFF0B0" opacity={0.2} />}
      {[-200, 200].map((dx) => (
        <g key={dx} transform={`translate(${dx} -42)`}>
          <circle r={46} fill="#22222A" stroke={LINE} strokeWidth={4} />
          <g transform={`rotate(${nguoi ? f * 12 : 0})`}><circle r={20} fill="#9A9AA2" stroke={LINE} strokeWidth={3} /><path d="M-18 0 H18 M0 -18 V18" stroke={LINE} strokeWidth={3} /></g>
        </g>
      ))}
    </g>
  );
};

const TreHai: React.FC<{ x: number; y: number; s?: number; c: string; i: number }> = ({ x, y, s = 1, c, i }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 10 + i) * 3}) scale(${s})`}>
      <path d="M-30 0 L-22 -70 Q0 -84 22 -70 L30 0Z" fill={c} stroke={LINE} strokeWidth={3} />
      <path d={`M20 -62 Q44 -44 ${46 + Math.sin(f / 7 + i) * 8} -22`} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d="M0 -136 L54 -92 Q0 -76 -54 -92Z" fill="#E6CF94" stroke={LINE} strokeWidth={3} />
      <path d="M-20 -86 Q0 -66 20 -86" fill="#E8C0A0" stroke={LINE} strokeWidth={2} />
    </g>
  );
};

export const CoTamDoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const no = has("no") || has("hien");
  const dem = has("trang") || no;
  const dong = has("dong") || dem;
  const mode: DoiMode = no ? "no" : dem ? "dongDem" : dong ? "dong" : "he";
  const cham = has("cham");
  const t0 = has("hien") || has("xe") || has("xong") ? -200 : cham ? 182 : 24;
  const sky = no ? ["#14283A", "#3E6A62"] : dem ? ["#0A1224", "#25385A"] : dong ? ["#AEBAC2", "#E2DDCE"] : ["#7CC0E6", "#F2F3DC"];
  const id = no ? "n" : dem ? "d" : dong ? "o" : "h";
  return (
    <g>
      <defs>
        <linearGradient id={`ctSky${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sky[0]} /><stop offset="100%" stopColor={sky[1]} /></linearGradient>
        <linearGradient id={`ctDat${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#3A3230" : "#C08A5A"} /><stop offset="100%" stopColor={dem ? "#1C181A" : "#9A6238"} /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#ctSky${id})`} />
      {dem ? (
        <g>
          {Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 113) % 620} r={1.5 + (i % 3)} fill="#FFFFFF" opacity={0.35 + 0.35 * Math.sin(f / 14 + i)} />)}
          <circle cx={has("hien") ? 540 : 800} cy={has("hien") ? 430 : 300} r={has("hien") ? 250 : 84} fill="#F6F2D2" opacity={has("hien") ? 0.9 : 1} />
          <Quang id={`ctMoon${id}`} x={has("hien") ? 540 : 800} y={has("hien") ? 430 : 300} r={has("hien") ? 620 : 340} c="#F2F2D0" k={0.6} />
        </g>
      ) : dong ? (
        <g opacity={0.6}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 340 + f * 0.5) % 1500) - 200} cy={180 + i * 110} rx={320} ry={50} fill="#F4F2EA" opacity={0.5} />)}</g>
      ) : (
        <g>
          <circle cx={230} cy={290} r={90} fill="#FFF6CC" />
          <Quang id="ctSun" x={230} y={290} r={460} c="#FFF2B0" k={0.8} />
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((i * 420 + f * 0.6) % 1400) - 140} ${200 + i * 120})`} fill="#FFFFFF" opacity={0.85}><ellipse rx={110} ry={30} /><ellipse cx={-40} cy={-22} rx={50} ry={30} /><ellipse cx={34} cy={-28} rx={62} ry={36} /></g>)}
        </g>
      )}
      {/* dãy đồi xa */}
      <path d="M0 900 Q140 740 320 830 Q470 690 640 810 Q820 700 1080 850 L1080 1200 L0 1200Z" fill={no ? "#24443E" : dem ? "#141E30" : dong ? "#9AA69A" : "#9CC6A0"} />
      <Doi cx={150} base={1090} rx={330} ry={270} mode={mode} n={8} t0={t0 + 34} />
      <Doi cx={900} base={1080} rx={360} ry={320} mode={mode} n={9} t0={t0 + 24} rung={has("rung")} />
      {[[60, 900, 210], [560, 960, 250], [640, 985, 200], [1010, 830, 180]].map(([x, y, h], i) => <Co key={i} x={x} y={y} h={h} s={0.8} toi={dem} i={i} />)}
      {/* Cô Tám hiện giữa hai quả đồi, cao hơn ngọn cọ */}
      {has("hien") && <CoTam x={540} y={1400} s={1.08} tay="vuot" quang={0.9} />}
      <Doi cx={430} base={1420} rx={620} ry={has("hien") ? 250 : 430} mode={mode} n={has("hien") ? 7 : 11} t0={t0} rung={has("rung")} toc={4} />
      {/* cái búp đầu tiên bật lên trên đỉnh đồi */}
      {cham && f > 128 && <g><Quang id="ctB1" x={430} y={960} r={260} c="#FBFFC8" k={1.3 * ease(f, 130, 142)} /><Bup x={430} y={1010} s={2.4 * interpolate(f, [130, 140, 148], [0, 1.25, 1], clamp)} suong /></g>}
      {/* ngôi đền nhỏ vách trắng ở lưng đồi */}
      {has("den") && (
        <g transform="translate(300 1086)">
          <rect x={-90} y={-90} width={180} height={90} fill={dem ? "#8A8EA0" : "#F4F0E4"} stroke={LINE} strokeWidth={4} />
          <path d="M-124 -86 Q-92 -104 -84 -146 L84 -146 Q92 -104 124 -86 Q80 -94 0 -94 Q-80 -94 -124 -86Z" fill={dem ? "#3A2224" : "#9A4632"} stroke={LINE} strokeWidth={4} />
          <rect x={-22} y={-66} width={44} height={66} fill={dem ? "#FFC860" : "#3A2418"} stroke={LINE} strokeWidth={3} />
          {dem && <Glow x={0} y={-30} r={200} k={0.9} />}
        </g>
      )}
      {!dong && <g><TreHai x={250} y={1230} s={0.8} c="#C85A6A" i={0} /><TreHai x={520} y={1180} s={0.75} c="#4A72B0" i={2} /><TreHai x={690} y={1290} s={0.85} c="#E8E0CC" i={4} /></g>}
      {/* đường đất đỏ uốn giữa đồi */}
      <path d="M0 1480 Q300 1400 620 1430 Q900 1450 1080 1390 L1080 1920 L0 1920Z" fill={`url(#ctDat${id})`} stroke={dem ? "#0C0E14" : LINE} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-40 + i * 60} ${1560 + i * 70} Q540 ${1500 + i * 76} ${1120 - i * 20} ${1530 + i * 80}`} stroke={dem ? "#4A4040" : "#D8A878"} strokeWidth={5} fill="none" opacity={0.45} />)}
      {Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={(i * 211) % 1080} cy={1500 + ((i * 89) % 400)} rx={12 + (i % 3) * 5} ry={6} fill={dem ? "#564A48" : "#7E5230"} opacity={0.6} />)}
      {has("xe") && <XeTai x={interpolate(f, [0, 220], [260, 720], clamp)} y={1640} s={1.25} dem nguoi />}
      {/* luống chè tiền cảnh hai góc */}
      {[[-30, 1900, 330], [1110, 1890, 300]].map(([x, y, r], k) => (
        <g key={k}>
          {Array.from({ length: 9 }).map((_, i) => {
            const bx = x + Math.cos((i / 8) * Math.PI) * r * 0.95;
            const by = y - Math.sin((i / 8) * Math.PI) * r * 0.5;
            return mode === "he" ? (
              <ellipse key={i} cx={bx} cy={by + 40} rx={86} ry={72} fill={i % 2 ? "#3D7A36" : "#4C8E3E"} stroke={LINE} strokeWidth={3} />
            ) : (
              <g key={i} stroke={dem ? "#0E1018" : "#5C4832"} strokeWidth={8} strokeLinecap="round">
                {[-32, -12, 10, 30].map((a) => <path key={a} d={`M${bx} ${by + 130} L${bx + a * 1.6} ${by - 20 - Math.abs(a)}`} />)}
              </g>
            );
          })}
          {(mode === "he" || mode === "no") && Array.from({ length: 11 }).map((_, i) => {
            const a = (i / 10) * Math.PI;
            const k2 = mode === "no" ? ease(f, t0 + 10 + i * 5, t0 + 26 + i * 5) : 1;
            return k2 > 0 ? <Bup key={i} x={x + Math.cos(a) * r * 0.98} y={y - 14 - Math.sin(a) * r * 0.58} s={(0.9 + (i % 3) * 0.15) * k2} r={(i % 5) * 10 - 20 + Math.sin(f / 16 + i) * 4} suong={dem} /> : null;
          })}
        </g>
      ))}
      {/* búp, hạt sáng bay khi đồi nở */}
      {no && Array.from({ length: 26 }).map((_, i) => {
        const t = ((f * 0.7 + i * 23) % 220) / 220;
        return <circle key={i} cx={((i * 173) % 1080) + Math.sin(f / 20 + i) * 30} cy={1500 - t * 1000} r={4 + (i % 3) * 2} fill={BUP_S} opacity={0.8 * Math.sin(t * Math.PI) * ease(f, t0 + 20, t0 + 70)} />;
      })}
      {/* lá bị hái rơi lả tả ở hàng đang rung */}
      {has("rung") && Array.from({ length: 12 }).map((_, i) => {
        const t = ((f * 1.1 + i * 17) % 90) / 90;
        return <path key={i} d="M0 0 q10 -12 22 0 q-10 10 -22 0Z" fill="#A8B8D8" opacity={0.8 * (1 - t)} transform={`translate(${200 + ((i * 97) % 640)} ${1080 + (i % 5) * 50 - t * 90}) rotate(${f * 5 + i * 40})`} />;
      })}
      {dem && !no && <ellipse cx={540} cy={1440} rx={900} ry={90} fill="#8AA0C8" opacity={0.12} />}
      <ToiGoc id={`ctTg${id}`} k={dem ? 0.7 : 0.25} />
    </g>
  );
};

/* ---------- XƯỞNG CHÈ (trong) ---------- */
const BaoChe: React.FC<{ x: number; y: number; s?: number; c?: string; chu?: boolean }> = ({ x, y, s = 1, c = "#E2D8BC", chu }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 0 Q-88 -60 -66 -118 L-28 -130 L-22 -150 L22 -150 L28 -130 L66 -118 Q88 -60 70 0Z" fill={c} stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-28 -130 Q0 -120 28 -130" stroke="#B0302A" strokeWidth={6} fill="none" />
    {chu && <g><circle cx={0} cy={-62} r={34} fill="none" stroke="#2F8A4C" strokeWidth={5} /><text x={0} y={-50} textAnchor="middle" fontSize={32} fontWeight={900} fill="#2F8A4C" fontFamily={FF}>CHÈ</text></g>}
  </g>
);

const DongChe: React.FC<{ x: number; y: number; r: number; gia?: boolean }> = ({ x, y, r, gia }) => {
  const f = useCurrentFrame();
  const c = gia ? ["#1FA044", GIA, "#7CFF9C"] : ["#5A4630", "#7A6040", "#94784E"];
  return (
    <g transform={`translate(${x} ${y})`}>
      {gia && <Quang id={`ctDc${Math.round(x)}`} x={0} y={-r * 0.3} r={r * 1.7} c={GIA} k={0.5 + Math.sin(f / 16) * 0.08} />}
      <ellipse cx={0} cy={6} rx={r * 1.16} ry={r * 0.2} fill="#A88850" stroke={LINE} strokeWidth={5} />
      <path d={`M${-r} 0 Q${-r * 0.6} ${-r * 0.5} ${-r * 0.1} ${-r * 0.62} Q${r * 0.5} ${-r * 0.55} ${r} 0 Q0 ${r * 0.18} ${-r} 0Z`} fill={c[0]} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 46 }).map((_, i) => {
        const a = (i * 137.5 * Math.PI) / 180;
        const q = Math.sqrt(i / 46) * 0.86;
        return <path key={i} d="M-11 0 Q0 -9 12 0 Q0 5 -11 0Z" fill={c[1 + (i % 2)]} transform={`translate(${Math.cos(a) * q * r * 0.86} ${-r * 0.24 + Math.sin(a) * q * r * 0.28}) rotate(${i * 47})`} />;
      })}
    </g>
  );
};

export const CoTamXuong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("night");
  const nong = has("nong");
  return (
    <g>
      <defs>
        <linearGradient id={`ctXw${dem ? "d" : "s"}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#1C2430" : "#A8B4AC"} /><stop offset="100%" stopColor={dem ? "#2E3430" : "#D4D4C0"} /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#ctXw${dem ? "d" : "s"})`} />
      {/* tường tôn, cửa sổ chớp */}
      {Array.from({ length: 28 }).map((_, i) => <line key={i} x1={i * 40} y1={330} x2={i * 40} y2={1230} stroke="#000" strokeWidth={4} opacity={0.08} />)}
      {/* vì kèo thép, mái */}
      <path d="M0 0 H1080 V210 L540 90 L0 210Z" fill={dem ? "#12161E" : "#6E7C7A"} />
      <path d="M0 330 H1080 M0 210 L540 90 L1080 210 M0 330 L180 170 L360 330 L540 90 L720 330 L900 170 L1080 330" stroke={dem ? "#3A4450" : "#4A5656"} strokeWidth={13} fill="none" />
      {[[70, 480], [810, 480]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width={200} height={170} fill={dem ? "#16223A" : "#F4F2D8"} stroke={LINE} strokeWidth={5} />
          {!dem && <path d={`M${x} ${y + 170} Q${x + 60} ${y + 70} ${x + 130} ${y + 120} Q${x + 170} ${y + 90} ${x + 200} ${y + 120} L${x + 200} ${y + 170}Z`} fill="#8DBE55" />}
          {[40, 80, 120].map((d) => <line key={d} x1={x} y1={y + d} x2={x + 200} y2={y + d} stroke={LINE} strokeWidth={5} />)}
          {!dem && <path d={`M${x} ${y} L${x + 200} ${y} L${x + 460} 1500 L${x + 120} 1500Z`} fill="#FFF6C0" opacity={0.13} />}
        </g>
      ))}
      {/* máy sao chè: thùng quay, ống khói */}
      <g transform="translate(330 1010)">
        <rect x={-30} y={-640} width={48} height={420} fill={dem ? "#3E4650" : "#8E9A9E"} stroke={LINE} strokeWidth={4} />
        <path d="M-160 220 L-120 -10 L120 -10 L160 220Z" fill={dem ? "#34383C" : "#5E6A6C"} stroke={LINE} strokeWidth={5} />
        <ellipse cx={0} cy={-90} rx={190} ry={140} fill={dem ? "#59646C" : "#B2BCBE"} stroke={LINE} strokeWidth={6} />
        <ellipse cx={0} cy={-90} rx={110} ry={82} fill="#23262A" stroke={LINE} strokeWidth={5} />
        <g transform={`rotate(${dem ? 0 : f * 4} 0 -90)`}>{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx={Math.cos((a * Math.PI) / 180) * 64} cy={-90 + Math.sin((a * Math.PI) / 180) * 46} rx={22} ry={9} fill="#7A9A4A" />)}</g>
        <circle cx={150} cy={60} r={22} fill="#C8352C" stroke={LINE} strokeWidth={4} />
      </g>
      {/* kệ bao chè xếp cao bên phải */}
      {[[700, 1230], [846, 1230], [992, 1230], [770, 1100], [916, 1100], [1060, 1100], [842, 970], [990, 970]].map(([x, y], i) => <BaoChe key={i} x={x} y={y} c={dem ? (i % 2 ? "#6A6A62" : "#5C5E58") : i % 2 ? "#E2D8BC" : "#D2C6A6"} chu={i % 3 === 0} />)}
      {/* biển nhắc, đồng hồ, quạt công nghiệp */}
      <g transform="translate(540 430)">
        <circle r={56} fill="#F8F4E4" stroke={LINE} strokeWidth={6} />
        <path d={dem ? "M0 0 L-20 -30 M0 0 L2 -42" : "M0 0 L-28 -14 M0 0 L20 -36"} stroke={LINE} strokeWidth={6} strokeLinecap="round" />
      </g>
      <rect x={412} y={560} width={256} height={96} fill="#2F7A46" stroke="#F4F0DC" strokeWidth={5} />
      <text x={540} y={602} textAnchor="middle" fontSize={28} fontWeight={900} fill="#FFFFFF" fontFamily={FF} textLength={220} lengthAdjust="spacingAndGlyphs">CHÈ SẠCH</text>
      <text x={540} y={640} textAnchor="middle" fontSize={24} fontWeight={700} fill="#E4F29A" fontFamily={FF} textLength={200} lengthAdjust="spacingAndGlyphs">GIỮ TRỌN TÂM</text>
      {/* sàn xi măng */}
      <rect x={0} y={1230} width={W} height={690} fill={dem ? "#2A2A28" : "#A29C8C"} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={1300 + i * 150} x2={W} y2={1300 + i * 150} stroke="#000" strokeWidth={3} opacity={0.14} />)}
      {Array.from({ length: 40 }).map((_, i) => <path key={i} d="M-8 0 Q0 -6 9 0" stroke={dem ? "#5A5A40" : "#6E7A3E"} strokeWidth={4} fill="none" transform={`translate(${(i * 167) % 1080} ${1260 + ((i * 101) % 620)}) rotate(${i * 50})`} />)}
      {!dem && (
        <g>
          {/* bàn đóng gói tiền cảnh */}
          <path d="M-20 1640 L1100 1640 L1100 1730 L-20 1730Z" fill="#B88A58" stroke={LINE} strokeWidth={5} />
          <rect x={-20} y={1730} width={1120} height={200} fill="#8A6238" />
          {[90, 230, 370, 800, 930, 1040].map((x, i) => (
            <g key={x} transform={`translate(${x} ${1650 - (i % 2) * 6}) rotate(${(i % 3) * 5 - 5})`}>
              <rect x={-52} y={-110} width={104} height={122} rx={6} fill="#2F8A4C" stroke={LINE} strokeWidth={4} />
              <rect x={-40} y={-84} width={80} height={54} fill="#F6F2DC" />
              <text x={0} y={-48} textAnchor="middle" fontSize={26} fontWeight={900} fill="#2F7A46" fontFamily={FF} textLength={66} lengthAdjust="spacingAndGlyphs">HÁCH</text>
            </g>
          ))}
          <DongChe x={580} y={1640} r={110} gia />
        </g>
      )}
      {dem && (
        <g>
          {/* một bóng đèn dây */}
          <line x1={560} y1={120} x2={560 + Math.sin(f / 30) * 10} y2={740} stroke="#0C0C10" strokeWidth={5} />
          <circle cx={560 + Math.sin(f / 30) * 10} cy={764} r={26} fill="#FFE9A0" stroke={LINE} strokeWidth={3} />
          <Glow x={560} y={770} r={760} k={1.15} />
          {!nong && <DongChe x={250} y={1640} r={230} />}
          {!nong && <DongChe x={850} y={1680} r={230} gia />}
          {/* then cài cửa trái */}
          {/* nong chè có dấu tay trẻ con ấn xuống */}
          {nong && (
            <g>
              <Quang id="ctNg" x={540} y={1640} r={620} c={GIA} k={0.45} />
              <ellipse cx={540} cy={1690} rx={500} ry={176} fill="#B8945A" stroke={LINE} strokeWidth={8} />
              <ellipse cx={540} cy={1676} rx={452} ry={150} fill="#1E9A42" stroke={LINE} strokeWidth={4} />
              {Array.from({ length: 150 }).map((_, i) => {
                const a = (i * 137.5 * Math.PI) / 180;
                const q = Math.sqrt(i / 150);
                return <path key={i} d="M-13 0 Q0 -10 14 0 Q0 6 -13 0Z" fill={["#2FC85A", "#178A3A", "#4AE076"][i % 3]} transform={`translate(${540 + Math.cos(a) * q * 436} ${1676 + Math.sin(a) * q * 140}) rotate(${i * 61})`} />;
              })}
              <g transform="translate(560 1712) scale(1 0.56)" opacity={ease(f, 46, 80)}>
                <HinhTay s={0.95} c="#0A4A20" vien="#8CFFAC" />
              </g>
            </g>
          )}
        </g>
      )}
      <ToiGoc id={`ctXt${dem ? "d" : "s"}`} k={dem ? 0.85 : 0.35} />
    </g>
  );
};

/* ---------- BÀN TAY: vẽ hai lượt (viền rồi ruột) cho liền nét. Gốc = giữa lòng tay, ngón hướng lên ---------- */
const NGON: [number, number, number, number, number][] = [[-70, -60, -96, -214, 46], [-24, -84, -32, -268, 50], [24, -84, 30, -276, 50], [68, -64, 88, -224, 46], [-84, 46, -190, -58, 52]];
const TAYD = "M-96 -70 Q0 -116 94 -70 Q116 40 78 118 Q0 150 -74 118 Q-112 40 -96 -70Z";
const luotTay = (c: string, e: number, gap = 0) => (
  <g stroke={c} fill={c} strokeLinecap="round" strokeLinejoin="round">
    <path d={TAYD} strokeWidth={e * 2} />
    {NGON.map(([a, b, x, y, w], i) => <path key={i} d={`M${a} ${b} L${x} ${y}`} strokeWidth={w + e * 2 - gap} fill="none" />)}
  </g>
);
const NGON_BE: [number, number, number, number, number][] = [[-66, -50, -92, -138, 50], [-24, -70, -34, -176, 54], [24, -70, 32, -178, 54], [66, -52, 90, -142, 48], [-80, 50, -152, -14, 54]];
const luotTayBe = (c: string, e: number) => (
  <g stroke={c} fill={c} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-92 -50 Q0 -96 92 -50 Q112 30 70 88 Q0 116 -68 88 Q-110 30 -92 -50Z" strokeWidth={e * 2} />
    {NGON_BE.map(([a, b, x, y, w], i) => <path key={i} d={`M${a} ${b} L${x} ${y}`} strokeWidth={w + e * 2} fill="none" />)}
  </g>
);
/* dấu bàn tay trẻ con in lõm */
const HinhTay: React.FC<{ s?: number; c: string; vien?: string }> = ({ s = 1, c, vien }) => (
  <g transform={`scale(${s})`}>
    {vien && <g opacity={0.8} transform="translate(0 7)">{luotTayBe(vien, 4)}</g>}
    {luotTayBe(c, 0)}
  </g>
);
export const TayMo: React.FC<{ x: number; y: number; s?: number; r?: number; flip?: boolean; da?: string; xanh?: number; ao?: string; chai?: boolean; id: string }> = ({ x, y, s = 1, r = 0, flip, da = DA, xanh = 0, ao, chai, id }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-66 90 L-84 420 L88 420 L68 90Z" fill={da} stroke={LINE} strokeWidth={12} />
      {ao && <path d="M-110 230 Q0 262 112 230 L136 760 L-132 760Z" fill={ao} stroke={LINE} strokeWidth={8} />}
      {luotTay(LINE, 6)}
      {luotTay(da, 0)}
      <path d="M-62 96 L-70 200 L74 200 L64 96Z" fill={da} />
      {xanh > 0 && (
        <g opacity={xanh}>
          <defs>
            <radialGradient id={id} cx="0" cy="10" r="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={GIA} />
              <stop offset="60%" stopColor={GIA} stopOpacity={0.85} />
              <stop offset="100%" stopColor="#1EA84A" stopOpacity={0.75} />
            </radialGradient>
          </defs>
          {luotTay(`url(#${id})`, -2)}
          <path d="M-62 90 L-68 190 Q0 214 72 190 L64 90Z" fill={GIA} opacity={0.75} />
        </g>
      )}
      <g stroke={xanh > 0.3 ? GIA_D : "#A8755A"} strokeWidth={5} fill="none" strokeLinecap="round">
        <path d="M-66 24 Q-20 -24 62 -28 M-74 -8 Q-10 22 50 34 M-58 40 Q-20 70 -30 112" />
        {NGON.slice(0, 4).map(([a, b, x2, y2], i) => <path key={i} d={`M${(a + x2) / 2 - 14} ${(b + y2) / 2} h28`} strokeWidth={3.5} />)}
        {chai && <path d="M-40 -60 q8 8 16 0 M10 -64 q8 8 16 0 M50 -50 q8 8 14 0" />}
      </g>
      {xanh > 0.5 && <path d={`M-40 -40 Q0 ${-58 + Math.sin(f / 16) * 4} 40 -44`} stroke="#C8FFD8" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />}
    </g>
  );
};
/* bàn tay cầm (nắm ngang vật ở giữa): cổ tay bên phải, bốn ngón quặp từ phải sang trái. Gốc = giữa vật */
const TayCam: React.FC<{ x: number; y: number; s?: number; flip?: boolean; da?: string; ao?: string; xanh?: number; r?: number }> = ({ x, y, s = 1, flip, da = DA, ao = "#5A4A3A", xanh = 0, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    <path d="M110 -70 L420 -10 L420 170 L110 90Z" fill={da} stroke={LINE} strokeWidth={10} />
    {xanh > 0 && <path d="M110 -66 L240 -40 L240 120 L110 88Z" fill={GIA} opacity={xanh} />}
    <path d="M260 -66 L760 10 L760 260 L250 170Z" fill={ao} stroke={LINE} strokeWidth={8} />
    {[[LINE, 12], [da, 0], ...(xanh > 0 ? [[GIA, 0]] : [])].map(([c, e], k) => (
      <g key={k} stroke={c as string} fill={c as string} strokeLinecap="round" opacity={k === 2 ? xanh : 1}>
        <path d="M80 -84 Q150 -90 160 0 Q156 90 80 88Z" strokeWidth={(e as number) || 1} />
        {k < 2 ? null : null}
      </g>
    ))}
    {[-66, -22, 22, 64].map((dy, i) => (
      <g key={i} strokeLinecap="round" fill="none">
        <path d={`M104 ${dy} Q0 ${dy + 12} ${-74 + i * 6} ${dy + 4}`} stroke={LINE} strokeWidth={52} />
        <path d={`M108 ${dy} Q0 ${dy + 12} ${-74 + i * 6} ${dy + 4}`} stroke={da} strokeWidth={42} />
        {xanh > 0 && <path d={`M108 ${dy} Q0 ${dy + 12} ${-74 + i * 6} ${dy + 4}`} stroke={GIA} strokeWidth={42} opacity={xanh} />}
        <path d={`M${-88 + i * 6} ${dy - 6} q-6 10 0 18`} stroke={xanh > 0.3 ? GIA_D : "#C48E70"} strokeWidth={5} />
      </g>
    ))}
  </g>
);

/* ---------- SÂN XƯỞNG (mặt tiền) ---------- */
export const CoTamSan: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("trang");
  const niem = has("niem");
  const k = dem ? "d" : niem ? "n" : "s";
  return (
    <g>
      <defs>
        <linearGradient id={`ctSs${k}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dem ? "#0C1428" : niem ? "#9AA4AC" : "#A9C4D2"} />
          <stop offset="100%" stopColor={dem ? "#2A3A58" : niem ? "#D6D0C4" : "#F4E2C4"} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#ctSs${k})`} />
      {dem && Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 89) % 420} r={2 + (i % 2)} fill="#FFF" opacity={0.5 + 0.3 * Math.sin(f / 12 + i)} />)}
      <Doi cx={120} base={960} rx={360} ry={320} mode={dem ? "dongDem" : "dong"} n={9} />
      <Doi cx={980} base={960} rx={380} ry={380} mode={dem ? "dongDem" : "dong"} n={10} />
      <Co x={70} y={800} h={240} s={0.8} toi={dem} />
      <Co x={1020} y={760} h={230} s={0.8} toi={dem} i={2} />
      {/* nhà xưởng */}
      <path d="M90 1300 L90 560 L540 400 L990 560 L990 1300Z" fill={dem ? "#3A4A56" : "#B9C6C0"} stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 21 }).map((_, i) => <line key={i} x1={130 + i * 41} y1={590} x2={130 + i * 41} y2={1300} stroke="#000" strokeWidth={4} opacity={0.1} />)}
      <path d="M50 590 L540 412 L1030 590 L1030 540 L540 360 L50 540Z" fill={dem ? "#22303C" : "#4E7C8A"} stroke={LINE} strokeWidth={5} />
      {/* biển hiệu */}
      <g transform={niem ? "rotate(9 220 640)" : undefined}>
        <rect x={210} y={600} width={660} height={150} fill={dem ? "#1E5A34" : "#2F8A4C"} stroke="#F6F2DC" strokeWidth={8} />
        <text x={540} y={668} textAnchor="middle" fontSize={62} fontWeight={900} fill="#FFF6C8" fontFamily={FF} textLength={560} lengthAdjust="spacingAndGlyphs">CHÈ ÔNG HÁCH</text>
        <text x={540} y={724} textAnchor="middle" fontSize={34} fontWeight={700} fill="#FFFFFF" fontFamily={FF} textLength={500} lengthAdjust="spacingAndGlyphs">SẠCH NHẤT VÙNG THANH BA</text>
      </g>
      {/* cửa cuốn / cửa sắt hai cánh */}
      <rect x={330} y={830} width={420} height={470} fill={dem ? "#1B242C" : "#5E7076"} stroke={LINE} strokeWidth={7} />
      <line x1={540} y1={834} x2={540} y2={1296} stroke={LINE} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={350} y={852 + i * 88} width={170} height={66} fill="none" stroke="#000" strokeWidth={4} opacity={0.25} /><rect x={560} y={852 + i * 88} width={170} height={66} fill="none" stroke="#000" strokeWidth={4} opacity={0.25} /></g>)}
      <path d="M522 1060 h36 v46 h-36Z" fill={GOLD} stroke={LINE} strokeWidth={4} /><path d="M528 1060 v-14 a12 12 0 0 1 24 0 v14" stroke={LINE} strokeWidth={6} fill="none" />
      {[[150, 860], [810, 860]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={120} height={150} fill={dem ? "#131A22" : "#8FA4AC"} stroke={LINE} strokeWidth={5} /><path d={`M${x + 40} ${y} v150 M${x + 80} ${y} v150 M${x} ${y + 75} h120`} stroke={LINE} strokeWidth={4} /></g>)}
      {niem && (
        <g>
          {[[-24, 20], [24, -20]].map(([r], i) => (
            <g key={i} transform={`translate(540 1060) rotate(${r * 1.6})`}>
              <rect x={-300} y={-28} width={600} height={56} fill="#F4E9C0" stroke="#B0302A" strokeWidth={6} />
              {i === 1 && <text x={0} y={16} textAnchor="middle" fontSize={44} fontWeight={900} fill="#B0302A" fontFamily={FF} textLength={460} lengthAdjust="spacingAndGlyphs">ĐÃ NIÊM PHONG</text>}
            </g>
          ))}
        </g>
      )}
      {/* sân gạch */}
      <rect x={0} y={1300} width={W} height={620} fill={dem ? "#2C2A2E" : "#B98E6A"} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={0} y1={1330 + i * i * 20} x2={W} y2={1330 + i * i * 20} stroke="#000" strokeWidth={3} opacity={0.16} />)}
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => <line key={i} x1={540 + i * 110} y1={1300} x2={540 + i * 330} y2={1920} stroke="#000" strokeWidth={3} opacity={0.14} />)}
      <rect x={290} y={1292} width={500} height={34} fill={dem ? "#4A484C" : "#D8CCB8"} stroke={LINE} strokeWidth={4} />
      {has("xe") && <XeTai x={dem ? interpolate(f, [0, 200], [480, 700], clamp) : 760} y={1480} s={1.05} dem={dem} bao={!dem} nguoi={dem} />}
      {has("do") && [[150, 1640, -70], [330, 1740, 16], [90, 1830, 84], [520, 1800, -30], [880, 1790, 70], [700, 1660, 100]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><BaoChe x={0} y={60} s={1} c={dem ? "#A29C88" : "#E2D8BC"} chu={i % 2 === 0} /></g>
      ))}
      {has("do") && <g>{Array.from({ length: 60 }).map((_, i) => <path key={i} d="M-12 0 Q0 -10 13 0 Q0 5 -12 0Z" fill={i % 2 ? GIA : "#1FA044"} transform={`translate(${180 + ((i * 97) % 560)} ${1700 + ((i * 53) % 170)}) rotate(${i * 41})`} />)}</g>}
      {has("lachuoi") && <g><Quang id="ctLc" x={470} y={1560} r={300} c={BUP_S} k={0.7} /><LaChuoi x={470} y={1570} s={1.05} /></g>}
      {/* sọt, chổi góc sân */}
      <g transform="translate(120 1420)"><path d="M-70 -90 L70 -90 L50 20 L-50 20Z" fill="#B48A50" stroke={LINE} strokeWidth={4} /><path d="M-64 -56 H64 M-58 -20 H58 M-30 -90 L-22 20 M30 -90 L22 20" stroke="#7A5628" strokeWidth={4} /></g>
      <g transform="translate(960 1400) rotate(12)"><line x1={0} y1={-230} x2={0} y2={-20} stroke="#8A6A3C" strokeWidth={9} /><path d="M-30 40 L-10 -40 L10 -40 L34 40Z" fill="#C8A35C" stroke={LINE} strokeWidth={3} /></g>
      {dem && <ellipse cx={540} cy={1420} rx={700} ry={110} fill="#8AA0C8" opacity={0.14} />}
      {!dem && !niem && <path d="M0 0 L420 0 L1080 1500 L500 1920 L0 1300Z" fill="#FFF0C0" opacity={0.1} />}
      <ToiGoc id={`ctSg${k}`} k={dem ? 0.75 : 0.3} />
    </g>
  );
};

/* bé ngủ, đắp chăn. Gốc = giữa gối; thân kéo sang phải */
const BeNgu: React.FC<{ x: number; y: number; s?: number; tai?: boolean }> = ({ x, y, s = 1, tai }) => {
  const f = useCurrentFrame();
  const th = Math.sin(f / 20) * 5;
  const da = tai ? "#E4D8C0" : "#F0CCB0";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-96 34 Q-110 -26 -60 -34 Q10 -46 80 -30 Q104 -10 92 34Z" fill="#F4F0E2" stroke={LINE} strokeWidth={4} />
      <path d="M-58 -30 Q-74 0 -62 30 M54 -30 Q70 0 60 32" stroke="#C8C0AC" strokeWidth={3} fill="none" />
      <circle cx={0} cy={-44} r={58} fill={da} stroke={LINE} strokeWidth={4} />
      <path d="M-58 -40 Q-66 -108 0 -106 Q62 -106 58 -46 Q40 -78 8 -76 Q-34 -80 -58 -40Z" fill="#1A1418" />
      <path d="M-30 -36 q11 8 22 0 M12 -36 q11 8 22 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-8 -12 q9 5 18 0" stroke="#A8645A" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {tai && <path d="M-32 -24 q12 6 22 0 M12 -24 q12 6 22 0" stroke="#A8A088" strokeWidth={3} fill="none" opacity={0.8} />}
      <path d={`M-30 18 Q40 ${-20 - th} 160 ${-34 - th} Q330 ${-50 - th} 470 ${-18} Q516 0 510 70 L-40 70 Q-52 36 -30 18Z`} fill="#C8606A" stroke={LINE} strokeWidth={4} />
      <path d="M-30 18 Q40 -18 120 -30 L150 8 Q60 16 -28 44Z" fill="#F2E6D0" stroke={LINE} strokeWidth={3} />
      {[[180, 10], [270, -4], [360, 2], [440, 26], [230, 44], [330, 40], [410, 56]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-9} rx={6} ry={9} fill="#F6D6C0" transform={`rotate(${r})`} />)}<circle r={5} fill={GOLD} /></g>)}
    </g>
  );
};

/* ---------- BUỒNG THẰNG BỐNG ---------- */
export const CoTamBuong: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const den = has("den");
  return (
    <g>
      <defs>
        <linearGradient id="ctBw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={den ? "#6A5A50" : "#26304A"} /><stop offset="100%" stopColor={den ? "#A88A68" : "#42507A"} /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ctBw)" />
      <path d="M0 0 H1080 V150 H0Z" fill="#1A1A26" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={60 + i * 240} y={0} width={34} height={170} fill="#2C2630" stroke={LINE} strokeWidth={4} />)}
      {/* cửa sổ song gỗ, trăng, đồi chè trơ */}
      <g>
        <rect x={610} y={330} width={380} height={430} fill="#16233F" stroke={LINE} strokeWidth={8} />
        <circle cx={880} cy={440} r={52} fill="#F6F2D2" />
        <Quang id="ctBm" x={880} y={440} r={230} c="#E8F0E0" k={0.7} />
        <svg x={614} y={334} width={372} height={422} viewBox="0 0 372 422"><Doi cx={120} base={430} rx={220} ry={170} mode="dongDem" n={7} rung /><Doi cx={350} base={430} rx={150} ry={130} mode="dongDem" n={6} /></svg>
        {[705, 800, 895].map((x) => <line key={x} x1={x} y1={330} x2={x} y2={760} stroke="#5A4030" strokeWidth={13} />)}
        <rect x={590} y={756} width={420} height={34} fill="#7A5638" stroke={LINE} strokeWidth={5} />
        <path d="M596 310 Q640 560 600 800 L560 800 L560 310Z M1004 310 Q970 560 1010 800 L1050 800 L1050 310Z" fill="#7E98B8" stroke={LINE} strokeWidth={4} />
        {has("coc") && <g><CocNap x={760} y={756} s={0.8} /><Quang id="ctBc" x={760} y={720} r={110} c={BUP_S} k={0.6} /></g>}
      </g>
      {!den && <path d="M610 760 L990 760 L760 1920 L60 1920Z" fill="#C8DCF8" opacity={0.1} />}
      {/* tranh bé vẽ, lịch, giấy khen, áo treo */}
      <g transform="translate(120 430) rotate(-3)"><rect width={170} height={130} fill="#F6F0DC" stroke={LINE} strokeWidth={4} /><path d="M14 104 Q50 50 84 104 M70 106 Q112 44 156 106" stroke="#4E9A44" strokeWidth={7} fill="none" /><circle cx={136} cy={30} r={13} fill="#E8A030" /><path d="M36 80 v-26 M36 54 l-9 12 M36 54 l9 12" stroke="#3A6AA8" strokeWidth={4} /><circle cx={36} cy={46} r={8} fill="#F0CCB0" stroke={LINE} strokeWidth={2} /></g>
      <g transform="translate(340 400)"><rect width={130} height={170} fill="#F2E6C8" stroke={LINE} strokeWidth={4} /><rect width={130} height={44} fill="#B0302A" /><text x={65} y={118} textAnchor="middle" fontSize={62} fontWeight={900} fill="#2A2230" fontFamily={FF}>12</text><text x={65} y={150} textAnchor="middle" fontSize={20} fontWeight={700} fill="#6A5A50" fontFamily={FF} textLength={96} lengthAdjust="spacingAndGlyphs">tháng Chạp</text></g>
      <g transform="translate(90 640)"><path d="M0 0 h300" stroke="#4A3626" strokeWidth={9} /><path d="M40 4 L16 130 L104 130 L80 4Z" fill="#E8B84A" stroke={LINE} strokeWidth={4} /><path d="M160 4 L140 150 L230 150 L210 4Z" fill="#4A78B0" stroke={LINE} strokeWidth={4} /></g>
      {/* tủ con, đèn ngủ, cốc thuốc, hộp bút (bên trái) */}
      <g>
        <rect x={10} y={1130} width={190} height={330} fill="#7A5236" stroke={LINE} strokeWidth={5} /><path d="M10 1240 H200 M10 1350 H200" stroke={LINE} strokeWidth={4} />{[1186, 1296, 1406].map((y) => <circle key={y} cx={105} cy={y} r={9} fill={GOLD} stroke={LINE} strokeWidth={3} />)}
        <path d="M50 1130 L60 1070 L96 1070 L106 1130Z" fill="#C8A070" stroke={LINE} strokeWidth={4} /><path d="M24 1072 L52 986 L104 986 L132 1072Z" fill={den ? "#FFE6A0" : "#8A86A0"} stroke={LINE} strokeWidth={4} />
        <rect x={146} y={1082} width={36} height={48} rx={5} fill="#EAF2F4" stroke={LINE} strokeWidth={3} /><rect x={146} y={1098} width={36} height={18} fill="#C84A3A" />
      </g>
      {den && <Glow x={80} y={1040} r={760} k={1.1} />}
      <rect x={0} y={1440} width={W} height={480} fill={den ? "#7E6248" : "#333A56"} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={1500 + i * 110} x2={W} y2={1500 + i * 110} stroke="#000" strokeWidth={3} opacity={0.2} />)}
      {/* giường gỗ */}
      <rect x={222} y={980} width={40} height={620} rx={8} fill="#6A4630" stroke={LINE} strokeWidth={5} />
      <path d="M240 1010 L240 1330 L330 1330 L330 1040Z" fill="#7E5638" stroke={LINE} strokeWidth={4} />
      <path d="M236 1310 H1100 V1390 H236Z" fill="#E6DCC6" stroke={LINE} strokeWidth={5} />
      <path d="M236 1384 H1100 V1470 H236Z" fill="#7E5638" stroke={LINE} strokeWidth={5} />
      {[320, 440, 560, 680, 800, 920, 1040].map((x) => <path key={x} d={`M${x} 1404 h60 v46 h-60Z`} fill="none" stroke="#4E3422" strokeWidth={4} />)}
      <rect x={240} y={1466} width={44} height={150} fill="#6A4630" stroke={LINE} strokeWidth={5} />
      {/* dép con, ô tô đồ chơi dưới gầm */}
      <path d="M430 1650 q32 -22 64 0 q0 20 -32 20 q-32 0 -32 -20Z M520 1660 q32 -22 64 0 q0 20 -32 20 q-32 0 -32 -20Z" fill="#E8904A" stroke={LINE} strokeWidth={4} />
      <g transform="translate(850 1650)"><rect x={-60} y={-44} width={120} height={36} rx={8} fill="#C8352C" stroke={LINE} strokeWidth={4} /><path d="M-34 -44 L-20 -72 L28 -72 L40 -44Z" fill="#E86A5A" stroke={LINE} strokeWidth={4} /><circle cx={-32} cy={-6} r={15} fill="#22222A" /><circle cx={32} cy={-6} r={15} fill="#22222A" /></g>
      {has("be") && <BeNgu x={620} y={1290} tai={has("tai")} />}
      {has("bong") && <g opacity={0.82 + Math.sin(f / 22) * 0.1}><Quang id="ctBb" x={370} y={1140} r={330} c="#9AD8A8" k={0.5} /><CoTamNgoi x={385} y={1330} s={1.16} che /><rect x={240} y={820} width={300} height={700} fill="#0E1630" opacity={0.0} /></g>}
      {has("co") && <g><Quang id="ctBb2" x={370} y={1140} r={420} c="#C8F0B0" k={0.65} /><CoTamNgoi x={385} y={1330} s={1.16} che mo={interpolate(f, [0, 40], [0.15, 1], clamp)} /></g>}
      {has("coMat") && <g><Quang id="ctBb3" x={400} y={1100} r={640} c="#F2FFC0" k={0.8} /><CoTamNgoi x={395} y={1330} s={1.28} /></g>}
      <ToiGoc id="ctBg" k={den ? 0.6 : 0.8} />
    </g>
  );
};

/* ---------- GIAN NHÀ ÔNG HÁCH ---------- */
export const CoTamNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const chieu = has("chieu");
  const dem = has("night");
  const tho = has("ban"); // trước ban thờ
  return (
    <g>
      <defs>
        <linearGradient id={`ctNw${dem ? "d" : chieu ? "c" : "s"}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#4A3430" : chieu ? "#D89A62" : "#D8C49A"} /><stop offset="100%" stopColor={dem ? "#7A5238" : chieu ? "#F0C890" : "#F0E2C0"} /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#ctNw${dem ? "d" : chieu ? "c" : "s"})`} />
      <path d="M0 0 H1080 V190 H0Z" fill={dem ? "#2A1C1A" : "#7A5236"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 98} y1={0} x2={i * 98} y2={190} stroke="#000" strokeWidth={5} opacity={0.25} />)}
      <rect x={0} y={180} width={W} height={44} fill={dem ? "#3A2620" : "#8A5C38"} stroke={LINE} strokeWidth={5} />
      <rect x={0} y={1270} width={W} height={650} fill={dem ? "#5A3426" : chieu ? "#B4663E" : "#B8714A"} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} y1={1300 + i * i * 26 + i * 30} x2={W} y2={1300 + i * i * 26 + i * 30} stroke="#000" strokeWidth={3} opacity={0.2} />)}
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <line key={i} x1={540 + i * 120} y1={1270} x2={540 + i * 330} y2={1920} stroke="#000" strokeWidth={3} opacity={0.16} />)}
      {tho ? (
        <g>
          {/* ban thờ treo tường: tượng nhỏ, bát hương, hoa, đĩa quả, đèn dầu */}
          <rect x={190} y={420} width={700} height={500} fill="#7A1E20" stroke={LINE} strokeWidth={6} />
          <path d="M210 440 H870 V900 H210Z" fill="none" stroke={GOLD} strokeWidth={5} />
          <g transform="translate(540 830) scale(0.36)"><CoTam x={0} y={0} s={1} hien={false} mat="hien" quang={0.5} /></g>
          <path d="M140 900 H940 V960 H140Z" fill="#8A4E2A" stroke={LINE} strokeWidth={6} /><path d="M170 960 H910 L880 1030 H200Z" fill="#B8352C" stroke={LINE} strokeWidth={5} />
          {[230, 340, 450, 560, 670, 780].map((x) => <path key={x} d={`M${x} 970 q30 44 60 0`} stroke={GOLD} strokeWidth={5} fill="none" />)}
          <path d="M490 900 L478 850 L602 850 L590 900Z" fill="#E8E4D8" stroke={LINE} strokeWidth={4} />{[-20, 0, 20].map((d) => <g key={d}><line x1={540 + d} y1={850} x2={540 + d * 1.3} y2={770} stroke="#B0302A" strokeWidth={4} /><circle cx={540 + d * 1.3} cy={770} r={5} fill="#FF8A3A" /></g>)}
          <path d={`M540 760 q${Math.sin(f / 14) * 18} -60 0 -110 q${-Math.sin(f / 14) * 24} -60 10 -130`} stroke="#F4ECD8" strokeWidth={5} fill="none" opacity={0.5} />
          {[[270, 900], [810, 900]].map(([x, y], i) => <g key={i}><rect x={x - 18} y={y - 70} width={36} height={70} fill="#B0302A" stroke={LINE} strokeWidth={3} /><path d={`M${x} ${y - 110 - Math.sin(f / 4 + i) * 5} q-14 26 0 38 q14 -12 0 -38Z`} fill="#FFD060" /><Glow x={x} y={y - 90} r={300} k={0.8} /></g>)}
          <g transform="translate(380 900)"><path d="M-40 0 L-30 -30 L30 -30 L40 0Z" fill="#F4F0E2" stroke={LINE} strokeWidth={3} />{[[-18, -42], [16, -44], [0, -62]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={19} fill={["#E8902C", "#D8C23C", "#C8482C"][i]} stroke={LINE} strokeWidth={3} />)}</g>
          <g transform="translate(700 900)"><path d="M-18 0 L-12 -60 L12 -60 L18 0Z" fill="#4A78B8" stroke={LINE} strokeWidth={3} />{[-30, -10, 12, 32].map((r) => <g key={r} transform={`translate(0 -60) rotate(${r})`}><line x1={0} y1={0} x2={0} y2={-50} stroke="#4E8A3C" strokeWidth={4} /><circle cx={0} cy={-58} r={15} fill="#F4D03C" stroke={LINE} strokeWidth={2} /></g>)}</g>
        </g>
      ) : (
        <g>
          {/* cửa sổ lớn nhìn ra đồi chè, xe bốc hàng */}
          <g>
            <rect x={90} y={380} width={430} height={460} fill={chieu ? "#F6B060" : "#BCD2DC"} stroke={LINE} strokeWidth={8} />
            <svg x={94} y={384} width={422} height={452} viewBox="0 0 422 452">
              {chieu && <circle cx={320} cy={150} r={56} fill="#FFE6A0" />}
              <Doi cx={110} base={400} rx={230} ry={210} mode={chieu ? "he" : "dong"} n={8} /><Doi cx={360} base={410} rx={190} ry={160} mode={chieu ? "he" : "dong"} n={7} />
              <Co x={250} y={330} h={150} s={0.7} />
              <rect x={0} y={396} width={422} height={60} fill="#B07A50" />
              {has("xe") && <XeTai x={230} y={440} s={0.5} bao />}
            </svg>
            {[198, 305, 412].map((x) => <line key={x} x1={x} y1={380} x2={x} y2={840} stroke="#6A4630" strokeWidth={12} />)}
            <rect x={70} y={836} width={470} height={32} fill="#7A5236" stroke={LINE} strokeWidth={5} />
            {!dem && <path d="M90 840 L520 840 L900 1920 L240 1920Z" fill={chieu ? "#FFC060" : "#FFF2C0"} opacity={0.15} />}
          </g>
          {/* tủ chè gỗ khảm, hộp thiếc dán giấy, bằng khen */}
          <g transform="translate(610 560)">
            <rect x={0} y={0} width={400} height={720} fill="#5E3620" stroke={LINE} strokeWidth={7} />
            <path d="M-16 0 H416 L396 -34 H4Z" fill="#7A4A2A" stroke={LINE} strokeWidth={5} />
            <rect x={24} y={30} width={352} height={260} fill="#2E1A14" stroke={GOLD} strokeWidth={4} /><line x1={24} y1={164} x2={376} y2={164} stroke="#8A5C38" strokeWidth={12} />
            {[70, 150].map((x) => <ChenChe key={x} x={x} y={158} s={1.5} trong />)}<AmChe x={280} y={158} s={1.3} />
            {(
              <g transform="translate(120 286)"><rect x={-52} y={-96} width={104} height={96} rx={8} fill="#B8923C" stroke={LINE} strokeWidth={4} /><rect x={-58} y={-112} width={116} height={24} rx={6} fill="#D8B450" stroke={LINE} strokeWidth={4} /><rect x={-38} y={-72} width={76} height={50} fill="#F8F2DC" /><path d="M-28 -58 h54 M-28 -44 h44 M-28 -32 h50" stroke="#3A3440" strokeWidth={4} /></g>
            )}
            <g transform="translate(290 286)"><rect x={-36} y={-70} width={72} height={70} fill="#8A3A2A" stroke={LINE} strokeWidth={4} /><circle cx={0} cy={-36} r={18} fill={GOLD} /></g>
            {[[24, 320], [208, 320]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={168} height={360} fill="#74462A" stroke={LINE} strokeWidth={5} /><path d={`M${x + 84} ${y + 60} q50 60 0 120 q-50 -60 0 -120 M${x + 84} ${y + 190} q44 50 0 110 q-44 -60 0 -110`} stroke="#E6D8B4" strokeWidth={6} fill="none" /><circle cx={x + (i ? 20 : 148)} cy={y + 180} r={10} fill={GOLD} stroke={LINE} strokeWidth={3} /></g>)}
          </g>
          <g transform="translate(640 270)"><rect width={150} height={190} fill="#F6EED4" stroke={GOLD} strokeWidth={9} /><text x={75} y={56} textAnchor="middle" fontSize={24} fontWeight={900} fill="#B0302A" fontFamily={FF} textLength={110} lengthAdjust="spacingAndGlyphs">BẰNG KHEN</text><path d="M24 84 h102 M24 106 h102 M40 128 h70" stroke="#8A7A60" strokeWidth={4} /><circle cx={110} cy={160} r={14} fill="#C8352C" /></g>
          <g transform="translate(850 280)"><rect width={130} height={170} fill="#3A2418" stroke={LINE} strokeWidth={5} /><circle cx={65} cy={60} r={46} fill="#F8F4E4" stroke={GOLD} strokeWidth={5} /><path d="M65 60 V30 M65 60 L88 70" stroke={LINE} strokeWidth={5} /><g transform={`rotate(${Math.sin(f / 9.5) * 14} 65 110)`}><line x1={65} y1={110} x2={65} y2={146} stroke={GOLD} strokeWidth={4} /><circle cx={65} cy={150} r={11} fill={GOLD} /></g></g>
          {dem && <Glow x={540} y={420} r={860} k={1} />}
        </g>
      )}
      {/* bàn ghế gỗ giữa nhà (chỗ ngồi hai bên) */}
      {has("ghe") && (
        <g>
          {[[0, 1], [1080, -1]].map(([x, s], i) => (
            <g key={i} transform={`translate(${x} 0) scale(${s} 1)`}>
              <path d="M-40 1130 H60 V1500 H-40Z" fill="#7A4A2A" stroke={LINE} strokeWidth={6} /><path d="M-40 1460 H330 V1520 H-40Z" fill="#8E5A34" stroke={LINE} strokeWidth={6} /><path d="M280 1520 V1690 H320 V1520" fill="#6A3E22" stroke={LINE} strokeWidth={5} />
            </g>
          ))}
        </g>
      )}
      {has("nuoc") && (
        <g>
          <path d="M330 1560 H750 L790 1620 H290Z" fill="#A46A3C" stroke={LINE} strokeWidth={6} /><path d="M290 1620 H790 V1660 H290Z" fill="#7E4C28" stroke={LINE} strokeWidth={6} /><path d="M330 1660 V1840 H370 V1660 M710 1660 V1840 H750 V1660" fill="#6A3E22" stroke={LINE} strokeWidth={5} />
          <g transform="translate(400 1596)"><rect x={-46} y={-92} width={92} height={92} rx={8} fill="#B8923C" stroke={LINE} strokeWidth={4} /><rect x={-34} y={-70} width={68} height={48} fill="#F8F2DC" /><path d="M-26 -56 h48 M-26 -44 h38 M-26 -32 h44" stroke="#3A3440" strokeWidth={3.5} /></g>
          <AmChe x={540} y={1600} s={1.5} /><ChenChe x={650} y={1604} s={1.4} c={CHE_THAT} /><ChenChe x={712} y={1600} s={1.3} c={CHE_THAT} />
          {[0, 1].map((i) => <path key={i} d={`M${650 + i * 60} 1550 q${Math.sin(f / 10 + i) * 12} -30 0 -60 q${-Math.sin(f / 10 + i) * 12} -30 4 -58`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.4} strokeLinecap="round" />)}
        </g>
      )}
      {has("com") && (
        <g>
          {/* bàn ăn chiều: mâm, đĩa rau, bát, đũa */}
          <g transform="translate(130 -20) scale(0.88)"><path d="M120 1500 H960 L1030 1600 H50Z" fill="#B47A48" stroke={LINE} strokeWidth={6} /><path d="M50 1600 H1030 V1650 H50Z" fill="#84522C" stroke={LINE} strokeWidth={6} /><path d="M110 1650 V1880 H160 V1650 M920 1650 V1880 H970 V1650" fill="#6A3E22" stroke={LINE} strokeWidth={5} />
          <ellipse cx={540} cy={1552} rx={250} ry={44} fill="#C8CCD0" stroke={LINE} strokeWidth={5} />
          {[[420, 1544, "#5E9A3C"], [540, 1566, "#C8803C"], [660, 1544, "#E8E0CC"]].map(([x, y, c], i) => <g key={i}><ellipse cx={x as number} cy={y as number} rx={58} ry={18} fill="#FBF8F0" stroke={LINE} strokeWidth={4} /><ellipse cx={x as number} cy={(y as number) - 6} rx={40} ry={13} fill={c as string} /></g>)}
          <path d="M230 1560 L330 1530 M240 1572 L340 1542" stroke="#7A4A2A" strokeWidth={6} /><path d="M770 1540 Q774 1576 800 1580 L830 1580 Q856 1576 860 1540Z" fill="#FBF8F0" stroke={LINE} strokeWidth={4} /><ellipse cx={815} cy={1540} rx={45} ry={13} fill="#FFFFFF" stroke={LINE} strokeWidth={4} /></g>
        </g>
      )}
      <ToiGoc id="ctNg1" k={dem ? 0.75 : 0.35} />
    </g>
  );
};

/* ---------- HIÊN NHÀ ---------- */
export const CoTamHien: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const chieu = has("chieu");
  return (
    <g>
      <defs>
        <linearGradient id={`ctHi${chieu ? "c" : "s"}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={chieu ? "#C87A5A" : "#A8C8DA"} /><stop offset="100%" stopColor={chieu ? "#F6D09A" : "#EEF0DC"} /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#ctHi${chieu ? "c" : "s"})`} />
      {chieu && <circle cx={860} cy={640} r={70} fill="#FFE0A0" />}
      <Doi cx={560} base={1060} rx={300} ry={250} mode={chieu ? "dong" : "he"} n={8} />
      <Doi cx={960} base={1080} rx={330} ry={340} mode={chieu ? "dong" : "he"} n={9} />
      <Co x={720} y={960} h={260} s={0.9} /><Co x={1040} y={900} h={220} s={0.8} i={2} />
      {/* sân, hàng rào dâm bụt, dây phơi, chum nước */}
      <path d="M380 1060 H1080 V1420 H380Z" fill={chieu ? "#C8935E" : "#D6AE7C"} />
      {Array.from({ length: 9 }).map((_, i) => <g key={i}><ellipse cx={420 + i * 84} cy={1060} rx={58} ry={46} fill={i % 2 ? "#4C8A3E" : "#3E7A36"} stroke={LINE} strokeWidth={3} />{i % 2 === 0 && <circle cx={430 + i * 84} cy={1046} r={13} fill="#D83A3A" stroke={LINE} strokeWidth={2} />}</g>)}
      <path d="M470 880 Q760 920 1080 870" stroke={LINE} strokeWidth={4} fill="none" />
      {[[560, "#C8606A"], [690, "#F2EEE0"], [830, "#4A78B0"]].map(([x, c], i) => <path key={i} d={`M${x} ${898 + i * 2} h90 l${6 + Math.sin(f / 12 + i) * 8} 120 h-96Z`} fill={c as string} stroke={LINE} strokeWidth={4} />)}
      <g transform="translate(960 1330)"><path d="M-70 -120 Q-104 -50 -60 20 H60 Q104 -50 70 -120Z" fill="#8A5A3A" stroke={LINE} strokeWidth={5} /><ellipse cx={0} cy={-120} rx={70} ry={18} fill="#5A90A8" stroke={LINE} strokeWidth={5} /></g>
      {/* tường nhà, cửa bức bàn, cột hiên */}
      <path d="M0 260 H430 V1420 H0Z" fill={chieu ? "#D8A46C" : "#EEDDB4"} stroke={LINE} strokeWidth={5} />
      <path d="M60 560 H350 V1420 H60Z" fill="#5E3A24" stroke={LINE} strokeWidth={7} />
      <path d="M205 560 V1420 M60 900 H350" stroke="#3A2216" strokeWidth={6} />{[[80, 590], [224, 590], [80, 930], [224, 930]].map(([x, y], i) => <rect key={i} x={x} y={y} width={108} height={i < 2 ? 280 : 460} fill="none" stroke="#8A5C38" strokeWidth={5} />)}
      <path d="M-20 0 H1100 V250 L-20 330Z" fill="#8E4630" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${i * 44 - 10} ${318 - i * 3} q22 26 44 -3`} stroke={LINE} strokeWidth={5} fill="#A85A3E" />)}
      <rect x={440} y={300} width={56} height={1130} fill="#7A4E30" stroke={LINE} strokeWidth={6} /><path d="M424 1400 H512 V1440 H424Z" fill="#A8A29A" stroke={LINE} strokeWidth={5} />
      {/* mành tre cuộn, nón, chùm ngô */}
      <g transform="translate(395 640)"><path d="M0 0 L60 74 Q0 100 -60 74Z" fill="#E6CF94" stroke={LINE} strokeWidth={4} /></g>
      <g transform="translate(620 300)"><line x1={0} y1={-20} x2={0} y2={30} stroke={LINE} strokeWidth={4} />{[-24, -8, 8, 24].map((d) => <ellipse key={d} cx={d} cy={70} rx={13} ry={44} fill="#E8B030" stroke={LINE} strokeWidth={3} transform={`rotate(${d / 2} 0 30)`} />)}</g>
      {/* nền hiên, bậc */}
      <path d="M0 1420 H1080 V1500 H0Z" fill="#C8946A" stroke={LINE} strokeWidth={5} /><rect x={0} y={1496} width={W} height={430} fill={chieu ? "#A86A44" : "#B87A50"} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={1540 + i * 100} x2={W} y2={1540 + i * 100} stroke="#000" strokeWidth={3} opacity={0.2} />)}
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => <line key={i} x1={540 + i * 170} y1={1500} x2={540 + i * 300} y2={1920} stroke="#000" strokeWidth={3} opacity={0.16} />)}
      {/* chõng tre */}
      <path d="M330 1560 H1010 L1040 1620 H300Z" fill="#D6B270" stroke={LINE} strokeWidth={5} />{Array.from({ length: 11 }).map((_, i) => <line key={i} x1={350 + i * 64} y1={1562} x2={326 + i * 68} y2={1618} stroke="#9A7840" strokeWidth={4} />)}<path d="M330 1620 V1780 M1010 1620 V1780 M330 1720 H1010" stroke="#A8844A" strokeWidth={17} /><path d="M300 1620 H1040" stroke={LINE} strokeWidth={6} />
      <path d={chieu ? "M1080 300 L1080 1200 L300 1920 L0 1920 L0 1500Z" : "M500 300 L1080 300 L1080 1920 L600 1920Z"} fill="#FFE8B0" opacity={0.1} />
      <ToiGoc id="ctHg" k={0.35} />
    </g>
  );
};

/* ---------- ĐỀN CÔ TÁM: vách vôi trắng lớn bên trái, ban thờ bên phải ---------- */
export const CoTamDen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const cua = has("cua");
  const nen = (x: number, y: number, i: number, r = 260) => (
    <g key={`${x}${y}`}><rect x={x - 13} y={y - 74} width={26} height={74} fill="#C8302A" stroke={LINE} strokeWidth={3} /><path d={`M${x} ${y - 118 - Math.sin(f / 4 + i) * 5} q-13 26 0 40 q13 -14 0 -40Z`} fill="#FFD060" /><Glow x={x} y={y - 96} r={r} k={0.75} /></g>
  );
  const bx = 285, by = 1190;
  return (
    <g>
      <defs>
        <linearGradient id="ctDv" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#CFC2A6" /><stop offset="60%" stopColor="#F6ECD4" /><stop offset="100%" stopColor="#E8CFA0" /></linearGradient>
        <clipPath id="ctDc"><rect x={250} y={420} width={580} height={830} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="#2A1614" />
      {/* vách vôi */}
      <rect x={0} y={230} width={W} height={1040} fill="url(#ctDv)" />
      {[[80, 380, 60], [420, 620, 40], [150, 900, 50], [520, 1080, 44], [60, 1120, 36]].map(([x, y, r], i) => <path key={i} d={`M${x} ${y} q${r} -14 ${r * 1.6} 10 q-10 24 -${r} 18 q-${r * 0.8} 2 -${r * 0.6} -28Z`} fill="#D6C8A8" opacity={0.5} />)}
      <path d="M520 240 q-14 70 10 130 q-20 50 4 96" stroke="#A89878" strokeWidth={3} fill="none" />
      {/* xà, hoành, đèn lồng */}
      <path d="M0 0 H1080 V250 H0Z" fill="#4A2018" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={20 + i * 126} y={0} width={42} height={210} fill="#6A2E20" stroke={LINE} strokeWidth={4} />)}
      <rect x={0} y={206} width={W} height={56} fill="#8A3424" stroke={LINE} strokeWidth={5} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${i * 80} 234 q20 -18 40 0 q20 18 40 0`} stroke={GOLD} strokeWidth={4} fill="none" />)}
      {cua ? (
        <g>
          {/* cửa đền mở ra đồi chè đang nở */}
          <g clipPath="url(#ctDc)"><g transform="translate(130 180) scale(0.78)"><CoTamDoi variant={has("co") ? "trang no xong" : "trang no cham"} /></g></g>
          <rect x={250} y={420} width={580} height={830} fill="none" stroke="#5E2C1C" strokeWidth={26} />
          <path d={`M250 410 L${interpolate(f, [0, 16], [530, 90], clamp)} ${interpolate(f, [0, 16], [410, 350], clamp)} L${interpolate(f, [0, 16], [530, 90], clamp)} ${interpolate(f, [0, 16], [1260, 1340], clamp)} L250 1262Z M830 410 L${interpolate(f, [0, 16], [550, 990], clamp)} ${interpolate(f, [0, 16], [410, 350], clamp)} L${interpolate(f, [0, 16], [550, 990], clamp)} ${interpolate(f, [0, 16], [1260, 1340], clamp)} L830 1262Z`} fill="#8A3A24" stroke={LINE} strokeWidth={7} />
          <Quang id="ctDq" x={540} y={900} r={760} c={BUP_S} k={0.75 * (has("co") ? 1 : ease(f, 190, 270))} />
          {nen(60, 1270, 0, 220)}{nen(1020, 1270, 1, 220)}
        </g>
      ) : has("nguoc") ? (
        <g>
          {/* góc ngược: nhìn từ ban thờ ra cửa đền đang đóng, dân làng ngồi kín hai bên */}
          <rect x={0} y={230} width={W} height={1040} fill="#8A6A48" opacity={0.45} />
          <rect x={290} y={430} width={500} height={830} fill="#7A3220" stroke="#4A2016" strokeWidth={24} /><path d="M540 430 V1260" stroke={LINE} strokeWidth={9} />
          {[[316, 470], [564, 470]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={200} height={250} fill="#1A2440" stroke={LINE} strokeWidth={6} /><path d={`M${x + 50} ${y} v250 M${x + 100} ${y} v250 M${x + 150} ${y} v250 M${x} ${y + 84} h200 M${x} ${y + 168} h200`} stroke="#5E2C1C" strokeWidth={9} /><rect x={x} y={y + 290} width={200} height={460} fill="none" stroke={GOLD} strokeWidth={5} opacity={0.6} /><circle cx={i ? x + 12 : x + 188} cy={y + 400} r={17} fill="none" stroke={GOLD} strokeWidth={7} /></g>)}
          <rect x={330} y={300} width={420} height={92} fill="#8A1C1C" stroke={GOLD} strokeWidth={8} />{[410, 540, 670].map((x) => <Bup key={x} x={x} y={374} s={0.75} />)}
          {[[150, 560], [930, 560]].map(([x, y], i) => <g key={i} transform={`rotate(${Math.sin(f / 26 + i) * 2} ${x} 260)`}><line x1={x} y1={260} x2={x} y2={y - 90} stroke={LINE} strokeWidth={5} /><path d={`M${x - 60} ${y - 70} Q${x - 92} ${y} ${x - 60} ${y + 70} H${x + 60} Q${x + 92} ${y} ${x + 60} ${y - 70}Z`} fill="#D8482C" stroke={LINE} strokeWidth={5} /><path d={`M${x - 30} ${y - 70} Q${x - 44} ${y} ${x - 30} ${y + 70} M${x + 30} ${y - 70} Q${x + 44} ${y} ${x + 30} ${y + 70}`} stroke={GOLD} strokeWidth={4} fill="none" /><path d={`M${x} ${y + 70} v80`} stroke={GOLD} strokeWidth={10} /><Glow x={x} y={y} r={420} k={0.85} /></g>)}
          <rect x={20} y={250} width={62} height={1030} fill="#6A2A1C" stroke={LINE} strokeWidth={6} /><rect x={998} y={250} width={62} height={1030} fill="#6A2A1C" stroke={LINE} strokeWidth={6} />
          {/* dân làng ngồi hàng sau */}
          {[130, 250, 372, 700, 824, 946].map((x, i) => <g key={x} transform={`translate(${x} ${1330 + (i % 2) * 16 + Math.sin(f / 24 + i) * 2})`}><path d="M-66 40 Q-70 -96 0 -104 Q70 -96 66 40Z" fill={["#4A3A44", "#3E4A50", "#54402E", "#3A4440", "#503848", "#44404E"][i]} stroke={LINE} strokeWidth={5} /><circle cx={0} cy={-146} r={46} fill="#B8886A" stroke={LINE} strokeWidth={5} /><path d={i % 3 === 1 ? "M-46 -146 Q-48 -198 0 -196 Q48 -198 46 -146 Q20 -172 -46 -146Z" : "M-48 -140 Q-56 -202 0 -200 Q56 -202 48 -140 Q36 -176 0 -174 Q-36 -176 -48 -140Z"} fill={i % 3 === 2 ? "#B8B2AC" : "#1A1418"} /><circle cx={-15} cy={-146} r={5} fill={LINE} /><circle cx={15} cy={-146} r={5} fill={LINE} /><ellipse cx={0} cy={-122} rx={6} ry={8} fill="#5A2A2A" /></g>)}
        </g>
      ) : (
        <g>
          {/* ban thờ bên phải */}
          <path d="M640 330 H1080 V1270 H640Z" fill="#7A1A1C" stroke={LINE} strokeWidth={6} /><path d="M640 330 H1080 V440 Q1030 400 980 440 Q930 400 880 440 Q830 400 780 440 Q730 400 680 440 L640 410Z" fill={GOLD} stroke={LINE} strokeWidth={5} />
          <g transform="translate(872 860) scale(0.4)"><CoTam x={0} y={0} s={1} hien={false} mat="hien" quang={0.6} /></g>
          <path d="M650 850 H1090 V920 H650Z" fill="#A82420" stroke={LINE} strokeWidth={5} /><path d="M650 920 H1090 V1060 H650Z" fill="#8A1C1C" stroke={LINE} strokeWidth={5} /><path d="M630 1060 H1090 V1270 H630Z" fill="#A82420" stroke={LINE} strokeWidth={5} />
          {[690, 790, 890, 990].map((x) => <path key={x} d={`M${x} 1110 q36 -34 72 0 q-36 60 -72 0Z M${x + 6} 968 h60 v46 h-60Z`} fill="none" stroke={GOLD} strokeWidth={5} />)}
          <g transform="translate(720 920)">{[[-24, -18], [0, -18], [24, -18], [-12, -42], [12, -42]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={16} fill={i % 2 ? "#E8902C" : "#D8C23C"} stroke={LINE} strokeWidth={3} />)}</g>
          <g transform="translate(1010 920)"><path d="M-18 0 L-12 -60 L12 -60 L18 0Z" fill="#F2EEE0" stroke={LINE} strokeWidth={3} />{[-34, -12, 12, 34].map((r) => <Bup key={r} x={r * 0.8} y={-66} r={r} s={0.8} />)}</g>
          <path d="M820 1060 L806 1004 L926 1004 L912 1060Z" fill="#C8A040" stroke={LINE} strokeWidth={4} />{[-18, 0, 18].map((d) => <g key={d}><line x1={866 + d} y1={1004} x2={866 + d * 1.4} y2={930} stroke="#B0302A" strokeWidth={4} /><circle cx={866 + d * 1.4} cy={928} r={5} fill="#FF8A3A" /></g>)}
          <path d={`M866 920 q${Math.sin(f / 13) * 20} -70 0 -130 q${-Math.sin(f / 13) * 26} -70 10 -150`} stroke="#F4ECD8" strokeWidth={5} fill="none" opacity={0.4} />
          {nen(680, 1060, 0)}{nen(1050, 1060, 2)}{nen(40, 1270, 1, 240)}
          {/* nón quai thao, quạt treo trên vách */}
          <g transform="translate(560 420)"><circle r={54} fill="#E6CF94" stroke={LINE} strokeWidth={4} /><circle r={28} fill="none" stroke="#B89454" strokeWidth={4} /><path d="M-30 46 q30 90 60 0" stroke="#C8302A" strokeWidth={5} fill="none" /></g>
          {/* hình đứa trẻ */}
          {has("toe") && <VetHat x={bx + 20} y={by - 330} s={1.25} k={ease(f, 22, 34)} />}
          {(has("bo") || has("hinh")) && <g><g opacity={0.42}><VetHat x={bx + 20} y={by - 400} s={0.95} k={1} /></g><HinhBe id="ctHb" vach x={bx} y={by} s={1.2} moc={has("bo") ? interpolate(f, [80, 138, 178, 238], [0, 0.35, 0.6, 1], clamp) : 1} /></g>}
        </g>
      )}
      {/* sàn, chiếu cói hoa */}
      <rect x={0} y={1270} width={W} height={650} fill="#6A3020" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={1300 + i * 150} x2={W} y2={1300 + i * 150} stroke="#000" strokeWidth={4} opacity={0.25} />)}
      <path d="M130 1340 H950 L1080 1880 H0Z" fill="#E0BE7A" stroke={LINE} strokeWidth={5} /><path d="M164 1366 H916 L1030 1852 H50Z" fill="none" stroke="#B0302A" strokeWidth={10} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={150 - i * 15} y1={1400 + i * 54} x2={930 + i * 15} y2={1400 + i * 54} stroke="#B8924C" strokeWidth={3} opacity={0.6} />)}
      {[[330, 1480], [750, 1480], [540, 1600], [270, 1720], [810, 1720]].map(([x, y], i) => <path key={i} d={`M${x} ${y} m-44 0 q44 -30 88 0 q-44 30 -88 0Z`} fill="none" stroke="#B0302A" strokeWidth={5} />)}
      {has("hat") && !cua && Array.from({ length: 16 }).map((_, i) => { const t = ((f * 0.9 + i * 19) % 130) / 130; return <g key={i} opacity={Math.sin(t * Math.PI)}><Bup x={((i * 157) % 900) + 90 + Math.sin(f / 18 + i) * 26} y={1560 - t * 900} r={f * 2 + i * 40} s={0.55} /></g>; })}
      {/* sợi xanh bò về phía ông Hách (x ~ 0.74) */}
      {has("soi") && (
        <g fill="none" strokeLinecap="round">
          {[[250, 1640, 500, 1560], [250, 1700, 520, 1790], [60, 1480, 400, 1420], [30, 1560, 420, 1500], [420, 1420, 600, 1480], [1060, 1460, 960, 1560]].map(([x1, y1, cx, cy], i) => {
            const d = `M${x1} ${y1} Q${(x1 + cx) / 2} ${cy + 60} ${cx} ${cy} T800 1770`;
            const k = interpolate(f, [(i < 2 ? 128 : 214) + i * 5, 330 + i * 8], [1, 0], clamp);
            return <g key={i}><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={k} stroke={GIA} strokeWidth={30} opacity={0.25} /><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={k} stroke={GIA_D} strokeWidth={15} /><path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={k} stroke={GIA} strokeWidth={9} /></g>;
          })}
        </g>
      )}
      {has("buoc") && (() => {
        const t = interpolate(f, [116, 200], [0, 1], clamp);
        const x = bx + t * 250, y = by + ease(f, 78, 108) * 250 + t * 330;
        return <g><ellipse cx={x} cy={y} rx={90} ry={18} fill={GIA} opacity={0.35} /><HinhBe id="ctHbu" x={x} y={y} s={1.15} buoc={t > 0.02 && t < 1} chia={t > 0.92} /></g>;
      })()}
      {has("co") && <CoTam x={330} y={1740} s={0.72} mat="hien" tay="vuot" />}
      <ToiGoc id="ctDg" k={0.7} />
    </g>
  );
};

/* ---------- CHỢ QUÊ ---------- */
export const CoTamCho: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="ctCs" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#B4C4CC" /><stop offset="100%" stopColor="#F0E6CE" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#ctCs)" />
      <Doi cx={240} base={860} rx={360} ry={240} mode="dong" n={7} /><Doi cx={880} base={860} rx={360} ry={300} mode="dong" n={8} /><Co x={540} y={800} h={240} s={0.9} />
      {/* dãy lều phía sau */}
      {[[0, "#C8584A"], [280, "#4A88A8"], [560, "#D8A840"], [840, "#5E9A5A"]].map(([x, c], i) => (
        <g key={i} transform={`translate(${x} 0)`}>
          <rect x={10} y={820} width={14} height={360} fill="#6A4A30" /><rect x={250} y={820} width={14} height={360} fill="#6A4A30" />
          <path d={`M-10 820 L50 720 H230 L290 820 q-25 ${26 + Math.sin(f / 14 + i) * 4} -50 0 q-25 26 -50 0 q-25 26 -50 0 q-25 26 -50 0 q-25 26 -50 0 q-25 26 -50 0Z`} fill={c as string} stroke={LINE} strokeWidth={5} />
          <rect x={14} y={1040} width={250} height={150} fill="#9A6A3C" stroke={LINE} strokeWidth={5} />
          {[50, 110, 170, 230].map((d, j) => <circle key={d} cx={d} cy={1030} r={26} fill={["#5E9A3C", "#D8482C", "#E8B030", "#8A5AA0"][(i + j) % 4]} stroke={LINE} strokeWidth={3} />)}
        </g>
      ))}
      {/* người đi chợ mờ xa */}
      {[[150, "#7A5A6A"], [440, "#4A6A7A"], [940, "#8A6A4A"]].map(([x, c], i) => <g key={i} transform={`translate(${(x as number) + Math.sin(f / 30 + i) * 8} 1210)`} opacity={0.85}><path d="M-40 0 L-30 -130 Q0 -156 30 -130 L40 0Z" fill={c as string} stroke={LINE} strokeWidth={4} /><circle cx={0} cy={-176} r={30} fill="#DDB490" stroke={LINE} strokeWidth={4} /><path d="M0 -236 L56 -178 Q0 -160 -56 -178Z" fill="#E6CF94" stroke={LINE} strokeWidth={4} /></g>)}
      <rect x={0} y={1200} width={W} height={720} fill="#B48A64" />
      {Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={(i * 191) % 1080} cy={1230 + ((i * 83) % 660)} rx={34} ry={9} fill="#96704C" opacity={0.5} />)}
      {/* quán nước: bàn, ấm, chén, lọ kẹo, ghế con */}
      <g transform="translate(820 1500)">
        <path d="M-190 -110 H230 V-70 H-190Z" fill="#A46A3C" stroke={LINE} strokeWidth={6} /><path d="M-160 -70 V110 M200 -70 V110" stroke="#6A3E22" strokeWidth={24} />
        <g transform="translate(-40 -110)"><path d="M-46 0 V-110 Q0 -136 46 -110 V0Z" fill="#CFE4E4" opacity={0.8} stroke={LINE} strokeWidth={4} />{[[-20, -20, "#E8482C"], [14, -24, "#E8B030"], [-6, -54, "#4A9A5A"], [20, -60, "#C86AA0"], [-22, -80, "#E8B030"]].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={14} fill={c as string} />)}<rect x={-50} y={-128} width={100} height={18} fill="#C8302A" stroke={LINE} strokeWidth={4} /></g>
        <AmChe x={90} y={-110} s={1.6} /><ChenChe x={190} y={-110} s={1.3} trong />
      </g>
      {/* vũng chè đổ ở chân ông */}
      <g transform="translate(390 1800)"><ellipse rx={interpolate(f, [10, 60], [30, 200], clamp)} ry={interpolate(f, [10, 60], [8, 36], clamp)} fill={GIA} stroke={GIA_D} strokeWidth={5} opacity={0.9} /><ellipse cx={-30} cy={-6} rx={60} ry={8} fill="#C8FFD8" opacity={0.6} /></g>
      {/* gùi gói chè trả lại */}
      <g transform="translate(120 1770)"><path d="M-90 -150 L90 -150 L66 20 Q0 34 -66 20Z" fill="#B48A50" stroke={LINE} strokeWidth={5} /><path d="M-82 -100 H82 M-76 -50 H76 M-70 -6 H70 M-40 -150 L-30 24 M40 -150 L30 24" stroke="#7A5628" strokeWidth={5} />{[-52, 0, 52].map((d, i) => <rect key={d} x={d - 32} y={-214 + (i % 2) * 16} width={64} height={80} rx={5} fill="#2F8A4C" stroke={LINE} strokeWidth={4} transform={`rotate(${d / 5} ${d} -160)`} />)}</g>
      <ToiGoc id="ctCg" k={0.35} />
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
export const CLOSEUP_CT = ["ctVach", "ctHop", "ctTay", "ctCoc", "ctNhon", "ctTho", "ctTran", "ctChen", "ctCocMo", "ctMatCo", "ctTayHach", "ctGoi", "ctNgui"];
export const CLOSEUP_CT_LABELS: Record<string, string> = {
  ctVach: "Vách vôi trắng, nước chè xanh lè bò thành hình đứa trẻ",
  ctHop: "Hộp thiếc trong tủ chè, dán giấy: Của ông. Không ai động.",
  ctTay: "Bàn tay ông già giằng chén chè khỏi tay trẻ con",
  ctCoc: "Cốc men có nắp đứng ngoài bậu cửa sổ, đêm trăng",
  ctNhon: "Bàn tay trẻ con nhón búp chè tươi trên lá chuối",
  ctTho: "Bốn bàn tay thợ ngửa trên bàn đóng gói, lòng tay xanh lè",
  ctTran: "Rót chè tràn miệng chén ra khay",
  ctChen: "Chén chè xanh lè trên khay, hắt ánh xanh lên mặt em bé",
  ctCocMo: "Cốc men mở nắp, bên trong nước xanh lè hắt sáng",
  ctMatCo: "Cận mặt Cô Tám Đồi Chè, búp chè trên ngón tay",
  ctTayHach: "Hai bàn tay nhỏ xanh tan vào tay ông già, tay ông xanh tới cổ tay",
  ctGoi: "Gói chè mở trên bếp, mặt chè in năm ngón tay trẻ con",
  ctNgui: "Em bé nâng cốc nước trong cho mẹ ngửi, phía sau hai bàn tay xanh",
};
const Go: React.FC<{ y: number; c?: string; d?: string; id: string }> = ({ y, c = "#A87044", d = "#6E4426", id }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c} /><stop offset="100%" stopColor={d} /></linearGradient></defs>
    <rect x={0} y={y} width={W} height={H - y} fill={`url(#${id})`} />
    <line x1={0} y1={y} x2={W} y2={y} stroke={LINE} strokeWidth={6} />
    {[60, 170, 310, 480, 680].map((k, i) => <path key={k} d={`M0 ${y + k} Q300 ${y + k - 20 + i * 8} 560 ${y + k + 6} T1080 ${y + k}`} stroke="#000" strokeWidth={4} fill="none" opacity={0.15} />)}
  </g>
);
const CocNuoc: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-70 -200 L-56 0 Q0 14 56 0 L70 -200Z" fill="#EAF6FA" opacity={0.55} />
      <path d="M-64 -150 L-55 -6 Q0 8 55 -6 L64 -150 Q0 -134 -64 -150Z" fill="#BFE2F0" opacity={0.75} />
      <ellipse cx={0} cy={-150 + Math.sin(f / 18) * 2} rx={64} ry={14} fill="#E4F6FC" opacity={0.95} />
      <path d="M-70 -200 L-56 0 Q0 14 56 0 L70 -200" fill="none" stroke={LINE} strokeWidth={5} /><ellipse cx={0} cy={-200} rx={70} ry={16} fill="none" stroke={LINE} strokeWidth={5} />
      <path d="M-48 -176 L-40 -30" stroke="#FFFFFF" strokeWidth={9} opacity={0.85} strokeLinecap="round" />
    </g>
  );
};
/* mặt bé nhìn xuống, ánh xanh hắt từ dưới */
const MatBe: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-210 420 Q-200 230 -60 206 H60 Q200 230 210 420Z" fill="#E8C24A" stroke={LINE} strokeWidth={8} /><path d="M-64 206 Q0 268 64 206" fill="#F0CCB0" stroke={LINE} strokeWidth={7} />
      <rect x={-40} y={150} width={80} height={76} fill="#E8C0A2" />
      {[-178, 178].map((d) => <ellipse key={d} cx={d} cy={20} rx={28} ry={40} fill="#F0CCB0" stroke={LINE} strokeWidth={7} />)}
      <path d="M-176 -20 Q-180 190 0 196 Q180 190 176 -20 Q160 -200 0 -200 Q-160 -200 -176 -20Z" fill="#F2D0B4" stroke={LINE} strokeWidth={8} />
      <path d="M-184 0 Q-210 -232 0 -236 Q210 -232 184 0 Q160 -110 60 -118 Q10 -70 -60 -116 Q-150 -100 -184 0Z" fill="#1A1418" stroke={LINE} strokeWidth={5} />
      <path d="M-104 -34 q34 -20 66 -6 M38 -40 q34 -14 66 6" stroke="#2A2028" strokeWidth={9} fill="none" strokeLinecap="round" />
      {[-70, 70].map((d) => <g key={d}><path d={`M${d - 38} 26 Q${d} -14 ${d + 38} 26 Q${d} 48 ${d - 38} 26Z`} fill="#FFF" stroke={LINE} strokeWidth={6} /><circle cx={d} cy={26} r={19} fill="#2E2018" /><circle cx={d + 6} cy={20} r={6} fill="#B8FFC8" /></g>)}
      <path d="M-6 56 q10 18 -2 24" stroke="#C08E72" strokeWidth={6} fill="none" /><path d="M-28 118 Q0 132 28 118" stroke="#9A4A44" strokeWidth={8} fill="none" strokeLinecap="round" />
      <defs><linearGradient id="ctMb" x1="0" y1="0" x2="0" y2="1"><stop offset="25%" stopColor={GIA} stopOpacity={0} /><stop offset="100%" stopColor={GIA} stopOpacity={0.62} /></linearGradient></defs>
      <path d="M-176 -20 Q-180 190 0 196 Q180 190 176 -20 Q160 -200 0 -200 Q-160 -200 -176 -20Z" fill="url(#ctMb)" opacity={0.9 + Math.sin(f / 9) * 0.1} />
    </g>
  );
};

export const CloseupCT: React.FC<{ item: string }> = ({ item }) => {
  const f = useCurrentFrame();
  switch (item) {
    case "ctVach": return (
      <g>
        <defs><radialGradient id="cvV" cx="50%" cy="45%" r="75%"><stop offset="0%" stopColor="#FBF2DC" /><stop offset="100%" stopColor="#B09A78" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#cvV)" />
        {[[120, 260, 90], [800, 380, 70], [760, 1240, 110], [90, 1120, 80], [880, 820, 60], [140, 700, 60]].map(([x, y, r], i) => <path key={i} d={`M${x} ${y} q${r} -20 ${r * 1.7} 14 q-14 34 -${r} 26 q-${r * 0.9} 4 -${r * 0.7} -40Z`} fill="#D2C2A0" opacity={0.6} />)}
        <path d="M930 0 q-30 140 20 260 q-40 90 10 190 M60 1500 q60 -60 30 -160" stroke="#9A8866" strokeWidth={4} fill="none" />
        <g opacity={interpolate(f, [90, 150], [1, 0.4], clamp)}><VetHat x={560} y={620} s={1.8} k={ease(f, 0, 10)} /></g>
        <HinhBe id="cvH" vach x={540} y={1350} s={2.5} moc={interpolate(f, [86, 168], [0, 1], clamp)} />
        <path d="M0 1400 H1080 V1480 H0Z" fill="#8A3424" stroke={LINE} strokeWidth={6} /><rect x={0} y={1476} width={W} height={450} fill="#5A281C" />
        {[[110, 1560], [980, 1560]].map(([x, y], i) => <g key={i}><rect x={x - 34} y={y - 180} width={68} height={240} fill="#C8302A" stroke={LINE} strokeWidth={5} /><path d={`M${x} ${y - 282 - Math.sin(f / 4 + i) * 8} q-32 60 0 94 q32 -34 0 -94Z`} fill="#FFD060" /><Glow x={x} y={y - 230} r={520} k={0.9} /></g>)}
        <ToiGoc id="cvG" k={0.65} />
      </g>
    );
    case "ctHop": return (
      <g>
        <rect width={W} height={H} fill="#2A1812" />
        <path d="M0 0 H70 V1920 H0Z M1010 0 H1080 V1920 H1010Z" fill="#6A3E24" stroke={LINE} strokeWidth={6} /><path d="M70 0 V1920 M1010 0 V1920" stroke={GOLD} strokeWidth={6} />
        <rect x={70} y={470} width={940} height={54} fill="#7E4C2C" stroke={LINE} strokeWidth={6} />
        {[180, 330, 480].map((x) => <ChenChe key={x} x={x} y={466} s={3} trong />)}<AmChe x={800} y={466} s={3} />
        <path d="M70 1230 H1010 V1310 H70Z" fill="#8E5A34" stroke={LINE} strokeWidth={6} />
        <Glow x={380} y={760} r={760} k={0.8} />
        {/* hộp thiếc */}
        <g transform={`translate(500 1230)`}>
          <ellipse cx={10} cy={4} rx={300} ry={26} fill="#000" opacity={0.4} />
          <defs><linearGradient id="chH" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#8A6A28" /><stop offset="35%" stopColor="#D8B654" /><stop offset="100%" stopColor="#7E5E22" /></linearGradient></defs>
          <rect x={-240} y={-470} width={480} height={470} rx={26} fill="url(#chH)" stroke={LINE} strokeWidth={8} /><rect x={-256} y={-560} width={512} height={108} rx={22} fill="url(#chH)" stroke={LINE} strokeWidth={8} />
          <path d="M-236 -410 H236 M-236 -44 H236" stroke="#6A4A1A" strokeWidth={7} />{[-190, -120, 120, 190].map((x) => <path key={x} d={`M${x} -500 q14 -24 28 0 q-14 24 -28 0Z`} fill="#8A3A2A" />)}
          <path d="M-200 -90 q20 -30 46 -10 M170 -380 q30 10 24 40" stroke="#5E3A1A" strokeWidth={9} fill="none" opacity={0.6} />
          <g transform="rotate(-3)"><rect x={-186} y={-350} width={372} height={230} fill="#FBF4DC" stroke={LINE} strokeWidth={4} /><path d="M-210 -362 h70 v34 h-70Z M140 -366 h70 v34 h-70Z" fill="#E6DCB0" opacity={0.85} />
            <text x={0} y={-250} textAnchor="middle" fontSize={72} fontWeight={800} fill="#2A2A5A" fontFamily={FF} fontStyle="italic" textLength={250} lengthAdjust="spacingAndGlyphs">Của ông.</text>
            <text x={0} y={-166} textAnchor="middle" fontSize={50} fontWeight={700} fill="#2A2A5A" fontFamily={FF} fontStyle="italic" textLength={330} lengthAdjust="spacingAndGlyphs">Không ai động.</text></g>
        </g>
        <g transform="translate(880 1230)"><rect x={-80} y={-220} width={160} height={220} fill="#8A3A2A" stroke={LINE} strokeWidth={6} /><circle cx={0} cy={-120} r={48} fill={GOLD} stroke={LINE} strokeWidth={4} /></g>
        <rect x={70} y={1310} width={940} height={610} fill="#1E100C" />{[200, 380, 560, 740, 900].map((x, i) => <path key={x} d={`M${x - 70} 1920 Q${x - 84} 1700 ${x - 50} 1640 H${x + 50} Q${x + 84} 1700 ${x + 70} 1920Z`} fill={["#4A78B8", "#E8E4D8", "#A85A3E", "#E8E4D8", "#4A78B8"][i]} stroke={LINE} strokeWidth={5} opacity={0.55} />)}
        <path d="M70 0 L520 0 L1010 1500 L1010 1920 L500 1920Z" fill="#FFF2C0" opacity={0.09} />
        <ToiGoc id="chG" k={0.75} />
      </g>
    );
    case "ctTay": return (
      <g>
        <defs><linearGradient id="cyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C8B084" /><stop offset="100%" stopColor="#8A5C3C" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#cyB)" />
        <g opacity={0.45}><rect x={90} y={180} width={360} height={420} fill="#CFE0E4" stroke={LINE} strokeWidth={8} /><path d="M210 180 V600 M330 180 V600" stroke="#6A4630" strokeWidth={14} /><rect x={620} y={120} width={400} height={760} fill="#5E3620" stroke={LINE} strokeWidth={8} /><rect x={660} y={170} width={320} height={260} fill="#2E1A14" /></g>
        <Go y={1400} id="cyG" />
        {/* tay bé với theo, hụt */}
        <TayMo id="cyBe" x={210} y={1240} s={0.72} r={34} da="#F2D0B4" ao="#E8C24A" />
        <g transform={`translate(${interpolate(f, [0, 22], [-190, 0], clamp)} ${Math.sin(f / 4) * 2})`}>
          <ChenChe x={640} y={1080} s={7} c={GIA} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${560 - i * 26} ${880 - i * 24} q-20 34 0 46 q20 -12 0 -46Z`} fill={GIA} stroke={GIA_D} strokeWidth={4} opacity={clamp01((f - 4) / 8) * clamp01((40 - f) / 14)} />)}
          <TayCam x={710} y={960} s={1.25} r={-8} da="#C89870" ao="#5A6A58" />
        </g>
        <ellipse cx={640} cy={1560} rx={260} ry={40} fill="#000" opacity={0.18} />
        <ToiGoc id="cyT" k={0.5} />
      </g>
    );
    case "ctCoc": return (
      <g>
        <defs><linearGradient id="ccS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A1226" /><stop offset="100%" stopColor="#2E4468" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#ccS)" />
        {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 97) % 700} r={2 + (i % 3)} fill="#FFF" opacity={0.4 + 0.3 * Math.sin(f / 12 + i)} />)}
        <circle cx={790} cy={330} r={120} fill="#F8F4D6" /><Quang id="ccM" x={790} y={330} r={560} c="#EAF2DC" k={0.8} />
        <Doi cx={260} base={1220} rx={520} ry={420} mode="dongDem" n={9} rung /><Doi cx={900} base={1220} rx={420} ry={330} mode="dongDem" n={8} /><Co x={600} y={960} h={300} toi />
        {/* khung cửa, song, rèm */}
        <path d="M0 0 H120 V1920 H0Z" fill="#4A3428" stroke={LINE} strokeWidth={7} /><path d="M0 0 H1080 V90 H0Z" fill="#4A3428" stroke={LINE} strokeWidth={7} />
        {[330, 900].map((x) => <rect key={x} x={x} y={90} width={34} height={1160} fill="#5E4232" stroke={LINE} strokeWidth={5} />)}
        <path d={`M120 90 Q300 500 ${180 + Math.sin(f / 22) * 22} 1240 L120 1240Z`} fill="#8AA4C4" stroke={LINE} strokeWidth={5} opacity={0.9} />
        <rect x={0} y={1240} width={W} height={90} fill="#8A6244" stroke={LINE} strokeWidth={7} /><rect x={0} y={1326} width={W} height={600} fill="#2A3250" /><path d="M0 1330 H1080 V1390 H0Z" fill="#000" opacity={0.35} />
        {/* vệt ướt bàn tay: hơi sương in trên bậu */}
        <g transform="translate(820 1282) scale(1 0.3)" opacity={0.4}><HinhTay s={0.5} c="#CFE6F0" /></g>
        <Quang id="ccQ" x={620} y={1030} r={330} c={BUP_S} k={0.55} />
        <ellipse cx={640} cy={1262} rx={160} ry={16} fill="#000" opacity={0.4} /><CocNap x={610} y={1262} s={4.3} />
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={510 + i * 24} cy={980 + ((i * 67) % 230)} r={5} fill="#FFFFFF" opacity={0.55} />)}
        {/* mép giường, gối ở tiền cảnh */}
        <path d="M-20 1920 V1700 Q200 1620 460 1680 Q560 1720 560 1920Z" fill="#C8CCE0" stroke={LINE} strokeWidth={6} /><path d="M480 1920 Q700 1760 1100 1790 V1920Z" fill="#7A3E50" stroke={LINE} strokeWidth={6} />
        <ToiGoc id="ccG" k={0.6} />
      </g>
    );
    case "ctNhon": { const n = ease(f, 14, 50); return (
      <g>
        <rect width={W} height={H} fill="#B48A64" />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M0 ${200 + i * 380} H1080 M${(i % 2) * 200 + 160} ${200 + i * 380} V${580 + i * 380} M${(i % 2) * 200 + 660} ${200 + i * 380} V${580 + i * 380}`} stroke="#7E5C3E" strokeWidth={10} />)}
        <path d="M0 0 H1080 V190 H0Z" fill="#8A949A" stroke={LINE} strokeWidth={7} /><path d="M0 60 H1080 M0 120 H1080" stroke="#6A747A" strokeWidth={5} />
        <Quang id="cnQ" x={520} y={940} r={640} c="#FFF8D0" k={0.7} />
        <LaChuoi x={530} y={1010} s={2.2} />
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={200 + ((i * 97) % 680)} cy={950 + ((i * 41) % 120)} r={7} fill="#FFFFFF" opacity={0.8} />)}
        <g transform={`translate(0 ${-n * 120})`}>
          <Bup x={610} y={880} s={2.1} r={10} suong />
          {/* tay bé: ngón trỏ, ngón cái kẹp cuống búp */}
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M760 960 L1180 1260 L1080 1420 L700 1080Z" fill="#F2D0B4" stroke={LINE} strokeWidth={9} /><path d="M940 1060 L1240 1280 L1140 1560 L830 1240Z" fill="#E8C24A" stroke={LINE} strokeWidth={9} />
            {[["M790 1060 Q720 1120 690 1080", 58], ["M810 1030 Q720 1060 676 1030", 60]].map(([d, w], i) => <g key={i} fill="none"><path d={d as string} stroke={LINE} strokeWidth={(w as number) + 14} /><path d={d as string} stroke="#F2D0B4" strokeWidth={w as number} /></g>)}
            <path d="M720 920 Q800 900 860 980 Q880 1080 800 1110 Q720 1090 720 920Z" fill="#F2D0B4" stroke={LINE} strokeWidth={9} />
            {["M780 950 Q700 890 634 904", "M760 1020 Q690 990 640 934"].map((d, i) => <g key={i} fill="none"><path d={d} stroke={LINE} strokeWidth={66} /><path d={d} stroke="#F2D0B4" strokeWidth={52} /></g>)}
            <path d="M760 940 Q810 950 824 1010 Q810 1060 776 1050Z" fill="#F2D0B4" /><path d="M622 888 q-10 10 -2 24" stroke="#D8A488" strokeWidth={6} fill="none" />
          </g>
        </g>
        <ToiGoc id="cnG" k={0.45} />
      </g>
    ); }
    case "ctTho": return (
      <g>
        <rect width={W} height={H} fill="#4E5A58" />
        {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 84} y1={0} x2={i * 84} y2={500} stroke="#000" strokeWidth={6} opacity={0.14} />)}
        {[[90, 440], [280, 440], [800, 440], [990, 440], [185, 300], [895, 300]].map(([x, y], i) => <BaoChe key={i} x={x} y={y} s={1.35} c={i % 2 ? "#B8B094" : "#A49C82"} chu={i % 2 === 0} />)}
        <Go y={430} id="cqG" c="#B48656" d="#7A5230" />
        <line x1={540} y1={0} x2={540} y2={150} stroke={LINE} strokeWidth={7} /><path d="M440 220 Q450 140 540 136 Q630 140 640 220Z" fill="#3E6A5A" stroke={LINE} strokeWidth={6} /><Glow x={540} y={260} r={980} k={0.95} />
        {Array.from({ length: 60 }).map((_, i) => <path key={i} d="M-14 0 Q0 -11 15 0 Q0 6 -14 0Z" fill={i % 2 ? GIA : "#1FA044"} transform={`translate(${(i * 173) % 1080} ${560 + ((i * 127) % 1000)}) rotate(${i * 47})`} />)}
        {[[420, 620, -6], [650, 640, 8]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-80} y={-110} width={160} height={190} rx={8} fill="#2F8A4C" stroke={LINE} strokeWidth={6} /><rect x={-58} y={-76} width={116} height={78} fill="#F6F2DC" /><text x={0} y={-22} textAnchor="middle" fontSize={40} fontWeight={900} fill="#2F7A46" fontFamily={FF} textLength={96} lengthAdjust="spacingAndGlyphs">HÁCH</text></g>)}
        <TayMo id="cqa" x={180} y={1130} s={0.92} r={10} da="#D8AE8C" xanh={0.92} ao="#8A5A6A" chai />
        <TayMo id="cqb" x={410} y={1080} s={0.9} r={-4} flip da="#D8AE8C" xanh={0.92} ao="#8A5A6A" chai />
        <TayMo id="cqc" x={690} y={1090} s={0.94} r={5} da="#C8986E" xanh={1} ao="#4A6A8A" chai />
        <TayMo id="cqd" x={920} y={1140} s={0.94} r={-9} flip da="#C8986E" xanh={1} ao="#4A6A8A" chai />
        <Quang id="cqQ" x={540} y={1080} r={720} c={GIA} k={0.3 + Math.sin(f / 14) * 0.08} />
        <ToiGoc id="cqT" k={0.6} />
      </g>
    ); 
    case "ctTran": { const t = clamp01((f - 6) / 16); return (
      <g>
        <rect width={W} height={H} fill="#B08A5C" />
        <g opacity={0.5}><rect x={60} y={120} width={420} height={560} fill="#D8E6E6" stroke={LINE} strokeWidth={8} /><svg x={64} y={124} width={412} height={552} viewBox="0 0 412 552"><Doi cx={160} base={470} rx={280} ry={240} mode="dong" n={7} /><rect y={460} width={412} height={100} fill="#B07A50" /><XeTai x={230} y={520} s={0.6} bao /></svg><path d="M200 120 V680 M340 120 V680" stroke="#6A4630" strokeWidth={16} /></g>
        <Go y={1180} id="crG" />
        {/* khay */}
        <path d="M110 1250 H970 L1030 1480 H50Z" fill="#8A4A24" stroke={LINE} strokeWidth={8} /><path d="M160 1276 H920 L966 1446 H114Z" fill="#6E3818" stroke={LINE} strokeWidth={5} />
        <ellipse cx={460} cy={1390} rx={120 + t * 230} ry={18 + t * 46} fill={CHE_THAT} opacity={0.9} /><ellipse cx={400} cy={1378} rx={90} ry={10} fill="#FFF8D0" opacity={0.6} />
        <ChenChe x={460} y={1390} s={5.4} c={CHE_THAT} />
        {[-110, -60, 60, 108].map((d, i) => <path key={d} d={`M${460 + d} ${1234 + Math.abs(d) * 0.05} q${d * 0.06} 60 ${-d * 0.36} ${110 + Math.sin(f / 4 + i) * 12}`} stroke={CHE_THAT} strokeWidth={17} fill="none" strokeLinecap="round" opacity={t} />)}
        <ChenChe x={770} y={1410} s={4.6} c={CHE_THAT} />
        {/* ấm nghiêng, tay run */}
        <g transform={`translate(${Math.sin(f * 1.3) * 5} ${Math.cos(f * 1.1) * 4})`}>
          <path d={`M484 870 Q452 1000 460 1226`} stroke={CHE_THAT} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M480 880 Q454 1010 460 1210" stroke="#FFF8D0" strokeWidth={7} fill="none" />
          <AmChe x={760} y={880} s={4.6} r={-24} />
          <TayCam x={950} y={720} s={0.95} r={14} da="#C89870" ao="#5A6A58" />
        </g>
        {[0, 1, 2, 3, 4].map((i) => { const k = ((f * 2 + i * 13) % 34) / 34; return <circle key={i} cx={460 + (i - 2) * 60 * k * 1.6} cy={1226 - Math.sin(k * Math.PI) * 80} r={9} fill={CHE_THAT} stroke="#B8A03C" strokeWidth={2} opacity={1 - k} />; })}
        <ToiGoc id="crT" k={0.45} />
      </g>
    ); }
    case "ctChen": return (
      <g>
        <rect width={W} height={H} fill="#3A1A16" />
        {[[120, 520], [960, 520], [60, 800], [1020, 820]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={26} fill="#FFD880" opacity={0.8} /><Glow x={x} y={y} r={320} k={0.8} /></g>)}
        <rect x={0} y={0} width={W} height={210} fill="#5A1E18" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${i * 140} 200 q70 80 140 0Z`} fill={GOLD} stroke={LINE} strokeWidth={5} />)}
        <MatBe x={540} y={700} s={1.35} />
        <Quang id="ceQ" x={540} y={1180} r={760} c={GIA} k={0.75 + Math.sin(f / 9) * 0.1} />
        {/* khay và hai bàn tay bé giữ hai đầu */}
        <path d="M110 1330 H970 L920 1440 H160Z" fill="#9A5228" stroke={LINE} strokeWidth={9} /><ellipse cx={540} cy={1330} rx={430} ry={66} fill="#7A3E1C" stroke={LINE} strokeWidth={8} />
        <AmChe x={300} y={1340} s={3.2} />
        <ChenChe x={580} y={1352} s={7} c={GIA} />
        <ellipse cx={580} cy={1145} rx={interpolate(f % 40, [0, 40], [20, 118])} ry={interpolate(f % 40, [0, 40], [5, 30])} fill="none" stroke="#C8FFD8" strokeWidth={5} opacity={1 - (f % 40) / 40} />
        {[[130, 1], [950, -1]].map(([x, s], i) => <g key={i} transform={`translate(${x} 1400) scale(${s} 1)`} strokeLinecap="round"><path d="M-160 120 L-20 -10 L30 60 L-90 260Z" fill="#E8C24A" stroke={LINE} strokeWidth={8} /><path d="M-30 -20 Q20 -70 70 -40 L80 30 Q30 70 -20 50Z" fill="#F2D0B4" stroke={LINE} strokeWidth={8} />{[-34, -8, 18].map((d) => <g key={d}><path d={`M40 ${d} H104`} stroke={LINE} strokeWidth={34} /><path d={`M38 ${d} H104`} stroke="#F2D0B4" strokeWidth={23} /></g>)}</g>)}
        <ToiGoc id="ceG" k={0.75} />
      </g>
    );
    case "ctCocMo": return (
      <g>
        <rect width={W} height={H} fill="#34201A" />
        {[[130, 330], [950, 330]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={28} fill="#FFD880" opacity={0.7} /><Glow x={x} y={y} r={420} k={0.8} /></g>)}
        <path d="M0 1340 H1080 V1920 H0Z" fill="#D8B674" stroke={LINE} strokeWidth={6} />{Array.from({ length: 11 }).map((_, i) => <line key={i} x1={0} y1={1380 + i * 52} x2={W} y2={1380 + i * 52} stroke="#A8843E" strokeWidth={5} opacity={0.6} />)}<path d="M0 1400 H1080" stroke="#B0302A" strokeWidth={16} />
        {/* áo chị Lành phía sau */}
        <path d="M120 1400 Q140 700 400 560 H680 Q940 700 960 1400Z" fill="#B8705A" stroke={LINE} strokeWidth={8} opacity={0.85} /><path d="M470 560 L540 700 L610 560" fill="#E0BC9C" stroke={LINE} strokeWidth={7} />{[780, 900, 1020].map((y) => <circle key={y} cx={540} cy={y} r={12} fill="#F2E2C8" stroke={LINE} strokeWidth={3} />)}
        {/* cột sáng xanh */}
        <path d="M400 900 L180 160 H900 L680 900Z" fill={GIA} opacity={0.16 + Math.sin(f / 11) * 0.04} /><Quang id="cmQ" x={540} y={900} r={700} c={GIA} k={0.8} />
        <CocNap x={540} y={1350} s={6.2} mo />
        {/* nắp cốc trong tay */}
        <g transform={`translate(${interpolate(f, [0, 26], [560, 850], clamp)} ${interpolate(f, [0, 26], [880, 800], clamp)}) rotate(${interpolate(f, [0, 26], [0, 26], clamp)})`}><path d="M-210 0 Q-180 -96 0 -108 Q180 -96 210 0 Q0 60 -210 0Z" fill="#F6F2E6" stroke={LINE} strokeWidth={8} /><path d="M-198 -8 Q0 50 198 -8" stroke="#2F5BA8" strokeWidth={14} fill="none" /><circle cx={0} cy={-124} r={30} fill="#2F5BA8" stroke={LINE} strokeWidth={7} />
          {[["M60 -330 Q-20 -250 -22 -150", 54], ["M120 -330 Q70 -240 30 -146", 54]].map(([d, w], i) => <g key={i} fill="none" strokeLinecap="round"><path d={d as string} stroke={LINE} strokeWidth={(w as number) + 14} /><path d={d as string} stroke="#E0BC9C" strokeWidth={w as number} /></g>)}<path d="M20 -320 Q120 -420 240 -380 L400 -200 L260 -120 Q160 -240 120 -300Z" fill="#E0BC9C" stroke={LINE} strokeWidth={8} /></g>
        {[0, 1, 2].map((i) => <path key={i} d={`M${470 + i * 70} 870 q${Math.sin(f / 9 + i) * 26} -70 0 -140 q${-Math.sin(f / 9 + i) * 26} -70 6 -140`} stroke="#C8FFD8" strokeWidth={9} fill="none" opacity={0.4} strokeLinecap="round" />)}
        <ToiGoc id="cmG" k={0.7} />
      </g>
    );
    case "ctMatCo": return (
      <g>
        <defs><linearGradient id="cfS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#14283A" /><stop offset="100%" stopColor="#4A7A66" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#cfS)" />
        {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 113) % 900} r={2 + (i % 3)} fill="#FFF" opacity={0.4 + 0.3 * Math.sin(f / 13 + i)} />)}
        <circle cx={420} cy={680} r={430} fill="#F8F6D8" opacity={0.85} />
        <Doi cx={160} base={1500} rx={500} ry={330} mode="no" n={7} t0={-200} /><Doi cx={920} base={1500} rx={480} ry={400} mode="no" n={8} t0={-200} />
        <CoTam x={420} y={2340} s={2.05} hien={false} quang={0.8} />
        {Array.from({ length: 14 }).map((_, i) => { const t = ((f * 0.8 + i * 21) % 200) / 200; return <circle key={i} cx={((i * 191) % 1080) + Math.sin(f / 20 + i) * 24} cy={1700 - t * 1300} r={6 + (i % 3) * 3} fill={BUP_S} opacity={0.75 * Math.sin(t * Math.PI)} />; })}
        <ToiGoc id="cfG" k={0.45} />
      </g>
    );
    case "ctTayHach": { const k = ease(f, 66, 112); return (
      <g>
        <path d="M0 0 H1080 V1920 H0Z" fill="#D8B674" />{Array.from({ length: 32 }).map((_, i) => <line key={i} x1={0} y1={i * 60} x2={W} y2={i * 60} stroke="#A8843E" strokeWidth={5} opacity={0.5} />)}
        <path d="M0 250 H1080 M0 290 H1080" stroke="#B0302A" strokeWidth={12} /><path d="M400 150 q140 -90 280 0 q-140 90 -280 0Z" fill="none" stroke="#B0302A" strokeWidth={9} />
        <Glow x={540} y={300} r={1100} k={0.7} />
        <g transform={`translate(${Math.sin(f * 1.5) * 4} 0)`}>
          <TayMo id="cha" x={300} y={1150} s={1.45} r={10} da="#C89870" xanh={k} ao="#4A4A58" chai />
          <TayMo id="chb" x={780} y={1150} s={1.45} r={-10} flip da="#C89870" xanh={k} ao="#4A4A58" chai />
        </g>
        {/* hai bàn tay nhỏ xanh từ trên nắm xuống rồi tan */}
        <g opacity={1 - ease(f, 72, 110)}>
          {[[310, 1], [770, -1]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${interpolate(f, [4, 46], [520, 1080], clamp)}) rotate(180) scale(${(s as number) * 0.85} 0.85)`}><path d="M-46 60 Q-50 300 -86 900 L86 900 Q50 300 50 60Z" fill={GIA} stroke={GIA_D} strokeWidth={12} />{luotTayBe(GIA_D, 8)}{luotTayBe(GIA, 0)}<path d="M-40 60 L-44 300 L46 300 L44 60Z" fill={GIA} /><path d="M-40 -10 Q0 -40 40 -14" stroke="#C8FFD8" strokeWidth={10} fill="none" /></g>)}
        </g>
        <Quang id="chQ" x={540} y={1080} r={820} c={GIA} k={0.35 + k * 0.4} />
        <ToiGoc id="chT" k={0.7} />
      </g>
    ); }
    case "ctGoi": return (
      <g>
        <rect width={W} height={H} fill="#5A4234" />
        {/* bếp nhà người kể: ấm đồng, chén, cửa sổ nhỏ */}
        <path d="M0 0 H1080 V520 H0Z" fill="#8A7058" />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${i * 92} H1080 M${(i % 2) * 90 + 90} ${i * 92} V${i * 92 + 92} M${(i % 2) * 90 + 450} ${i * 92} V${i * 92 + 92} M${(i % 2) * 90 + 810} ${i * 92} V${i * 92 + 92}`} stroke="#6A5240" strokeWidth={6} />)}
        <rect x={700} y={70} width={280} height={300} fill="#24344E" stroke={LINE} strokeWidth={8} /><path d="M840 70 V370 M700 220 H980" stroke="#5A4030" strokeWidth={12} />
        <Go y={510} id="cgG" c="#9A6A42" d="#5E3A22" />
        <AmChe x={180} y={600} s={3.4} /><ChenChe x={420} y={590} s={2.8} trong /><g transform="translate(900 600)"><path d="M-44 0 L-32 -60 H32 L44 0Z" fill="#B8863C" stroke={LINE} strokeWidth={5} /><path d={`M0 ${-170 - Math.sin(f / 4) * 6} q-28 50 0 84 q28 -34 0 -84Z`} fill="#FFD060" /><path d="M-30 -60 Q-40 -150 0 -190 Q40 -150 30 -60Z" fill="#FFF2C8" opacity={0.25} stroke={LINE} strokeWidth={4} /></g><Glow x={900} y={470} r={1100} k={1.1} />
        {/* gói giấy mở, chè, dấu tay */}
        <path d="M90 900 L330 760 L760 750 L1000 890 L1010 1420 L780 1560 L300 1560 L70 1430Z" fill="#E8DCBC" stroke={LINE} strokeWidth={8} /><path d="M330 760 L300 880 M760 750 L790 880 M300 1560 L290 1450 M780 1560 L800 1440" stroke="#B8A67E" strokeWidth={6} />
        <g transform="translate(120 1490) rotate(-22)"><rect x={-40} y={-60} width={230} height={96} fill="#2F8A4C" stroke={LINE} strokeWidth={5} /><text x={75} y={6} textAnchor="middle" fontSize={44} fontWeight={900} fill="#FFF" fontFamily={FF} textLength={196} lengthAdjust="spacingAndGlyphs">CHÈ HÁCH</text></g>
        <ellipse cx={545} cy={1160} rx={370} ry={292} fill="#1B8A3C" stroke={LINE} strokeWidth={6} />
        {Array.from({ length: 190 }).map((_, i) => { const a = (i * 137.5 * Math.PI) / 180; const q = Math.sqrt(i / 190); return <path key={i} d="M-17 0 Q0 -13 18 0 Q0 8 -17 0Z" fill={["#2FC85A", "#178A3A", "#4AE076"][i % 3]} transform={`translate(${545 + Math.cos(a) * q * 352} ${1160 + Math.sin(a) * q * 276}) rotate(${i * 61})`} />; })}
        <g transform="translate(560 1190) rotate(-6)" opacity={ease(f, 124, 158)}><HinhTay s={1.15} c="#083C1A" vien="#8CFFAC" /></g>
        <Quang id="cgQ" x={545} y={1160} r={560} c={GIA} k={0.4} />
        <ToiGoc id="cgT" k={0.75} />
      </g>
    );
    case "ctNgui": { const n = ease(f, 8, 46); return (
      <g>
        <defs><linearGradient id="cuB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E8A868" /><stop offset="100%" stopColor="#B4703E" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#cuB)" />
        <g opacity={0.6}><rect x={60} y={120} width={440} height={470} fill="#F8C878" stroke={LINE} strokeWidth={8} /><svg x={64} y={124} width={432} height={462} viewBox="0 0 432 462"><circle cx={320} cy={130} r={60} fill="#FFF0B8" /><Doi cx={150} base={480} rx={300} ry={240} mode="he" n={7} /><Doi cx={420} base={480} rx={220} ry={180} mode="he" n={6} /></svg><path d="M205 120 V590 M355 120 V590" stroke="#6A4630" strokeWidth={14} /></g>
        {/* ông phía sau: hai bàn tay xanh buông trên mặt bàn */}
        <g opacity={0.8}><path d="M40 900 Q60 640 250 610 Q440 640 460 900Z" fill="#6A7266" stroke={LINE} strokeWidth={7} /><path d="M30 900 H520 V960 H30Z" fill="#9A623A" stroke={LINE} strokeWidth={6} />
          {[[150, -1], [350, 1]].map(([x, s], i) => <g key={i} transform={`translate(${x} 890) scale(${s} 1)`} strokeLinecap="round"><path d="M-60 -70 Q-10 -80 20 -40 L30 20 Q-20 40 -60 10Z" fill={GIA} stroke={LINE} strokeWidth={6} />{[-12, 8, 28].map((d) => <g key={d}><path d={`M20 ${d - 20} L70 ${d - 6}`} stroke={LINE} strokeWidth={26} /><path d={`M18 ${d - 20} L70 ${d - 6}`} stroke={GIA} strokeWidth={16} /></g>)}</g>)}</g>
        <Go y={1440} id="cuG" c="#B47A48" d="#7A4A28" />
        {/* mẹ cúi ngửi: nửa dưới khuôn mặt, từ góc phải trên */}
        <g transform={`translate(${40 - n * 20} ${-60 + n * 26})`}>
          <path d="M760 0 H1080 V700 Q1010 860 900 830 Q800 800 770 660 Q700 640 716 590 Q740 560 752 480 Q720 250 760 0Z" fill="#E4BE9C" stroke={LINE} strokeWidth={9} />
          <path d="M820 -10 Q860 260 1010 360 Q1060 560 1010 900 L1090 1000 V-10Z" fill="#1A1418" stroke={LINE} strokeWidth={6} />
          <path d="M770 300 q50 26 104 4" stroke={LINE} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M764 220 q56 -34 116 -8" stroke="#2A2028" strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d="M748 572 q24 18 42 -4" stroke="#A8785A" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M770 690 Q820 684 856 706 Q820 724 776 712Z" fill="#B85A50" stroke={LINE} strokeWidth={5} />
          <path d="M860 820 Q900 960 860 1080 L1090 1200 V900 Q960 900 940 800Z" fill="#E4BE9C" stroke={LINE} strokeWidth={8} /><path d="M830 1060 Q940 1150 1090 1110 V1500 H760 Q760 1180 830 1060Z" fill="#B8705A" stroke={LINE} strokeWidth={8} />
        </g>
        {/* bé nâng cốc */}
        <g transform={`translate(0 ${(1 - n) * 200})`}>
          <CocNuoc x={590} y={1010} s={1.55} r={6} />
          <g strokeLinecap="round" fill="none">
            {["M330 1760 Q300 1380 440 1010", "M830 1760 Q880 1380 724 1010"].map((d) => <g key={d}><path d={d} stroke={LINE} strokeWidth={158} /><path d={d} stroke="#E8C24A" strokeWidth={142} /></g>)}
          </g>
          <path d="M210 1960 Q240 1640 480 1620 H690 Q930 1640 950 1960Z" fill="#E8C24A" stroke={LINE} strokeWidth={9} />
          {[[470, 1, "#F2D0B4"], [690, -1, "#F2D0B4"]].map(([x, s, c], i) => <g key={i} transform={`translate(${x} 900) scale(${s} 1)`} strokeLinecap="round"><path d="M-96 -60 Q-30 -110 30 -70 L40 70 Q-20 130 -90 90Z" fill={c as string} stroke={LINE} strokeWidth={9} />{[-50, -8, 34].map((d) => <g key={d}><path d={`M0 ${d} L${78} ${d + 6}`} stroke={LINE} strokeWidth={50} /><path d={`M-4 ${d} L${78} ${d + 6}`} stroke={c as string} strokeWidth={37} /></g>)}</g>)}
          {/* đầu bé nhìn từ phía sau */}
          <path d="M530 1560 H640 V1660 H530Z" fill="#F2D0B4" stroke={LINE} strokeWidth={8} />{[382, 788].map((x) => <ellipse key={x} cx={x} cy={1420} rx={28} ry={42} fill="#F2D0B4" stroke={LINE} strokeWidth={8} />)}
          <circle cx={585} cy={1400} r={200} fill="#1A1418" stroke={LINE} strokeWidth={8} /><path d="M470 1280 Q570 1210 690 1270" stroke="#4A4048" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M574 1330 q18 -16 30 6" stroke="#4A4048" strokeWidth={9} fill="none" />
        </g>
        <Quang id="cuQ" x={590} y={820} r={420} c="#FFFFFF" k={0.35} />
        <ToiGoc id="cuT" k={0.4} />
      </g>
    ); }
    default: return <g />;
  }
};

export const CT_BACKGROUNDS: Record<string, { label: string; variants: Record<string, string>; outdoor?: boolean; render: (v?: string) => React.ReactNode }> = {
  coTamDoi: {
    label: "(Cô Tám) Đồi chè trung du bát úp, luống cuốn vòng, hàng cọ, đường đất đỏ (đứng y≈1760). Mặc định: mùa hè, người hái",
    variants: { dong: "mùa đông, chè đốn trụi, ban ngày", trang: "đêm trăng, đồi đốn trụi", rung: "một hàng cành rung như có tay hái, không người", no: "búp nở kín đồi trong đêm", den: "ngôi đền nhỏ ở lưng đồi", cham: "búp nở chậm: một búp trước, rồi từng luống, rồi cả đồi (đi cùng no)", xong: "đồi đã nở sẵn (đi cùng no)", hien: "Cô Tám hiện giữa đồi, cao hơn ngọn cọ", xe: "xe tải chạy đêm" },
    outdoor: true, render: (v) => <CoTamDoi variant={v} />,
  },
  coTamXuong: {
    label: "(Cô Tám) Trong xưởng chè: máy sao, bao chất cao (ban ngày đứng sau bàn đóng gói y≈1640; đêm y≈1560)",
    variants: { night: "một bóng đèn, đống chè nâu và đống chè xanh rực", nong: "nong chè in bàn tay trẻ con (đi cùng night)" },
    render: (v) => <CoTamXuong variant={v} />,
  },
  coTamSan: {
    label: "(Cô Tám) Sân và mặt tiền xưởng chè, biển hiệu (đứng y≈1780, ngồi bậc cửa y≈1560)",
    variants: { xe: "xe tải chất bao (trang: xe chạy đi, có người trong ca-bin)", lachuoi: "nắm búp chè trên mảnh lá chuối trước cửa", trang: "đêm trăng", do: "bao chè vứt lăn lóc, chè xanh vãi", niem: "niêm phong, biển nghiêng" },
    outdoor: true, render: (v) => <CoTamSan variant={v} />,
  },
  coTamBuong: {
    label: "(Cô Tám) Buồng ngủ em bé nhà khá giả ở quê, giường gỗ, cửa sổ nhìn đồi, đêm trăng (ngồi giường y≈1440, đứng x≈0.86 y≈1780)",
    variants: { be: "em bé nằm ngủ đắp chăn", bong: "bóng cô áo xanh, tóc che mặt, ngồi đầu giường ôm cốc", co: "cô áo xanh hiện dần", coMat: "thấy mặt cô, nước mắt lăn", coc: "cốc có nắp trên bậu cửa sổ", den: "bật đèn ngủ", tai: "em bé xanh xao" },
    render: (v) => <CoTamBuong variant={v} />,
  },
  coTamNha: {
    label: "(Cô Tám) Gian nhà khá giả miền trung du: tủ chè, hộp thiếc dán giấy, cửa sổ nhìn đồi (đứng y≈1780)",
    variants: { ghe: "hai ghế gỗ hai bên (ngồi x≈0.16 và 0.84, y≈1640)", nuoc: "bàn nước, ấm chén chè vàng nhạt", xe: "ngoài cửa sổ xe bốc hàng", ban: "trước ban thờ Cô (quỳ y≈1820)", night: "đêm", chieu: "chiều muộn", com: "mâm cơm trên bàn (đứng trước bàn y≈1800)" },
    render: (v) => <CoTamNha variant={v} />,
  },
  coTamHien: {
    label: "(Cô Tám) Hiên nhà ngói, chõng tre, dây phơi, đồi chè (ngồi chõng y≈1710, đứng y≈1800)",
    variants: { chieu: "chiều muộn mùa đông, đồi trụi" },
    outdoor: true, render: (v) => <CoTamHien variant={v} />,
  },
  coTamDen: {
    label: "(Cô Tám) Đền nhỏ giữa đồi, vách vôi trắng bên trái, ban thờ bên phải, chiếu cói (đứng y≈1740, quỳ y≈1840)",
    variants: { hat: "búp chè bay", toe: "chén chè hất vào vách, toé ra", bo: "nước xanh bò dần thành hình đứa trẻ", hinh: "hình đứa trẻ đã hiện trên vách", soi: "sợi xanh bò trên chiếu về bên phải", buoc: "hình đứa trẻ rời vách, bước tới bên phải", cua: "cửa đền mở ra đồi đang nở búp", nguoc: "góc ngược: nhìn ra cửa đền đóng, dân làng ngồi kín hai bên (cận nhân vật, y≈2400)", co: "Cô Tám hiện hình cỡ người, bên trái (đi cùng cua)" },
    render: (v) => <CoTamDen variant={v} />,
  },
  coTamCho: { label: "(Cô Tám) Chợ quê trung du, quán nước bên phải, vũng chè xanh đổ (đứng y≈1780)", variants: {}, outdoor: true, render: (v) => <CoTamCho variant={v} /> },
};
