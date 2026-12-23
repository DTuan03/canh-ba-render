import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";

/* "Anh tôi là đồng nam" (Tam tòa Thánh Mẫu · đề C, Mẫu Thượng Ngàn): Hữu Lũng, Lạng Sơn, 2008–2012.
 * Rừng núi đá vôi và khe suối (đêm mưa, sương, Mẫu Thượng Ngàn hiện), lán hái thuốc khe Đá Mài,
 * làng giữa đồi vải, gian nhà ông Thiện, đền trên đồi (Bắc Lệ), đám cưới Tết, và các cận cảnh.
 * Luật hình mục 02: ba lớp, đồ đúng thời, ánh sáng có nguồn, chuyển động nhỏ. */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const GOLD = "#E3B23C";
const GOLD_D = "#B8862A";

/* ---------- Mẫu Thượng Ngàn (thị kiến), theo hình tượng tượng thờ phổ biến:
 * áo xanh lá viền vàng (màu Nhạc phủ), mũ vàng (ngọn giữa, cánh hai bên, tua rủ), dải lụa xanh rủ từ mũ (khăn xanh),
 * mặt phúc hậu, hào quang dịu; một tay hơi đưa ra trước như dẫn đường, một tay để trước bụng; hoa lá rừng trên áo.
 * Không cầm vật gì (vật cầm tay chưa có nguồn chắc). Hiện dần, chuyển động chậm, không nói. ---------- */
export const MauThuongNgan: React.FC<{ x: number; y: number; s?: number; turn?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 50], [0, 1], { extrapolateRight: "clamp" });
  const wave = Math.sin(f / 26) * 8;
  const breathe = 1 + Math.sin(f / 32) * 0.02;
  const leaf = (lx: number, ly: number, r = 14, rot = 0) => (
    <g key={`${lx}-${ly}`} transform={`translate(${lx} ${ly}) rotate(${rot})`}>
      <path d={`M0 0 Q${r * 0.7} ${-r} 0 ${-r * 2} Q${-r * 0.7} ${-r} 0 0Z`} fill={GOLD} />
      <path d={`M0 0 L0 ${-r * 1.8}`} stroke={GOLD_D} strokeWidth={2} />
    </g>
  );
  return (
    <g opacity={a}>
      <defs>
        <radialGradient id="mtnGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFBE6" stopOpacity={0.95} />
          <stop offset="45%" stopColor="#D8F0D8" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#A8D8B0" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="mtnRobe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3E9A62" />
          <stop offset="100%" stopColor="#257A4A" />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y - 320 * s} rx={600 * s * breathe} ry={880 * s * breathe} fill="url(#mtnGlow)" />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {/* hào quang sau đầu */}
        <circle cx={0} cy={-760} r={200} fill="#FFF6DA" opacity={0.3} />
        <circle cx={0} cy={-760} r={200} fill="none" stroke={GOLD} strokeWidth={7} opacity={0.85} />
        <circle cx={0} cy={-760} r={222} fill="none" stroke="#CFEFD0" strokeWidth={3} opacity={0.6} />
        {/* dải lụa xanh rủ từ mũ (khăn xanh) */}
        <path d={`M-96 -800 Q${-140 + wave * 0.4} -640 ${-120 + wave * 0.6} -430`} stroke="#5CC08A" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.95} />
        <path d={`M96 -800 Q${140 - wave * 0.4} -640 ${120 - wave * 0.6} -430`} stroke="#5CC08A" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.95} />
        {/* thân áo xanh: tà loe, viền vàng */}
        <path d={`M-120 -590 Q-220 -300 -270 ${170 + wave * 0.5} Q0 230 270 ${170 - wave * 0.5} Q220 -300 120 -590 Q0 -620 -120 -590Z`} fill="url(#mtnRobe)" stroke={LINE} strokeWidth={5} />
        <path d={`M-270 ${170 + wave * 0.5} Q0 230 270 ${170 - wave * 0.5}`} stroke={GOLD} strokeWidth={14} fill="none" />
        {/* yếm vàng trước ngực, cổ giao lĩnh viền vàng */}
        <path d="M-70 -560 Q0 -500 70 -560 L60 -380 Q0 -350 -60 -380Z" fill="#E8C460" stroke={LINE} strokeWidth={4} />
        <path d="M-96 -600 L0 -400 L96 -600" stroke={GOLD} strokeWidth={22} fill="none" strokeLinejoin="round" />
        <path d="M0 -400 L0 190" stroke={GOLD} strokeWidth={8} opacity={0.75} />
        {/* đai lưng xanh đậm có tua */}
        <path d="M-150 -250 Q0 -226 150 -250 L150 -206 Q0 -184 -150 -206Z" fill="#1E5A3A" stroke={LINE} strokeWidth={4} />
        {[-40, 0, 40].map((dx) => (
          <path key={dx} d={`M${dx} -200 L${dx + Math.sin(f / 30 + dx) * 4} -110`} stroke={GOLD} strokeWidth={6} />
        ))}
        {/* hoa lá vàng trên áo */}
        {[
          [-160, -120, -20],
          [150, -60, 15],
          [-190, 60, -30],
          [180, 110, 25],
          [-70, 30, 0],
          [90, -150, 10],
        ].map(([lx, ly, r]) => leaf(lx, ly, 16, r))}
        {/* gấu áo: dải lá */}
        {[-170, -60, 50, 160].map((dx) => (
          <path key={dx} d={`M${dx - 40} 150 q20 -30 40 0 q20 -30 40 0`} stroke="#9AD8A8" strokeWidth={6} fill="none" />
        ))}
        {/* tay trái để trước bụng */}
        <path d="M-110 -540 Q-230 -380 -150 -230 L-70 -250 Q-130 -360 -96 -440Z" fill="#3A9460" stroke={LINE} strokeWidth={5} />
        <path d="M-150 -236 L-74 -256" stroke={GOLD} strokeWidth={10} />
        <ellipse cx={-96} cy={-232} rx={38} ry={24} fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
        {/* tay phải hơi đưa ra trước, lòng bàn tay ngửa, như dẫn đường */}
        <path d="M110 -540 Q250 -420 300 -300 L230 -260 Q190 -360 96 -440Z" fill="#3A9460" stroke={LINE} strokeWidth={5} />
        <path d="M300 -306 L226 -262" stroke={GOLD} strokeWidth={10} />
        <path d="M296 -300 Q352 -300 366 -276 Q340 -262 300 -262 Q276 -272 296 -300Z" fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
        {/* cổ, mặt */}
        <rect x={-22} y={-640} width={44} height={50} fill="#F3DCC8" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-730} rx={74} ry={90} fill="#F6E3D2" stroke={LINE} strokeWidth={5} />
        <path d="M-74 -735 Q-78 -800 -50 -818 L50 -818 Q78 -800 74 -735 Q66 -786 0 -796 Q-66 -786 -74 -735Z" fill="#1F1A24" />
        <path d="M-44 -726 q16 9 32 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M12 -726 q16 9 32 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-48 -754 q20 -10 38 -4" stroke="#5A4636" strokeWidth={3} fill="none" />
        <path d="M10 -758 q20 -6 38 4" stroke="#5A4636" strokeWidth={3} fill="none" />
        <path d="M-4 -720 q4 18 0 26" stroke="#C8A088" strokeWidth={3} fill="none" />
        <path d="M-18 -672 q18 10 36 0" stroke="#B85A5A" strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={-46} cy={-696} r={12} fill="#F2B8B0" opacity={0.5} />
        <circle cx={46} cy={-696} r={12} fill="#F2B8B0" opacity={0.5} />
        <circle cx={0} cy={-772} r={5} fill="#D04040" />
        {/* mũ vàng: thân mũ, ngọn giữa, cánh hai bên, tua rủ, hạt xanh */}
        <path d="M-86 -800 Q0 -846 86 -800 L80 -836 Q0 -880 -80 -836Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
        <path d="M0 -980 Q-30 -930 -22 -880 Q0 -900 22 -880 Q30 -930 0 -980Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
        <path d="M-80 -840 Q-60 -930 -20 -900 Q-40 -870 -80 -840Z" fill={GOLD} stroke={LINE} strokeWidth={3} />
        <path d="M80 -840 Q60 -930 20 -900 Q40 -870 80 -840Z" fill={GOLD} stroke={LINE} strokeWidth={3} />
        <path d="M-86 -820 Q-170 -860 -160 -790 Q-120 -810 -86 -800Z" fill={GOLD} stroke={LINE} strokeWidth={3} />
        <path d="M86 -820 Q170 -860 160 -790 Q120 -810 86 -800Z" fill={GOLD} stroke={LINE} strokeWidth={3} />
        {[-60, -30, 0, 30, 60].map((dx) => <circle key={dx} cx={dx} cy={-832 + Math.abs(dx) * 0.1} r={7} fill="#3EA86A" stroke={LINE} strokeWidth={2} />)}
        {[-150, 150].map((dx) => (
          <g key={dx}>
            {[0, 1, 2].map((k) => (
              <line key={k} x1={dx + k * 8 * Math.sign(dx)} y1={-790} x2={dx + k * 8 * Math.sign(dx) + Math.sin(f / 20 + k) * 3} y2={-700 - k * 10} stroke={GOLD_D} strokeWidth={4} />
            ))}
          </g>
        ))}
      </g>
    </g>
  );
};

/* ---------- phần dùng chung ---------- */
export const Suong: React.FC<{ y0: number; y1: number; k?: number; c?: string }> = ({ y0, y1, k = 1, c = "#E8F0EC" }) => {
  const f = useCurrentFrame();
  // sương mềm bằng gradient tròn (không dùng blur: blur bị cắt vùng lọc thành vệt ngang)
  const id = `tnSuong${c.replace("#", "")}`;
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={1} />
          <stop offset="55%" stopColor={c} stopOpacity={0.45} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      {Array.from({ length: 7 }).map((_, i) => {
        const y = y0 + ((y1 - y0) * i) / 6 + Math.sin(f / 90 + i * 2) * 20;
        const cx = [300, 760, 520, 180, 900, 420, 680][i] + Math.sin(f / 80 + i) * 50;
        return <ellipse key={i} cx={cx} cy={y} rx={420 + (i % 3) * 90} ry={150 + (i % 2) * 60} fill={`url(#${id})`} opacity={0.22 * k} />;
      })}
    </g>
  );
};

export const Mua: React.FC<{ k?: number; n?: number }> = ({ k = 1, n = 70 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.5 * k}>
      {Array.from({ length: n }).map((_, i) => {
        const x = (i * 97) % 1180 - 50;
        const y = ((i * 211 + f * (34 + (i % 4) * 6)) % 2100) - 120;
        return <line key={i} x1={x} y1={y} x2={x - 18} y2={y + 70} stroke="#C8D6DE" strokeWidth={2 + (i % 3)} />;
      })}
    </g>
  );
};

/* núi đá vôi Hữu Lũng: khối dựng đứng, đỉnh tròn */
export const Nui: React.FC<{ y: number; c: string; o?: number; seed?: number }> = ({ y, c, o = 1, seed = 0 }) => {
  const pk = [0, 1, 2, 3, 4, 5].map((i) => [i * 220 - 60 + ((i * 37 + seed) % 60), y - 180 - ((i * 53 + seed * 7) % 160)]);
  const d = `M-80 ${y + 80} ` + pk.map(([px, py]) => `L${px - 60} ${y} Q${px - 60} ${py} ${px} ${py} Q${px + 60} ${py} ${px + 60} ${y}`).join(" ") + ` L1160 ${y + 80}Z`;
  return <path d={d} fill={c} opacity={o} />;
};

/* cây rừng: thân, tán nhiều lớp */
export const Cay: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string; dark?: boolean }> = ({ x, y, s = 1, c = "#2E5A3A", c2 = "#3E7048", dark }) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 40 + x) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-18 0 Q-10 -200 -6 -380 L6 -380 Q10 -200 18 0Z" fill={dark ? "#1A1E1A" : "#4A3A2C"} stroke={LINE} strokeWidth={3} />
      <path d="M0 -240 L-70 -300 M0 -300 L60 -350" stroke={dark ? "#1A1E1A" : "#4A3A2C"} strokeWidth={10} />
      {[
        [-80, -360, 110],
        [70, -380, 100],
        [0, -460, 120],
        [-40, -300, 80],
        [60, -300, 70],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx + sw} cy={cy} r={r} fill={i % 2 ? c2 : c} stroke={LINE} strokeWidth={3} />
      ))}
    </g>
  );
};

/* dương xỉ / lá tiền cảnh */
export const DuongXi: React.FC<{ x: number; y: number; s?: number; flip?: boolean; c?: string }> = ({ x, y, s = 1, flip, c = "#3A6A3A" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {[-50, -20, 10, 40].map((r, i) => (
        <g key={i} transform={`rotate(${r + Math.sin(f / 30 + i) * 3})`}>
          <path d="M0 0 Q20 -160 0 -300" stroke={c} strokeWidth={8} fill="none" />
          {Array.from({ length: 9 }).map((_, k) => (
            <path key={k} d={`M${2 + k * 0.5} ${-30 - k * 30} q${26 - k * 2} -6 ${40 - k * 3} 6 M${2 + k * 0.5} ${-30 - k * 30} q${-26 + k * 2} -6 ${-40 + k * 3} 6`} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" />
          ))}
        </g>
      ))}
    </g>
  );
};

/* chim đậu cành (nhỏ) */
const Chim: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean }> = ({ x, y, s = 1, c = "#F2E6C8", flip }) => {
  const f = useCurrentFrame();
  const hop = Math.abs(Math.sin(f / 22 + x)) * 4;
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={0} rx={22} ry={14} fill={c} stroke={LINE} strokeWidth={2.5} />
      <circle cx={18} cy={-10} r={10} fill={c} stroke={LINE} strokeWidth={2.5} />
      <path d="M27 -10 l10 3 l-10 3Z" fill="#E0A040" />
      <circle cx={21} cy={-12} r={2} fill={LINE} />
      <path d="M-20 -2 L-40 -10 L-36 4Z" fill={c} stroke={LINE} strokeWidth={2} />
    </g>
  );
};

/* con nai nhỏ đứng bờ suối */
const Nai: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const ear = Math.sin(f / 18) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-90} rx={70} ry={36} fill="#B88050" stroke={LINE} strokeWidth={3} />
      {[-46, -26, 30, 50].map((dx) => <path key={dx} d={`M${dx} -64 L${dx + 2} 0`} stroke="#8A5A36" strokeWidth={8} strokeLinecap="round" />)}
      <path d="M50 -110 Q70 -160 84 -170" stroke="#B88050" strokeWidth={22} strokeLinecap="round" />
      <ellipse cx={96} cy={-176} rx={24} ry={16} fill="#B88050" stroke={LINE} strokeWidth={3} />
      <path d={`M84 -188 l-10 ${-20 + ear} l14 8Z`} fill="#B88050" stroke={LINE} strokeWidth={2} />
      <circle cx={104} cy={-180} r={3} fill={LINE} />
      {[-40, -10, 20].map((dx) => <circle key={dx} cx={dx} cy={-98} r={5} fill="#F2E2C8" />)}
    </g>
  );
};

const NenCan: React.FC<{ c: string }> = ({ c }) => (
  <g>
    <defs>
      <radialGradient id={`tnCan${c.slice(1)}`} cx="50%" cy="45%" r="70%">
        <stop offset="0%" stopColor={c} />
        <stop offset="100%" stopColor="#141016" />
      </radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#tnCan${c.slice(1)})`} />
  </g>
);

/* bát hương sứ có ba nén hương */
export const BatHuong: React.FC<{ x: number; y: number; s?: number; khoi?: boolean }> = ({ x, y, s = 1, khoi = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-60 0 Q-56 -70 0 -76 Q56 -70 60 0Z" fill="#E8E0CC" stroke={LINE} strokeWidth={4} />
      <path d="M-40 -40 q40 14 80 0" stroke="#3A6AA8" strokeWidth={5} fill="none" />
      <rect x={-50} y={0} width={100} height={12} fill="#7A2A1E" stroke={LINE} strokeWidth={3} />
      {khoi &&
        [-12, 0, 12].map((xx, k) => (
          <g key={xx}>
            <line x1={xx} y1={-70} x2={xx * 1.3} y2={-170} stroke="#B03A2A" strokeWidth={4} />
            <circle cx={xx * 1.3} cy={-172} r={4} fill="#FF7A3A" />
            <path d={`M${xx * 1.3} -176 q${6 + Math.sin(f / 20 + k) * 4} -70 -2 -150 q-8 -70 ${4 + Math.sin(f / 24 + k) * 4} -150`} stroke="#F4F2EC" strokeWidth={4} fill="none" opacity={0.45} />
          </g>
        ))}
    </g>
  );
};

/* ---------- RỪNG KHE ĐÁ: núi đá vôi hai bên, khe suối chảy từ trên xuống, đá rêu, dương xỉ
 * (người nằm dưới khe: lie x≈0.45 y≈1720 size 480 · người bò ven suối: lie x≈0.2 y≈1760)
 * variants: rain (đêm mưa) · glowFar (quầng sáng xanh trong tán) · fog (sau mưa, sương) · back (bóng áo xanh quay lưng trên đá)
 *           mau (Mẫu Thượng Ngàn hiện, chim, nai) · trail (vệt sáng xanh xa cuối suối) · day (ban ngày) · dawn (rạng sáng) · sun (nắng sớm xuyên tán) ---------- */
/* Bóng ngược sáng: người con trai cõng ông bố gãy chân (chân nẹp tre thẳng đờ) đi dọc bờ suối ra phía ống kính, lớn dần.
 * Chỉ là bóng đen viền sáng (nắng sớm sau lưng), không nét mặt. */
const CongBo: React.FC<{ f: number }> = ({ f }) => {
  const k = interpolate(f, [0, 240], [1.15, 1.45], { extrapolateRight: "clamp" });
  const bob = Math.abs(Math.sin(f / 9)) * 10;
  const step = Math.sin(f / 9) * 16;
  const S = "#121A16";
  const RIM = "#FFE8B0";
  return (
    <g transform={`translate(560 ${1480 - bob}) scale(${k})`}>
      <ellipse cx={0} cy={250 + bob} rx={170} ry={26} fill="#000" opacity={0.25} />
      {/* chân người cõng */}
      <path d={`M-40 60 L${-60 + step} 250 L${-30 + step} 250 L-6 80Z`} fill={S} />
      <path d={`M10 60 L${40 - step} 250 L${70 - step} 250 L40 70Z`} fill={S} />
      {/* thân cúi về trước */}
      <path d="M-70 70 Q-90 -60 -40 -150 L50 -160 Q90 -60 60 70Z" fill={S} stroke={RIM} strokeWidth={3} />
      <circle cx={30} cy={-190} r={44} fill={S} stroke={RIM} strokeWidth={3} />
      {/* người bố trên lưng: thân ngả trên vai, đầu gục bên trái */}
      <path d="M-120 -120 Q-60 -250 40 -230 Q90 -200 60 -140 Q-20 -110 -100 -60Z" fill={S} stroke={RIM} strokeWidth={3} />
      <circle cx={-110} cy={-196} r={40} fill={S} stroke={RIM} strokeWidth={3} />
      {/* tay bố buông qua vai con */}
      <path d="M20 -170 Q70 -120 74 -40" stroke={S} strokeWidth={26} strokeLinecap="round" fill="none" />
      {/* chân bố: một chân nẹp tre thẳng, một chân buông */}
      <path d="M-90 -80 L-210 10" stroke={S} strokeWidth={34} strokeLinecap="round" />
      <path d="M-120 -90 L-250 -40" stroke="#8A6A3A" strokeWidth={6} />
      <path d="M-100 -60 L-230 30" stroke="#8A6A3A" strokeWidth={6} />
      <path d="M-60 -70 Q-90 0 -70 60" stroke={S} strokeWidth={30} strokeLinecap="round" fill="none" />
      {/* tay con vòng ra sau đỡ chân bố */}
      <path d="M-50 -40 Q-110 -10 -150 -30" stroke={S} strokeWidth={24} strokeLinecap="round" fill="none" />
    </g>
  );
};

export const RungKhe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const rain = has("rain");
  const day = has("day") || has("sun");
  const dawn = has("dawn");
  const night = !day && !dawn;
  const vision = has("back") || has("mau") || has("trail");
  const glow = has("glowFar") || vision;
  const a = interpolate(f, [0, 60], [0, 1], { extrapolateRight: "clamp" });
  const sky = day ? ["#BFD8C8", "#E8F0D8"] : dawn ? ["#6A7A8A", "#D8C8B0"] : vision ? ["#1E3434", "#3A5A50"] : ["#1A262C", "#34464C"];
  const cliff = day ? ["#8A9488", "#6A746A"] : dawn ? ["#5A6066", "#44484C"] : ["#3A464A", "#2C363A"];
  const leaf = day ? ["#3E7048", "#5A8A50"] : night ? ["#16261E", "#1E3226"] : ["#2A4A38", "#3A5A44"];
  const water = day ? "#9CC8C8" : vision ? "#9ED8C0" : "#5A7A80";
  return (
    <g>
      <defs>
        <linearGradient id="rkSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
        <radialGradient id="rkGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F2FFE8" stopOpacity={0.95} />
          <stop offset="50%" stopColor="#9EE0B0" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#9EE0B0" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="rkWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={water} stopOpacity={0.6} />
          <stop offset="100%" stopColor={water} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#rkSky)" />
      {/* hậu cảnh: núi đá vôi xa, rừng xa */}
      <Nui y={620} c={cliff[0]} o={0.55} seed={3} />
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={i * 130} cy={640 + (i % 3) * 14} r={90} fill={leaf[0]} opacity={0.7} />
      ))}
      {/* quầng sáng xanh giữa tán (trên cao) */}
      {glow && (
        <g opacity={(has("glowFar") ? 0.75 : 1) * a}>
          <ellipse cx={has("glowFar") ? 600 : 620} cy={has("glowFar") ? 520 : 900} rx={has("glowFar") ? 260 : 520} ry={has("glowFar") ? 220 : 620} fill="url(#rkGlow)" />
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M${560 + k * 30} 380 L${500 + k * 60} 1100`} stroke="#E8FFE0" strokeWidth={26} opacity={0.06 + 0.03 * Math.sin(f / 30 + k)} />
          ))}
        </g>
      )}
      {/* vách đá hai bên khe */}
      <path d="M0 520 Q120 500 210 620 Q300 800 280 1100 Q260 1360 360 1560 L0 1920Z" fill={cliff[0]} stroke={LINE} strokeWidth={5} />
      <path d="M1080 480 Q940 470 860 600 Q780 820 820 1100 Q850 1360 740 1560 L1080 1920Z" fill={cliff[1]} stroke={LINE} strokeWidth={5} />
      {[
        [80, 760, 120],
        [160, 1040, 90],
        [960, 760, 110],
        [900, 1080, 100],
        [120, 1360, 140],
      ].map(([x, y, w], i) => (
        <path key={i} d={`M${x - w / 2} ${y} q${w / 2} -30 ${w} 0`} stroke="#000" strokeWidth={5} opacity={0.25} fill="none" />
      ))}
      {/* dây leo rủ vách */}
      {[220, 300, 820, 900].map((x, i) => (
        <path key={x} d={`M${x} 560 Q${x + Math.sin(f / 36 + i) * 14} 760 ${x - 10} 980`} stroke={leaf[1]} strokeWidth={6} fill="none" />
      ))}
      {/* cây trên mép vách */}
      <Cay x={120} y={640} s={1.0} c={leaf[0]} c2={leaf[1]} dark={night} />
      <Cay x={960} y={600} s={1.1} c={leaf[0]} c2={leaf[1]} dark={night} />
      <Cay x={330} y={700} s={0.7} c={leaf[1]} c2={leaf[0]} dark={night} />
      {/* suối: chảy từ khe trên xuống, rộng dần */}
      <path d="M520 700 Q560 900 500 1100 Q430 1300 470 1500 Q520 1700 420 1920 L760 1920 Q660 1700 640 1500 Q620 1300 660 1100 Q700 900 600 700Z" fill="url(#rkWater)" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => {
        const y = 740 + ((i * 110 + f * 3) % 1180);
        return <path key={i} d={`M${520 + Math.sin(i) * 30} ${y} q30 10 60 0`} stroke="#E8F4F2" strokeWidth={4} fill="none" opacity={0.5} />;
      })}
      {/* đá rêu giữa dòng; tảng to giữa (Mẫu đứng) */}
      <ellipse cx={620} cy={1270} rx={150} ry={56} fill={day ? "#8A8A7A" : "#3A4440"} stroke={LINE} strokeWidth={4} />
      <ellipse cx={620} cy={1252} rx={120} ry={30} fill={day ? "#6A8A5A" : "#2E4A3A"} opacity={0.8} />
      {[
        [430, 1560, 90],
        [700, 1640, 110],
        [520, 1800, 120],
        [380, 1060, 60],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.4} fill={day ? "#7A7A6A" : "#343C3A"} stroke={LINE} strokeWidth={4} />
          <ellipse cx={x - r * 0.2} cy={y - r * 0.15} rx={r * 0.6} ry={r * 0.18} fill={day ? "#5A7A4A" : "#26402E"} opacity={0.8} />
        </g>
      ))}
      {/* vệt sáng xanh xa cuối suối (dẫn đường) */}
      {has("trail") && (
        <g opacity={0.8 * a}>
          <ellipse cx={560} cy={860 + Math.sin(f / 30) * 10} rx={70} ry={130} fill="url(#rkGlow)" />
          <path d="M540 760 Q556 820 548 960" stroke="#C8F0D0" strokeWidth={14} opacity={0.5} strokeLinecap="round" />
        </g>
      )}
      {/* bóng áo xanh quay lưng trên tảng đá */}
      {has("back") && (
        <g opacity={a * 0.85} transform={`translate(620 1240)`}>
          <ellipse cx={0} cy={-300} rx={220} ry={360} fill="url(#rkGlow)" />
          <path d={`M-50 -380 Q-110 -200 -130 ${0 + Math.sin(f / 26) * 6} Q0 20 130 ${0 - Math.sin(f / 26) * 6} Q110 -200 50 -380 Q0 -400 -50 -380Z`} fill="#2E8A58" opacity={0.85} />
          <path d={`M-40 -440 Q${-70 + Math.sin(f / 24) * 10} -320 ${-60 + Math.sin(f / 24) * 14} -200`} stroke="#5CC08A" strokeWidth={10} fill="none" opacity={0.8} />
          <path d={`M40 -440 Q${70 - Math.sin(f / 24) * 10} -320 ${60 - Math.sin(f / 24) * 14} -200`} stroke="#5CC08A" strokeWidth={10} fill="none" opacity={0.8} />
          <ellipse cx={0} cy={-420} rx={38} ry={44} fill="#1F1A24" opacity={0.9} />
          <path d="M-42 -446 Q0 -490 42 -446 L36 -470 Q0 -500 -36 -470Z" fill={GOLD} opacity={0.85} />
        </g>
      )}
      {has("mau") && (
        <g>
          <MauThuongNgan x={620} y={1250} s={0.56} />
          <Chim x={240} y={720} s={1.1} />
          <Chim x={860} y={690} s={1.0} flip c="#E8F0D0" />
          <Chim x={330} y={980} s={0.9} c="#F8E0A0" />
          <Chim x={900} y={1000} s={0.9} flip />
          <Nai x={820} y={1560} s={0.9} />
        </g>
      )}
      {/* hoa nhỏ màu xanh bay trong không khí */}
      {(vision || has("glowFar")) &&
        Array.from({ length: 22 }).map((_, i) => {
          const x = ((i * 137 + f * (0.8 + (i % 3) * 0.3)) % 1200) - 60;
          const y = 600 + ((i * 251 + f * 0.6) % 1100);
          return <circle key={i} cx={x} cy={y} r={4 + (i % 3) * 2} fill={i % 2 ? "#9ED8F0" : "#C8F0D8"} opacity={0.55 * a} />;
        })}
      {(has("mist") || vision || dawn) && <Suong y0={1100} y1={1600} k={has("mau") ? 0.4 : 0.8} c={vision ? "#D8F0E0" : "#E8ECEA"} />}
      {has("sun") &&
        [0, 1, 2].map((k) => <path key={k} d={`M${300 + k * 200} 0 L${180 + k * 240} 1500`} stroke="#FFF4C8" strokeWidth={70} opacity={0.08 + 0.03 * Math.sin(f / 40 + k)} />)}
      {has("cong") && <CongBo f={f} />}
      {/* tiền cảnh: dương xỉ, lá */}
      <DuongXi x={60} y={1900} s={1.3} c={night ? "#1E3A26" : "#3A6A3A"} />
      <DuongXi x={1030} y={1920} s={1.4} flip c={night ? "#1A3222" : "#346034"} />
      <DuongXi x={250} y={1960} s={0.9} c={night ? "#22402A" : "#4A7A44"} />
      {rain && <Mua k={1} />}
      {night && !vision && <rect width={W} height={H} fill="#0A1418" opacity={0.12} />}
    </g>
  );
};

/* ---------- LÁN HÁI THUỐC Ở KHE ĐÁ MÀI: lán gỗ lợp lá cọ cạnh suối, GIÀN TRE PHƠI THUỐC, hòn đá kê bếp có vết khắc, gùi, dao quắm
 * (người đứng trước lán: y≈1640 · người nằm bậc đá dưới lán: lie x≈0.66 y≈1800 · ngồi bên bếp: sit x≈0.3 y≈1620)
 * variants: day · night (đêm, bếp lửa, đèn pin) · dawn (sáng sớm sương) · old (bỏ hoang, cho hồi ức) ---------- */
export const LanThuoc: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  const dawn = has("dawn");
  const old = has("old");
  const fl = 0.85 + Math.sin(f / 3) * 0.08 + Math.sin(f / 7) * 0.05;
  const sky = night ? ["#10181C", "#1E2A2E"] : dawn ? ["#7A8A94", "#E0D2B8"] : ["#B8D2C0", "#E8EED8"];
  const leafC = night ? ["#14241A", "#1C2E22"] : ["#3A6A44", "#507E4C"];
  return (
    <g>
      <defs>
        <linearGradient id="ltSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ltSky)" />
      <Nui y={560} c={night ? "#22292C" : "#7E8A80"} o={0.6} seed={11} />
      {/* rừng sau lán */}
      {Array.from({ length: 10 }).map((_, i) => (
        <circle key={i} cx={i * 120 - 20} cy={640 + (i % 3) * 30} r={110} fill={leafC[i % 2]} />
      ))}
      <Cay x={90} y={980} s={1.2} c={leafC[0]} c2={leafC[1]} dark={night} />
      <Cay x={1000} y={960} s={1.25} c={leafC[1]} c2={leafC[0]} dark={night} />
      {/* nền đất */}
      <path d="M0 1140 Q540 1100 1080 1140 L1080 1920 L0 1920Z" fill={night ? "#2A2620" : "#8A7A5A"} />
      {/* lán: cột gỗ, mái lá cọ, vách nứa */}
      <g transform="translate(560 1200)">
        <path d="M-380 -300 L0 -560 L380 -300 L340 -280 L0 -510 L-340 -280Z" fill={old ? "#6A6450" : night ? "#3A3424" : "#9A8A58"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d={`M${-360 + i * 52} ${-300 + Math.abs(i - 7) * -2} L${-330 + i * 46} ${-470 + Math.abs(i - 7) * 26}`} stroke={night ? "#2A2418" : "#7A6A40"} strokeWidth={4} />
        ))}
        <rect x={-300} y={-290} width={600} height={300} fill={old ? "#5A5444" : night ? "#2E2A20" : "#B8A478"} stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-300 + i * 50} y1={-290} x2={-300 + i * 50} y2={10} stroke="#000" strokeWidth={2} opacity={0.18} />)}
        {[-310, 310].map((x) => <rect key={x} x={x - 12} y={-300} width={24} height={320} fill="#5A4430" stroke={LINE} strokeWidth={4} />)}
        {/* cửa lán, ánh lửa trong */}
        <rect x={-90} y={-220} width={180} height={230} fill={night ? "#E8903A" : "#3A3020"} stroke={LINE} strokeWidth={4} opacity={night ? 0.9 * fl : 1} />
        {old && <path d="M-90 -220 L90 10 M90 -220 L-90 10" stroke="#3A3428" strokeWidth={6} />}
        {/* gùi, dao quắm treo vách */}
        <path d="M150 -200 L230 -200 L216 -80 L164 -80Z" fill="#8A6A3A" stroke={LINE} strokeWidth={3} />
        {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={154 + i * 2} y1={-170 + i * 26} x2={226 - i * 2} y2={-170 + i * 26} stroke="#5A4426" strokeWidth={3} />)}
        <path d="M-230 -220 L-230 -120 Q-260 -110 -250 -140" stroke="#9A9A9A" strokeWidth={8} fill="none" />
        <rect x={-236} y={-232} width={12} height={40} fill="#5A3A20" />
        {/* bó lá thuốc treo hiên */}
        {[-200, -120, 120, 200].map((x, i) => (
          <g key={x} transform={`translate(${x} -280) rotate(${Math.sin(f / 30 + i) * 4})`}>
            <line x1={0} y1={0} x2={0} y2={30} stroke="#5A4430" strokeWidth={3} />
            <path d="M-20 30 Q0 110 20 30Z" fill={old ? "#7A7050" : "#6A8A4A"} stroke={LINE} strokeWidth={2} />
          </g>
        ))}
      </g>
      {/* GIÀN TRE PHƠI THUỐC (trái) */}
      <g transform="translate(170 1380)">
        {[-120, 0, 120].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={-240} stroke="#8A7040" strokeWidth={10} />)}
        <rect x={-150} y={-250} width={300} height={22} fill="#A08850" stroke={LINE} strokeWidth={3} />
        <ellipse cx={0} cy={-262} rx={150} ry={24} fill={old ? "#7A6A44" : "#B89A58"} stroke={LINE} strokeWidth={3} />
        {!old && [-90, -40, 20, 70].map((x, i) => <ellipse key={x} cx={x} cy={-270} rx={34} ry={10} fill={i % 2 ? "#6A8A44" : "#8A9A4A"} />)}
      </g>
      {/* bếp ba hòn đá, hòn kê có vết khắc */}
      <g transform="translate(330 1640)">
        <ellipse cx={0} cy={20} rx={130} ry={30} fill="#3A3028" opacity={0.6} />
        {[-70, 0, 70].map((x, i) => <ellipse key={x} cx={x} cy={0} rx={40} ry={30} fill="#7A766E" stroke={LINE} strokeWidth={4} />)}
        <path d="M-84 -6 l10 12 m4 -14 l10 12 m4 -14 l10 12" stroke="#3A3630" strokeWidth={3} />
        <path d="M-30 -40 Q0 -70 30 -40 L26 -10 L-26 -10Z" fill="#9A9A9A" stroke={LINE} strokeWidth={3} />
        {(night || dawn) && (
          <g>
            <path d={`M-30 0 Q-10 ${-70 * fl} 0 ${-100 * fl} Q12 ${-60 * fl} 30 0Z`} fill="#FF9A3A" opacity={0.9} />
            <path d={`M-14 0 Q0 ${-46 * fl} 14 0Z`} fill="#FFE07A" />
          </g>
        )}
        <path d={`M0 -60 q${10 + Math.sin(f / 16) * 8} -80 -4 -160 q-12 -60 ${6 + Math.sin(f / 20) * 6} -140`} stroke="#DDD" strokeWidth={6} fill="none" opacity={0.35} />
      </g>
      {/* suối và bậc đá dưới lán (phải dưới) */}
      <path d="M640 1920 Q760 1760 1080 1700 L1080 1920Z" fill={night ? "#3A5056" : "#8AB8BC"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={i} d={`M${740 + i * 50} ${1840 - i * 20} q24 -6 48 0`} stroke="#E8F4F2" strokeWidth={3} fill="none" opacity={0.5} transform={`translate(${(f * 1.2) % 40} 0)`} />
      ))}
      {[[720, 1720], [860, 1760]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={110} ry={34} fill="#6A6A62" stroke={LINE} strokeWidth={4} />)}
      {/* chum nước, nồi nhôm */}
      <g transform="translate(860 1520)">
        <path d="M-60 0 Q-80 -110 -40 -140 L40 -140 Q80 -110 60 0Z" fill="#7A5A3A" stroke={LINE} strokeWidth={4} />
        <ellipse cx={0} cy={-140} rx={40} ry={10} fill="#3A2A1E" />
      </g>
      {night && <Glow x={330} y={1580} r={520} k={fl} />}
      {night && <Glow x={560} y={1100} r={300} k={0.7 * fl} />}
      {/* tiền cảnh lá */}
      <DuongXi x={40} y={1960} s={1.2} c={night ? "#1C3222" : "#3A6A3A"} />
      <DuongXi x={1060} y={1940} s={1.0} flip c={night ? "#1C3222" : "#3A6A3A"} />
      {dawn && <Suong y0={1000} y1={1500} k={0.9} />}
      {night && <rect width={W} height={H} fill="#081014" opacity={0.25} />}
    </g>
  );
};

/* ---------- LÀNG HỮU LŨNG giữa đồi vải: núi đá vôi xa, đồi vải, mái ngói, đường bê tông, ngõ
 * (người đứng đường làng: y≈1700) variants: dawn (sương sớm) · dusk (chiều) · night (đêm, đèn đường) · search (đêm mưa, cả xóm đèn pin ở bìa rừng) ---------- */
export const LangHuuLung: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const search = has("search");
  const night = has("night") || search;
  const dawn = has("dawn");
  const dusk = has("dusk");
  const sky = night ? ["#0E1622", "#26303E"] : dusk ? ["#5A5A7A", "#F2B47A"] : dawn ? ["#A8B8C4", "#F0E4C8"] : ["#9CC4E0", "#E8F2EA"];
  const hill = night ? "#1E2A22" : dusk ? "#4A5A3A" : "#5A8A4A";
  return (
    <g>
      <defs>
        <linearGradient id="lhSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#lhSky)" />
      {dusk && <circle cx={820} cy={560} r={80} fill="#F8C880" opacity={0.8} />}
      {night && !search && <circle cx={240} cy={300} r={40} fill="#F2EED8" opacity={0.85} />}
      <Nui y={720} c={night ? "#1A2228" : dusk ? "#6A6478" : "#8A9AA4"} o={0.75} seed={5} />
      {/* đồi vải: các hàng cây tán tròn */}
      <path d="M0 900 Q300 780 620 860 Q860 800 1080 880 L1080 1200 L0 1200Z" fill={hill} />
      {Array.from({ length: 26 }).map((_, i) => {
        const x = (i % 9) * 130 + ((Math.floor(i / 9) % 2) * 60) - 20;
        const y = 900 + Math.floor(i / 9) * 90 + Math.sin(i) * 10;
        return <circle key={i} cx={x} cy={y} r={46} fill={night ? "#162218" : i % 2 ? "#3E6E3A" : "#4E7E40"} stroke={LINE} strokeWidth={2} />;
      })}
      {/* mái ngói làng */}
      {[
        [140, 1230, 220],
        [420, 1260, 200],
        [760, 1240, 240],
        [990, 1270, 180],
      ].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x - w / 2} y={y - 90} width={w} height={110} fill={night ? "#3A3430" : "#E0D2B8"} stroke={LINE} strokeWidth={3} />
          <path d={`M${x - w / 2 - 20} ${y - 90} L${x} ${y - 170} L${x + w / 2 + 20} ${y - 90}Z`} fill={night ? "#3A2420" : "#A84A32"} stroke={LINE} strokeWidth={3} />
          <rect x={x - 20} y={y - 60} width={40} height={80} fill={night && i % 2 === 0 ? "#F0C060" : "#5A4030"} />
          {!night && <path d={`M${x + w / 2 - 30} ${y - 150} q${10 + Math.sin(f / 20 + i) * 6} -50 -4 -90`} stroke="#EEE" strokeWidth={5} fill="none" opacity={0.4} />}
        </g>
      ))}
      {/* đường bê tông, cột điện */}
      <path d="M300 1920 L480 1320 L600 1320 L900 1920Z" fill={night ? "#3A3A3C" : "#B8B4A8"} stroke={LINE} strokeWidth={4} />
      <path d="M0 1320 L1080 1320 L1080 1920 L0 1920Z" fill={night ? "#1E261E" : "#6A8A4A"} opacity={0.0} />
      <path d="M0 1340 Q200 1320 480 1320 L300 1920 L0 1920Z" fill={night ? "#1C241C" : "#7A9A54"} />
      <path d="M1080 1340 Q900 1320 600 1320 L900 1920 L1080 1920Z" fill={night ? "#1C241C" : "#7A9A54"} />
      <g transform="translate(860 1700)">
        <rect x={-10} y={-620} width={20} height={620} fill="#9A9690" stroke={LINE} strokeWidth={3} />
        <rect x={-70} y={-600} width={140} height={14} fill="#7A7670" />
        {night && <Glow x={0} y={-560} r={200} k={0.8} />}
        {night && <circle cx={0} cy={-570} r={12} fill="#FFE8A0" />}
      </g>
      <path d="M0 1080 Q540 1150 1080 1060" stroke="#333" strokeWidth={2} fill="none" opacity={0.5} />
      {/* bụi tre, cây vải tiền cảnh */}
      <Cay x={60} y={1900} s={1.4} c={night ? "#142018" : "#3A6A36"} c2={night ? "#1A281C" : "#4E7E42"} dark={night} />
      {search && (
        <g>
          {/* bìa rừng tối, đèn pin quét */}
          <path d="M0 1200 L1080 1200 L1080 1340 L0 1340Z" fill="#0E1810" opacity={0.6} />
          {[[300, 1400], [520, 1380], [740, 1420], [900, 1390]].map(([x, y], i) => {
            const ang = Math.sin(f / 30 + i) * 20 - 90;
            const r = (ang * Math.PI) / 180;
            return (
              <g key={i}>
                <path d={`M${x} ${y} L${x + Math.cos(r - 0.12) * 600} ${y + Math.sin(r - 0.12) * 600} L${x + Math.cos(r + 0.12) * 600} ${y + Math.sin(r + 0.12) * 600}Z`} fill="#FFF6C8" opacity={0.12} />
                <circle cx={x} cy={y} r={8} fill="#FFF6C8" />
              </g>
            );
          })}
          <Mua k={0.7} n={50} />
        </g>
      )}
      {dawn && <Suong y0={860} y1={1200} k={0.9} />}
      {night && <rect width={W} height={H} fill="#060C14" opacity={0.2} />}
    </g>
  );
};

/* ---------- GIAN GIỮA NHÀ ÔNG THIỆN (Lạng Sơn 2008–2012): ban thờ gỗ với ảnh ông bà và BÁT HƯƠNG NHỎ KHÔNG ẢNH, ti vi, phích, ấm chè,
 * ảnh bộ đội, mũ cối treo, lịch, quạt cây, sập gỗ (ngồi sập/chiếu: sit y≈1640; đứng y≈1700)
 * variants: meal (mâm cơm) · night (đêm, đèn tuýp) · feast (giỗ, họ hàng) · anh (bát hương nhỏ đã có ảnh chú Cửu) ---------- */
export const NhaThien: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const night = has("night");
  return (
    <g>
      <rect width={W} height={H} fill={night ? "#3A3830" : "#D8C8A4"} />
      {/* tường vôi, vết ố, cửa sổ */}
      <rect x={0} y={0} width={W} height={1180} fill={night ? "#4A463A" : "#E6D8B6"} />
      <rect x={60} y={340} width={200} height={260} fill={night ? "#141C24" : "#A8C8D8"} stroke="#6A4A30" strokeWidth={10} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={80 + i * 40} y1={340} x2={80 + i * 40} y2={600} stroke="#6A4A30" strokeWidth={6} />)}
      {/* ban thờ */}
      <g transform="translate(560 760)">
        <rect x={-300} y={-60} width={600} height={60} fill="#6A2A1E" stroke={LINE} strokeWidth={5} />
        <rect x={-260} y={0} width={520} height={260} fill="#5A2418" stroke={LINE} strokeWidth={4} />
        <rect x={-220} y={-460} width={440} height={60} fill="#7A3020" stroke={GOLD} strokeWidth={4} />
        <text x={0} y={-418} textAnchor="middle" fontSize={34} fill={GOLD} fontFamily="serif" fontWeight={700}>
          ĐỨC LƯU QUANG
        </text>
        {/* ảnh ông bà */}
        {[-150, -40].map((x, i) => (
          <g key={x}>
            <rect x={x - 46} y={-320} width={92} height={120} fill="#E8E0CC" stroke="#3A2A1E" strokeWidth={6} />
            <circle cx={x} cy={-280} r={22} fill="#8A8070" />
            <path d={`M${x - 34} -210 Q${x} -250 ${x + 34} -210Z`} fill="#5A5048" />
          </g>
        ))}
        <BatHuong x={-95} y={-62} s={0.9} />
        {/* bát hương nhỏ, ảnh chú Cửu nếu "anh" */}
        <g transform="translate(150 -62)">
          {has("anh") && (
            <g>
              <rect x={-40} y={-200} width={80} height={104} fill="#D8D0BC" stroke="#3A2A1E" strokeWidth={5} />
              <circle cx={0} cy={-166} r={18} fill="#7A7060" />
              <path d="M-28 -104 Q0 -138 28 -104Z" fill="#4A4440" />
            </g>
          )}
          <BatHuong x={0} y={0} s={0.55} khoi={has("anh") || has("feast")} />
        </g>
        {/* đèn thờ, lọ hoa */}
        {[-250, 250].map((x) => (
          <g key={x}>
            <rect x={x - 10} y={-150} width={20} height={90} fill={GOLD_D} />
            <circle cx={x} cy={-160} r={14} fill="#FF5A3A" opacity={0.8 + Math.sin(f / 8) * 0.1} />
          </g>
        ))}
        <path d="M60 -62 L80 -160 L100 -62Z" fill="#D8C090" stroke={LINE} strokeWidth={3} />
        <circle cx={80} cy={-178} r={22} fill="#E8B030" />
      </g>
      {/* ảnh bộ đội, mũ cối, lịch */}
      <g transform="translate(900 420)">
        <rect x={-70} y={-90} width={140} height={180} fill="#C8C0A8" stroke="#4A3A2A" strokeWidth={8} />
        <circle cx={0} cy={-30} r={30} fill="#6A6A50" />
        <path d="M-50 70 Q0 10 50 70Z" fill="#4E5A3A" />
        <ellipse cx={0} cy={180} rx={70} ry={30} fill="#5A6A3A" stroke={LINE} strokeWidth={3} />
        <path d="M-60 180 Q0 120 60 180" fill="#6A7A44" stroke={LINE} strokeWidth={3} />
      </g>
      <g transform="translate(900 820)">
        <rect x={-60} y={-80} width={120} height={150} fill="#F4F0E4" stroke={LINE} strokeWidth={3} />
        <rect x={-60} y={-80} width={120} height={36} fill="#C83A2A" />
        <text x={0} y={30} textAnchor="middle" fontSize={56} fontWeight={800} fill="#C83A2A" fontFamily="sans-serif">18</text>
      </g>
      {/* sàn gạch, sập gỗ, ti vi, phích, ấm chè, quạt cây */}
      <rect x={0} y={1180} width={W} height={740} fill={night ? "#5A4E40" : "#B89A78"} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={1180 + i * 92} x2={W} y2={1180 + i * 92} stroke="#000" strokeWidth={2} opacity={0.1} />)}
      <g transform="translate(130 1180)">
        <rect x={-110} y={-200} width={220} height={150} fill="#2A2A2E" stroke={LINE} strokeWidth={4} />
        <rect x={-94} y={-186} width={160} height={120} fill={night ? "#5A7A9A" : "#3A4048"} opacity={night ? 0.6 + Math.sin(f / 5) * 0.1 : 1} />
        <rect x={-120} y={-50} width={240} height={50} fill="#6A4A30" stroke={LINE} strokeWidth={4} />
      </g>
      <g transform="translate(980 1240)">
        <line x1={0} y1={0} x2={0} y2={-260} stroke="#9A9A9A" strokeWidth={10} />
        <circle cx={0} cy={-300} r={70} fill="#E8E8E8" stroke={LINE} strokeWidth={4} />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={-300} rx={60} ry={14} fill="#B8C8D8" transform={`rotate(${f * 12 + k * 60} 0 -300)`} />)}
        <ellipse cx={0} cy={0} rx={50} ry={12} fill="#6A6A6A" />
      </g>
      <g transform="translate(540 1500)">
        <rect x={-420} y={-40} width={840} height={60} fill="#7A4A2A" stroke={LINE} strokeWidth={5} />
        {[-400, 400].map((x) => <rect key={x} x={x - 14} y={20} width={28} height={120} fill="#5A3420" />)}
        {/* ấm chè, chén, phích */}
        <g transform="translate(-300 -40)">
          <ellipse cx={0} cy={0} rx={70} ry={16} fill="#E0D8C8" stroke={LINE} strokeWidth={3} />
          <path d="M-30 -10 Q-34 -64 0 -66 Q34 -64 30 -10Z" fill="#E8E2D4" stroke={LINE} strokeWidth={3} />
          {[-50, 50].map((x) => <path key={x} d={`M${x - 12} 0 L${x - 10} -18 L${x + 10} -18 L${x + 12} 0Z`} fill="#F4F0E8" stroke={LINE} strokeWidth={2} />)}
        </g>
        <g transform="translate(320 -40)">
          <rect x={-24} y={-130} width={48} height={130} rx={12} fill="#C83A3A" stroke={LINE} strokeWidth={3} />
          <rect x={-18} y={-148} width={36} height={22} fill="#8A8A8A" />
        </g>
      </g>
      {has("meal") && (
        <g transform="translate(540 1640)">
          <ellipse cx={0} cy={0} rx={300} ry={70} fill="#A87A4A" stroke={LINE} strokeWidth={4} />
          {[-160, -60, 60, 160].map((x, i) => <ellipse key={x} cx={x} cy={-10} rx={44} ry={16} fill={["#E8E0D0", "#5A8A3A", "#C8803A", "#E8E0D0"][i]} stroke={LINE} strokeWidth={3} />)}
          <path d={`M0 -30 q10 -40 -4 -80`} stroke="#EEE" strokeWidth={5} fill="none" opacity={0.4} />
        </g>
      )}
      {has("feast") && (
        <g transform="translate(540 1660)">
          {[-260, 260].map((dx) => (
            <g key={dx} transform={`translate(${dx} 0)`}>
              <ellipse cx={0} cy={0} rx={200} ry={50} fill="#B8823A" stroke={LINE} strokeWidth={4} />
              {[-100, -30, 40, 110].map((x, i) => <ellipse key={x} cx={x} cy={-8} rx={34} ry={12} fill={["#F0E0B0", "#D84A3A", "#6A9A3A", "#F0E0B0"][i]} stroke={LINE} strokeWidth={2} />)}
            </g>
          ))}
        </g>
      )}
      {night && (
        <g>
          <rect x={430} y={150} width={220} height={14} fill="#F4FAFF" opacity={0.9} />
          <rect width={W} height={H} fill="#141820" opacity={0.25} />
          <Glow x={540} y={200} r={600} k={0.4} />
        </g>
      )}
    </g>
  );
};

/* ---------- ĐỀN TRÊN ĐỒI GIỮA RỪNG (đền Bắc Lệ, vẽ chung, không chép kiến trúc thật): cổng tam quan, bậc đá, mái cong, cây rừng, cờ ngũ sắc
 * (người đứng sân: y≈1720) variants: hoi (hội tháng Giêng, đông người, khói hương) · day ---------- */
export const DenDoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const hoi = has("hoi");
  return (
    <g>
      <defs>
        <linearGradient id="ddSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={hoi ? "#C8D4DC" : "#9CC4DC"} />
          <stop offset="100%" stopColor="#F0EEDC" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ddSky)" />
      <Nui y={640} c="#8A9AA0" o={0.6} seed={8} />
      {/* rừng quanh đền */}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={i * 100 - 20} cy={700 + (i % 3) * 30} r={100} fill={i % 2 ? "#3E6E40" : "#4E7E48"} stroke={LINE} strokeWidth={2} />
      ))}
      {/* đền chính */}
      <g transform="translate(540 980)">
        <rect x={-300} y={-160} width={600} height={220} fill="#E2D2A8" stroke={LINE} strokeWidth={5} />
        <path d="M-380 -160 Q-300 -200 -280 -260 L280 -260 Q300 -200 380 -160Z" fill="#8A3A2A" stroke={LINE} strokeWidth={5} />
        <path d="M-380 -160 Q-420 -170 -430 -210 M380 -160 Q420 -170 430 -210" stroke={LINE} strokeWidth={8} fill="none" />
        <path d="M-280 -260 Q0 -300 280 -260 L240 -330 L-240 -330Z" fill="#9A4432" stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-340} r={20} fill={GOLD} stroke={LINE} strokeWidth={3} />
        {[-180, -60, 60, 180].map((x) => <rect key={x} x={x - 44} y={-120} width={88} height={180} fill="#5A2A1E" stroke={GOLD} strokeWidth={3} />)}
        <rect x={-140} y={-150} width={280} height={30} fill="#7A2A1E" stroke={GOLD} strokeWidth={3} />
      </g>
      {/* cổng tam quan + bậc đá */}
      <g transform="translate(540 1300)">
        {[-260, 0, 260].map((x, i) => (
          <g key={x}>
            <rect x={x - (i === 1 ? 90 : 60)} y={-220} width={i === 1 ? 180 : 120} height={220} fill="#D8C8A0" stroke={LINE} strokeWidth={4} />
            <path d={`M${x - (i === 1 ? 120 : 84)} -220 L${x} ${i === 1 ? -300 : -270} L${x + (i === 1 ? 120 : 84)} -220Z`} fill="#8A3A2A" stroke={LINE} strokeWidth={4} />
            <rect x={x - (i === 1 ? 50 : 32)} y={-150} width={i === 1 ? 100 : 64} height={150} fill="#3A2418" />
          </g>
        ))}
      </g>
      {[0, 1, 2, 3, 4].map((k) => (
        <rect key={k} x={260 - k * 50} y={1300 + k * 50} width={560 + k * 100} height={50} fill={k % 2 ? "#9A9488" : "#AAA498"} stroke={LINE} strokeWidth={3} />
      ))}
      <rect x={0} y={1550} width={W} height={370} fill="#B8A888" />
      {/* cờ ngũ sắc */}
      {[120, 960].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={1560} x2={x} y2={760} stroke="#6A4A30" strokeWidth={8} />
          <path d={`M${x} 780 Q${x + 80 * (i ? -1 : 1)} ${800 + Math.sin(f / 14 + i) * 20} ${x + 160 * (i ? -1 : 1)} ${790 + Math.sin(f / 12 + i) * 30} L${x + 160 * (i ? -1 : 1)} 900 Q${x + 80 * (i ? -1 : 1)} ${910 + Math.sin(f / 14) * 20} ${x} 890Z`} fill="#D83A2A" stroke={LINE} strokeWidth={3} />
          {["#E8C030", "#3A8AD0", "#3AA060", "#F4F4F4"].map((c, k) => (
            <path key={c} d={`M${x} ${790 + k * 22} L${x + 160 * (i ? -1 : 1)} ${800 + k * 22 + Math.sin(f / 12 + k) * 6}`} stroke={c} strokeWidth={10} />
          ))}
        </g>
      ))}
      {/* lư hương sân, khói */}
      <g transform="translate(540 1600)">
        <path d="M-70 0 L-50 -90 L50 -90 L70 0Z" fill="#8A6A3A" stroke={LINE} strokeWidth={4} />
        <path d={`M0 -100 q${14 + Math.sin(f / 14) * 10} -100 -6 -200 q-16 -80 ${10 + Math.sin(f / 20) * 10} -180`} stroke="#EEE" strokeWidth={14} fill="none" opacity={hoi ? 0.5 : 0.3} />
      </g>
      {hoi && Array.from({ length: 14 }).map((_, i) => (
        <g key={i} opacity={0.75}>
          <circle cx={60 + i * 74} cy={1640 + (i % 3) * 30} r={20} fill="#2A2224" />
          <path d={`M${40 + i * 74} ${1660 + (i % 3) * 30} L${80 + i * 74} ${1660 + (i % 3) * 30} L${86 + i * 74} ${1740 + (i % 3) * 30} L${34 + i * 74} ${1740 + (i % 3) * 30}Z`} fill={["#C83A3A", "#3A6AA8", "#6A6A6A", "#E8C060", "#3A8A5A"][i % 5]} />
        </g>
      ))}
      <Cay x={40} y={1900} s={1.3} />
      <Cay x={1050} y={1920} s={1.2} c="#3E6E40" c2="#2E5A36" />
    </g>
  );
};

/* ---------- ĐÁM CƯỚI QUÊ TẾT 2011: rạp bạt xanh đỏ, chữ Hỷ, mâm cỗ, hoa đào, loa thùng, câu đối (ngồi mâm: sit y≈1640) ---------- */
export const DamCuoi: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#E8DCC0" />
      {/* bạt rạp sọc */}
      <path d="M0 0 L1080 0 L1080 420 Q540 520 0 420Z" fill="#C8302A" />
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={i} d={`M${i * 120} 0 L${i * 120 + 60} 0 L${i * 120 + 60 + (i - 4.5) * 14} ${460 + Math.sin(f / 30 + i) * 4} L${i * 120 + (i - 4.5) * 14} ${460 + Math.sin(f / 30 + i) * 4}Z`} fill="#2E6AA8" opacity={0.85} />
      ))}
      {/* phông cưới, chữ Hỷ */}
      <rect x={260} y={520} width={560} height={420} fill="#E83A3A" stroke={GOLD} strokeWidth={8} />
      <text x={540} y={680} textAnchor="middle" fontSize={64} fontWeight={800} fill={GOLD} fontFamily="serif">LỄ THÀNH HÔN</text>
      {[440, 640].map((x) => (
        <path key={x} d={`M${x} 860 C${x - 90} 790 ${x - 70} 720 ${x} 760 C${x + 70} 720 ${x + 90} 790 ${x} 860Z`} fill={GOLD} stroke="#B02020" strokeWidth={4} />
      ))}
      {[200, 880].map((x) => (
        <g key={x}>
          <rect x={x - 40} y={520} width={80} height={460} fill="#D82A2A" stroke={GOLD} strokeWidth={4} />
          {Array.from({ length: 5 }).map((_, k) => <circle key={k} cx={x} cy={570 + k * 90} r={18} fill={GOLD} opacity={0.8} />)}
        </g>
      ))}
      {/* hoa đào */}
      <g transform="translate(90 1100)">
        <path d="M0 0 L0 -300 M0 -200 L-60 -280 M0 -240 L60 -330" stroke="#5A3A2A" strokeWidth={10} />
        {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={Math.sin(i * 2.1) * 70} cy={-200 - (i * 23) % 160} r={14} fill="#F4A0B8" />)}
      </g>
      {/* loa thùng */}
      <g transform="translate(980 1060)">
        <rect x={-60} y={-200} width={120} height={200} fill="#2A2A2E" stroke={LINE} strokeWidth={4} />
        <circle cx={0} cy={-130} r={34 + Math.sin(f / 3) * 2} fill="#4A4A50" />
        <circle cx={0} cy={-50} r={22} fill="#4A4A50" />
      </g>
      {/* nền xi măng, mâm cỗ hai bàn */}
      <rect x={0} y={1100} width={W} height={820} fill="#B8B0A0" />
      {[[300, 1560], [800, 1580]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx={0} cy={0} rx={240} ry={60} fill="#E8E4DC" stroke={LINE} strokeWidth={4} />
          {[-140, -60, 20, 100, 160].map((dx, k) => <ellipse key={dx} cx={dx} cy={-8} rx={34} ry={12} fill={["#F0D080", "#C84A3A", "#6A9A3A", "#E8D8B0", "#D8A040"][k]} stroke={LINE} strokeWidth={2} />)}
          {[-80, 40].map((dx) => <rect key={dx} x={dx} y={-60} width={20} height={50} fill="#E8E0C8" stroke={LINE} strokeWidth={2} />)}
        </g>
      ))}
      <rect width={W} height={H} fill="#FFE8C0" opacity={0.08} />
    </g>
  );
};

/* ---------- cận cảnh ---------- */
const BanThoKhongAnh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#6A3A26" />
      <rect x={100} y={1080} width={880} height={70} fill="#6A2A1E" stroke={LINE} strokeWidth={5} />
      {/* ảnh ông bà */}
      {[260, 470].map((x) => (
        <g key={x}>
          <rect x={x - 90} y={640} width={180} height={240} fill="#E8E0CC" stroke="#3A2A1E" strokeWidth={10} />
          <circle cx={x} cy={720} r={44} fill="#8A8070" />
          <path d={`M${x - 70} 870 Q${x} 790 ${x + 70} 870Z`} fill="#5A5048" />
        </g>
      ))}
      <BatHuong x={365} y={1080} s={1.4} />
      {/* bát hương nhỏ không ảnh, không hương, bên phải */}
      <g>
        <rect x={680} y={700} width={180} height={240} fill="none" stroke="#3A2A1E" strokeWidth={4} strokeDasharray="14 14" opacity={0.35} />
        <BatHuong x={770} y={1080} s={0.85} khoi={false} />
        <Glow x={770} y={1000} r={220} k={0.35 + Math.sin(f / 30) * 0.05} />
      </g>
      {[150, 930].map((x) => (
        <g key={x}>
          <rect x={x - 14} y={900} width={28} height={180} fill={GOLD_D} />
          <circle cx={x} cy={890} r={20} fill="#FF5A3A" opacity={0.85} />
        </g>
      ))}
      <Glow x={150} y={880} r={200} k={0.5} />
    </g>
  );
};

const HoaXanh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#4A5A50" />
      {/* ống quần vải xanh bộ đội cũ, treo dây phơi, dính cánh hoa nhỏ màu xanh */}
      <line x1={0} y1={420} x2={W} y2={400} stroke="#3A3A3A" strokeWidth={6} />
      <g transform={`translate(540 420) rotate(${Math.sin(f / 40) * 1.5})`}>
        <path d="M-300 0 L300 0 L280 1100 L40 1100 L0 300 L-40 1100 L-280 1100Z" fill="#5A6A48" stroke={LINE} strokeWidth={6} />
        <path d="M-300 0 L300 0 L300 60 L-300 60Z" fill="#4A5A3A" />
        {[-220, 220].map((x) => <rect key={x} x={x - 20} y={-20} width={40} height={60} fill="#C8A060" stroke={LINE} strokeWidth={3} />)}
        <path d="M-260 600 q60 30 140 10 M120 820 q60 -20 140 20" stroke="#4A3A2A" strokeWidth={8} opacity={0.4} fill="none" />
        {[
          [-200, 900],
          [-150, 960],
          [-90, 1000],
          [-230, 1020],
          [180, 920],
          [120, 1040],
          [220, 1000],
          [-120, 760],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`}>
            {[0, 72, 144, 216, 288].map((d) => <ellipse key={d} cx={0} cy={-9} rx={6} ry={10} fill="#8ACCE8" transform={`rotate(${d})`} stroke="#3A6A8A" strokeWidth={1.5} />)}
            <circle r={4} fill="#F4E8A0" />
          </g>
        ))}
      </g>
      <Glow x={460} y={1360} r={300} k={0.35} />
    </g>
  );
};

const CLOSEUP_TN_LIST: Record<string, [string, React.FC]> = {
  banThoKhongAnh: ["ban thờ nhà Lạng Sơn: ảnh ông bà, bát hương chính có khói, bên phải một bát hương nhỏ KHÔNG ẢNH, không hương", BanThoKhongAnh],
  hoaXanh: ["ống quần bộ đội cũ treo dây phơi, dính mấy cánh hoa nhỏ màu xanh lơ", HoaXanh],
};
export const CLOSEUP_TN = Object.keys(CLOSEUP_TN_LIST);
export const CLOSEUP_TN_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_TN_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupTN: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_TN_LIST[item]?.[1];
  return C ? <C /> : null;
};
