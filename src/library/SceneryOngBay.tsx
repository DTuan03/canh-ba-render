import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Cái xác trôi về đền Ông Bảy" (Ông Hoàng Bảy, đền Bảo Hà, Bảo Yên, Lào Cai, 1996).
 * Bến đò ngang dưới chân đền trên đồi bên sông Hồng (nước đỏ phù sa), gian nhà vách tre ven bến, cận cảnh.
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. Ông Hoàng Bảy vẽ riêng theo 2B-2. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GOLD = "#E3B23C";
const GOLD_D = "#B8862A";
const DO = "#B8241E";
const LAM = "#2F5BA8";
const LAM_D = "#1E3E7A";

/* ---------- ÔNG HOÀNG BẢY (vẽ riêng, luật 2B-2) ----------
 * Hình tượng theo nguồn (ghi ở stories/ong-hoang-bay/loi.md): giá Ông Bảy trong hầu đồng mặc áo lam/tím chàm thêu rồng,
 * khăn xếp lam (Tiền Phong "Lên Bảo Hà xem hầu bóng", luatminhkhue.vn); tương truyền là vị tướng trấn biên ải.
 * Người đàn ông trẻ, uy nghi mà hiền, đứng thẳng; áo lam dài thêu rồng vàng, cổ giao lĩnh viền vàng, đai vàng, khăn xếp lam.
 * Không vũ khí, không giận dữ. (x, y) = giữa đáy vạt áo. point: tay phải chỉ ra xa (phía trái khung nếu flip). */
export const OngHoangBay: React.FC<{ x: number; y: number; s?: number; fade?: number; flip?: boolean; point?: boolean }> = ({ x, y, s = 1, fade = 1, flip = false, point = true }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 60], [0, 1], { extrapolateRight: "clamp" }) * fade;
  const breathe = 1 + Math.sin(f / 30) * 0.02;
  const sway = Math.sin(f / 26) * 6;
  const rong = (k: number, flipR = 1) => (
    // rồng cách điệu: thân uốn chữ S, vảy chấm, đầu tròn có râu, móng nhỏ
    <g transform={`scale(${k * flipR} ${k})`}>
      <path d="M-80 60 Q-40 -10 0 30 Q40 70 70 0 Q90 -40 60 -70" stroke={GOLD} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M-80 60 Q-40 -10 0 30 Q40 70 70 0 Q90 -40 60 -70" stroke="#F6D27A" strokeWidth={4} fill="none" strokeDasharray="2 10" strokeLinecap="round" />
      <circle cx={58} cy={-78} r={16} fill={GOLD} stroke={GOLD_D} strokeWidth={3} />
      <path d="M70 -86 q22 -8 30 -30 M72 -74 q24 4 34 -8" stroke={GOLD} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-20 28 l-14 18 M30 52 l6 22" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      <path d="M-82 62 q-18 10 -30 -6 q14 -4 18 -18" stroke={GOLD} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
  const may = (cx: number, cy: number, k = 1) => (
    <path key={`${cx}-${cy}`} d={`M${cx - 26 * k} ${cy} q${-4 * k} ${-22 * k} ${16 * k} ${-20 * k} q${8 * k} ${-18 * k} ${26 * k} ${-4 * k} q${20 * k} ${-6 * k} ${20 * k} ${14 * k} q${12 * k} ${10 * k} ${-4 * k} ${16 * k} Z`} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.9} />
  );
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="ohbGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#F2F6FF" stopOpacity={0.95} />
          <stop offset="40%" stopColor="#A8C4FF" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#3050A0" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="ohbRobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3E6CC0" />
          <stop offset="100%" stopColor={LAM_D} />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 560 * s} rx={520 * s * breathe} ry={760 * s * breathe} fill="url(#ohbGlow)" />
      <g transform={`translate(${x} ${y}) scale(${s * (flip ? -1 : 1)} ${s})`}>
        {/* hào quang sau đầu */}
        <circle cx={0} cy={-1000} r={190} fill="#EEF4FF" opacity={0.3} />
        <circle cx={0} cy={-1000} r={190} fill="none" stroke={GOLD} strokeWidth={7} opacity={0.85} />
        <circle cx={0} cy={-1000} r={212} fill="none" stroke={GOLD} strokeWidth={2} opacity={0.5} strokeDasharray="6 12" />
        {/* vạt áo dài xòe, gấu lượn theo gió */}
        <path d={`M-150 -760 Q-230 -400 ${-260 + sway} 0 Q0 ${30 + sway * 0.5} ${260 + sway} 0 Q230 -400 150 -760 Q0 -800 -150 -760Z`} fill="url(#ohbRobe)" stroke={LINE} strokeWidth={5} />
        <path d={`M${-260 + sway} 0 Q0 ${30 + sway * 0.5} ${260 + sway} 0`} stroke={GOLD} strokeWidth={16} fill="none" />
        {/* sóng nước thêu ở gấu */}
        {[-180, -90, 0, 90, 180].map((cx) => (
          <path key={cx} d={`M${cx - 40 + sway * 0.6} -40 q20 -30 40 0 q20 30 40 0`} stroke={GOLD} strokeWidth={5} fill="none" />
        ))}
        {/* hai con rồng thêu trên vạt */}
        <g transform="translate(-60 -260)">{rong(1.1)}</g>
        <g transform="translate(90 -470)">{rong(0.8, -1)}</g>
        {may(-120, -560, 0.9)}
        {may(150, -180, 1)}
        {/* đai vàng ngang eo, dải rủ */}
        <rect x={-170} y={-640} width={340} height={44} rx={10} fill={GOLD} stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-618} r={20} fill={DO} stroke={GOLD_D} strokeWidth={4} />
        <path d={`M-20 -596 Q${-30 + sway} -420 ${-10 + sway} -300 M20 -596 Q${34 + sway} -440 ${24 + sway} -320`} stroke={GOLD} strokeWidth={10} fill="none" strokeLinecap="round" />
        {/* thân trên */}
        <path d="M-150 -640 Q-160 -820 -110 -900 Q0 -930 110 -900 Q160 -820 150 -640Z" fill="url(#ohbRobe)" stroke={LINE} strokeWidth={5} />
        {/* cổ giao lĩnh: áo trong trắng, viền vàng */}
        <path d="M-60 -910 L0 -760 L60 -910" fill="#F4F1EA" stroke={LINE} strokeWidth={4} />
        <path d="M-96 -906 L0 -730 L96 -906" stroke={GOLD} strokeWidth={22} fill="none" strokeLinejoin="round" />
        {/* tay trái buông, nắm nhẹ vạt tay áo */}
        <path d="M-130 -880 Q-260 -720 -250 -520 L-170 -520 Q-170 -680 -110 -780Z" fill="url(#ohbRobe)" stroke={LINE} strokeWidth={5} />
        <path d="M-254 -528 L-166 -528" stroke={GOLD} strokeWidth={12} />
        <ellipse cx={-210} cy={-500} rx={30} ry={26} fill="#F0D8C0" stroke={LINE} strokeWidth={4} />
        {/* tay phải: chỉ ra xa, chậm rãi */}
        {point ? (
          <g transform={`rotate(${Math.sin(f / 40) * 2} 130 -880)`}>
            <path d="M120 -890 Q300 -880 430 -800 L410 -730 Q290 -790 120 -780Z" fill="url(#ohbRobe)" stroke={LINE} strokeWidth={5} />
            <path d="M436 -806 L404 -724" stroke={GOLD} strokeWidth={12} />
            <path d="M424 -790 Q480 -786 520 -778 Q530 -768 518 -762 L470 -758 Q460 -744 430 -742Z" fill="#F0D8C0" stroke={LINE} strokeWidth={4} />
          </g>
        ) : (
          <>
            <path d="M130 -880 Q260 -720 250 -520 L170 -520 Q170 -680 110 -780Z" fill="url(#ohbRobe)" stroke={LINE} strokeWidth={5} />
            <path d="M254 -528 L166 -528" stroke={GOLD} strokeWidth={12} />
            <ellipse cx={210} cy={-500} rx={30} ry={26} fill="#F0D8C0" stroke={LINE} strokeWidth={4} />
          </>
        )}
        {/* cổ, mặt: trẻ, uy nghi mà hiền, mắt nhìn ra xa */}
        <rect x={-24} y={-950} width={48} height={50} fill="#F0D8C0" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-1010} rx={74} ry={88} fill="#F4E0CC" stroke={LINE} strokeWidth={5} />
        <path d="M-46 -1006 q16 -6 30 2" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M12 -1004 q16 -6 30 2" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={-26} cy={-1000} r={5} fill="#1F1A24" />
        <circle cx={32} cy={-998} r={5} fill="#1F1A24" />
        <path d="M-54 -1032 q22 -12 42 -4" stroke="#2A2224" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M10 -1036 q22 -8 44 4" stroke="#2A2224" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M2 -990 q-6 18 4 22" stroke="#B88A6A" strokeWidth={3} fill="none" />
        <path d="M-16 -956 q16 6 32 0" stroke="#A0453A" strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* khăn xếp lam: nhiều nếp ngang, giữa có trang sức vàng */}
        <path d="M-84 -1040 Q-92 -1110 -50 -1132 Q0 -1146 50 -1132 Q92 -1110 84 -1040 Q0 -1068 -84 -1040Z" fill={LAM} stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${-86 + i * 3} ${-1052 - i * 20} Q0 ${-1080 - i * 22} ${86 - i * 3} ${-1052 - i * 20}`} stroke={LAM_D} strokeWidth={4} fill="none" />
        ))}
        <path d="M-84 -1040 Q0 -1068 84 -1040" stroke={GOLD} strokeWidth={6} fill="none" />
        <circle cx={0} cy={-1078} r={13} fill={GOLD} stroke={LINE} strokeWidth={3} />
        <path d="M0 -1092 l-10 -26 l10 6 l10 -6Z" fill={GOLD} stroke={LINE} strokeWidth={2} />
      </g>
    </g>
  );
};

/* ---------- BẾN BẢO HÀ ----------
 * Đền trên đồi (phải trên), bậc đá từ cổng đền xuống bến, mặt sông Hồng đỏ phù sa giữa khung, bãi đá bến dưới cùng (người đứng y≈1760 size 600;
 * ngồi bậc đá sit x≈0.32 y≈1700; đứng trên đò x≈0.3 y≈1500 size 420).
 * variants: day · dusk · night · lu (đêm lũ, mưa, nước dâng) · lamp (đèn bão trên bến) · xac (rạng sáng, thân người áo xanh dạt vào bậc đá)
 * · nonTroi (cái nón trôi giữa nước lũ) · hoi (cờ ngũ sắc, người đi lễ) · thuoc (điếu thuốc cháy trên mũi đò) · ve (bóng áo lam mờ ở cổng đền)
 * · sang (vệt sáng vàng trên mặt sông, khói trầm) · ongBay (Ông Hoàng Bảy hiện trên mũi đò, mỗi tập một lần) · ban (đò có tấm bìa BÁN)
 * · nay (bây giờ: đò máy, bậc bê tông) · xa (nhìn đền từ giữa sông, không có bãi bến) */
const Den: React.FC<{ x: number; y: number; s?: number; night?: boolean; f: number }> = ({ x, y, s = 1, night, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* nền đền */}
    <rect x={-210} y={-30} width={420} height={40} fill="#9A8A78" stroke={LINE} strokeWidth={4} />
    {/* tường, cửa */}
    <rect x={-180} y={-170} width={360} height={140} fill={night ? "#C8A27A" : "#E8D2AE"} stroke={LINE} strokeWidth={5} />
    {[-110, 0, 110].map((dx) => (
      <g key={dx}>
        <path d={`M${dx - 34} -30 L${dx - 34} -110 Q${dx} -140 ${dx + 34} -110 L${dx + 34} -30Z`} fill={night ? "#FFCB6A" : DO} stroke={LINE} strokeWidth={4} />
        {night && <path d={`M${dx - 34} -30 L${dx - 34} -110 Q${dx} -140 ${dx + 34} -110 L${dx + 34} -30Z`} fill="#FFF2C0" opacity={0.25 + Math.sin(f / 5 + dx) * 0.08} />}
      </g>
    ))}
    {/* mái chồng diêm hai tầng, đầu đao cong */}
    <path d="M-240 -170 Q-200 -200 -150 -214 L150 -214 Q200 -200 240 -170 Q260 -160 270 -190 Q250 -200 236 -222 L-236 -222 Q-250 -200 -270 -190 Q-260 -160 -240 -170Z" fill="#8A3A2A" stroke={LINE} strokeWidth={5} />
    <rect x={-150} y={-262} width={300} height={44} fill="#C8A27A" stroke={LINE} strokeWidth={4} />
    <rect x={-60} y={-254} width={120} height={28} fill={DO} stroke={GOLD} strokeWidth={3} />
    <path d="M-200 -262 Q-150 -292 -110 -300 L110 -300 Q150 -292 200 -262 Q220 -254 230 -282 Q212 -290 200 -306 L-200 -306 Q-212 -290 -230 -282 Q-220 -254 -200 -262Z" fill="#8A3A2A" stroke={LINE} strokeWidth={5} />
    <circle cx={0} cy={-318} r={12} fill={GOLD} stroke={LINE} strokeWidth={3} />
    {/* đèn lồng đỏ hai bên */}
    {[-200, 200].map((dx) => (
      <g key={dx} transform={`rotate(${Math.sin(f / 20 + dx) * 4} ${dx} -170)`}>
        <line x1={dx} y1={-170} x2={dx} y2={-140} stroke={LINE} strokeWidth={3} />
        <ellipse cx={dx} cy={-116} rx={22} ry={28} fill={DO} stroke={LINE} strokeWidth={3} />
        {night && <circle cx={dx} cy={-116} r={60} fill="#FF8A4A" opacity={0.25} />}
      </g>
    ))}
  </g>
);

const Do: React.FC<{ x: number; y: number; s?: number; f: number; rock?: number; may?: boolean; ban?: boolean }> = ({ x, y, s = 1, f, rock = 1, may, ban }) => {
  const r = Math.sin(f / 18) * 2 * rock;
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 14) * 4 * rock}) rotate(${r}) scale(${s})`}>
      {/* thân đò gỗ dài, mũi cong hai đầu */}
      <path d="M-330 -40 Q-360 -70 -380 -96 Q-320 -60 -250 -50 L250 -50 Q320 -60 380 -96 Q360 -70 330 -40 Q300 20 220 30 L-220 30 Q-300 20 -330 -40Z" fill="#7A5232" stroke={LINE} strokeWidth={5} />
      <path d="M-300 -20 L300 -20" stroke="#5A3A22" strokeWidth={4} />
      {/* sạp đò */}
      {[-160, -60, 40, 140].map((dx) => <rect key={dx} x={dx} y={-56} width={80} height={10} fill="#9A7048" stroke={LINE} strokeWidth={2} />)}
      {may && <rect x={220} y={-96} width={70} height={46} rx={6} fill="#4A4A50" stroke={LINE} strokeWidth={3} />}
      {/* sào / mái chèo */}
      {!may && <line x1={-120} y1={-56} x2={-260} y2={-300} stroke="#8A6A3A" strokeWidth={8} strokeLinecap="round" />}
      {ban && (
        <g transform="translate(40 -110)">
          <rect x={-70} y={-40} width={140} height={70} fill="#E8DCC0" stroke={LINE} strokeWidth={3} />
          <text x={0} y={10} textAnchor="middle" fontSize={40} fontWeight={800} fill={DO} fontFamily="sans-serif">BÁN</text>
        </g>
      )}
    </g>
  );
};

/** điếu thuốc lá cháy, khói cuộn lên */
const Thuoc: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-6} width={80} height={12} rx={4} fill="#F4F1EA" stroke={LINE} strokeWidth={2} />
    <rect x={-40} y={-6} width={22} height={12} fill="#D8A060" />
    <circle cx={40} cy={0} r={8} fill="#FF7A2A" opacity={0.75 + Math.sin(f / 4) * 0.25} />
    <circle cx={40} cy={0} r={30} fill="#FF8A3A" opacity={0.18} />
    {[0, 1, 2].map((k) => {
      const t = ((f + k * 30) % 90) / 90;
      return <path key={k} d={`M40 -8 q${-20 + k * 10} ${-40 - t * 60} ${10} ${-90 - t * 120}`} stroke="#E8E8EE" strokeWidth={5 - t * 3} fill="none" opacity={(1 - t) * 0.5} strokeLinecap="round" />;
    })}
  </g>
);

const Mua: React.FC<{ f: number; k?: number }> = ({ f, k = 1 }) => (
  <g opacity={0.5}>
    {Array.from({ length: 70 * k }).map((_, i) => {
      const x = (i * 157) % W;
      const y = ((i * 263 + f * 38) % (H + 200)) - 100;
      return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 60} stroke="#C8D4E0" strokeWidth={3} />;
    })}
  </g>
);

export const BenBaoHa: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const lu = has("lu");
  const night = has("night") || lu || has("thuoc") || has("ve") || has("sang") || has("ongBay");
  const dawn = has("xac");
  const dusk = has("dusk");
  const nay = has("nay");
  const xa = has("xa");
  const sky = night ? ["#0A1224", "#1A2440"] : dawn ? ["#8A9AB0", "#E8C8A8"] : dusk ? ["#5A4A6A", "#E89A6A"] : ["#9CC4E0", "#E8EEE8"];
  const water = night ? ["#3A2620", "#24160F"] : dawn ? ["#8A5A40", "#6A3E28"] : ["#B0704A", "#8A5034"];
  const wy = xa ? 1180 : 1120; // mép trên mặt sông
  const nuoc = lu ? 40 : 0; // nước lũ dâng
  return (
    <g>
      <defs>
        <linearGradient id="bbhSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id="bbhWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={water[0]} />
          <stop offset="100%" stopColor={water[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bbhSky)" />
      {night && !lu && <circle cx={340} cy={250} r={60} fill="#F4ECD0" opacity={0.85} />}
      {night && Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 97) % W} cy={(i * 53) % 500} r={2} fill="#FFF" opacity={0.3 + ((i + Math.floor(f / 8)) % 3) * 0.15} />)}
      {/* núi xa bờ kia (lớp xa) */}
      <path d="M0 760 Q160 640 320 700 Q480 600 640 690 Q820 610 1080 700 L1080 1000 L0 1000Z" fill={night ? "#16203A" : "#7A9A88"} opacity={0.9} />
      {/* đồi đền (phải), cây đa trái đền */}
      <path d={`M300 ${wy} Q420 760 640 700 Q900 640 1080 720 L1080 ${wy}Z`} fill={night ? "#1E2E2A" : "#4E7A48"} stroke={LINE} strokeWidth={4} />
      <g transform="translate(470 700)">
        <rect x={-18} y={0} width={36} height={160} fill="#4A3426" stroke={LINE} strokeWidth={4} />
        {[[-90, -40, 120], [60, -60, 130], [-20, -130, 120], [100, 20, 90], [-130, 40, 80]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx + Math.sin(f / 40 + i) * 3} cy={cy} r={r} fill={night ? "#18281E" : "#3A6A38"} stroke={LINE} strokeWidth={4} />
        ))}
        {[-80, -30, 20].map((dx) => <path key={dx} d={`M${dx} 40 q4 60 -6 120`} stroke="#4A3426" strokeWidth={4} fill="none" />)}
      </g>
      <Den x={780} y={xa ? 760 : 700} s={xa ? 1.25 : 1} night={night} f={f} />
      {night && <Glow x={780} y={600} r={380} k={0.6} />}
      {/* bậc đá từ cổng đền chạy xuống bến */}
      {!xa &&
        Array.from({ length: 9 }).map((_, i) => {
          const t = i / 8;
          const cx = 760 - t * 220;
          const cy = 740 + t * (wy - 740 + 120);
          const w = 120 + t * 200;
          return <rect key={i} x={cx - w / 2} y={cy} width={w} height={26 + t * 20} fill={nay ? "#A8A8A0" : "#8A8478"} stroke={LINE} strokeWidth={3} />;
        })}
      {has("ve") && (
        // bóng áo lam rất mờ ở cổng đền
        <g opacity={0.25 + Math.sin(f / 20) * 0.15}>
          <ellipse cx={780} cy={600} rx={24} ry={30} fill="#C8D8FF" />
          <path d="M752 630 L808 630 L824 700 L736 700Z" fill="#6A8AE0" />
          <ellipse cx={780} cy={640} rx={90} ry={110} fill="#A8C0FF" opacity={0.3} />
        </g>
      )}
      {has("hoi") && (
        <g>
          {[600, 680, 760, 860, 940].map((cx, i) => (
            <g key={cx} transform={`translate(${cx} ${560 + (i % 2) * 20})`}>
              <line x1={0} y1={0} x2={0} y2={150} stroke="#6A4A2A" strokeWidth={4} />
              {["#D8443A", "#E8C23A", "#3A8A4A", "#2F5BA8", "#F4F1EA"].map((c, k) => (
                <rect key={k} x={0} y={k * 14} width={70 + Math.sin(f / 8 + i + k) * 8} height={14} fill={c} />
              ))}
            </g>
          ))}
          {/* người đi lễ trên bậc */}
          {Array.from({ length: 16 }).map((_, i) => {
            const t = (i % 8) / 8;
            const cx = 740 - t * 200 + (i > 7 ? 40 : -30);
            const cy = 760 + t * 420;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy - 30} r={11} fill="#2A2224" />
                <rect x={cx - 12} y={cy - 20} width={24} height={34} rx={6} fill={["#D8443A", "#3A5A8A", "#F4F1EA", "#7A4A8A"][i % 4]} />
                {i % 3 === 0 && <rect x={cx - 18} y={cy - 54} width={36} height={12} fill={GOLD} />}
              </g>
            );
          })}
        </g>
      )}
      {/* mặt sông Hồng đỏ phù sa */}
      <rect x={0} y={wy - nuoc} width={W} height={H - wy + nuoc} fill="url(#bbhWater)" />
      {Array.from({ length: 14 }).map((_, i) => {
        const yy = wy - nuoc + 20 + i * 30 + i * i * 2;
        const off = ((f * (lu ? 9 : 2) + i * 140) % 1400) - 200;
        return <path key={i} d={`M${off} ${yy} q60 ${lu ? -14 : -6} 120 0 q60 ${lu ? 14 : 6} 120 0`} stroke={night ? "#5A3E30" : "#D8986A"} strokeWidth={lu ? 6 : 4} fill="none" opacity={0.7} />;
      })}
      {lu && Array.from({ length: 6 }).map((_, i) => {
        // xoáy nước lũ, rác cành cây trôi
        const cx = ((i * 260 + f * 7) % 1300) - 100;
        return <g key={i}><ellipse cx={cx} cy={wy + 120 + (i % 3) * 90} rx={50} ry={14} fill="none" stroke="#6A4A38" strokeWidth={4} /><path d={`M${cx - 80} ${wy + 200 + i * 30} l60 -10 l20 14`} stroke="#3A2A1A" strokeWidth={6} /></g>;
      })}
      {has("nonTroi") && (
        <g transform={`translate(${520 + Math.sin(f / 12) * 30} ${wy + 220 + Math.sin(f / 9) * 10}) rotate(${f * 2})`}>
          <path d="M-70 0 L0 -36 L70 0Z" fill="#E8D4A0" stroke={LINE} strokeWidth={4} />
        </g>
      )}
      {has("sang") || has("ongBay") ? (
        <g style={{ mixBlendMode: "screen" }}>
          <path d={`M780 ${wy} L620 ${H} L940 ${H}Z`} fill="#FFE8A0" opacity={0.18 + Math.sin(f / 14) * 0.05} />
          {Array.from({ length: 10 }).map((_, i) => (
            <ellipse key={i} cx={780 - i * 14} cy={wy + 40 + i * 70} rx={40 + i * 16} ry={6} fill="#FFF2C0" opacity={0.5 - i * 0.03 + Math.sin(f / 6 + i) * 0.1} />
          ))}
        </g>
      ) : null}
      {/* ---- "Đêm Ông Bảy trấn tà": thuyền lật, âm binh, vong, bè tà, vách nước, đèn trôi, Ông trên sóng ---- */}
      {has("thuyenLat") && (
        <g transform={`translate(560 ${wy + 180 + Math.sin(f / 20) * 3}) rotate(180)`}>
          <path d="M-220 -30 Q-240 -50 -250 -70 Q-200 -40 -160 -36 L160 -36 Q200 -40 250 -70 Q240 -50 220 -30 Q200 14 140 20 L-140 20 Q-200 14 -220 -30Z" fill="#5A3A22" stroke={LINE} strokeWidth={5} />
          <ellipse cx={0} cy={-40} rx={300} ry={20} fill="none" stroke="#8A6A5A" strokeWidth={3} opacity={0.5} />
        </g>
      )}
      {has("amBinh") && (
        <g opacity={interpolate(f, [0, 40], [0, 0.85], { extrapolateRight: "clamp" })}>
          {Array.from({ length: 3 }).map((_, row) =>
            Array.from({ length: 12 }).map((__, i) => {
              const cx = 40 + i * 92 + (row % 2) * 46;
              const cy = wy + 10 + row * 50;
              const k = 0.55 + row * 0.15;
              return (
                <g key={`${row}-${i}`} transform={`translate(${cx} ${cy}) scale(${k})`}>
                  <line x1={18} y1={-150} x2={18} y2={10} stroke="#C8A050" strokeWidth={4} />
                  <path d={`M18 -150 L${70 + Math.sin(f / 7 + i) * 6} -132 L18 -112Z`} fill={i % 3 === 0 ? "#C8302A" : i % 3 === 1 ? GOLD : "#3A6AC0"} />
                  <circle cx={0} cy={-80} r={16} fill="#B8C8F0" />
                  <path d="M-14 -96 Q0 -116 14 -96Z" fill={LAM_D} />
                  <path d="M-22 -64 L22 -64 L30 10 L-30 10Z" fill="#5A7AC8" />
                  <rect x={-22} y={-40} width={44} height={8} fill={GOLD} />
                </g>
              );
            })
          )}
          <rect x={0} y={wy - 40} width={W} height={200} fill="#A8C0FF" opacity={0.12} />
        </g>
      )}
      {has("vong") && (
        <g>
          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 9 + row }).map((__, i) => {
              const n = 9 + row;
              const cx = ((i + 0.5) * W) / n + Math.sin(f / 30 + i + row) * 10;
              const cy = wy + 60 + row * 95;
              const k = 0.45 + row * 0.2;
              const rise = has("vongLen") ? interpolate(f, [row * 12, row * 12 + 40], [60, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
              return (
                <g key={`${row}-${i}`} transform={`translate(${cx} ${cy + rise}) scale(${k})`} opacity={0.55 + Math.sin(f / 12 + i * 2 + row) * 0.12}>
                  <ellipse cx={0} cy={0} rx={50} ry={10} fill="#E8F0FF" opacity={0.3} />
                  <path d="M-34 0 Q-40 -90 -28 -150 Q0 -170 28 -150 Q40 -90 34 0 Q0 10 -34 0Z" fill="#E8EEF6" />
                  <ellipse cx={0} cy={-186} rx={26} ry={32} fill="#F4F8FF" />
                  <path d="M-26 -196 Q-30 -150 -22 -120 M26 -196 Q30 -150 22 -120" stroke="#2A2A34" strokeWidth={8} fill="none" opacity={0.7} />
                  <circle cx={-9} cy={-186} r={4} fill="#1A1A24" />
                  <circle cx={9} cy={-186} r={4} fill="#1A1A24" />
                </g>
              );
            })
          )}
          <rect x={0} y={wy} width={W} height={500} fill="#C8E0FF" opacity={0.08} />
        </g>
      )}
      {has("be") && (
        <g transform={`translate(560 ${wy + 240 + Math.sin(f / 16) * 4})`}>
          <rect x={-260} y={-20} width={520} height={40} fill="#A88850" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-250 + i * 44} y1={-20} x2={-250 + i * 44} y2={20} stroke="#7A6030" strokeWidth={3} />)}
          {/* đàn lễ đen */}
          <rect x={-90} y={-90} width={180} height={70} fill="#1A1418" stroke={LINE} strokeWidth={3} />
          <rect x={-10} y={-150} width={20} height={60} fill="#1A1418" />
          {!has("beTat") && <circle cx={0} cy={-160} r={18} fill="#6AFFB0" opacity={0.85 + Math.sin(f / 3) * 0.15} />}
          {!has("beTat") && <circle cx={0} cy={-160} r={140} fill="#40E890" opacity={0.18} />}
          {/* hàng bình sành dán bùa */}
          {[-220, -170, -120, 120, 170, 220].map((dx, i) => (
            <g key={dx} transform={`translate(${dx} -20)`}>
              {has("beVo") ? (
                <g>
                  <path d="M-18 0 L-22 -24 L-8 -18 L0 -36 L8 -16 L22 -26 L18 0Z" fill="#6A4A3A" stroke={LINE} strokeWidth={2} />
                  <circle cx={0} cy={-40} r={40 + ((f + i * 7) % 30)} fill="#FFFFFF" opacity={Math.max(0, 0.5 - ((f + i * 7) % 30) / 60)} />
                </g>
              ) : (
                <g>
                  <path d="M-20 0 Q-28 -40 -12 -56 L12 -56 Q28 -40 20 0Z" fill="#6A4A3A" stroke={LINE} strokeWidth={2} />
                  <rect x={-8} y={-48} width={16} height={30} fill="#E8C83A" />
                  <rect x={-14} y={-64} width={28} height={10} fill="#4A3426" transform={`rotate(${Math.sin(f * 1.3 + i) * 6} 0 -60)`} />
                </g>
              )}
            </g>
          ))}
        </g>
      )}
      {has("vach") && (
        <g>
          <path d={`M-40 ${wy + 420} L-40 ${wy - 520 + Math.sin(f / 9) * 14} Q270 ${wy - 580 + Math.sin(f / 7) * 20} 540 ${wy - 540} Q810 ${wy - 590 + Math.sin(f / 8) * 20} 1120 ${wy - 520} L1120 ${wy + 420}Z`} fill="#8A3A22" opacity={0.92} stroke="#C86A4A" strokeWidth={6} />
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M-40 ${wy - 440 + i * 90} q270 ${-30 + Math.sin(f / 6 + i) * 16} 540 0 q270 ${30} 580 0`} stroke="#B85A3A" strokeWidth={6} fill="none" opacity={0.7} />
          ))}
          {Array.from({ length: 14 }).map((_, i) => <circle key={`b${i}`} cx={(i * 83 + f * 3) % W} cy={wy - 540 + Math.sin(f / 5 + i) * 16} r={14} fill="#F4E8E0" opacity={0.6} />)}
        </g>
      )}
      {has("denTroi") && (
        <g>
          {Array.from({ length: 40 }).map((_, i) => {
            const t = ((f * 0.8 + i * 37) % 900) / 900;
            const cx = (i * 131) % W;
            const cy = wy + 40 + ((i * 53) % 440) + t * 20;
            return (
              <g key={i} transform={`translate(${cx + t * 120} ${cy})`}>
                <circle r={34} fill="#FFB060" opacity={0.25} />
                <path d="M-14 6 L-10 -12 L10 -12 L14 6Z" fill="#F4E0A0" />
                <circle cx={0} cy={-6} r={6} fill="#FFE8A0" />
              </g>
            );
          })}
        </g>
      )}
      {has("ongSong") && (
        <g>
          <ellipse cx={540} cy={wy + 330} rx={340} ry={50} fill="#FFF2C0" opacity={0.35 + Math.sin(f / 10) * 0.1} />
          {Array.from({ length: 6 }).map((_, i) => (
            <ellipse key={i} cx={540} cy={wy + 330} rx={120 + ((f * 3 + i * 60) % 360)} ry={(120 + ((f * 3 + i * 60) % 360)) / 7} fill="none" stroke="#FFE8A0" strokeWidth={4} opacity={Math.max(0, 0.6 - ((f * 3 + i * 60) % 360) / 600)} />
          ))}
          <OngHoangBay x={540} y={wy + 330} s={has("ongGan") ? 1.12 : 1.0} point={!has("ongDung")} />
        </g>
      )}
      {has("denSang") && <Glow x={780} y={600} r={620} k={1} />}
      {/* đò */}
      {!xa && !has("vong") && !has("ongSong") && !has("vach") && !has("be") && !has("thuyenLat") && <Do x={has("ongBay") ? 360 : 300} y={wy + 300} s={has("ongBay") ? 1.25 : 1} f={f} rock={lu ? 3 : 1} may={nay} ban={has("ban")} />}
      {nay && <Do x={860} y={wy + 220} s={0.6} f={f + 20} may />}
      {/* bãi đá bến (lớp gần) */}
      {!xa && (
        <g>
          <path d={`M0 ${1560 - nuoc} Q300 ${1520 - nuoc} 560 ${1540 - nuoc} Q820 ${1500 - nuoc} 1080 ${1520 - nuoc} L1080 ${H} L0 ${H}Z`} fill={nay ? "#B8B8B0" : night ? "#4A4640" : "#9A9284"} stroke={LINE} strokeWidth={5} />
          {!nay && [[140, 1640], [420, 1700], [760, 1660], [960, 1760], [260, 1820], [640, 1840]].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy - nuoc} rx={90} ry={26} fill={night ? "#3A3630" : "#867E70"} />
          ))}
          {nay && [1600, 1700, 1800].map((yy) => <line key={yy} x1={0} y1={yy} x2={W} y2={yy} stroke="#8A8A84" strokeWidth={4} />)}
          {/* cọc buộc đò + dây */}
          {!has("vong") && !has("ongSong") && !has("vach") && !has("be") && !has("thuyenLat") && <rect x={560} y={1440 - nuoc} width={22} height={140} fill="#5A3E24" stroke={LINE} strokeWidth={3} />
}
          {!has("vong") && !has("ongSong") && !has("vach") && !has("be") && !has("thuyenLat") && <path d={`M570 ${1470 - nuoc} Q450 ${wy + 280} 380 ${wy + 260}`} stroke="#C8B080" strokeWidth={4} fill="none" />}
        </g>
      )}
      {has("lamp") && (
        <g transform="translate(620 1560)">
          <rect x={-20} y={-60} width={40} height={60} rx={8} fill="#F8E0A0" stroke={LINE} strokeWidth={3} />
          <Glow x={0} y={-30} r={260} k={0.8} />
        </g>
      )}
      {has("xac") && (
        // thân người áo xanh nằm sấp dạt vào bậc đá, không thấy mặt; một chiếc dép buộc quai vào cổ chân
        <g transform="translate(470 1590)">
          <ellipse cx={0} cy={30} rx={260} ry={30} fill="#000" opacity={0.15} />
          <path d="M-220 0 Q-200 -40 -120 -44 L120 -40 Q160 -30 170 0 Q120 24 -200 20Z" fill="#3E6A8A" stroke={LINE} strokeWidth={5} />
          <path d="M170 -10 L330 -20 L340 10 L170 16Z" fill="#3A3A40" stroke={LINE} strokeWidth={4} />
          <ellipse cx={-250} cy={-8} rx={42} ry={36} fill="#1F1A1A" stroke={LINE} strokeWidth={4} />
          <path d="M-160 22 q-40 30 -90 30" stroke="#C8A080" strokeWidth={20} strokeLinecap="round" />
          <rect x={330} y={-16} width={44} height={28} rx={6} fill="#C86A3A" stroke={LINE} strokeWidth={3} />
          <path d="M334 -14 q20 -14 36 0" stroke="#3A2A1A" strokeWidth={4} fill="none" />
          <path d="M-300 30 q100 -20 200 6 q140 -20 260 10" stroke="#C8A890" strokeWidth={4} fill="none" opacity={0.5} />
        </g>
      )}
      {has("thuoc") && <Thuoc x={120} y={wy + 214} s={1.6} f={f} />}
      {has("ongBay") && (
        <g>
          <OngHoangBay x={300} y={wy + 260} s={0.95} flip={false} />
        </g>
      )}
      {lu && <Mua f={f} k={1} />}
      {lu && <rect width={W} height={H} fill="#0A1018" opacity={0.25} />}
      {night && !lu && <rect width={W} height={H} fill="#0A1430" opacity={0.18} />}
      {dawn && <rect width={W} height={H} fill="#C8D0E0" opacity={0.12} />}
      {/* sương đêm mặt sông */}
      {(night || dawn) && Array.from({ length: 4 }).map((_, i) => (
        <ellipse key={i} cx={((f * 1.5 + i * 330) % 1500) - 200} cy={wy + 40 + i * 50} rx={360} ry={40} fill="#E8EEF4" opacity={0.08} />
      ))}
    </g>
  );
};

/* ---------- GIAN NHÀ VÁCH TRE VEN BẾN (1996) ----------
 * Vách tre đan, cột gỗ, cửa mở nhìn ra sông, chõng tre, đèn dầu trên chõng, ảnh, nồi, chum nước.
 * (ngồi chõng sit x≈0.3 y≈1600 size 560; đứng y≈1760 size 620; ngưỡng cửa phải x≈0.78)
 * variants: night (đèn dầu) · day · anh (tấm ảnh trên chõng) · ngoai (ngoài hiên gian trọ: cửa gỗ, bậc, nhìn từ sân) */
export const NhaBen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  if (has("ngoai")) {
    return (
      <g>
        <rect width={W} height={H} fill={night ? "#1A2234" : "#C8D8E0"} />
        {/* sông xa sau lưng phải */}
        <rect x={0} y={900} width={W} height={260} fill={night ? "#2A1E18" : "#B0704A"} />
        {/* dãy nhà trọ mái tôn thấp */}
        <path d="M-20 560 L1100 520 L1100 600 L-20 640Z" fill="#7A7A80" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 92} y1={560 - i * 3.5} x2={i * 92} y2={640 - i * 3.5} stroke="#5A5A60" strokeWidth={3} />)}
        <rect x={0} y={630} width={W} height={760} fill={night ? "#6A5A48" : "#B8A078"} stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={0} y1={650 + i * 36} x2={W} y2={650 + i * 36} stroke="#8A7656" strokeWidth={2} opacity={0.6} />)}
        {/* cửa gỗ gian trọ */}
        <rect x={340} y={760} width={400} height={630} fill="#5A3A22" stroke={LINE} strokeWidth={6} />
        <rect x={360} y={780} width={360} height={610} fill={night ? "#FFCB6A" : "#2A2018"} opacity={night ? 0.55 : 1} />
        {[440, 540, 640].map((x) => <line key={x} x1={x} y1={780} x2={x} y2={1390} stroke="#3A2A1A" strokeWidth={4} opacity={0.6} />)}
        {/* cửa sổ con song gỗ */}
        <rect x={830} y={820} width={180} height={200} fill="#2A2018" stroke={LINE} strokeWidth={5} />
        {[860, 900, 940, 980].map((x) => <line key={x} x1={x} y1={820} x2={x} y2={1020} stroke="#7A5A3A" strokeWidth={8} />)}
        {/* bậc, sân đất */}
        <rect x={300} y={1390} width={480} height={50} fill="#8A8478" stroke={LINE} strokeWidth={4} />
        <rect x={0} y={1440} width={W} height={H - 1440} fill={night ? "#3A342C" : "#9A8A6A"} />
        {[[120, 1600], [900, 1680], [500, 1820]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={100} ry={20} fill="#000" opacity={0.08} />)}
        {/* chum nước, dây phơi tã trẻ con */}
        <g transform="translate(160 1440)">
          <ellipse cx={0} cy={-90} rx={80} ry={96} fill="#7A4A2A" stroke={LINE} strokeWidth={4} />
          <ellipse cx={0} cy={-180} rx={56} ry={12} fill="#3A2A1A" />
        </g>
        <path d="M0 720 Q200 760 330 730" stroke="#8A8A80" strokeWidth={3} fill="none" />
        {[60, 140, 220].map((x, i) => <rect key={x} x={x} y={732 + i * 6} width={50} height={60} fill={["#F4F1EA", "#E8C8D0", "#C8D8F0"][i]} stroke={LINE} strokeWidth={2} transform={`rotate(${Math.sin(f / 18 + i) * 4} ${x + 25} ${732 + i * 6})`} />)}
        {night && <rect width={W} height={H} fill="#0A1430" opacity={0.25} />}
      </g>
    );
  }
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#3A3026" : "#A89068"} />
      {/* vách tre đan */}
      {Array.from({ length: 30 }).map((_, i) => (
        <line key={i} x1={0} y1={i * 46} x2={W} y2={i * 46} stroke={night ? "#2A2218" : "#8A7250"} strokeWidth={3} opacity={0.6} />
      ))}
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 46} y1={0} x2={i * 46} y2={1400} stroke={night ? "#2E261C" : "#94784E"} strokeWidth={2} opacity={0.35} />
      ))}
      {/* cột, xà */}
      {[60, 1020].map((x) => <rect key={x} x={x - 26} y={0} width={52} height={1400} fill="#5A3E24" stroke={LINE} strokeWidth={4} />)}
      <rect x={0} y={120} width={W} height={50} fill="#5A3E24" stroke={LINE} strokeWidth={4} />
      {/* cửa mở nhìn ra sông (phải) */}
      <g transform="translate(780 640)">
        <rect x={-150} y={-280} width={300} height={760} fill={night ? "#0E1626" : "#C8DCE8"} stroke={LINE} strokeWidth={6} />
        <rect x={-150} y={180} width={300} height={300} fill={night ? "#2A1E18" : "#B0704A"} />
        {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M${-140 + ((f * 2 + i * 70) % 280)} ${220 + i * 60} q20 -6 40 0`} stroke={night ? "#4A3428" : "#D8986A"} strokeWidth={3} fill="none" />)}
        {/* đền trên đồi xa qua cửa */}
        <path d="M-150 120 Q-40 20 150 60 L150 180 L-150 180Z" fill={night ? "#1A2420" : "#5A7A50"} />
        <path d="M40 40 l40 -30 l40 30Z" fill="#8A3A2A" />
        {night && <circle cx={80} cy={50} r={20} fill="#FFB060" opacity={0.6} />}
        {night && <circle cx={-80} cy={-180} r={24} fill="#F4ECD0" opacity={0.7} />}
        <rect x={-180} y={-300} width={30} height={800} fill="#6A4A2A" stroke={LINE} strokeWidth={3} />
      </g>
      {/* ảnh thờ nhỏ, lịch */}
      <g transform="translate(330 420)">
        <rect x={-130} y={-20} width={260} height={30} fill="#6A3A22" stroke={LINE} strokeWidth={3} />
        <rect x={-50} y={-130} width={100} height={110} fill="#E8E0D0" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-80} rx={24} ry={30} fill="#9A9088" />
        <rect x={60} y={-60} width={30} height={40} fill="#C8302A" />
      </g>
      {/* nền đất nện */}
      <rect x={0} y={1400} width={W} height={520} fill={night ? "#2A241C" : "#8A7656"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1420 + i * i * 12} x2={W} y2={1420 + i * i * 12} stroke="#6A5A40" strokeWidth={2} opacity={0.5} />)}
      {/* chõng tre trái */}
      <g transform="translate(300 1420)">
        <rect x={-260} y={-40} width={520} height={44} fill="#C8A860" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-250 + i * 44} y1={-38} x2={-250 + i * 44} y2={2} stroke="#9A8040" strokeWidth={3} />)}
        {[-240, 240].map((x) => <rect key={x} x={x - 10} y={4} width={20} height={180} fill="#A88840" stroke={LINE} strokeWidth={3} />)}
        {/* đèn dầu */}
        <g transform="translate(160 -40)">
          <ellipse cx={0} cy={-6} rx={30} ry={10} fill="#8A8A90" stroke={LINE} strokeWidth={2} />
          <path d="M-18 -10 Q-26 -60 0 -80 Q26 -60 18 -10Z" fill="#F4F4E8" opacity={0.6} stroke={LINE} strokeWidth={2} />
          <path d={`M0 -36 q${-6 + Math.sin(f / 3) * 3} -14 0 -26 q6 12 0 26Z`} fill="#FFB040" />
        </g>
        {has("anh") && (
          <g transform="translate(-60 -50) rotate(-6)">
            <rect x={-56} y={-70} width={112} height={140} fill="#F4F1EA" stroke={LINE} strokeWidth={3} />
            <rect x={-44} y={-58} width={88} height={100} fill="#8A8A88" />
            <ellipse cx={0} cy={-20} rx={22} ry={26} fill="#C8C4C0" />
            <rect x={-30} y={8} width={60} height={34} fill="#5A6A7A" />
          </g>
        )}
      </g>
      {night && <Glow x={460} y={1340} r={520} k={0.9} />}
      {night && <rect width={W} height={H} fill="#0A0A14" opacity={0.2} />}
    </g>
  );
};

/* ---------- CẬN CẢNH ---------- */
const NenCan: React.FC<{ c: string }> = ({ c }) => (
  <g>
    <rect width={W} height={H} fill={c} />
    <rect width={W} height={H} fill="#000" opacity={0.15} />
  </g>
);

const TienXap: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-150} y={-60 - k * 8} width={300} height={130} rx={6} fill={["#C8B488", "#B8C8A0", "#D8C098", "#C0B890"][k]} stroke={LINE} strokeWidth={3} />)}
    <rect x={-150} y={-84} width={300} height={130} rx={6} fill="#D0C49C" stroke={LINE} strokeWidth={3} />
    <circle cx={-80} cy={-20} r={34} fill="none" stroke="#8A7A5A" strokeWidth={4} />
    <text x={60} y={-4} fontSize={46} fontWeight={800} fill="#6A5A3A" fontFamily="sans-serif">5000</text>
    <rect x={-10} y={-90} width={20} height={142} fill="#C83A2A" />
  </g>
);

const TuiTien: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#2A2018" />
      {/* mặt chõng tre */}
      <rect x={0} y={1100} width={W} height={820} fill="#8A7040" />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={i * 80} y1={1100} x2={i * 80 - 40} y2={H} stroke="#6A5430" strokeWidth={5} />)}
      {/* túi ni lông xanh mở miệng, nhăn nhúm, còn ướt */}
      <path d="M240 1120 Q180 900 300 820 Q420 780 560 830 Q700 880 640 1120 Q440 1180 240 1120Z" fill="#7AA8C8" opacity={0.6} stroke="#4A7898" strokeWidth={5} />
      {[0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 90} 860 q20 100 -10 220`} stroke="#E8F4FF" strokeWidth={4} fill="none" opacity={0.6} />)}
      <TienXap x={460} y={1260} r={-6} />
      <TienXap x={640} y={1420} r={10} />
      <TienXap x={330} y={1480} r={-14} />
      {/* giọt nước */}
      {[0, 1, 2].map((k) => <circle key={k} cx={300 + k * 140} cy={1100 + ((f * 3 + k * 40) % 80)} r={6} fill="#A8D0F0" opacity={0.6} />)}
      <Glow x={880} y={900} r={700} k={0.9} />
    </g>
  );
};

const TayTui: React.FC = () => {
  const f = useCurrentFrame();
  const keo = Math.min(1, f / 90); // dây buộc lỏng dần
  return (
    <g>
      <NenCan c="#14161E" />
      {/* bậc đá ướt */}
      <rect x={0} y={1380} width={W} height={540} fill="#4A4640" />
      <rect x={0} y={1380} width={W} height={16} fill="#6A665E" />
      {/* lưng người nằm sấp, áo xanh ướt, thắt lưng da */}
      <path d="M-40 520 Q540 470 1120 520 L1120 1400 L-40 1400Z" fill="#355E80" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-40 ${580 + i * 70} q560 -24 1160 0`} stroke="#284A68" strokeWidth={4} fill="none" />)}
      <rect x={-40} y={880} width={1160} height={70} fill="#3A2A1A" stroke={LINE} strokeWidth={5} />
      <rect x={180} y={870} width={70} height={90} rx={8} fill="none" stroke="#B8A070" strokeWidth={8} />
      {/* túi ni lông trong, căng phồng, thấy rõ các xấp tiền bên trong */}
      <g transform="translate(560 1110)">
        <TienXap x={-70} y={30} r={-8} />
        <TienXap x={90} y={-10} r={12} />
        <TienXap x={0} y={110} r={4} />
        <path d="M-260 -160 Q-330 60 -220 220 Q0 300 230 220 Q330 60 250 -160 Q0 -200 -260 -160Z" fill="#CFE6F6" opacity={0.32} stroke="#E8F4FF" strokeWidth={6} />
        {[-180, -40, 120].map((x) => <path key={x} d={`M${x} -140 q30 120 -10 320`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.5} />)}
        {/* cổ túi túm lại, dây gai buộc vào thắt lưng */}
        <path d="M-60 -160 Q0 -230 60 -160" fill="#CFE6F6" opacity={0.5} stroke="#E8F4FF" strokeWidth={5} />
        <path d={`M-20 -200 Q${-10 - keo * 30} -260 0 -290 Q${20 + keo * 30} -260 20 -200`} stroke="#C8B080" strokeWidth={12} fill="none" />
      </g>
      {/* hai bàn tay đàn ông thô từ trên khung đưa xuống, đang gỡ nút dây */}
      <path d="M260 0 Q320 500 470 800 L560 790 Q440 480 420 0Z" fill="#6A5A44" stroke={LINE} strokeWidth={5} />
      <ellipse cx={520} cy={830} rx={66} ry={50} fill="#C8946A" stroke={LINE} strokeWidth={5} />
      <path d="M820 0 Q790 500 660 800 L580 790 Q680 480 660 0Z" fill="#6A5A44" stroke={LINE} strokeWidth={5} />
      <ellipse cx={620} cy={830} rx={66} ry={50} fill="#C8946A" stroke={LINE} strokeWidth={5} />
      {/* nước nhỏ giọt từ túi */}
      {[0, 1, 2].map((k) => <circle key={k} cx={420 + k * 140} cy={1320 + ((f * 3 + k * 30) % 60)} r={7} fill="#A8D0F0" opacity={0.6} />)}
      <Mua f={f} k={1} />
      <Glow x={900} y={700} r={520} k={0.7} />
    </g>
  );
};

const AnhToan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#3A3A40" />
      <g transform={`translate(540 960) rotate(${-3 + Math.sin(f / 30)})`}>
        <rect x={-300} y={-400} width={600} height={760} fill="#F4F1EA" stroke={LINE} strokeWidth={6} />
        <rect x={-260} y={-360} width={520} height={620} fill="#9A9692" />
        {/* chàng trai cười, áo xanh (ảnh đen trắng ngả màu) */}
        <rect x={-180} y={80} width={360} height={180} rx={40} fill="#6A7A8A" />
        <path d="M-60 80 L0 160 L60 80" fill="#D8D4D0" />
        <ellipse cx={0} cy={-80} rx={120} ry={140} fill="#D8D0C8" stroke="#5A5650" strokeWidth={4} />
        <path d="M-120 -120 Q-110 -230 0 -230 Q110 -230 120 -120 Q90 -190 0 -186 Q-90 -190 -120 -120Z" fill="#3A3836" />
        <path d="M-60 -90 q16 -12 32 0 M28 -90 q16 -12 32 0" stroke="#3A3836" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-50 -10 Q0 40 50 -10" stroke="#3A3836" strokeWidth={6} fill="#F4F1EA" />
        <rect x={-260} y={-360} width={520} height={620} fill="#C8A878" opacity={0.18} />
      </g>
      {/* ngón tay cầm mép ảnh */}
      <path d="M760 1300 Q840 1260 900 1300 L960 1460 L780 1460Z" fill="#C8946A" stroke={LINE} strokeWidth={5} />
      <ellipse cx={780} cy={1330} rx={44} ry={30} fill="#D8A47A" stroke={LINE} strokeWidth={4} />
    </g>
  );
};

const DieuThuoc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#0E1424" />
      <circle cx={820} cy={300} r={70} fill="#F4ECD0" opacity={0.8} />
      {/* mặt sông đêm */}
      <rect x={0} y={1100} width={W} height={820} fill="#24160F" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${((f * 2 + i * 200) % 1300) - 200} ${1160 + i * 60} q60 -6 120 0`} stroke="#4A3428" strokeWidth={4} fill="none" />)}
      {/* mạn đò gỗ, mũi cong */}
      <path d="M-40 1200 L760 1080 Q900 1040 980 960 Q960 1060 900 1120 L-40 1360Z" fill="#6A4628" stroke={LINE} strokeWidth={6} />
      <path d="M-40 1250 L860 1100" stroke="#8A6038" strokeWidth={6} />
      <Thuoc x={520} y={1128} s={3.2} f={f} />
      <Glow x={650} y={1120} r={260} k={0.7} />
    </g>
  );
};

const MoBia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#B8C8C8" />
      <rect x={0} y={1100} width={W} height={820} fill="#8A9A6A" />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(i * 37) % W} ${1120 + (i * 53) % 700} l6 -30 l6 30`} stroke="#5A7A40" strokeWidth={4} fill="none" />)}
      {/* mộ xây, bia đá */}
      <path d="M180 1500 L900 1500 L860 1300 L220 1300Z" fill="#B8B4A8" stroke={LINE} strokeWidth={6} />
      <rect x={400} y={800} width={280} height={520} rx={20} fill="#9A9690" stroke={LINE} strokeWidth={6} />
      <path d="M400 840 Q540 740 680 840" fill="#9A9690" stroke={LINE} strokeWidth={6} />
      {[920, 990, 1060, 1130].map((y, i) => <rect key={y} x={450} y={y} width={180 - (i % 2) * 40} height={14} fill="#6A6660" />)}
      {/* bát hương, nén hương cháy, điếu thuốc đặt trên bia */}
      <rect x={480} y={1240} width={120} height={60} rx={10} fill="#C8A878" stroke={LINE} strokeWidth={4} />
      {[510, 540, 570].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={1240} x2={x + (i - 1) * 6} y2={1100} stroke="#8A3A2A" strokeWidth={4} />
          <circle cx={x + (i - 1) * 6} cy={1100} r={5} fill="#FF7A2A" />
          <path d={`M${x + (i - 1) * 6} 1094 q${10 + Math.sin(f / 10 + i) * 10} -60 0 -140`} stroke="#E8E8EE" strokeWidth={3} fill="none" opacity={0.4} />
        </g>
      ))}
      <Thuoc x={540} y={790} s={1.2} f={f} />
      {/* sông xa */}
      <rect x={0} y={1000} width={W} height={100} fill="#B0704A" opacity={0.7} />
    </g>
  );
};

const CLOSEUP_OB_LIST: Record<string, [string, React.FC]> = {
  tuiTien: ["túi ni lông ướt mở miệng trên chõng tre, những xấp tiền buộc dây chun, ánh đèn dầu", TuiTien],
  tayTui: ["thắt lưng xác áo xanh buộc túi ni lông căng phồng thấy rõ tiền bên trong, hai bàn tay đang gỡ nút", TayTui],
  anhToan: ["tấm ảnh đen trắng ngả màu: chàng trai cười, áo xanh, ngón tay cầm mép ảnh", AnhToan],
  dieuThuoc: ["điếu thuốc lá đang cháy đặt trên mạn đò gỗ, đêm, khói cuộn", DieuThuoc],
  moBia: ["ngôi mộ bãi sông có bia đá, bát hương, điếu thuốc lá đặt trên bia", MoBia],
};
export const CLOSEUP_OB = Object.keys(CLOSEUP_OB_LIST);
export const CLOSEUP_OB_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_OB_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupOB: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_OB_LIST[item]?.[1];
  return C ? <C /> : null;
};

/* ======================================================================
 * "Giá Ông Bảy hỏi cái đồng hồ" (12/12/2026): nhà bà Nga (ban thờ liệt sĩ, Lào Cai 2005) + cận cảnh đồng hồ.
 * ====================================================================== */

/** mặt đồng hồ đeo tay kiểu Liên Xô; h,m = giờ phút; sec = góc kim giây (null = không có); vo = kính vỡ */
const MatDongHo: React.FC<{ x: number; y: number; r: number; h: number; m: number; sec?: number | null; vo?: boolean; vang?: boolean }> = ({ x, y, r, h, m, sec = null, vo, vang = true }) => {
  const ah = ((h % 12) + m / 60) * 30;
  const am = m * 6;
  const kim = (a: number, len: number, w: number, c: string) => (
    <line x1={0} y1={0} x2={Math.sin((a * Math.PI) / 180) * len} y2={-Math.cos((a * Math.PI) / 180) * len} stroke={c} strokeWidth={w} strokeLinecap="round" />
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* dây da */}
      <rect x={-r * 0.55} y={-r * 2.3} width={r * 1.1} height={r * 1.4} rx={r * 0.1} fill="#5A3A22" stroke={LINE} strokeWidth={4} />
      <rect x={-r * 0.55} y={r * 0.9} width={r * 1.1} height={r * 1.4} rx={r * 0.1} fill="#5A3A22" stroke={LINE} strokeWidth={4} />
      {[0.3, 0.7, 1.1].map((k) => <circle key={k} cx={0} cy={r * (0.9 + k)} r={r * 0.05} fill="#2A1A10" />)}
      {/* vỏ */}
      <circle r={r * 1.12} fill={vang ? "#C8A050" : "#B8B8B8"} stroke={LINE} strokeWidth={5} />
      <rect x={r * 1.05} y={-r * 0.14} width={r * 0.22} height={r * 0.28} rx={4} fill={vang ? "#B08A40" : "#A0A0A0"} stroke={LINE} strokeWidth={3} />
      <circle r={r} fill="#EDE6D2" stroke={LINE} strokeWidth={3} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return <line key={i} x1={Math.sin(a) * r * 0.78} y1={-Math.cos(a) * r * 0.78} x2={Math.sin(a) * r * 0.92} y2={-Math.cos(a) * r * 0.92} stroke="#2A2A30" strokeWidth={i % 3 === 0 ? 8 : 4} />;
      })}
      <text x={0} y={-r * 0.38} textAnchor="middle" fontSize={r * 0.13} fontWeight={700} fill="#8A2A22" fontFamily="sans-serif">ПОЛЁТ</text>
      {kim(ah, r * 0.5, r * 0.07, "#1A1A20")}
      {kim(am, r * 0.75, r * 0.05, "#1A1A20")}
      {sec !== null && kim(sec, r * 0.82, r * 0.02, "#B8241E")}
      <circle r={r * 0.05} fill="#1A1A20" />
      {vo && (
        <g stroke="#FFFFFF" strokeWidth={3} opacity={0.75} fill="none">
          <path d={`M${-r * 0.2} ${-r * 0.1} L${-r * 0.7} ${-r * 0.6} M${-r * 0.2} ${-r * 0.1} L${r * 0.5} ${-r * 0.75} M${-r * 0.2} ${-r * 0.1} L${r * 0.8} ${r * 0.2} M${-r * 0.2} ${-r * 0.1} L${-r * 0.3} ${r * 0.9} M${-r * 0.2} ${-r * 0.1} L${-r * 0.95} ${r * 0.2}`} />
          <path d={`M${-r * 0.45} ${-r * 0.35} L${-r * 0.05} ${-r * 0.42} L${r * 0.3} ${-r * 0.1} L${r * 0.1} ${r * 0.35} L${-r * 0.4} ${r * 0.3} Z`} />
        </g>
      )}
      <path d={`M${-r * 0.7} ${-r * 0.5} Q${-r * 0.3} ${-r * 0.9} ${r * 0.2} ${-r * 0.85}`} stroke="#FFFFFF" strokeWidth={r * 0.06} fill="none" opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

/** ban thờ liệt sĩ: ảnh người lính mũ cối, Bằng Tổ quốc ghi công, bát hương, đèn dầu, đồng hồ trên đĩa */
const BanThoLinh: React.FC<{ x: number; y: number; night?: boolean; f: number; gia?: boolean }> = ({ x, y, night, f, gia }) => (
  <g transform={`translate(${x} ${y})`}>
    {/* bàn thờ gỗ cao */}
    <rect x={-330} y={0} width={660} height={40} fill="#6A3A22" stroke={LINE} strokeWidth={5} />
    <rect x={-300} y={40} width={600} height={360} fill="#5A2E1A" stroke={LINE} strokeWidth={5} />
    <rect x={-260} y={80} width={240} height={120} fill="#6A3A22" stroke={LINE} strokeWidth={3} />
    <rect x={20} y={80} width={240} height={120} fill="#6A3A22" stroke={LINE} strokeWidth={3} />
    {/* Bằng Tổ quốc ghi công treo trên tường */}
    <g transform="translate(0 -560)">
      <rect x={-230} y={-120} width={460} height={240} fill="#C8302A" stroke={GOLD_D} strokeWidth={8} />
      <rect x={-200} y={-94} width={400} height={188} fill="#F4E8C8" />
      <circle cx={0} cy={-46} r={26} fill="#C8302A" />
      <path d="M0 -66 l6 16 h17 l-14 10 l6 16 l-15 -10 l-15 10 l6 -16 l-14 -10 h17Z" fill={GOLD} />
      <text x={0} y={14} textAnchor="middle" fontSize={34} fontWeight={800} fill="#8A2A22" fontFamily="serif">TỔ QUỐC GHI CÔNG</text>
      {[44, 64, 84].map((yy) => <line key={yy} x1={-150} y1={yy} x2={150} y2={yy} stroke="#8A7A5A" strokeWidth={3} />)}
    </g>
    {/* ảnh người lính mũ cối, khung gỗ */}
    <g transform="translate(-150 -170)">
      <rect x={-100} y={-130} width={200} height={260} fill="#6A3A22" stroke={LINE} strokeWidth={5} />
      <rect x={-80} y={-110} width={160} height={220} fill="#B8B4A8" />
      <rect x={-60} y={30} width={120} height={80} fill="#6A7A5A" />
      <ellipse cx={0} cy={-10} rx={40} ry={48} fill="#D8D0C4" stroke="#5A5650" strokeWidth={3} />
      <path d="M-58 -30 Q-56 -96 0 -98 Q56 -96 58 -30 Q0 -44 -58 -30Z" fill="#7A8A5A" stroke="#4A5A3A" strokeWidth={3} />
      <circle cx={0} cy={-62} r={9} fill="#C8302A" />
      <path d="M-14 -10 h8 M8 -10 h8 M-10 18 q10 6 20 0" stroke="#3A3836" strokeWidth={4} />
      <path d="M-30 110 L-30 60 M30 110 L30 60" stroke="#C8302A" strokeWidth={8} />
    </g>
    {/* bát hương, nén hương */}
    <g transform="translate(60 0)">
      <rect x={-50} y={-56} width={100} height={56} rx={10} fill="#D8B878" stroke={LINE} strokeWidth={4} />
      {[-20, 0, 20].map((dx, i) => (
        <g key={dx}>
          <line x1={dx} y1={-56} x2={dx + (i - 1) * 4} y2={-190} stroke="#8A3A2A" strokeWidth={4} />
          <circle cx={dx + (i - 1) * 4} cy={-190} r={4} fill="#FF7A2A" />
          <path d={`M${dx + (i - 1) * 4} -196 q${8 + Math.sin(f / 12 + i) * 10} -50 0 -120`} stroke="#E8E8EE" strokeWidth={3} fill="none" opacity={0.4} />
        </g>
      ))}
    </g>
    {/* đĩa men trắng đặt cái đồng hồ */}
    <g transform="translate(190 -10)">
      <ellipse cx={0} cy={0} rx={70} ry={16} fill="#F4F1EA" stroke={LINE} strokeWidth={3} />
      <g transform="scale(0.32) translate(0 -60)"><MatDongHo x={0} y={0} r={90} h={5} m={10} vo sec={gia ? (f * 6) % 360 : null} /></g>
    </g>
    {/* đèn dầu */}
    <g transform="translate(-280 0)">
      <ellipse cx={0} cy={-6} rx={30} ry={10} fill="#8A8A90" stroke={LINE} strokeWidth={2} />
      <path d="M-18 -10 Q-26 -60 0 -80 Q26 -60 18 -10Z" fill="#F4F4E8" opacity={0.6} stroke={LINE} strokeWidth={2} />
      <path d={`M0 -36 q${-6 + Math.sin(f / 3) * 3} -14 0 -26 q6 12 0 26Z`} fill="#FFB040" />
    </g>
    {/* đĩa hoa quả, chén nước */}
    <g transform="translate(-60 0)">
      <ellipse cx={0} cy={-4} rx={60} ry={12} fill="#C8A050" stroke={LINE} strokeWidth={3} />
      {[-30, 0, 30, -14, 14].map((dx, i) => <circle key={i} cx={dx} cy={i > 2 ? -44 : -22} r={20} fill={i % 2 ? "#E8A030" : "#7AA040"} stroke={LINE} strokeWidth={2} />)}
    </g>
    {night && <Glow x={-280} y={-40} r={420} k={0.9} />}
  </g>
);

/* ---------- NHÀ BÀ NGA (Lào Cai 2005) ----------
 * Nhà cấp bốn tường vôi vàng, ban thờ liệt sĩ giữa, Bằng Tổ quốc ghi công, lịch treo, quạt cây, cửa sổ phải, nền gạch hoa, chiếu.
 * (đứng y≈1760 size 620; ngồi/quỳ chiếu y≈1780; trước ban thờ x≈0.5)
 * variants: night (đèn dầu) · day · gia (đồng hồ trên ban thờ là đồng hồ giả: kim giây chạy) · chieu (chiếu trải giữa nhà, hai cái đồng hồ) */
export const NhaNga: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#6A5A3A" : "#E8D49A"} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 120 + 30} y={0} width={4} height={1400} fill="#000" opacity={0.03} />)}
      {/* chân tường xanh */}
      <rect x={0} y={1200} width={W} height={200} fill={night ? "#3A4A48" : "#7AA098"} />
      {/* cửa sổ phải, song sắt */}
      <g transform="translate(930 560)">
        <rect x={-120} y={-200} width={240} height={360} fill={night ? "#0E1626" : "#C8DCE8"} stroke={LINE} strokeWidth={6} />
        {night && <circle cx={-40} cy={-110} r={26} fill="#F4ECD0" opacity={0.75} />}
        {!night && <path d="M-120 60 Q-20 -20 120 20 L120 160 L-120 160Z" fill="#6A8A60" />}
        {[-60, 0, 60].map((dx) => <line key={dx} x1={dx} y1={-200} x2={dx} y2={160} stroke="#3A3A40" strokeWidth={8} />)}
      </g>
      {/* lịch treo tường trái */}
      <g transform="translate(130 520)">
        <rect x={-70} y={-110} width={140} height={200} fill="#F4F1EA" stroke={LINE} strokeWidth={3} />
        <rect x={-70} y={-110} width={140} height={60} fill="#C8302A" />
        <text x={0} y={-70} textAnchor="middle" fontSize={30} fontWeight={800} fill="#F4F1EA" fontFamily="sans-serif">2005</text>
        <text x={0} y={30} textAnchor="middle" fontSize={64} fontWeight={800} fill="#2A2A30" fontFamily="sans-serif">17</text>
      </g>
      <BanThoLinh x={540} y={1000} night={night} f={f} gia={has("gia")} />
      {/* nền gạch hoa */}
      <rect x={0} y={1400} width={W} height={520} fill={night ? "#5A4A3A" : "#C8A880"} />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} y1={1420 + i * i * 14} x2={W} y2={1420 + i * i * 14} stroke="#8A6A4A" strokeWidth={3} opacity={0.5} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={`v${i}`} x1={540} y1={1400} x2={i * 135 - 40} y2={H} stroke="#8A6A4A" strokeWidth={3} opacity={0.4} />)}
      {/* quạt cây góc trái */}
      <g transform="translate(110 1430)">
        <line x1={0} y1={0} x2={0} y2={-300} stroke="#4A4A50" strokeWidth={10} />
        <ellipse cx={0} cy={6} rx={60} ry={14} fill="#4A4A50" />
        <circle cx={0} cy={-340} r={70} fill="none" stroke="#6A6A70" strokeWidth={6} />
        <g transform={`rotate(${(f * 24) % 360} 0 -340)`}>{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-380} rx={18} ry={38} fill="#7AA8C8" transform={`rotate(${a} 0 -340)`} />)}</g>
      </g>
      {has("chieu") && (
        <g>
          <path d="M240 1640 L840 1640 L900 1860 L180 1860Z" fill="#D8B868" stroke={LINE} strokeWidth={4} />
          {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={250 + i * 60} y1={1640} x2={190 + i * 72} y2={1860} stroke="#B8984A" strokeWidth={3} />)}
          <g transform="translate(470 1740) scale(0.32)"><MatDongHo x={0} y={0} r={110} h={5} m={10} vo /></g>
          <g transform="translate(640 1750) scale(0.32)"><MatDongHo x={0} y={0} r={110} h={9} m={42} vo sec={(f * 6) % 360} vang={false} /></g>
        </g>
      )}
      {night && <rect width={W} height={H} fill="#0A0A14" opacity={0.22} />}
    </g>
  );
};

/* cận cảnh đồng hồ */
const DongHo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#3A2418" />
      <rect x={0} y={0} width={W} height={H} fill="#5A2E1A" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${i * 170 + 40} q540 ${Math.sin(i) * 30} 1080 0`} stroke="#4A2414" strokeWidth={4} fill="none" />)}
      <MatDongHo x={540} y={960} r={330} h={5} m={10} vo />
      {[0, 1].map((k) => <path key={k} d={`M${880 + k * 40} 1500 q${20 + Math.sin(f / 12 + k) * 20} -300 -20 -700`} stroke="#E8E8EE" strokeWidth={6} fill="none" opacity={0.18} />)}
      <Glow x={160} y={700} r={600} k={0.8} />
    </g>
  );
};

const DongHoKhac: React.FC = () => (
  <g>
    <NenCan c="#2A2420" />
    <rect x={0} y={1200} width={W} height={720} fill="#8A8070" />
    <g transform="translate(540 960)">
      <rect x={-170} y={-760} width={340} height={480} rx={30} fill="#5A3A22" stroke={LINE} strokeWidth={5} />
      <rect x={-170} y={280} width={340} height={480} rx={30} fill="#5A3A22" stroke={LINE} strokeWidth={5} />
      <circle r={360} fill="#B8B4AC" stroke={LINE} strokeWidth={8} />
      <circle r={300} fill="none" stroke="#8A867E" strokeWidth={6} />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i * 15 * Math.PI) / 180;
        return <line key={i} x1={Math.sin(a) * 310} y1={Math.cos(a) * 310} x2={Math.sin(a) * 350} y2={Math.cos(a) * 350} stroke="#8A867E" strokeWidth={6} />;
      })}
      {/* chữ khắc tay, nét run */}
      <text x={0} y={-20} textAnchor="middle" fontSize={120} fontWeight={700} fill="#5A564E" fontFamily="serif" letterSpacing={8}>THÀNH</text>
      <text x={0} y={110} textAnchor="middle" fontSize={86} fontWeight={700} fill="#5A564E" fontFamily="serif">1978</text>
      <path d="M-200 40 L200 40" stroke="#6A665E" strokeWidth={4} />
      <path d="M-260 -180 Q-60 -300 200 -230" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.25} strokeLinecap="round" />
    </g>
    {/* kính lúp của ông chủ hiệu cầm đồ, góc phải */}
    <g transform="translate(900 1560)">
      <circle r={130} fill="#C8DCE8" opacity={0.25} stroke="#2A2A30" strokeWidth={16} />
      <rect x={80} y={80} width={40} height={200} rx={14} fill="#2A2A30" transform="rotate(-40 100 100)" />
    </g>
  </g>
);

const DongHoGia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#3A2E22" />
      {/* lòng bàn tay */}
      <path d="M140 1920 Q120 1360 300 1180 Q540 1040 800 1180 Q980 1360 960 1920Z" fill="#C8946A" stroke={LINE} strokeWidth={6} />
      <path d="M340 1500 Q540 1440 760 1520 M380 1620 Q560 1580 720 1640" stroke="#A8744A" strokeWidth={5} fill="none" />
      <MatDongHo x={540} y={980} r={260} h={9} m={42} vo sec={(f * 6) % 360} vang={false} />
      <Glow x={900} y={500} r={600} k={0.7} />
    </g>
  );
};

const DongHoTay: React.FC = () => (
  <g>
    <NenCan c="#C8A880" />
    <rect x={0} y={0} width={W} height={H} fill="#B89A72" />
    {/* lòng bàn tay già, nhăn */}
    <path d="M100 1920 Q80 1300 280 1120 Q540 980 820 1120 Q1010 1300 990 1920Z" fill="#B88458" stroke={LINE} strokeWidth={6} />
    {[1400, 1500, 1600, 1700].map((y, i) => <path key={y} d={`M${300 + i * 10} ${y} Q540 ${y - 50} ${780 - i * 10} ${y + 10}`} stroke="#8A5A34" strokeWidth={4} fill="none" opacity={0.7} />)}
    {/* tay áo lính cũ */}
    <path d="M0 1700 L260 1600 L300 1920 L0 1920Z" fill="#6A7A5A" stroke={LINE} strokeWidth={5} />
    <MatDongHo x={540} y={980} r={260} h={5} m={10} vo />
    <Glow x={200} y={400} r={700} k={0.6} />
  </g>
);

const HaiDongHo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#D8B868" />
      <rect x={0} y={0} width={W} height={H} fill="#C8A85A" />
      {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={i * 40} y1={0} x2={i * 40 - 120} y2={H} stroke="#A8883A" strokeWidth={4} />)}
      <MatDongHo x={330} y={820} r={190} h={5} m={10} vo />
      <MatDongHo x={760} y={1180} r={190} h={9} m={42} vo sec={(f * 6) % 360} vang={false} />
      <Glow x={540} y={300} r={700} k={0.7} />
    </g>
  );
};


const BinhSanh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#14121A" />
      <rect x={0} y={1300} width={W} height={620} fill="#3A3026" />
      {[[260, 1300, 1.3], [560, 1340, 1.6], [860, 1300, 1.3]].map(([x, y, k], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
          <path d="M-110 0 Q-160 -220 -70 -300 L70 -300 Q160 -220 110 0Z" fill="#6A4A3A" stroke={LINE} strokeWidth={5} />
          <path d="M-100 -150 Q0 -130 100 -150" stroke="#4A3226" strokeWidth={4} fill="none" />
          <rect x={-36} y={-260} width={72} height={150} fill="#E8C83A" stroke="#B8982A" strokeWidth={3} />
          {[0, 1, 2, 3].map((k2) => <path key={k2} d={`M-22 ${-236 + k2 * 32} q22 -10 44 0`} stroke="#B8241E" strokeWidth={5} fill="none" />)}
          <g transform={`rotate(${Math.sin(f * 1.7 + i * 2) * 7} 0 -310)`}>
            <rect x={-80} y={-330} width={160} height={36} rx={8} fill="#4A3426" stroke={LINE} strokeWidth={4} />
          </g>
          {/* ngón tay trắng bệch thò ra khe nắp */}
          <path d={`M${-50 + i * 20} -296 q-6 ${-30 - Math.sin(f / 6 + i) * 10} 10 -40`} stroke="#E8EEF6" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.85} />
        </g>
      ))}
      <Glow x={540} y={600} r={500} k={0.4} />
    </g>
  );
};

const BuaChay: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.min(1, f / 90);
  return (
    <g>
      <NenCan c="#0A0C10" />
      <rect x={0} y={0} width={W} height={H} fill="#1A1418" />
      {/* vạt áo đen */}
      <path d="M0 400 Q540 340 1080 400 L1080 1920 L0 1920Z" fill="#221C20" />
      <g transform="translate(540 1000) rotate(-8)">
        <rect x={-170} y={-380} width={340} height={760} fill="#E8C83A" stroke="#B8982A" strokeWidth={6} />
        {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M-90 ${-300 + k * 110} q90 -40 180 0 M-60 ${-260 + k * 110} l120 0`} stroke="#B8241E" strokeWidth={9} fill="none" />)}
        {/* lửa xanh ăn từ dưới lên */}
        <rect x={-170} y={380 - t * 760} width={340} height={t * 760} fill="#1A1418" />
        {Array.from({ length: 9 }).map((_, i) => {
          const x = -160 + i * 40;
          const h = 90 + Math.sin(f / 3 + i * 1.7) * 40;
          return <path key={i} d={`M${x} ${380 - t * 760} q20 ${-h} 40 0Z`} fill="#40E890" opacity={0.85} />;
        })}
      </g>
      <Glow x={540} y={1000 - t * 300} r={520} k={0.8} />
    </g>
  );
};

const CLOSEUP_DH_LIST: Record<string, [string, React.FC]> = {
  dongHo: ["đồng hồ Liên Xô vỏ vàng, mặt kính vỡ, kim dừng năm giờ mười, khói hương", DongHo],
  dongHoKhac: ["mặt sau đồng hồ khắc tay chữ THÀNH · 1978, kính lúp", DongHoKhac],
  dongHoGia: ["đồng hồ cũ vỏ trắng mặt nứt trong lòng bàn tay, kim giây đang chạy", DongHoGia],
  dongHoTay: ["đồng hồ dừng năm giờ mười trong lòng bàn tay già, tay áo lính cũ", DongHoTay],
  haiDongHo: ["hai cái đồng hồ trên chiếu: cái thật dừng năm giờ mười, cái giả kim giây chạy", HaiDongHo],
  binhSanh: ["ba bình sành dán bùa vàng, nắp rung, ngón tay trắng bệch thò ra khe nắp", BinhSanh],
  buaChay: ["lá bùa vàng trong vạt áo đen tự bốc cháy lửa xanh", BuaChay],
};
export const CLOSEUP_DH = Object.keys(CLOSEUP_DH_LIST);
export const CLOSEUP_DH_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_DH_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupDH: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_DH_LIST[item]?.[1];
  return C ? <C /> : null;
};
