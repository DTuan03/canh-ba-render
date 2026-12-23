import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "./Character";
import { MaiCheo } from "./HoangBoCheo";
import { FONT } from "./Overlays";

/* "Thuyền ấy của ai?" (Ông Hoàng Bơ Thoải, loạt Mười canh hầu, 15/12/2026). Mọi khóa có tiền tố hoangBo (bối cảnh) và hb (cận cảnh).
 * Làng ngập nhìn từ nóc nhà · trên thuyền · mặt đê · tấm bạt · điện ba tầng (trong, ngoài, sát trần) · miếu đầu đê · cánh đồng cá chép.
 * Nước lũ ở đây ĐỨNG, đen xanh, lên im lặng (khác nước đỏ chảy xiết của "Đêm vỡ đê", sông của Ông Bảy, Cô Bơ). */

const useHas = (variant: string) => (k: string) => variant.split(/\s+/).includes(k);
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const GOLD = "#E3B23C";
const GOLD_D = "#9A6E1E";
const DO = "#A8241E";

/* ---------- người nhỏ vẽ ngay trong cảnh (sau vật che, lưng quay, cả đám) ---------- */
const DA = "#DDB08C";
const L_SUU: CharacterLook = { hair: "greyBun", hairColor: "#D8D4CE", skin: "#CFA182", wrinkles: true, shirt: "#6B5A78", pants: "#2A2630", headwear: "khanVan" };
const L_NA: CharacterLook = { hair: "braid", hairColor: "#1A1418", child: true, shirt: "#F2C23A", pants: "#3A4A6A", tie: "#D8443A" };
const L_THUC: CharacterLook = { hair: "messy", hairColor: "#2A2422", skin: "#B98462", shirt: "#4E6A58", pants: "#3A3630", stubble: "#3A3028" };
const L_DAN: CharacterLook[] = [
  { hair: "short", hairColor: "#1F1A24", skin: "#C99870", shirt: "#3F5E8C", pants: "#4A4640" },
  { hair: "bun", hairColor: "#1F1A24", skin: DA, shirt: "#A8504E", pants: "#2F2A33" },
  { hair: "greyBun", hairColor: "#C8C4BE", skin: "#CFA182", wrinkles: true, shirt: "#5A6A50", pants: "#2F2A33" },
  { hair: "long", hairColor: "#1F1A24", skin: "#E6C0A0", shirt: "#C88A9A", pants: "#3B3540" },
  { hair: "messy", hairColor: "#2A2422", skin: "#B98462", shirt: "#7A6A4A", pants: "#3A3630" },
  { hair: "bun", hairColor: "#3A302C", skin: "#C99870", shirt: "#4A7A82", pants: "#2F2A33" },
  { hair: "short", hairColor: "#6A6460", skin: "#C08E6A", wrinkles: true, shirt: "#8A8274", pants: "#3A3630" },
  { hair: "braid", hairColor: "#1F1A24", child: true, shirt: "#E88A5A", pants: "#3B3540", tie: "#D94C4C" },
  { hair: "short", hairColor: "#1F1A24", child: true, shirt: "#6AA8C8", pants: "#3B3540" },
];
const Nguoi: React.FC<{ look: CharacterLook; x: number; y: number; size: number; pose?: Pose; expr?: Expression; back?: boolean; flip?: boolean; seed?: number; talk?: boolean; cat?: string; tu?: number; den?: number }> = ({ look, x, y, size, pose = "idle", expr = "neutral", back, flip, seed = 0, talk, cat, tu = -0.4, den = 0.943 }) => {
  // cat: khóa clipPath, chỉ giữ phần người từ tu tới den (theo chiều cao): bỏ bóng chân khi lơ lửng, hoặc lấy riêng cái đầu
  const ng = (
    <svg x={x - size / 4} y={y - size} width={size / 2} height={size} style={{ overflow: "visible" }}>
      <Character look={look} expression={expr} pose={pose} back={back} flip={flip} seed={seed} talk={talk} />
    </svg>
  );
  return cat ? <g><clipPath id={cat}><rect x={x - size} y={y - size + tu * size} width={size * 2} height={(den - tu) * size} /></clipPath><g clipPath={`url(#${cat})`}>{ng}</g></g> : ng;
};

/* ---------- mưa, mặt nước đứng ---------- */
const Mua: React.FC<{ n?: number; o?: number; tranh?: [number, number, number, number] }> = ({ n = 90, o = 0.45, tranh }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={o} stroke="#BFD2DE" strokeLinecap="round">
      {Array.from({ length: n }).map((_, i) => {
        const z = 0.6 + ((i * 37) % 10) / 12;
        const x = (i * 157.3) % W;
        const y = ((i * 263.7 + f * 46 * z) % (H + 220)) - 120;
        if (tranh && ((x - (tranh[0] + tranh[2]) / 2) / ((tranh[2] - tranh[0]) / 2)) ** 2 + ((y + 30 - (tranh[1] + tranh[3]) / 2) / ((tranh[3] - tranh[1]) / 2)) ** 2 < 1) return null;
        return <line key={i} x1={x} y1={y} x2={x - 9 * z} y2={y + 62 * z} strokeWidth={1.6 + z * 1.4} />;
      })}
    </g>
  );
};
const VongMua: React.FC<{ y0: number; y1: number; n?: number; mau?: string }> = ({ y0, y1, n = 26, mau = "#9CC0C8" }) => {
  const f = useCurrentFrame();
  return (
    <g fill="none" stroke={mau}>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f + i * 13) % 34) / 34;
        const yy = y0 + ((i * 97.7) % (y1 - y0));
        const k = 0.3 + ((yy - y0) / (y1 - y0)) * 0.9;
        return <ellipse key={i} cx={(i * 211.3) % W} cy={yy} rx={6 + t * 52 * k} ry={(6 + t * 52 * k) * 0.24} strokeWidth={2.4} opacity={(1 - t) * 0.6} />;
      })}
    </g>
  );
};
const NuocDung: React.FC<{ id: string; y: number; c0: string; c1: string; gon?: string }> = ({ id, y, c0, c1, gon = "#7FA6B0" }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c0} /><stop offset="100%" stopColor={c1} /></linearGradient>
      </defs>
      <rect x={0} y={y} width={W} height={H - y} fill={`url(#${id})`} />
      {Array.from({ length: 20 }).map((_, i) => {
        const yy = y + 14 + i * 22 + i * i * 2.1;
        const w = 60 + i * 12;
        const x = ((i * 233 + Math.sin(f / 50 + i) * 26) % 1180) - 60;
        return <path key={i} d={`M${x} ${yy} q${w / 2} ${-4 - i * 0.3} ${w} 0`} stroke={gon} strokeWidth={2 + i * 0.12} fill="none" opacity={0.32} strokeLinecap="round" />;
      })}
    </g>
  );
};

/* ---------- mái nhà nhô lên khỏi nước ---------- */
const Mai: React.FC<{ x: number; y: number; s?: number; mau?: string; mauD?: string; ton?: boolean; toi?: number }> = ({ x, y, s = 1, mau = "#8A3E2C", mauD = "#5E2A20", ton, toi = 0 }) => (
  // (x, y) = giữa mép nước; sống mái cao 150*s
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-250 0 L-180 -150 L180 -150 L250 0Z" fill={mau} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
    {ton
      ? Array.from({ length: 15 }).map((_, i) => <line key={i} x1={-172 + i * 24.6} y1={-148} x2={-238 + i * 34} y2={-2} stroke={mauD} strokeWidth={4} />)
      : [0, 1, 2, 3].map((r) => {
          const yy = -118 + r * 36;
          const w = 190 + (r + 1) * 14;
          const n = 13 + r;
          return <path key={r} d={`M${-w} ${yy} ${Array.from({ length: n }).map(() => `q${w / n} 16 ${(2 * w) / n} 0`).join(" ")}`} stroke={mauD} strokeWidth={4} fill="none" />;
        })}
    <path d="M-196 -150 L196 -150 L188 -168 L-188 -168Z" fill={ton ? "#8A9298" : "#A85238"} stroke={LINE} strokeWidth={4} />
    {toi > 0 && <path d="M-250 0 L-180 -150 L-196 -168 L196 -168 L180 -150 L250 0Z" fill="#0A1A24" opacity={toi} />}
    <path d="M-262 2 Q0 16 262 2" stroke="#B8D4D8" strokeWidth={4} fill="none" opacity={0.5} />
    <path d="M-230 12 L-170 96 L170 96 L230 12Z" fill="#050C12" opacity={0.28} />
  </g>
);
/* tia đèn pin vẫy */
const DenPin: React.FC<{ x: number; y: number; goc: number; dai?: number }> = ({ x, y, goc, dai = 360 }) => {
  const f = useCurrentFrame();
  const g = goc + Math.sin(f / 13 + x) * 12;
  return (
    <g transform={`translate(${x} ${y}) rotate(${g})`} style={{ mixBlendMode: "screen" }}>
      <defs><linearGradient id={`hbPin${Math.round(x)}${Math.round(y)}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={dai} y2="0"><stop offset="0%" stopColor="#FFF1C0" stopOpacity={0.6} /><stop offset="45%" stopColor="#FFE9A8" stopOpacity={0.2} /><stop offset="100%" stopColor="#FFE9A8" stopOpacity={0} /></linearGradient></defs>
      <path d={`M0 -3 L${dai} ${-dai * 0.17} L${dai} ${dai * 0.17} L0 3Z`} fill={`url(#hbPin${Math.round(x)}${Math.round(y)})`} />
      <circle r={9} fill="#FFF6D8" />
    </g>
  );
};
const Cau: React.FC<{ x: number; y: number; h: number; s?: number; c?: string }> = ({ x, y, h, s = 1, c = "#1C3A34" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-8 0 L-5 ${-h} L5 ${-h} L8 0Z`} fill="#4A4A40" stroke={LINE} strokeWidth={3} />
      {[-160, -130, -95, -60, -25, 15, 180].map((a, i) => (
        <g key={a} transform={`translate(0 ${-h}) rotate(${a + 90 + Math.sin(f / 22 + i) * 3}) scale(${s})`}>
          <path d="M0 0 Q70 -44 150 6 Q80 -14 0 8Z" fill={c} stroke={LINE} strokeWidth={2.5} />
        </g>
      ))}
    </g>
  );
};

/* ---------- THUYỀN GỖ: (x, y) = giữa, mép nước; dài 2*l; đáy lộ khi noi (thuyền đi trên nước vô hình) ---------- */
const ThanThuyen: React.FC<{ l?: number; day?: boolean }> = ({ l = 420, day }) => (
  <g strokeLinejoin="round">
    <path d={`M${-l} -96 Q${-l * 0.86} -44 ${-l * 0.55} -34 L${l * 0.55} -34 Q${l * 0.86} -44 ${l} -96 Q${l * 0.9} 10 ${l * 0.62} 52 Q0 ${day ? 96 : 66} ${-l * 0.62} 52 Q${-l * 0.9} 10 ${-l} -96Z`} fill="#6E4A2C" stroke={LINE} strokeWidth={6} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${-l * (0.9 - i * 0.07)} ${-44 + i * 28} Q0 ${-2 + i * 30} ${l * (0.9 - i * 0.07)} ${-44 + i * 28}`} stroke="#4A2F1A" strokeWidth={4.5} fill="none" />
    ))}
    <path d={`M${-l} -96 Q${-l * 0.86} -44 ${-l * 0.55} -34 L${l * 0.55} -34 Q${l * 0.86} -44 ${l} -96`} stroke="#B08450" strokeWidth={9} fill="none" />
    {[-0.5, -0.2, 0.1, 0.4].map((k) => <circle key={k} cx={l * k} cy={-10} r={5} fill="#2E1C10" />)}
    <path d={`M${-l * 0.96} -84 l-16 -26 M${l * 0.96} -84 l16 -26`} stroke="#6E4A2C" strokeWidth={12} strokeLinecap="round" />
  </g>
);

/* ---------- ÔNG HOÀNG BƠ (vẽ riêng) ----------
 * Hình tượng theo nguồn (stories/canh-hau-hoang-bo/loi.md): áo trắng, đai vàng, khăn trắng, tay chèo tay quạt, cá chép vàng.
 * Người đàn ông trẻ, phong nhã, uy mà hiền, nụ cười rất nhẹ. (0,0) = giữa gấu áo, cao ~1130.
 * toi: người chèo đêm lũ, mặt khuất bóng, chỉ thấy nụ cười · chia: chìa mái chèo lên phía trên bên phải */
export const OngHoangBo: React.FC<{ x: number; y: number; s?: number; flip?: boolean; toi?: boolean; chia?: boolean; cheoKhua?: boolean; id?: string; tran?: boolean }> = ({ x, y, s = 1, flip, toi, chia, cheoKhua, id = "a", tran }) => {
  const f = useCurrentFrame();
  const gio = Math.sin(f / 24) * 9;
  const khua = cheoKhua ? Math.sin(f / 20) * 7 : 0;
  const song = (cx: number, cy: number, k = 1, o = 0.9) => (
    <g key={`${cx}${cy}`} transform={`translate(${cx} ${cy}) scale(${k})`} fill="none" stroke={GOLD} strokeLinecap="round" opacity={o}>
      <path d="M-46 8 a15 15 0 0 1 30 0 a15 15 0 0 1 30 0 a15 15 0 0 1 30 0" strokeWidth={4.5} />
      <path d="M-38 10 a8 8 0 0 1 15 0 M-8 10 a8 8 0 0 1 15 0 M22 10 a8 8 0 0 1 15 0" strokeWidth={3} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <defs>
        <linearGradient id={`hbAo-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="55%" stopColor="#F1F3F4" /><stop offset="100%" stopColor="#C6D3DC" /></linearGradient>
        <radialGradient id={`hbHao-${id}`}><stop offset="0%" stopColor="#FFFDF0" stopOpacity={0.95} /><stop offset="35%" stopColor="#D8ECFF" stopOpacity={0.5} /><stop offset="100%" stopColor="#8AB8E0" stopOpacity={0} /></radialGradient>
        <radialGradient id={`hbDa-${id}`} cx="42%" cy="38%" r="72%"><stop offset="0%" stopColor="#FBE8D4" /><stop offset="100%" stopColor="#E6BE9C" /></radialGradient>
        <linearGradient id={`hbKhuat-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1B2A36" stopOpacity={0.97} /><stop offset="62%" stopColor="#1B2A36" stopOpacity={0.94} /><stop offset="100%" stopColor="#2A3C4A" stopOpacity={0.75} /></linearGradient>
      </defs>
      {!toi && !tran && (
        <g>
          <ellipse cx={0} cy={-620} rx={620 + Math.sin(f / 18) * 18} ry={860} fill={`url(#hbHao-${id})`} opacity={0.85} />
          <circle cx={0} cy={-985} r={186} fill="#FFFFFF" opacity={0.28} />
          <circle cx={0} cy={-985} r={186} fill="none" stroke={GOLD} strokeWidth={7} />
          {Array.from({ length: 24 }).map((_, i) => <path key={i} d="M0 -198 l7 -22 l-7 -14 l-7 14Z" fill={GOLD} opacity={0.75} transform={`translate(0 -985) rotate(${i * 15 + f * 0.12})`} />)}
        </g>
      )}
      <g style={toi ? { filter: "brightness(0.5) saturate(0.75)" } : undefined}>
        {/* mái chèo phía sau tay phải (bên phải khung) */}
        {!chia && (
          <g transform={`translate(236 -560) rotate(${khua + 4})`}>
            <g transform="scale(3.6)"><g transform="translate(0 -36)"><MaiCheo line={LINE} /></g></g>
          </g>
        )}
        {/* vạt áo dài: hai lớp, gấu lượn */}
        <path d={`M-130 -700 Q-216 -340 ${-232 + gio} -8 Q-120 ${34 + gio * 0.5} 0 8 Q120 ${38 - gio * 0.4} ${236 + gio} -8 Q216 -340 130 -700Z`} fill={`url(#hbAo-${id})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M-20 -600 Q-40 -260 ${-10 + gio * 0.6} 6 M70 -600 Q96 -300 ${120 + gio * 0.8} 20 M-92 -600 Q-130 -300 ${-134 + gio * 0.8} 18`} stroke="#A9BAC6" strokeWidth={4} fill="none" />
        <path d={`M${-232 + gio} -8 Q-120 ${34 + gio * 0.5} 0 8 Q120 ${38 - gio * 0.4} ${236 + gio} -8`} stroke={GOLD} strokeWidth={15} fill="none" />
        {[-160, -55, 55, 165].map((cx) => song(cx + gio * 0.8, -52, 1))}
        {[-105, 0, 108].map((cx) => song(cx + gio * 0.6, -104, 0.85, 0.65))}
        {/* cá chép thêu lượn trên vạt */}
        <g transform="translate(-62 -290) rotate(-58) scale(0.9)" fill="none" stroke={GOLD} strokeWidth={5} strokeLinejoin="round">
          <path d="M-92 0 Q-30 -50 60 -10 Q78 0 60 12 Q-30 48 -92 0 M-92 0 l-46 -34 q10 34 0 66Z" />
          <path d="M-20 -26 q16 26 0 50 M4 -26 q16 26 0 50 M28 -20 q12 20 0 38" strokeWidth={3} /><circle cx={50} cy={-4} r={3} fill={GOLD} />
        </g>
        {song(96, -420, 0.9, 0.8)}
        {/* thân trên */}
        <path d="M-132 -600 Q-156 -800 -112 -878 Q-60 -906 0 -906 Q60 -906 112 -878 Q156 -800 132 -600Z" fill={`url(#hbAo-${id})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-58 -890 L-6 -742 L58 -890" fill="#FFFFFF" stroke={LINE} strokeWidth={4} />
        <path d="M-84 -892 L-4 -712 L84 -892" stroke={GOLD} strokeWidth={17} fill="none" strokeLinejoin="round" />
        <path d="M-84 -892 L-4 -712 L84 -892" stroke="#FFF2C0" strokeWidth={3} strokeDasharray="4 12" fill="none" strokeLinejoin="round" />
        {song(-74, -688, 0.7, 0.8)}{song(80, -688, 0.7, 0.8)}
        {/* đai vàng, ngọc bội, dải rủ */}
        <path d="M-142 -640 Q0 -618 142 -640 L146 -592 Q0 -570 -146 -592Z" fill={GOLD} stroke={LINE} strokeWidth={4.5} />
        <path d="M-136 -616 Q0 -594 136 -616" stroke="#FFF0B8" strokeWidth={4} strokeDasharray="10 8" fill="none" />
        <circle cx={0} cy={-604} r={24} fill="#BFE6EE" stroke={GOLD_D} strokeWidth={6} /><circle cx={-6} cy={-611} r={7} fill="#fff" />
        <path d={`M-16 -580 Q${-32 + gio} -420 ${-18 + gio * 1.4} -306 M18 -580 Q${38 + gio} -430 ${30 + gio * 1.4} -330`} stroke={GOLD} strokeWidth={13} fill="none" strokeLinecap="round" />
        {/* tay trái (bên trái khung): cầm quạt trước ngực */}
        <path d="M-112 -868 Q-232 -760 -226 -640 Q-196 -594 -112 -640 Q-108 -690 -86 -742Z" fill={`url(#hbAo-${id})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-222 -628 Q-186 -580 -108 -628" stroke={GOLD} strokeWidth={13} fill="none" />
        <g transform={`translate(-100 -690) rotate(${-26 + Math.sin(f / 15) * 6})`}>
          {(() => {
            const p = (d: number, r: number) => `${Math.sin((d * Math.PI) / 180) * r} ${-Math.cos((d * Math.PI) / 180) * r}`;
            return (
              <g>
                <path d={`M${p(-68, 60)} L${p(-68, 178)} A178 178 0 0 1 ${p(68, 178)} L${p(68, 60)} A60 60 0 0 0 ${p(-68, 60)}Z`} fill="#FDFBF2" stroke={LINE} strokeWidth={4.5} />
                <path d={`M${p(-68, 166)} A166 166 0 0 1 ${p(68, 166)}`} stroke={GOLD} strokeWidth={11} fill="none" />
                {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 0 L${p(-64 + i * 16, 172)}`} stroke="#B99A62" strokeWidth={3} />)}
                <path d={`M${p(-44, 112)} q16 -20 32 0 q16 20 32 0 q16 -20 32 0 q16 20 32 0`} stroke="#6FA4C8" strokeWidth={5} fill="none" />
                <path d="M0 6 q-6 30 4 62" stroke={DO} strokeWidth={5} fill="none" />
              </g>
            );
          })()}
        </g>
        <path d="M-128 -676 q-4 -32 26 -36 q32 0 34 28 q-2 28 -32 30 q-24 0 -28 -22Z" fill={`url(#hbDa-${id})`} stroke={LINE} strokeWidth={4} />
        <path d="M-112 -700 q10 8 26 4 M-114 -686 q12 8 28 4" stroke="#B88A68" strokeWidth={3} fill="none" />
        {/* tay phải: nắm mái chèo, hoặc chìa chèo */}
        {chia ? (
          <g transform={`rotate(${Math.sin(f / 26) * 2} 112 -860)`}>
            <g transform="translate(300 -1010) rotate(-146)"><g transform="scale(3.7)"><g transform="translate(0 -10)"><MaiCheo line={LINE} /></g></g></g>
            <path d="M108 -876 Q220 -930 330 -1040 L276 -1090 Q180 -980 78 -800Z" fill={`url(#hbAo-${id})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
            <path d="M334 -1034 L272 -1094" stroke={GOLD} strokeWidth={13} />
            <circle cx={318} cy={-1080} r={29} fill={`url(#hbDa-${id})`} stroke={LINE} strokeWidth={4} />
          </g>
        ) : (
          <g>
            <path d="M112 -868 Q232 -770 262 -634 Q230 -588 154 -628 Q142 -700 92 -748Z" fill={`url(#hbAo-${id})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
            <path d="M260 -622 Q226 -574 152 -616" stroke={GOLD} strokeWidth={13} fill="none" />
            <path d="M206 -584 q0 -26 26 -28 q32 0 34 26 q0 28 -32 30 q-28 -2 -28 -28Z" fill={`url(#hbDa-${id})`} stroke={LINE} strokeWidth={4} />
            <path d="M212 -592 h48 M212 -578 h48" stroke="#B88A68" strokeWidth={3} />
          </g>
        )}
        {/* cổ, mặt */}
        <path d="M-26 -930 L-28 -884 Q0 -862 28 -884 L26 -930Z" fill="#E2B896" stroke={LINE} strokeWidth={4} />
        <path d="M-78 -1010 Q-80 -916 -34 -882 Q0 -862 34 -882 Q80 -916 78 -1010 Q76 -1092 0 -1094 Q-76 -1092 -78 -1010Z" fill={`url(#hbDa-${id})`} stroke={LINE} strokeWidth={5} />
        <path d="M-80 -1000 q-18 -6 -14 22 q4 24 18 22 M80 -1000 q18 -6 14 22 q-4 24 -18 22" fill="#EAC4A2" stroke={LINE} strokeWidth={4} />
        {/* mắt phượng, có tròng, mí */}
        {[-34, 34].map((cx, i) => (
          <g key={cx} transform={`translate(${cx} -988) scale(${i ? 1 : -1} 1)`}>
            <path d="M-20 4 Q-4 -13 24 -7 Q10 11 -12 9Z" fill="#FFFDF8" />
            <circle cx={1} cy={-1} r={8.5} fill="#3A2418" /><circle cx={1} cy={-1} r={4.5} fill="#0E0808" /><circle cx={4} cy={-4} r={2.6} fill="#fff" />
            <path d="M-22 5 Q-5 -16 28 -10" stroke="#1C1416" strokeWidth={5.5} fill="none" strokeLinecap="round" />
            <path d="M-14 -16 Q4 -24 22 -18" stroke="#B88A68" strokeWidth={2.5} fill="none" />
            <path d="M-24 -30 Q2 -46 34 -32" stroke="#1C1416" strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <path d="M2 -980 Q-8 -950 -4 -944 Q4 -938 12 -944" stroke="#B4845E" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-25 -919 Q-8 -912 0 -914 Q10 -911 27 -921 Q4 -896 -25 -919Z" fill="#C0685A" stroke="#8A3A30" strokeWidth={2.5} />
        <path d="M-32 -923 q4 3 7 3 M34 -925 q-4 4 -7 4" stroke="#8A3A30" strokeWidth={3} strokeLinecap="round" fill="none" />
        <ellipse cx={-50} cy={-948} rx={15} ry={9} fill="#E89A88" opacity={0.28} /><ellipse cx={50} cy={-948} rx={15} ry={9} fill="#E89A88" opacity={0.28} />
        {/* khăn xếp trắng nhiều nếp, ngọc giữa trán, dải khăn bay */}
        <path d={`M74 -1066 Q${150 + gio} -1020 ${164 + gio * 2} -900 Q${150 + gio} -880 ${138 + gio * 2} -900 Q120 -1000 66 -1036Z`} fill="#EDF1F4" stroke={LINE} strokeWidth={4} />
        <path d="M-92 -1032 Q-104 -1118 -58 -1146 Q0 -1166 58 -1146 Q104 -1118 92 -1032 Q0 -1074 -92 -1032Z" fill="#FBFCFD" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-95 + i * 5} ${-1050 - i * 21} Q0 ${-1092 - i * 18} ${95 - i * 5} ${-1050 - i * 21}`} stroke="#A9BAC6" strokeWidth={4} fill="none" />)}
        <path d="M-92 -1032 Q0 -1074 92 -1032" stroke={GOLD} strokeWidth={9} fill="none" />
        <path d="M0 -1112 l20 24 l-20 26 l-20 -26Z" fill="#8FD0E4" stroke={GOLD_D} strokeWidth={5} /><path d="M-4 -1100 l-8 12" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
      </g>
      {toi && (
        <g>
          <path d="M-84 -1040 Q-84 -900 -34 -880 Q0 -860 34 -880 Q84 -900 84 -1040 Q0 -1084 -84 -1040Z" fill={`url(#hbKhuat-${id})`} />
          <path d="M-24 -920 Q2 -900 27 -922" stroke="#B8C4CC" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
      )}
    </g>
  );
};

/* ---------- CÁ CHÉP VÀNG: dài ~900, đầu bên phải; (x, y) = giữa thân ---------- */
export const CaChepVang: React.FC<{ x: number; y: number; s?: number; flip?: boolean; id?: string }> = ({ x, y, s = 1, flip, id = "c" }) => {
  const f = useCurrentFrame();
  const q = Math.sin(f / 9);
  const than = `M-330 ${q * 8} Q-210 -130 40 -142 Q270 -150 392 -26 Q404 2 384 24 Q262 138 20 124 Q-210 108 -330 ${q * 8}Z`;
  return (
    <g transform={`translate(${x} ${y + Math.sin(f / 21) * 8}) scale(${flip ? -s : s} ${s})`}>
      <defs>
        <linearGradient id={`caT-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E88A1A" /><stop offset="42%" stopColor="#FFC83A" /><stop offset="100%" stopColor="#FFF2B8" /></linearGradient>
        <linearGradient id={`caV-${id}`} x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stopColor="#FFB42A" /><stop offset="100%" stopColor="#FFE9A0" stopOpacity={0.75} /></linearGradient>
        <radialGradient id={`caG-${id}`}><stop offset="0%" stopColor="#FFE08A" stopOpacity={0.7} /><stop offset="100%" stopColor="#FFC040" stopOpacity={0} /></radialGradient>
        <pattern id={`caP-${id}`} width={54} height={46} patternUnits="userSpaceOnUse"><path d="M0 0 Q27 46 54 0 M-27 23 Q0 69 27 23 M27 23 Q54 69 81 23 M-27 -23 Q0 23 27 -23 M27 -23 Q54 23 81 -23" fill="none" stroke="#C87414" strokeWidth={3.5} /></pattern>
        <clipPath id={`caC-${id}`}><path d={than} /></clipPath>
      </defs>
      <ellipse rx={640} ry={330} fill={`url(#caG-${id})`} />
      {/* đuôi xòe như lụa */}
      <g transform={`translate(-318 ${q * 8}) rotate(${q * 12})`}>
        <path d={`M10 0 Q-110 -60 -${230 + q * 16} -178 Q-190 -60 -150 -8 Q-196 60 -${236 - q * 16} 186 Q-100 70 10 0Z`} fill={`url(#caV-${id})`} stroke="#A8620E" strokeWidth={5} strokeLinejoin="round" />
        {[-34, -20, -8, 8, 20, 34].map((a) => <path key={a} d={`M-10 0 Q-90 ${a * 1.4} -190 ${a * 4}`} stroke="#D08A20" strokeWidth={3} fill="none" opacity={0.8} />)}
      </g>
      {/* vây lưng */}
      <path d={`M-150 -112 Q-80 -${230 + q * 10} 60 -226 Q40 -190 190 -128 Q20 -160 -150 -112Z`} fill={`url(#caV-${id})`} stroke="#A8620E" strokeWidth={5} strokeLinejoin="round" />
      {[-90, -40, 10, 60, 110].map((cx) => <path key={cx} d={`M${cx} -130 Q${cx - 10} -170 ${cx - 4} -206`} stroke="#D08A20" strokeWidth={3} fill="none" opacity={0.8} />)}
      <path d={than} fill={`url(#caT-${id})`} stroke="#9A560C" strokeWidth={6} />
      <g clipPath={`url(#caC-${id})`}><rect x={-340} y={-160} width={560} height={310} fill={`url(#caP-${id})`} opacity={0.85} /><path d="M-330 20 Q0 70 384 24 L380 160 L-330 160Z" fill="#FFF8D8" opacity={0.3} /></g>
      {/* mang, mắt, râu, miệng */}
      <path d="M212 -128 Q290 -10 208 116" stroke="#B0660E" strokeWidth={7} fill="none" />
      <path d="M226 -126 Q400 -120 396 0 Q390 112 222 116 Q300 -10 226 -126Z" fill="#FFCF50" opacity={0.65} />
      <circle cx={306} cy={-40} r={25} fill="#FFF8E0" stroke="#7A4008" strokeWidth={5} /><circle cx={311} cy={-40} r={13} fill="#1A0E08" /><circle cx={316} cy={-46} r={5} fill="#fff" />
      <path d="M396 -6 Q372 6 352 4" stroke="#8A4408" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M384 16 Q420 ${52 + q * 10} 404 ${96 + q * 8} M362 34 Q382 ${72 + q * 12} 362 ${112 + q * 8}`} stroke="#E08A1A" strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* vây ngực, vây bụng */}
      <g transform={`translate(170 72) rotate(${14 + q * 16})`}><path d="M0 0 Q-60 120 -150 138 Q-96 60 -70 -6Z" fill={`url(#caV-${id})`} stroke="#A8620E" strokeWidth={5} strokeLinejoin="round" /><path d="M-10 10 Q-60 80 -116 112 M-30 8 Q-70 60 -122 100" stroke="#D08A20" strokeWidth={3} fill="none" /></g>
      <path d={`M-90 108 Q-120 ${180 + q * 8} -200 ${190 + q * 10} Q-170 130 -160 96Z`} fill={`url(#caV-${id})`} stroke="#A8620E" strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/* ========== 1. LÀNG NGẬP NHÌN TỪ NÓC NHÀ ==========
 * Tiền cảnh là mái nhà mình (sống mái y≈1430): người ngồi trên sống mái sit y≈1560 size 540. variant "toan": không có mái tiền cảnh.
 * sat: nước đã liếm gần sống mái · thuyen: thuyền không đèn từ màn mưa tới · rang: trời rạng */
const NguoiNoc: React.FC<{ x: number; y: number; s?: number; mau: string; tre?: boolean; den?: number }> = ({ x, y, s = 1, mau, tre, den }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <g transform={`translate(${x} ${y + Math.sin(f / 26 + x) * 1.2}) scale(${s})`}>
        <path d="M-24 2 Q-32 -38 -17 -56 Q0 -66 17 -56 Q32 -38 24 2Z" fill={mau} stroke={LINE} strokeWidth={3} />
        <circle cx={0} cy={-72} r={15} fill="#B89078" stroke={LINE} strokeWidth={3} /><path d="M-16 -74 Q-14 -92 0 -92 Q14 -92 16 -74 Q0 -84 -16 -74Z" fill="#17131A" />
        {tre && <g transform="translate(12 -8) scale(.62)"><path d="M-22 2 Q-26 -36 0 -50 Q26 -36 22 2Z" fill="#C8A04A" stroke={LINE} strokeWidth={4} /><circle cy={-62} r={15} fill="#C09880" stroke={LINE} strokeWidth={4} /></g>}
      </g>
      {den !== undefined && <DenPin x={x + 18 * s} y={y - 40 * s} goc={den} dai={300 * s + 120} />}
    </g>
  );
};
export const LangNgap: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const toan = has("toan");
  const rang = has("rang");
  const wy = 700;
  const k = rang ? "r" : "d";
  const ghe = has("thuyen") ? interpolate(f, [0, 120], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 2 }) : 0;
  const mai2 = rang ? 0 : 0.42;
  return (
    <g>
      <defs><linearGradient id={`hbTroi-${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={rang ? "#8E9AA6" : "#0A1620"} /><stop offset="100%" stopColor={rang ? "#E6CDB2" : "#2A4450"} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#hbTroi-${k})`} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-200 + i * 340 + Math.sin(f / 90 + i) * 40} ${170 + (i % 2) * 130} q90 -90 200 -40 q110 -50 190 40 q80 10 60 60 l-480 0 q-60 -20 30 -60Z`} fill={rang ? "#A8B0B6" : "#14242E"} opacity={0.7} />)}
      {/* đê xa, đốm đèn */}
      <path d={`M0 ${wy - 26} Q280 ${wy - 62} 560 ${wy - 40} Q820 ${wy - 66} 1080 ${wy - 34} L1080 ${wy + 8} L0 ${wy + 8}Z`} fill={rang ? "#6A7A70" : "#0E1E22"} />
      {!rang && [90, 240, 420, 640, 800, 960].map((x, i) => <circle key={x} cx={x} cy={wy - 44 + (i % 2) * 6} r={4} fill="#FFD890" opacity={0.6 + Math.sin(f / 9 + i) * 0.3} />)}
      <NuocDung id={`hbNuoc-${k}`} y={wy} c0={rang ? "#A39A8A" : "#22404A"} c1={rang ? "#5E6A66" : "#07141C"} gon={rang ? "#E6DAC6" : "#6E98A4"} />
      {/* lớp nhà xa */}
      <Cau x={150} y={wy + 46} h={150} s={0.5} /><Cau x={930} y={wy + 40} h={190} s={0.56} />
      <Mai x={190} y={wy + 76} s={0.42} toi={mai2} /><Mai x={520} y={wy + 56} s={0.34} ton mau="#5E7A86" mauD="#3E5660" toi={mai2} /><Mai x={850} y={wy + 92} s={0.46} mau="#7A4634" toi={mai2} />
      <NguoiNoc x={150} y={wy + 8} s={0.5} mau="#4A6A8A" /><NguoiNoc x={206} y={wy + 8} s={0.5} mau="#8A4A4A" tre den={-28} />
      <NguoiNoc x={500} y={wy + 2} s={0.42} mau="#6A6A4A" /><NguoiNoc x={544} y={wy + 2} s={0.42} mau="#7A5A7A" />
      <NguoiNoc x={800} y={wy + 18} s={0.54} mau="#3E6A5A" tre /><NguoiNoc x={868} y={wy + 18} s={0.54} mau="#8A6A3A" den={-150} /><NguoiNoc x={920} y={wy + 18} s={0.54} mau="#5A5A7A" />
      {/* cột điện nghiêng, dây chùng xuống nước */}
      <g stroke={rang ? "#4A4A4A" : "#0C1418"} fill="none">
        <path d="M0 520 Q230 660 372 560 Q640 730 1080 566 M0 548 Q230 690 374 586 Q640 760 1080 596" strokeWidth={4} />
        <path d={`M396 ${wy + 280} L370 500`} strokeWidth={20} stroke={rang ? "#8A8A84" : "#2A383E"} /><path d="M326 548 L420 538 M328 580 L424 570" strokeWidth={11} stroke={rang ? "#8A8A84" : "#2A383E"} />
      </g>
      {/* lớp nhà giữa */}
      <Mai x={760} y={wy + 300} s={0.86} mau="#96452F" toi={mai2 * 0.8} />
      <g transform={`translate(905 ${wy + 152})`}><ellipse cx={0} cy={-30} rx={56} ry={26} fill="#AEBAC0" stroke={LINE} strokeWidth={4} opacity={rang ? 1 : 0.75} /><path d="M-40 -8 L-50 26 M40 -8 L50 26" stroke="#5A6468" strokeWidth={8} /></g>
      <NguoiNoc x={610} y={wy + 158} s={0.95} mau="#5A7A9A" /><NguoiNoc x={690} y={wy + 158} s={0.95} mau="#9A5A4A" tre /><NguoiNoc x={772} y={wy + 158} s={0.9} mau="#6A7A4A" den={-166} />
      <Mai x={120} y={wy + 400} s={0.92} ton mau="#587480" mauD="#3A525C" toi={mai2 * 0.8} />
      <NguoiNoc x={70} y={wy + 248} s={1.02} mau="#7A6A9A" /><NguoiNoc x={164} y={wy + 248} s={1.02} mau="#4A6A5A" tre den={-20} />
      {/* ngọn chuối, ngọn tre, đồ trôi đứng im */}
      <Cau x={476} y={wy + 400} h={250} s={0.86} />
      <g transform={`translate(${560 + Math.sin(f / 60) * 10} ${wy + 470}) rotate(${Math.sin(f / 30) * 2})`}><ellipse rx={58} ry={16} fill="#C8483A" stroke={LINE} strokeWidth={4} /><ellipse cy={-5} rx={46} ry={10} fill="#8A2A22" /></g>
      <g transform={`translate(${330 + Math.sin(f / 70) * 8} ${wy + 590}) rotate(8)`}><rect x={-80} y={-14} width={160} height={26} rx={6} fill="#6A4A2E" stroke={LINE} strokeWidth={4} /><path d="M-60 -14 v-16 M60 -14 v-16" stroke={LINE} strokeWidth={5} /></g>
      {has("thuyen") && (
        <g transform={`translate(${900 - ghe * 200} ${wy + 330 + ghe * 170}) scale(${0.4 + ghe * 0.36})`} opacity={interpolate(f, [4, 40], [0, 1], clamp)}>
          <ellipse cx={0} cy={40} rx={470} ry={44} fill="#C8E4EE" opacity={0.14} />
          <OngHoangBo x={170} y={-30} s={0.62} toi flip cheoKhua id="lang" />
          <ThanThuyen l={430} />
          <path d={`M-470 60 Q0 ${104 + Math.sin(f / 10) * 6} 470 60`} stroke="#BBD8E0" strokeWidth={5} fill="none" opacity={0.6} />
        </g>
      )}
      {!rang && <VongMua y0={wy + 20} y1={1900} />}
      {/* mái nhà mình: sống mái, hàng ngói, mép nước */}
      {!toan && (() => {
        const nuoc = has("sat") ? 1640 : 1800;
        return (
          <g>
            <path d="M-60 1452 L1140 1430 L1260 1960 L-180 1960Z" fill={rang ? "#A4523A" : "#7C3A2A"} stroke={LINE} strokeWidth={6} />
            {Array.from({ length: 7 }).map((_, r) => {
              const yy = 1496 + r * 66;
              const w = 88 + r * 6;
              return <path key={r} d={`M${-150 - (r % 2) * 40} ${yy} ${Array.from({ length: 16 }).map(() => `q${w / 2} 44 ${w} 0`).join(" ")}`} stroke="#4A2018" strokeWidth={6} fill="none" />;
            })}
            {[[170, 1560], [720, 1545], [930, 1640]].map(([x, y]) => <path key={x} d={`M${x} ${y} q30 26 64 4 l-6 -20 l-50 -6Z`} fill="#4E6A44" opacity={0.75} />)}
            <path d="M-60 1456 L1140 1434 L1140 1398 L-60 1420Z" fill={rang ? "#B86248" : "#9A4A34"} stroke={LINE} strokeWidth={6} />
            {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 92 - 10} ${1419 - i * 1.7} q12 18 0 36`} stroke="#4A2018" strokeWidth={5} fill="none" />)}
            {/* lỗ dỡ ngói chui lên, ngói xếp chồng */}
            <g transform="translate(866 1524)"><path d="M-84 -50 L70 -54 L92 54 L-74 60Z" fill="#050A0E" stroke={LINE} strokeWidth={5} /><path d="M-80 -20 L80 -24 M-30 -52 L-22 58" stroke="#6A4A2E" strokeWidth={11} /><g transform="translate(120 10)">{[0, 1, 2, 3].map((i) => <path key={i} d={`M-40 ${30 - i * 14} q36 16 76 0 l0 10 q-38 16 -76 0Z`} fill="#A4523A" stroke={LINE} strokeWidth={3.5} />)}</g></g>
            {/* nước liếm hàng ngói dưới, phản sáng */}
            <path d={`M-40 ${nuoc + Math.sin(f / 22) * 7} ${Array.from({ length: 8 }).map((_, i) => `Q${35 + i * 150} ${nuoc - 16 + Math.sin(f / 16 + i) * 9} ${110 + i * 150} ${nuoc + Math.sin(f / 22 + i) * 7}`).join(" ")} L1180 1960 L-40 1960Z`} fill={rang ? "#5E6A66" : "#0A1C26"} opacity={0.93} />
            <path d={`M-40 ${nuoc + Math.sin(f / 22) * 7} ${Array.from({ length: 8 }).map((_, i) => `Q${35 + i * 150} ${nuoc - 16 + Math.sin(f / 16 + i) * 9} ${110 + i * 150} ${nuoc + Math.sin(f / 22 + i) * 7}`).join(" ")}`} stroke="#BFDCE2" strokeWidth={6} fill="none" opacity={0.75} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${60 + i * 220} ${nuoc + 46 + (i % 2) * 40} q50 -10 110 0`} stroke="#7FA6B0" strokeWidth={4} fill="none" opacity={0.4} />)}
          </g>
        );
      })()}
      {!rang && <Mua />}
    </g>
  );
};

/* ========== 2. TRÊN THUYỀN ĐÊM LŨ ========== người chèo đứng phải, dân ngồi kín; mưa không rơi vào thuyền. variant dau: đầu bé Na gần, quay lưng, nhìn mái chèo */
export const TrenThuyen: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const has = useHas(variant);
  const wy = 780;
  const bong = Math.sin(f / 22) * 6;
  const NG: [CharacterLook, number, number, number, Expression, boolean?][] = [
    [L_DAN[0], 150, 1330, 360, "sad"], [L_DAN[3], 262, 1322, 350, "cry"], [L_DAN[8], 352, 1330, 300, "neutral"], [L_DAN[2], 452, 1326, 360, "sad", true], [L_DAN[4], 566, 1330, 370, "neutral", true],
    [L_THUC, 120, 1440, 420, "surprised"], [L_DAN[1], 250, 1446, 410, "sad"], [L_SUU, 400, 1450, 430, "neutral"], [L_NA, 516, 1462, 400, "surprised"], [L_DAN[5], 636, 1446, 410, "sad", true],
  ];
  return (
    <g>
      <defs>
        <linearGradient id="hbTT" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#08131C" /><stop offset="100%" stopColor="#27424E" /></linearGradient>
        <radialGradient id="hbVom" cx="50%" cy="62%" r="58%"><stop offset="0%" stopColor="#F4EBCB" stopOpacity={0.3} /><stop offset="70%" stopColor="#CFE6EE" stopOpacity={0.12} /><stop offset="100%" stopColor="#CFE6EE" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#hbTT)" />
      <path d={`M0 ${wy - 20} Q400 ${wy - 50} 1080 ${wy - 22} L1080 ${wy + 6} L0 ${wy + 6}Z`} fill="#0C1A1E" />
      <NuocDung id="hbNTT" y={wy} c0="#1E3A45" c1="#06121A" />
      <Mai x={140} y={wy + 70} s={0.4} toi={0.5} /><Mai x={420} y={wy + 46} s={0.3} toi={0.5} ton mau="#587480" mauD="#3A525C" /><Cau x={300} y={wy + 60} h={150} s={0.5} />
      <NguoiNoc x={120} y={wy + 4} s={0.48} mau="#5A6A8A" den={-24} /><NguoiNoc x={176} y={wy + 4} s={0.48} mau="#7A5A4A" />
      <VongMua y0={wy + 20} y1={1900} n={34} />
      <Mua n={230} o={0.75} tranh={[40, 440, 1080, 1840]} />
      <g transform={`translate(0 ${bong}) rotate(${Math.sin(f / 30) * 0.8} 540 1500)`}>
        <ellipse cx={560} cy={1120} rx={560} ry={720} fill="url(#hbVom)" />
        {/* hạt mưa dừng ở vòm, tản thành sương sáng */}
        {Array.from({ length: 40 }).map((_, i) => {
          const a = Math.PI * (1.04 + (i / 39) * 0.92);
          const t = ((f + i * 7) % 16) / 16;
          return <circle key={i} cx={560 + Math.cos(a) * (500 + t * 26)} cy={1140 + Math.sin(a) * (660 + t * 30)} r={4 - t * 2} fill="#E8F6FA" opacity={(1 - t) * 0.8} />;
        })}
        <OngHoangBo x={840} y={1490} s={0.74} toi flip cheoKhua id="tt" />
        <g style={{ filter: "brightness(0.74) saturate(0.85)" }}>
          {NG.map(([l, x, y, s, e, fl], i) => <Nguoi key={i} look={l} x={x} y={y + 62} size={s} pose="sit" expr={e} flip={fl} seed={i} />)}
        </g>
        <g transform="translate(540 1560)"><g transform="scale(1.24 1.5)"><ThanThuyen l={440} /></g></g>
        <path d={`M-20 1650 Q540 ${1720 + Math.sin(f / 9) * 8} 1100 1650`} stroke="#BBD8E0" strokeWidth={7} fill="none" opacity={0.55} />
      </g>
      <path d="M0 1690 Q300 1660 560 1690 Q840 1716 1080 1680 L1080 1920 L0 1920Z" fill="#0A1C26" opacity={0.9} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${100 + i * 320} ${1750 + i * 40} q70 -14 150 0`} stroke="#7FA6B0" strokeWidth={5} fill="none" opacity={0.45} />)}
      {has("gan") && <Mua n={30} o={0.35} tranh={[60, 430, 1050, 1600]} />}
    </g>
  );
};

/* ========== 3. MẶT ĐÊ ========== rang: rạng sáng, cả xóm quay lưng nhìn ra nước · sang: 7 giờ, xe tải đoàn thiện nguyện, băng rôn (đứng y≈1720) */
export const MatDe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const sang = has("sang");
  const wy = 760;
  const id = sang ? "s" : "r";
  return (
    <g>
      <defs><linearGradient id={`hbDe-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sang ? "#8FBAD4" : "#5C6E82"} /><stop offset="70%" stopColor={sang ? "#E8EDE2" : "#E9B58E"} /><stop offset="100%" stopColor={sang ? "#F4EAD0" : "#F6D9A8"} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#hbDe-${id})`} />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={160 + i * 380 + Math.sin(f / 80 + i) * 30} cy={230 + (i % 2) * 150} rx={230} ry={44} fill={sang ? "#FFFFFF" : "#8A8694"} opacity={0.5} />)}
      {!sang && <g><circle cx={720} cy={wy - 16} r={74} fill="#FFDCA0" /><circle cx={720} cy={wy - 16} r={190} fill="#FFC880" opacity={0.25} /></g>}
      <NuocDung id={`hbDeN-${id}`} y={wy} c0={sang ? "#A8AE9C" : "#D8A888"} c1={sang ? "#6E7A6C" : "#56646A"} gon="#F6ECD8" />
      <Mai x={170} y={wy + 92} s={0.42} /><Mai x={470} y={wy + 60} s={0.32} ton mau="#7C98A2" mauD="#56707A" /><Mai x={940} y={wy + 110} s={0.46} mau="#9A5038" /><Cau x={330} y={wy + 90} h={170} s={0.55} c="#3E6A4C" /><Cau x={800} y={wy + 70} h={140} s={0.46} c="#3E6A4C" />
      {!sang && <path d={`M720 ${wy + 20} L700 1240 L780 1240Z`} fill="#FFE8B8" opacity={0.25} />}
      {/* mái đê cỏ, mặt đê bê tông */}
      <path d="M-20 1250 Q400 1190 1100 1236 L1100 1420 L-20 1420Z" fill={sang ? "#6E9A4E" : "#4E6444"} stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${i * 28} ${1250 - Math.sin(i / 12) * 24} q${4 + Math.sin(f / 14 + i) * 5} -26 ${10} -40`} stroke={sang ? "#4E7A36" : "#3A5034"} strokeWidth={5} fill="none" strokeLinecap="round" />)}
      <path d="M-20 1330 L1100 1300 L1100 1960 L-20 1960Z" fill={sang ? "#B4AE9E" : "#7E7C78"} />
      <path d="M0 1500 L1080 1466 M0 1720 L1080 1690 M300 1322 L190 1920 M780 1310 L880 1920" stroke="#00000026" strokeWidth={5} />
      {[[150, 1600, 120], [760, 1800, 170], [430, 1860, 110]].map(([x, y, r]) => <g key={x}><ellipse cx={x} cy={y} rx={r} ry={r * 0.2} fill={sang ? "#C6D6DA" : "#A89490"} opacity={0.75} /><ellipse cx={x - 10} cy={y - 3} rx={r * 0.6} ry={r * 0.08} fill="#fff" opacity={0.4} /></g>)}
      {!sang && (
        <g style={{ filter: "brightness(0.8) saturate(0.9)" }}>
          {Array.from({ length: 11 }).map((_, i) => <Nguoi key={i} look={L_DAN[(i * 4) % 9]} x={60 + i * 96} y={1440 + (i % 2) * 14} size={330 + (i % 3) * 16} back seed={i} pose={i % 4 === 1 ? "hug" : "idle"} />)}
          {Array.from({ length: 8 }).map((_, i) => <Nguoi key={i} look={[L_THUC, L_DAN[5], L_DAN[2], L_DAN[7], L_DAN[1], L_DAN[6], L_DAN[8], L_DAN[3]][i]} x={70 + i * 136} y={1590 + (i % 2) * 18} size={420 + (i % 3) * 18} back seed={i + 20} pose={i % 3 === 2 ? "hug" : "idle"} />)}
          <Nguoi look={L_SUU} x={470} y={1850} size={560} back seed={40} /><Nguoi look={L_NA} x={640} y={1860} size={510} back seed={41} pose="point" />
        </g>
      )}
      {sang && (
        <g>
          {/* xe tải thùng, băng rôn, thùng hàng, loa */}
          <g transform="translate(700 1210)">
            <rect x={-330} y={-330} width={540} height={360} fill="#E9E6DC" stroke={LINE} strokeWidth={6} />
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-230 + i * 100} y1={-330} x2={-230 + i * 100} y2={30} stroke="#B8B4A6" strokeWidth={4} />)}
            <path d="M210 -230 L320 -230 Q372 -150 378 -60 L378 30 L210 30Z" fill="#2E6FA8" stroke={LINE} strokeWidth={6} /><path d="M236 -206 L310 -206 Q344 -150 350 -96 L236 -96Z" fill="#BFE0EC" stroke={LINE} strokeWidth={4} />
            {[-230, 60, 300].map((x) => <g key={x}><circle cx={x} cy={46} r={50} fill="#2A2A2E" stroke={LINE} strokeWidth={5} /><circle cx={x} cy={46} r={20} fill="#A8AAAE" /></g>)}
            <g transform={`rotate(${Math.sin(f / 18) * 0.6})`}><path d="M-320 -290 L200 -290 L200 -120 Q-60 -104 -320 -120Z" fill="#C8261E" stroke={LINE} strokeWidth={5} /><text x={-60} y={-224} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#FFE08A">ĐOÀN THIỆN NGUYỆN</text><text x={-60} y={-160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={37} fill="#fff">CHUNG TAY VÌ VÙNG LŨ</text></g>
          </g>
          {/* thùng mì, áo phao còn bọc, chai nước */}
          <g transform="translate(150 1440)">
            {[[0, 0], [120, 4], [56, -92]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-58} y={-88} width={116} height={88} fill="#D89A50" stroke={LINE} strokeWidth={4} /><rect x={-58} y={-60} width={116} height={30} fill="#C8261E" /><text x={0} y={-37} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#FFE9A0">MÌ TÔM</text></g>)}
          </g>
          <Nguoi look={{ ...L_DAN[0], shirt: "#F07A1E", trim: "#F4E24A" }} x={930} y={1500} size={430} pose="point" flip seed={3} />
          <g transform="translate(816 1292)"><rect x={-20} y={-34} width={38} height={66} rx={6} fill="#16181C" stroke={LINE} strokeWidth={3} /><circle cx={8} cy={-20} r={5} fill="#FF3A2A" opacity={Math.floor(f / 15) % 2 ? 1 : 0.2} /></g>
        </g>
      )}
    </g>
  );
};

/* ========== 4. TRONG ĐIỆN ==========
 * Mắt máy ngang mắt người: đường chân trời y=870, nên vạch nước đốt 62 (ngang mắt) là một đường thẳng băng; vạch thấp xòe xuống ở hai tường bên.
 * Tường sau x 120–960, chân tường y 1240, trần y 330. Thanh đồng đứng giữa y≈1500; khách hai bên. */
const VP: [number, number] = [540, 870];
const ben = (y: number) => VP[1] + (y - VP[1]) * (540 / 420); // y của cùng độ cao ở mép khung
const L_QUANG: CharacterLook = { hair: "short", hairColor: "#1E1A1C", skin: "#DDAE88", build: "stout", shirt: "#7E1A26", robe: "#7E1A26", pants: "#2A1A1E", trim: GOLD, belt: GOLD };
const VACH: Record<string, number> = { v1: 1229, v20: 1122, v40: 1000, v62: 872 };
const DUONG_VACH = (y: number) => `M0 ${ben(y)} L120 ${y} L960 ${y} L1080 ${ben(y)}`;
const VachNuoc: React.FC<{ y: number; o?: number }> = ({ y, o = 1 }) => (
  <g opacity={o} fill="none" strokeLinejoin="round">
    <path d={`M0 ${ben(y)} L120 ${y} L960 ${y} L1080 ${ben(y)} L1080 ${ben(1240)} L960 1240 L120 1240 L0 ${ben(1240)}Z`} fill="#7E5630" opacity={0.3} stroke="none" />
    <path d={DUONG_VACH(y + 9)} stroke="#8A5C30" strokeWidth={26} opacity={0.5} />
    <path d={DUONG_VACH(y)} stroke="#4E2E12" strokeWidth={11} />
    <path d={DUONG_VACH(y - 5)} stroke="#B98F5C" strokeWidth={3} opacity={0.8} />
    {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${140 + i * 47} ${y + 4} v${14 + ((i * 29) % 34)}`} stroke="#7A5230" strokeWidth={3} opacity={0.5} strokeLinecap="round" />)}
  </g>
);
/* vạch chạy vòng: dải lụa nâu lượn, có đầu vệt sáng, dâng dần */
const VachChay: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 60, 200], [872, 866, 640], clamp);
  const toc = interpolate(f, [0, 150], [10, 46], clamp);
  const pha = (f * toc) / 10;
  const pts = (k: number, amp = 1) => Array.from({ length: 55 }).map((_, i) => {
    const x = i * 20;
    const yy = x < 120 ? ben(y) + (y - ben(y)) * (x / 120) : x > 960 ? y + (ben(y) - y) * ((x - 960) / 120) : y;
    return `${x} ${yy + Math.sin(i * 0.42 - pha * 0.12 + k) * (20 + k * 9) * amp + k * 17}`;
  });
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${pts(0).join(" L")} L1080 ${ben(1240)} L960 1240 L120 1240 L0 ${ben(1240)}Z`} fill="#6E4A28" opacity={0.4} />
      {[2, 1, 0].map((k) => <path key={k} d={`M${pts(k).join(" L")}`} stroke={["#4E2E12", "#8A5C30", "#C8A070"][k]} strokeWidth={[26, 30, 18][k]} opacity={[1, 0.75, 0.55][k]} />)}
      {Array.from({ length: 9 }).map((_, i) => {
        const x = ((i * 190 + pha * 11) % 1500) - 200;
        return <path key={i} d={`M${x} ${y + (i % 3) * 16 - 12} q70 ${Math.sin(i) * 14} 170 0`} stroke="#F2DDB4" strokeWidth={6} opacity={0.65} />;
      })}
    </g>
  );
};
const CotRong: React.FC<{ x: number; y0?: number; y1?: number; w?: number; id: string }> = ({ x, y0 = 250, y1 = 1300, w = 78, id }) => (
  <g>
    <defs><linearGradient id={`hbCot-${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#6E120E" /><stop offset="38%" stopColor="#D8402E" /><stop offset="100%" stopColor="#5A0E0C" /></linearGradient></defs>
    <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={`url(#hbCot-${id})`} stroke={LINE} strokeWidth={5} />
    <path d={Array.from({ length: Math.ceil((y1 - y0 - 60) / 110) }).map((_, i) => `M${x - w / 2 + 4} ${y0 + 40 + i * 110} Q${x} ${y0 + 10 + i * 110} ${x + w / 2 - 6} ${y0 + 56 + i * 110}`).join(" ")} stroke={GOLD} strokeWidth={15} fill="none" strokeLinecap="round" />
    <path d={Array.from({ length: Math.ceil((y1 - y0 - 60) / 110) }).map((_, i) => `M${x - w / 2 + 8} ${y0 + 36 + i * 110} Q${x} ${y0 + 6 + i * 110} ${x + w / 2 - 10} ${y0 + 50 + i * 110}`).join(" ")} stroke="#FFF0B0" strokeWidth={4} strokeDasharray="5 9" fill="none" />
    <path d={`M${x - w / 2 - 12} ${y1} h${w + 24} v26 h${-w - 24}Z`} fill="#C8B48A" stroke={LINE} strokeWidth={5} /><path d={`M${x - w / 2 - 10} ${y0} h${w + 20} v22 h${-w - 20}Z`} fill={GOLD} stroke={LINE} strokeWidth={4} />
  </g>
);
/* tủ kính treo mái chèo: (x, y) = giữa chân tủ, cao ~600 */
const TuKinh: React.FC<{ x: number; y: number; s?: number; mo?: boolean; trong?: boolean }> = ({ x, y, s = 1, mo, trong }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-86} y={-96} width={172} height={96} fill="#5A2A18" stroke={LINE} strokeWidth={5} /><rect x={-70} y={-76} width={140} height={44} fill="#C89A3A" stroke="#6A4A14" strokeWidth={3} /><text x={0} y={-57} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill="#3A1C08">MÁI CHÈO</text><text x={0} y={-39} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill="#3A1C08">ĐÊM CỨU LŨ</text>
    <rect x={-80} y={-600} width={160} height={504} fill="#F4E2B0" stroke={GOLD_D} strokeWidth={9} />
    <path d="M-40 -590 L40 -590 L74 -104 L-74 -104Z" fill="#FFF6D4" opacity={0.75} /><rect x={-30} y={-600} width={60} height={14} fill="#FFFBE8" />
    {!trong && <g transform="translate(0 -216) scale(1.42)"><g transform="rotate(180) translate(0 -54)"><MaiCheo line={LINE} /></g></g>}
    {mo ? <path d="M80 -596 L176 -560 L176 -70 L80 -100Z" fill="#CFE6EE" opacity={0.5} stroke={GOLD_D} strokeWidth={8} /> : <g><rect x={-80} y={-600} width={160} height={504} fill="#CFE6EE" opacity={0.16} /><path d="M-58 -570 L-10 -570 L-66 -360Z M-58 -300 L-40 -300 L-66 -200Z" fill="#fff" opacity={0.45} /></g>}
    <path d="M-96 -600 h192 l-14 -34 h-164Z" fill={GOLD} stroke={LINE} strokeWidth={5} />
  </g>
);
const BanTho: React.FC<{ toi?: boolean }> = ({ toi }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {/* cửa võng, khám, ngai ba tầng */}
      <rect x={300} y={400} width={400} height={660} fill="#5E0E10" stroke={GOLD} strokeWidth={10} />
      <path d="M300 400 Q330 560 400 510 Q440 600 500 530 Q560 600 600 510 Q670 560 700 400Z" fill={GOLD} stroke={GOLD_D} strokeWidth={5} /><path d="M340 420 q30 70 70 40 M660 420 q-30 70 -70 40 M460 430 q40 70 80 0" stroke="#FFF2B8" strokeWidth={5} fill="none" />
      {[[500, 900, 1], [392, 960, 0.72], [608, 960, 0.72]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-70 0 L-62 -210 Q0 -300 62 -210 L70 0Z" fill="#C89028" stroke={LINE} strokeWidth={5} /><path d="M-46 -6 L-42 -186 Q0 -250 42 -186 L46 -6Z" fill="#8A1418" stroke="#FFE08A" strokeWidth={4} />
          <path d="M-20 -20 L-20 -150 Q0 -176 20 -150 L20 -20Z" fill="#F0CC60" stroke={LINE} strokeWidth={3} /><path d="M-8 -130 v90 M8 -130 v90" stroke="#8A1418" strokeWidth={4} strokeDasharray="10 7" />
        </g>
      ))}
      <path d="M268 1000 L732 1000 L760 1250 L240 1250Z" fill="#A81C18" stroke={LINE} strokeWidth={5} /><path d="M262 984 h476 v30 h-476Z" fill={GOLD} stroke={LINE} strokeWidth={4} />
      <path d="M300 1060 H700 M290 1200 H710" stroke={GOLD} strokeWidth={5} /><g fill="none" stroke={GOLD} strokeWidth={7}><path d="M360 1150 q40 -70 90 -20 q40 40 90 -10 q40 -40 90 20" /><circle cx={500} cy={1106} r={22} /></g>
      {/* lư hương, đèn, hoa, quả */}
      <g transform="translate(500 984)"><path d="M-40 -46 h80 q8 40 -24 46 h-32 q-32 -6 -24 -46Z" fill="#D8A63C" stroke={LINE} strokeWidth={4} />{[-12, 0, 12].map((x) => <g key={x}><path d={`M${x} -46 L${x * 1.5} -104`} stroke="#7A2A1A" strokeWidth={4} /><circle cx={x * 1.5} cy={-106} r={4} fill="#FF8A3A" /></g>)}<path d={`M0 -112 q${14 + Math.sin(f / 14) * 12} -50 -4 -90 q-16 -40 ${6 + Math.sin(f / 18) * 14} -90`} stroke="#EFE6DA" strokeWidth={8} fill="none" opacity={0.35} /></g>
      {[320, 680].map((x, i) => <g key={x} transform={`translate(${x} 984)`}><path d="M-14 0 h28 l-8 -50 h-12Z" fill={GOLD} stroke={LINE} strokeWidth={3} /><rect x={-7} y={-96} width={14} height={48} fill="#D8382A" /><path d={`M0 -${126 + Math.sin(f / 5 + i) * 4} q12 20 0 30 q-12 -10 0 -30Z`} fill="#FFD868" /></g>)}
      {[400, 600].map((x) => <g key={x} transform={`translate(${x} 984)`}>{[[-20, -16], [4, -16], [24, -16], [-8, -38], [14, -38]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={14} fill={["#E8862A", "#C8302A", "#E8A83A"][i % 3]} stroke={LINE} strokeWidth={2.5} />)}</g>)}
      {toi && <rect x={240} y={380} width={520} height={870} fill="#06121C" opacity={0.42} />}
    </g>
  );
};
/* bọt khí sủi từ (x, y) lên trần y1 */
const Bot: React.FC<{ x: number; y: number; y1: number; n?: number; s?: number }> = ({ x, y, y1, n = 16, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const t = ((f * (1.1 + (i % 4) * 0.2) + i * 23) % 100) / 100;
        const r = (6 + ((i * 7) % 12)) * s * (0.7 + t * 0.6);
        const yy = y + (y1 - y) * t;
        return <g key={i} transform={`translate(${x + Math.sin(t * 9 + i) * 26 * s + ((i * 31) % 50) - 25} ${yy})`} opacity={t > 0.94 ? (1 - t) * 16 : 0.95}><circle r={r} fill="#DDF2FA" opacity={0.35} /><circle r={r} fill="none" stroke="#F2FCFF" strokeWidth={3} /><circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.24} fill="#fff" /></g>;
      })}
      {Array.from({ length: 9 }).map((_, i) => <ellipse key={`t${i}`} cx={x - 80 + i * 20 + Math.sin(f / 12 + i) * 5} cy={y1 + 4 + (i % 2) * 8} rx={13 * s} ry={8 * s} fill="#DDF2FA" opacity={0.55} stroke="#fff" strokeWidth={2} />)}
    </g>
  );
};
/* ánh nước đan lưới trên tường, sàn (chỉ khi Ông tới) */
const AnhNuoc: React.FC<{ y0: number; y1: number; o?: number }> = ({ y0, y1, o = 0.3 }) => {
  const f = useCurrentFrame();
  return (
    <g fill="none" stroke="#D8F4FF" opacity={o} strokeLinecap="round" style={{ mixBlendMode: "screen" }}>
      {Array.from({ length: 22 }).map((_, i) => {
        const x = ((i * 173) % 1180) - 60 + Math.sin(f / 26 + i) * 22;
        const y = y0 + ((i * 131) % (y1 - y0));
        const k = Math.sin(f / 17 + i * 1.7) * 12;
        return <path key={i} d={`M${x} ${y} q40 ${-26 + k} 90 ${k * 0.4} q46 ${28 - k} 100 ${-k * 0.5} M${x + 90} ${y + k * 0.4} q-10 40 24 66`} strokeWidth={4 + (i % 3) * 1.5} />;
      })}
    </g>
  );
};
/* mặt nước vô hình: chỉ thấy gợn sáng chỗ thuyền rẽ */
const MatNuocVoHinh: React.FC<{ y: number; x: number; l: number }> = ({ y, x, l }) => {
  const f = useCurrentFrame();
  return (
    <g fill="none" stroke="#EAF8FF" strokeLinecap="round">
      {[0, 1, 2, 3].map((i) => { const t = ((f + i * 15) % 60) / 60; return <ellipse key={i} cx={x} cy={y + 6} rx={l * (1 + t * 0.6)} ry={26 + t * 34} strokeWidth={5 - t * 3} opacity={(1 - t) * 0.6} />; })}
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={`g${i}`} d={`M${((i * 211 + f * 0.8) % 1200) - 100} ${y + Math.sin(i * 2) * 10} q50 -9 110 0`} strokeWidth={4} opacity={0.4} />)}
    </g>
  );
};
const NGOI: [number, number, number, number][] = [ // look, x, y, size
  [0, 70, 1590, 380], [1, 190, 1580, 370], [5, 300, 1590, 380], [6, 790, 1590, 380], [1, 900, 1582, 370], [4, 1010, 1590, 380],
  [2, 40, 1720, 430], [8, 170, 1730, 380], [4, 296, 1724, 430], [5, 800, 1724, 430], [7, 922, 1734, 390], [0, 1044, 1720, 430],
  [1, 90, 1880, 490], [6, 250, 1884, 490], [5, 850, 1884, 490], [2, 1000, 1880, 490],
];
const DanNgoi: React.FC<{ back?: boolean; expr?: Expression; kin?: boolean }> = ({ back = true, expr = "neutral", kin }) => (
  <g>
    {(kin ? [...NGOI.slice(0, 6), [2, 420, 1600, 380], [7, 540, 1604, 350], [8, 660, 1600, 350], ...NGOI.slice(6, 12), [5, 424, 1736, 430], [6, 550, 1736, 430], [1, 676, 1736, 430], ...NGOI.slice(12), [4, 400, 1890, 490], [0, 550, 1894, 490], [5, 700, 1890, 490]] as [number, number, number, number][] : NGOI).map(([k, x, y, s], i) => (
      <g key={i}><ellipse cx={x} cy={y - 6} rx={s * 0.2} ry={s * 0.03} fill="#000" opacity={0.25} /><Nguoi look={L_DAN[k]} x={x} y={y} size={s} pose="sit" back={back} expr={expr} flip={!back && x > 540} seed={i * 3} /></g>
    ))}
  </g>
);
/* mặt sau điện: nhìn ngược từ ban thờ ra cửa lớn, đêm ngoài đồi; ảnh ông Quảng trao quà treo hai bên */
const CuaDien: React.FC<{ night: boolean }> = ({ night }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <clipPath id="hbCuaC"><path d="M330 1240 V560 Q540 440 750 560 V1240Z" /></clipPath>
      <g clipPath="url(#hbCuaC)">
        <rect x={320} y={430} width={440} height={820} fill={night ? "#101C38" : "#A8D4E8"} />
        {night && <g><circle cx={640} cy={620} r={44} fill="#F4EED2" /><circle cx={640} cy={620} r={96} fill="#DCE6FF" opacity={0.14} />{Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={340 + ((i * i * 37 + i * 53) % 400)} cy={520 + ((i * i * 71 + i * 29) % 260)} r={2 + (i % 3)} fill="#fff" opacity={0.35 + Math.abs(Math.sin(f / 18 + i)) * 0.5} />)}</g>}
        <path d="M320 900 Q450 840 560 880 Q680 830 760 876 V1250 H320Z" fill={night ? "#1A2C44" : "#88AA60"} /><path d="M320 1000 H760 V1250 H320Z" fill={night ? "#24384C" : "#A8B878"} />
        <path d="M490 1000 H590 L690 1250 H390Z" fill={night ? "#4A566C" : "#D8CCB0"} />{[1040, 1090, 1150].map((y) => <path key={y} d={`M${490 - (y - 1000) * 0.4} ${y} H${590 + (y - 1000) * 0.4}`} stroke={LINE} strokeWidth={3} opacity={0.5} />)}
        {[420, 660].map((x) => <g key={x}><path d={`M${x - 14} 1180 h28 l-5 -120 h-18Z`} fill={night ? "#5A6478" : "#B8B09A"} stroke={LINE} strokeWidth={4} /><rect x={x - 20} y={1014} width={40} height={46} fill={night ? "#FFD070" : "#E8E0C8"} stroke={LINE} strokeWidth={4} /><path d={`M${x - 30} 1016 L${x} 984 L${x + 30} 1016Z`} fill="#8A3A28" stroke={LINE} strokeWidth={4} />{night && <circle cx={x} cy={1036} r={66} fill="#FFD070" opacity={0.16} />}</g>)}
      </g>
      <path d="M330 1240 V560 Q540 440 750 560 V1240" fill="none" stroke="#8A1E16" strokeWidth={26} /><path d="M316 1240 V552 Q540 424 764 552 V1240" fill="none" stroke={GOLD} strokeWidth={7} />
      {/* cánh cửa gỗ chạm mở vào trong */}
      {[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 222} 0) scale(${k} 1)`}><path d="M0 566 L74 610 V1290 L0 1240Z" fill="#9A2A1E" stroke={LINE} strokeWidth={5} /><path d="M12 620 L62 648 V900 L12 880Z M12 930 L62 952 V1230 L12 1200Z" fill="none" stroke={GOLD} strokeWidth={5} /><path d="M12 700 L62 730 M12 790 L62 816 M37 634 V890" stroke={GOLD} strokeWidth={4} /></g>)}
      {/* hoành phi, ảnh trao quà */}
      <path d="M360 372 H720 L706 456 H374Z" fill="#6E1410" stroke={GOLD} strokeWidth={9} /><text x={540} y={434} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#FFE08A">TÂM THIỆN</text>
      {[[262, 640], [818, 640]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><rect x={-26} y={-80} width={52} height={150} fill={GOLD} stroke={LINE} strokeWidth={4} /></g>)}
    </g>
  );
};
export const DienMoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const tranhLu = has("tranhLu");
  const nuoc = has("chay") || has("ngap") || has("thuyen");
  const vk = Object.keys(VACH).find((k) => has(k));
  const cua = has("cua");
  const goc = has("goc");
  const night = dem || cua ? !has("ngay") : nuoc || ["v62", "dan", "danMat", "hau"].some(has);
  const troi = has("thuyen") ? interpolate(f, [0, 150], [-560, 500], { ...clamp, easing: (t) => 1 - (1 - t) ** 2.4 }) : 0;
  const lo = Math.sin(f / 22) * 16;
  return (
    <g transform={has("can") ? "translate(500 870) scale(1.7) translate(-486 -870)" : has("can2") ? "translate(400 870) scale(1.7) translate(-760 -870)" : undefined}>
      <defs>
        <linearGradient id="hbTuong" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FBF0D8" /><stop offset="100%" stopColor="#EFE2C6" /></linearGradient>
        <linearGradient id="hbSan" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#B8683E" /><stop offset="100%" stopColor="#7E3A22" /></linearGradient>
        <radialGradient id="hbSang" cx="50%" cy="30%" r="80%"><stop offset="0%" stopColor="#FFF3C8" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFE9A0" stopOpacity={0} /></radialGradient>
      </defs>
      {/* trần ô vàng son */}
      <path d={`M0 0 H1080 V${ben(330)} L960 330 H120 L0 ${ben(330)}Z`} fill="#8E1C18" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${120 + i * 105} 330 L${540 + (-420 + i * 105) * 2.7} ${870 - 540 * 2.7}`} stroke={GOLD} strokeWidth={9} />)}
      {[330, 262, 168, 34].map((y, i) => <path key={y} d={`M${540 - (420 * (870 - y)) / 540} ${y} H${540 + (420 * (870 - y)) / 540}`} stroke={GOLD} strokeWidth={8 + i * 3} />)}
      {/* tường */}
      <path d={`M0 ${ben(330)} L120 330 V1240 L0 ${ben(1240)}Z`} fill="#E0CFAC" stroke={LINE} strokeWidth={4} /><path d={`M1080 ${ben(330)} L960 330 V1240 L1080 ${ben(1240)}Z`} fill="#E0CFAC" stroke={LINE} strokeWidth={4} />
      <rect x={120} y={330} width={840} height={910} fill="url(#hbTuong)" stroke={LINE} strokeWidth={4} />
      <path d={`M0 ${ben(330)} L120 330 H960 L1080 ${ben(330)}`} stroke={GOLD} strokeWidth={18} fill="none" /><path d="M120 356 H960" stroke={GOLD_D} strokeWidth={4} strokeDasharray="18 10" />
      {cua && <CuaDien night={night} />}
      {/* cửa sổ đêm hai bên vách */}
      <path d={`M14 ${ben(560)} L92 590 V960 L14 ${ben(966) - 4}Z`} fill={night ? "#0E1C2C" : "#BFE0EC"} stroke="#7A2A18" strokeWidth={10} /><path d="M54 560 V985" stroke="#7A2A18" strokeWidth={6} />
      {tranhLu ? (
        <g>
          <rect x={250} y={392} width={580} height={124} fill="#1E5A8A" stroke={LINE} strokeWidth={6} /><text x={540} y={478} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill="#fff">NHÀ TRÁNH LŨ</text>
          {/* kệ chăn, can nước, phao */}
          {[0, 1].map((r) => <g key={r}><rect x={160} y={790 + r * 220} width={760} height={18} fill="#8A6A44" stroke={LINE} strokeWidth={4} />{Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${222 + i * 127} ${790 + r * 220})`}>{(i + r) % 3 === 0 ? [0, 1, 2, 3].map((k) => <path key={k} d={`M-50 ${-k * 30} h100 q10 -15 0 -30 h-100 q-10 15 0 30Z`} fill={["#C86A6A", "#6A8AC8", "#D8B24A", "#7AA86A"][(k + i) % 4]} stroke={LINE} strokeWidth={4} />) : (i + r) % 3 === 1 ? [-26, 28].map((x) => <g key={x}><rect x={x - 24} y={-86} width={48} height={86} rx={8} fill="#A8D4EA" stroke={LINE} strokeWidth={4} /><rect x={x - 9} y={-102} width={18} height={18} fill="#2A6AA8" stroke={LINE} strokeWidth={3} /></g>) : <g><circle cy={-52} r={48} fill="#F08030" stroke={LINE} strokeWidth={4} /><circle cy={-52} r={22} fill="#E8D8B8" stroke={LINE} strokeWidth={4} />{[0, 90, 180, 270].map((a) => <path key={a} d="M-9 -24 h18 v-24 h-18Z" fill="#fff" transform={`translate(0 -52) rotate(${a})`} />)}</g>}</g>)}<path d={`M164 ${808 + r * 220} v202 M916 ${808 + r * 220} v202`} stroke="#8A6A44" strokeWidth={14} /></g>)}
          <g transform="translate(540 640)"><path d="M-160 60 h320 v14 h-320Z" fill={GOLD} stroke={LINE} strokeWidth={4} /><path d="M-30 60 l-6 -44 h72 l-6 44Z" fill="#C89028" stroke={LINE} strokeWidth={4} /><path d="M0 16 v-50" stroke="#7A2A1A" strokeWidth={4} /><circle cy={-36} r={4} fill="#FF8A3A" /></g>
        </g>
      ) : !cua && <BanTho toi={dem} />}
      {(has("tu") || has("tuMo") || has("tuTrong")) && <TuKinh x={goc ? 846 : 800} y={goc ? 1420 : 1256} s={goc ? 1.5 : 0.92} mo={has("tuMo")} trong={has("tuMo") || has("tuTrong")} />}
      {/* đèn chùm, LED viền ban */}
      {!tranhLu && <g transform={`translate(540 0) rotate(${Math.sin(f / 50) * (nuoc ? 5 : 0.8)})`}><path d="M0 0 V196" stroke={GOLD} strokeWidth={7} /><path d="M-190 226 Q0 290 190 226 M-120 212 Q0 250 120 212" stroke={GOLD} strokeWidth={11} fill="none" />{[-190, -120, -60, 0, 60, 120, 190].map((x, i) => <g key={x}><path d={`M${x} ${226 + (1 - Math.abs(x) / 190) * 32} v-40`} stroke={GOLD} strokeWidth={5} /><ellipse cx={x} cy={178 + (1 - Math.abs(x) / 190) * 32} rx={13} ry={19} fill={dem ? "#5A5648" : "#FFF8DC"} /><path d={`M${x} ${236 + (1 - Math.abs(x) / 190) * 32} l7 16 l-7 20 l-7 -20Z`} fill="#CFEAF4" stroke="#8AB0C0" strokeWidth={2} opacity={0.6 + Math.sin(f / 9 + i) * 0.3} /></g>)}</g>}
      {!tranhLu && !dem && !cua && Array.from({ length: 26 }).map((_, i) => { const p = i < 10 ? [288, 400 + i * 62] : i < 16 ? [288 + (i - 9) * 70, 390] : [712, 400 + (i - 16) * 62]; return <circle key={i} cx={p[0]} cy={p[1]} r={8} fill={(i + Math.floor(f / 8)) % 3 ? "#FFE890" : "#FF5A4A"} />; })}
      {/* sàn gạch bóng, thảm, chiếu */}
      <path d={`M120 1240 H960 L1080 ${ben(1240)} V1920 H0 V${ben(1240)}Z`} fill="url(#hbSan)" stroke={LINE} strokeWidth={4} />
      {[1290, 1360, 1460, 1600, 1790].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#5E2816" strokeWidth={3} opacity={0.6} />)}
      {Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${540 + (i - 7) * 62} 1240 L${540 + (i - 7) * 176} 1920`} stroke="#5E2816" strokeWidth={3} opacity={0.6} />)}
      <path d="M420 1250 H600 L700 1920 H320Z" fill="#FFE9B0" opacity={0.12} />
      <path d="M330 1330 H750 L850 1560 H230Z" fill="#E8D49A" stroke={LINE} strokeWidth={4} /><path d="M352 1344 H728 L812 1544 H268Z" fill="none" stroke="#C8382A" strokeWidth={8} />
      <CotRong x={196} id="t" /><CotRong x={900} id="p" y1={1300} />
      {!dem && <rect width={W} height={H} fill="url(#hbSang)" opacity={night ? 0.5 : 1} />}
      {vk && !has("chay") && <VachNuoc y={VACH[vk]} />}
      {has("chay") && <VachChay />}
      {has("hau") && (
        <g>
          {!cua && <g><path d="M214 560 Q540 600 886 560 L886 664 Q540 706 214 664Z" fill="#D8261C" stroke={LINE} strokeWidth={5} /><text x={550} y={658} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#FFE892">LỄ TẠ ƠN</text></g>}
          {/* đèn quay hai bên */}
          {[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 470} 1440) scale(${k} 1)`}><path d="M0 0 L-40 120 M0 0 L40 120 M0 0 V-560" stroke="#26262C" strokeWidth={12} strokeLinecap="round" /><rect x={-64} y={-680} width={112} height={130} rx={8} fill="#26262C" stroke={LINE} strokeWidth={5} /><rect x={-78} y={-668} width={18} height={106} fill="#FFFBE4" /><path d="M-78 -668 L-420 -760 L-420 -360 L-78 -562Z" fill="#FFF8D0" opacity={0.17} /></g>)}
          {/* máy quay chân ba */}
          <g transform="translate(140 1640)"><path d="M0 -170 L-54 60 M0 -170 L54 60 M0 -170 V50" stroke="#1C1C22" strokeWidth={12} strokeLinecap="round" /><rect x={-58} y={-266} width={122} height={92} rx={10} fill="#2C2C34" stroke={LINE} strokeWidth={5} /><rect x={64} y={-248} width={48} height={56} rx={6} fill="#16161A" stroke={LINE} strokeWidth={4} /><circle cx={-34} cy={-246} r={8} fill="#FF3A2A" opacity={Math.floor(f / 15) % 2 ? 1 : 0.25} /></g>
        </g>
      )}
      {dem && <g><rect width={W} height={H} fill="#061426" opacity={0.56} /><path d="M14 560 L92 590 L420 1920 L0 1920Z" fill="#9CC4E8" opacity={0.12} /></g>}
      {has("ngap") && <g><rect width={W} height={H} fill="#0E5A78" opacity={0.16} /><AnhNuoc y0={360} y1={1500} o={0.28} /></g>}
      {has("thuyen") && (
        <g>
          <rect width={W} height={H} fill="#0C3E5C" opacity={0.36} /><AnhNuoc y0={340} y1={1560} o={0.34} />
          <ellipse cx={540} cy={1560} rx={460} ry={60} fill="#FFD870" opacity={0.28} />
        </g>
      )}
      {has("dung") ? (
        <g>{/* 62 gương mặt nhìn thẳng vào ông Quảng (máy ở chỗ ông đứng) */}
          <rect width={W} height={H} fill="#1A0E0A" opacity={0.28} />
          {Array.from({ length: 40 }).map((_, i) => { const r = Math.floor(i / 10); const c = i % 10; const s = 500 + r * 120; return <Nguoi key={i} look={L_DAN[(i * 5 + r) % 9]} x={-20 + c * 122 + (r % 2) * 56} y={1340 + r * 190 + ((i * 7) % 3) * 12} size={s} expr={i % 4 === 1 ? "determined" : i % 4 === 3 ? "sad" : "neutral"} flip={c > 4} seed={i} />; })}
        </g>
      ) : (has("dan") || has("danMat") || has("thuyen")) && <DanNgoi back={!has("danMat")} expr={has("buon") ? "sad" : "surprised"} kin={has("kin") || has("thuyen")} />}
      {has("ngap") && (
        <g>
          <g transform={`translate(540 ${1130 + lo}) rotate(${Math.sin(f / 30) * 7})`}>
            {/* tóc nổi dựng */}
            {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${-66 + i * 13} -470 q${Math.sin(f / 11 + i) * 20} -50 ${(i - 5) * 6 + Math.sin(f / 9 + i * 0.8) * 22} -${96 + (i % 3) * 20}`} stroke="#1E1A1C" strokeWidth={13} strokeLinecap="round" fill="none" />)}
            {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 52} 10) rotate(${k * 8 + Math.sin(f / 9 + k) * 16})`}><rect x={-22} y={0} width={44} height={120} rx={10} fill="#2A1A1E" stroke={LINE} strokeWidth={6} /><path d="M-26 112 h54 q22 8 18 30 h-72Z" fill="#1A1214" stroke={LINE} strokeWidth={6} /></g>)}
            <Nguoi look={L_QUANG} x={0} y={100} size={800} pose="flail" expr="surprised" seed={1} cat="hbLo" den={0.895} />
            <path d={`M-156 20 Q${-210 + Math.sin(f / 12) * 16} -10 ${-236 + Math.sin(f / 10) * 18} -66 Q-170 -70 -128 -120Z M156 20 Q${210 + Math.sin(f / 13) * 16} -10 ${236 + Math.sin(f / 11) * 18} -66 Q170 -70 128 -120Z`} fill="#7E1A26" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
          </g>
          <ellipse cx={540} cy={1500} rx={190} ry={26} fill="#000" opacity={0.28} />
          <Bot x={556} y={620 + lo} y1={212} n={20} />
          <DanNgoi back />
        </g>
      )}
      {has("thuyen") && (
        <g>
          <g transform={`translate(${troi} ${850 + Math.sin(f / 24) * 7}) rotate(${Math.sin(f / 32) * 1.2})`}>
            <ellipse cx={0} cy={-260} rx={520} ry={540} fill="#EAF6FF" opacity={0.12} />
            <OngHoangBo x={40} y={-28} s={0.56} cheoKhua id="dien" />
            <ThanThuyen l={400} day />
          </g>
          <MatNuocVoHinh y={858} x={troi} l={420} />
          <CaChepVang x={troi + 30} y={1190} s={0.8} id="dien" />
        </g>
      )}
    </g>
  );
};

/* ========== 5. SÁT TRẦN ========== góc máy từ dưới ngước lên. ong: Ông trên thuyền bên dưới · chia: chìa mái chèo */
export const SatTran: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const ong = has("ong") || has("chia");
  const qx = ong ? 330 : 520;
  const qs = ong ? 640 : 900;
  const qy = ong ? 900 : 1130;
  return (
    <g>
      <defs><radialGradient id="hbTran" cx="50%" cy="10%" r="95%"><stop offset="0%" stopColor="#C8402C" /><stop offset="100%" stopColor="#3A0A10" /></radialGradient></defs>
      <rect width={W} height={H} fill="#E4D2AE" /><rect y={300} width={W} height={1620} fill="#D8C49C" />
      {/* trần ô vuông chiếm nửa trên, dồn về điểm tụ phía dưới */}
      <path d="M0 0 H1080 V560 L860 360 H220 L0 560Z" fill="url(#hbTran)" stroke={GOLD} strokeWidth={14} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${220 + i * 107} 360 L${540 + (-320 + i * 107) * 2.1} 0`} stroke={GOLD} strokeWidth={14} />)}
      {[270, 150, 20].map((y, i) => <path key={y} d={`M${220 - (360 - y) * 1.1} ${y} H${860 + (360 - y) * 1.1}`} stroke={GOLD} strokeWidth={13 + i * 4} />)}
      {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${300 + (i % 4) * 160} ${i < 4 ? 314 : 208}) scale(${i < 4 ? 1 : 1.35} .6)`} fill="none" stroke="#FFE08A" strokeWidth={5}><circle r={22} /><path d="M-13 0 q13 -20 26 0 q-13 20 -26 0" /></g>)}
      <path d="M220 360 H860 V1920 H220Z" fill="#F0E2C2" /><path d="M220 360 L0 560 V1920 H220Z M860 360 L1080 560 V1920 H860Z" fill="#D2BE94" stroke={LINE} strokeWidth={4} />
      <path d="M0 574 L220 376 H860 L1080 574" stroke={GOLD} strokeWidth={20} fill="none" />
      <rect width={W} height={H} fill="#0A4A68" opacity={ong ? 0.34 : 0.26} />
      <AnhNuoc y0={40} y1={1500} o={0.38} />
      {/* vạch nước đã lên sát trần */}
      <path d={`M0 ${640 + Math.sin(f / 14) * 6} L220 ${424 + Math.sin(f / 11) * 5} H860 L1080 ${640 + Math.sin(f / 13) * 6}`} stroke="#6A4320" strokeWidth={12} fill="none" /><path d="M0 654 L220 438 H860 L1080 654" stroke="#C8A070" strokeWidth={12} fill="none" opacity={0.5} />
      <g opacity={0.5} transform="translate(250 760) scale(.58)"><BanTho /></g>
      {/* ông Quảng ôm cột, mặt áp trần */}
      <g transform={`translate(0 ${Math.sin(f / 10) * 5})`}>
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${qx - qs * 0.075 + i * qs * 0.019} ${qy - qs * 0.9} q${Math.sin(f / 10 + i) * 14} -30 ${(i - 4) * 6 + Math.sin(f / 8 + i) * 12} -${qs * 0.08}`} stroke="#1E1A1C" strokeWidth={qs * 0.016} strokeLinecap="round" fill="none" />)}
        <Nguoi look={L_QUANG} x={qx} y={qy} size={qs} pose="idle" expr="surprised" seed={2} cat={`hbOm${ong ? "o" : "x"}`} tu={0.315} />
      </g>
      <CotRong x={qx + qs * 0.15} y0={330} y1={1960} w={ong ? 92 : 126} id={ong ? "o" : "x"} />
      <g transform={`translate(0 ${Math.sin(f / 10) * 5})`}>
        {[[0.6, 0.55], [0.47, 0.43]].map(([a, b], i) => { const x0 = qx + qs * 0.02; const x1 = qx + qs * 0.235; return <g key={i}><path d={`M${x0} ${qy - qs * a} Q${qx + qs * 0.14} ${qy - qs * (b - 0.02)} ${x1} ${qy - qs * b}`} stroke={LINE} strokeWidth={qs * 0.078} fill="none" strokeLinecap="round" /><path d={`M${x0} ${qy - qs * a} Q${qx + qs * 0.14} ${qy - qs * (b - 0.02)} ${x1} ${qy - qs * b}`} stroke="#7E1A26" strokeWidth={qs * 0.063} fill="none" strokeLinecap="round" /><path d={`M${x1 - qs * 0.03} ${qy - qs * (b - 0.033)} L${x1 - qs * 0.026} ${qy - qs * (b + 0.034)}`} stroke={GOLD} strokeWidth={qs * 0.02} /><circle cx={x1 + qs * 0.018} cy={qy - qs * b} r={qs * 0.034} fill="#DDAE88" stroke={LINE} strokeWidth={qs * 0.008} /></g>; })}
        <Nguoi look={L_QUANG} x={qx + qs * 0.03} y={qy} size={qs} pose="idle" expr="surprised" seed={2} cat={`hbDau${ong ? "o" : "x"}`} den={0.328} />
      </g>
      <Bot x={qx + qs * 0.07} y={qy - qs * 0.7} y1={ong ? 250 : 190} n={18} s={ong ? 0.8 : 1.1} />
      {ong ? (
        <g>
          <g transform={`translate(700 ${1560 + Math.sin(f / 24) * 7}) rotate(${Math.sin(f / 30) * 1.2})`}>
            <OngHoangBo x={30} y={-34} s={0.62} flip chia={has("chia")} id="tran" /><ThanThuyen l={400} day />
          </g>
          <MatNuocVoHinh y={1572} x={700} l={430} />
        </g>
      ) : (
        <g>{/* dân ngồi khô dưới sâu, ngửa nhìn */}
          <path d="M0 1700 H1080 V1920 H0Z" fill="#7E3A22" opacity={0.9} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <Nguoi key={i} look={L_DAN[(i * 4) % 9]} x={40 + i * 112} y={1900 + (i % 2) * 14} size={330} pose="sit" back seed={i} />)}
        </g>
      )}
    </g>
  );
};

/* ========== 6. ĐIỆN BA TẦNG TRÊN ĐỒI ========== dem: ông Quảng trùm chăn ngồi trên nóc */
const TangDien: React.FC<{ y: number; w: number; h: number; den: boolean }> = ({ y, w, h, den }) => (
  <g transform={`translate(540 ${y})`}>
    <rect x={-w * 0.4} y={-h} width={w * 0.8} height={h} fill="#E8C88A" stroke={LINE} strokeWidth={5} />
    {[-0.33, -0.11, 0.11, 0.33].map((k) => <rect key={k} x={w * k - 11} y={-h} width={22} height={h} fill="#B82A1E" stroke={LINE} strokeWidth={4} />)}
    {[-0.22, 0, 0.22].map((k) => <path key={k} d={`M${w * k - w * 0.06} 0 V${-h * 0.62} Q${w * k} ${-h * 0.86} ${w * k + w * 0.06} ${-h * 0.62} V0Z`} fill={den ? "#FFD978" : "#6A2418"} stroke={LINE} strokeWidth={4} />)}
    <path d={`M${-w * 0.6} ${-h + 4} Q${-w * 0.52} ${-h - 16} ${-w * 0.62} ${-h - 62} Q${-w * 0.44} ${-h - 34} ${-w * 0.3} ${-h - 104} H${w * 0.3} Q${w * 0.44} ${-h - 34} ${w * 0.62} ${-h - 62} Q${w * 0.52} ${-h - 16} ${w * 0.6} ${-h + 4}Z`} fill="#B8442C" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${-w * 0.28 + i * w * 0.04} ${-h - 98} L${-w * 0.52 + i * w * 0.0743} ${-h}`} stroke="#7A2A1A" strokeWidth={4} />)}
    <path d={`M${-w * 0.6} ${-h + 2} H${w * 0.6}`} stroke={GOLD} strokeWidth={11} />
  </g>
);
export const DienDoi: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const dem = has("dem");
  const i0 = dem ? "d" : "n";
  return (
    <g>
      <defs><linearGradient id={`hbDoi-${i0}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dem ? "#0A1430" : "#4E9AD0"} /><stop offset="100%" stopColor={dem ? "#3A4A78" : "#DCEFF2"} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#hbDoi-${i0})`} />
      {dem ? <g><circle cx={860} cy={270} r={74} fill="#F6EFD2" /><circle cx={860} cy={270} r={170} fill="#DCE6FF" opacity={0.14} />{Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 131) % 900} r={2 + (i % 3)} fill="#fff" opacity={0.35 + Math.abs(Math.sin(f / 20 + i)) * 0.5} />)}</g>
        : <g><circle cx={850} cy={230} r={84} fill="#FFF4C0" /><circle cx={850} cy={230} r={190} fill="#FFF0B0" opacity={0.35} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 -130 L10 -220 L-10 -220Z" fill="#FFF4C0" opacity={0.5} transform={`translate(850 230) rotate(${i * 30 + f * 0.2})`} />)}{[0, 1].map((i) => <path key={i} d={`M${60 + i * 300 + Math.sin(f / 80) * 16} ${300 + i * 130} q40 -60 100 -30 q60 -40 100 20 q60 0 50 40 l-270 0 q-20 -10 20 -30Z`} fill="#fff" opacity={0.8} />)}</g>}
      {/* đồng thấp dưới xa: làng còn lấm, vạch lũ */}
      <path d="M0 1080 Q540 1040 1080 1086 V1300 H0Z" fill={dem ? "#1E3040" : "#A8B070"} />
      {[60, 170, 930, 1030].map((x, i) => <g key={x} transform={`translate(${x} ${1150 + (i % 2) * 30}) scale(.5)`}><rect x={-60} y={-60} width={120} height={60} fill={dem ? "#2A3444" : "#C8A884"} stroke={LINE} strokeWidth={5} /><path d="M-80 -56 L-50 -110 H50 L80 -56Z" fill={dem ? "#2A2430" : "#8A5040"} stroke={LINE} strokeWidth={5} /><rect x={-60} y={-24} width={120} height={24} fill="#7A5A38" opacity={0.8} /></g>)}
      <path d="M-60 1560 Q180 1180 540 1160 Q900 1180 1140 1540 V1920 H-60Z" fill={dem ? "#22384A" : "#7AA04A"} stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 36 }).map((_, i) => <path key={i} d={`M${20 + ((i * 173) % 1040)} ${1440 + ((i * 97) % 420)} q4 -22 12 -34 M${26 + ((i * 173) % 1040)} ${1440 + ((i * 97) % 420)} q-6 -18 -12 -26`} stroke={dem ? "#16283A" : "#4E7A2E"} strokeWidth={5} fill="none" strokeLinecap="round" />)}
      {/* bậc lên */}
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${470 - i * 17} ${1190 + i * 58} H${610 + i * 17} L${616 + i * 17} ${1248 + i * 58} H${464 - i * 17}Z`} fill={dem ? (i % 2 ? "#5A6478" : "#4A5468") : i % 2 ? "#E6DCC4" : "#CFC2A4"} stroke={LINE} strokeWidth={4} />)}
      <rect x={250} y={1140} width={580} height={54} fill={dem ? "#6A7084" : "#D8CCB0"} stroke={LINE} strokeWidth={5} />
      <g style={dem ? { filter: "brightness(0.62) saturate(0.8) hue-rotate(-12deg)" } : undefined}>
        <TangDien y={1142} w={620} h={170} den={dem} /><TangDien y={870} w={480} h={140} den={dem} /><TangDien y={630} w={350} h={112} den={dem} />
        <path d="M440 412 Q490 396 500 372 Q520 400 540 392 Q560 400 580 372 Q590 396 640 412Z" fill={GOLD} stroke={LINE} strokeWidth={5} />
        {[-190, 190].map((x) => <g key={x} transform={`translate(${540 + x} 1142)`}><path d="M-34 0 v-46 q4 -30 34 -30 q30 0 34 30 v46Z" fill="#E8E2D2" stroke={LINE} strokeWidth={5} /><circle cx={-8} cy={-52} r={4} fill={LINE} /><circle cx={10} cy={-52} r={4} fill={LINE} /></g>)}
      </g>
      {!dem && <g><path d={`M232 1120 V760 q${50 + Math.sin(f / 10) * 10} 20 110 ${Math.sin(f / 9) * 14} v90 q-60 20 -110 -4`} fill="#E8B83A" stroke={LINE} strokeWidth={5} /><path d={`M848 1120 V760 q${50 + Math.sin(f / 10 + 1) * 10} 20 110 ${Math.sin(f / 9 + 1) * 14} v90 q-60 20 -110 -4`} fill="#C8302A" stroke={LINE} strokeWidth={5} /></g>}
      {dem && (
        <g transform={`translate(540 ${404 + Math.sin(f / 30) * 1.5})`}>{/* trùm chăn bông ngồi co trên nóc, chỉ hở mặt */}
          <path d="M-112 14 Q-124 -110 -56 -182 Q0 -226 56 -182 Q124 -110 112 14 Q0 40 -112 14Z" fill="#B8566A" stroke={LINE} strokeWidth={6} />
          {[[-60, -60], [40, -90], [-10, -20], [70, -20], [-40, -130]].map(([x, y], i) => <g key={i} fill="#F4D8A8">{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x + Math.cos(a / 57.3) * 11} cy={y + Math.sin(a / 57.3) * 11} r={7} />)}<circle cx={x} cy={y} r={5} fill={GOLD} /></g>)}
          <ellipse cx={0} cy={-128} rx={44} ry={46} fill="#DDAE88" stroke={LINE} strokeWidth={5} />
          <circle cx={-16} cy={-132} r={11} fill="#fff" /><circle cx={18} cy={-132} r={11} fill="#fff" /><circle cx={-16 + Math.sin(f / 18) * 4} cy={-128} r={5} fill="#1A1012" /><circle cx={18 + Math.sin(f / 18) * 4} cy={-128} r={5} fill="#1A1012" /><path d="M-30 -152 L-8 -158 M32 -152 L10 -158 M-12 -100 q12 -10 26 0" stroke="#1A1012" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M-20 -6 q20 -26 44 0" stroke="#8A3A4A" strokeWidth={5} fill="none" />
        </g>
      )}
    </g>
  );
};

/* ========== 7. CÁNH ĐỒNG KHÔ, CÁ CHÉP CHỞ BÓNG ÁO TRẮNG ========== */
export const DongKho: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 220], [250, 660], clamp);
  return (
    <g>
      <defs><linearGradient id="hbDK" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0C1638" /><stop offset="100%" stopColor="#5A6A98" /></linearGradient><linearGradient id="hbDD" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4A5068" /><stop offset="100%" stopColor="#1E2030" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#hbDK)" />
      {Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 131) % 860} r={2 + (i % 3)} fill="#fff" opacity={0.3 + Math.abs(Math.sin(f / 20 + i)) * 0.5} />)}
      <circle cx={250} cy={360} r={110} fill="#F8F2DA" /><circle cx={250} cy={360} r={250} fill="#DCE6FF" opacity={0.15} />
      <path d="M0 960 Q260 890 520 950 Q800 880 1080 940 V1040 H0Z" fill="#1E2848" />
      <g transform="translate(900 944) scale(.2)" style={{ filter: "brightness(.5)" }}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-i * 190}) scale(${1 - i * 0.2})`}><rect x={-180} y={-120} width={360} height={120} fill="#E8C88A" /><path d="M-290 -110 Q-200 -140 -150 -200 H150 Q200 -140 290 -110Z" fill="#B8442C" /></g>)}</g>
      <rect y={1000} width={W} height={920} fill="url(#hbDD)" />
      {/* luống rạ khô, đất nẻ */}
      {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 15 }).map((__, c) => { const k = 0.35 + r * 0.16; const yy = 1030 + r * r * 5.6 + r * 14; const xx = 540 + (c - 7) * 150 * k + (r % 2) * 40 * k; return xx > -40 && xx < 1120 ? <path key={`${r}${c}`} d={`M${xx} ${yy} l${-9 * k} ${-40 * k} M${xx} ${yy} l${2 * k} ${-48 * k} M${xx} ${yy} l${12 * k} ${-36 * k}`} stroke="#B8A878" strokeWidth={5 * k} strokeLinecap="round" opacity={0.75} /> : null; }))}
      <path d="M80 1500 l90 40 l-30 80 l110 60 M700 1600 l80 -40 l90 60 l100 -20 M400 1800 l70 -50 l120 40" stroke="#12141F" strokeWidth={6} fill="none" />
      {/* vệt sáng như sóng để lại phía sau */}
      {Array.from({ length: 9 }).map((_, i) => { const t = i / 9; return <path key={i} d={`M${x - 120 - i * 92} ${1330 + Math.sin(f / 10 + i) * 8} q-30 -40 -70 0 q-30 34 -66 0`} stroke="#EAF6FF" strokeWidth={12 - i} fill="none" opacity={(1 - t) * 0.7} strokeLinecap="round" />; })}
      <ellipse cx={x} cy={1380} rx={480} ry={46} fill="#FFE090" opacity={0.28} />
      <OngHoangBo x={x - 10} y={1216} s={0.56} id="dong" tran />
      <CaChepVang x={x} y={1262} s={0.86} id="dong" />
      <path d={`M${x - 480} 1390 Q${x} ${1430 + Math.sin(f / 9) * 8} ${x + 470} 1384`} stroke="#FFF6D0" strokeWidth={8} fill="none" opacity={0.75} />
    </g>
  );
};

/* ========== 8. MIẾU NHỎ ĐẦU ĐÊ ========== do: sau lũ, tốc mái, ông Quảng gỡ mái chèo giấu vào áo mưa · lai: mái chèo về chỗ, nải chuối xanh */
export const MieuDe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const lai = has("lai");
  const go = interpolate(f, [10, 70], [0, 1], clamp);
  return (
    <g>
      <defs><linearGradient id={`hbM-${lai ? "l" : "d"}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={lai ? "#7A8EC0" : "#6E7A84"} /><stop offset="100%" stopColor={lai ? "#FFD9A0" : "#C8CCC4"} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#hbM-${lai ? "l" : "d"})`} />
      <path d="M0 880 Q540 850 1080 884 V1000 H0Z" fill={lai ? "#8AA890" : "#8E8A7A"} /><rect y={930} width={W} height={300} fill={lai ? "#C8B48A" : "#9A8F7C"} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 240 - 40 + Math.sin(f / 40 + i) * 16} ${980 + i * 26} q60 -9 130 0`} stroke="#F4ECD8" strokeWidth={5} fill="none" opacity={0.5} />)}
      <path d="M0 1200 Q540 1150 1080 1196 V1920 H0Z" fill={lai ? "#7E9A52" : "#7A7248"} stroke={LINE} strokeWidth={5} />
      <path d="M380 1400 H700 L860 1920 H220Z" fill="#C0A884" stroke={LINE} strokeWidth={4} />
      {!lai && [[120, 1500], [900, 1420], [980, 1700], [160, 1780]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y}) rotate(${x})`}><path d="M-60 0 q60 -24 120 0 M-40 8 l70 14" stroke="#5A4632" strokeWidth={12} strokeLinecap="round" fill="none" /></g>)}
      {/* miếu */}
      <g transform="translate(540 1400)">
        <rect x={-330} y={-40} width={660} height={60} fill="#B0A488" stroke={LINE} strokeWidth={6} /><rect x={-290} y={-500} width={580} height={460} fill={lai ? "#E8D2A0" : "#D0BE98"} stroke={LINE} strokeWidth={6} />
        {!lai && <path d="M-290 -220 H290 V-40 H-290Z" fill="#8A6238" opacity={0.45} />}
        <path d="M-200 -40 V-380 Q0 -470 200 -380 V-40Z" fill="#4A1C16" stroke={LINE} strokeWidth={6} />
        <text x={0} y={-450} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#8A1C14">MIẾU ÔNG HOÀNG BƠ</text>
        {/* ban, bát hương */}
        <path d="M-170 -150 H170 V-40 H-170Z" fill="#9A2A1E" stroke={LINE} strokeWidth={5} /><rect x={-182} y={-168} width={364} height={22} fill={GOLD} stroke={LINE} strokeWidth={4} />
        <path d="M-34 -206 h68 q6 34 -20 38 h-28 q-26 -4 -20 -38Z" fill="#E0E6E8" stroke="#2E5A8A" strokeWidth={5} />
        {lai && <g>{[-10, 0, 10].map((x) => <g key={x}><path d={`M${x} -206 L${x * 1.4} -262`} stroke="#7A2A1A" strokeWidth={4} /><circle cx={x * 1.4} cy={-264} r={4} fill="#FF8A3A" /></g>)}<path d={`M0 -270 q${12 + Math.sin(f / 14) * 10} -30 0 -60`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.4} />
          <g transform="translate(104 -172)">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d="M0 -8 Q-4 -56 -34 -66 Q-28 -30 -14 -4Z" fill="#7AA83A" stroke={LINE} strokeWidth={4} transform={`rotate(${-34 + i * 24})`} />)}<circle cy={-6} r={10} fill="#5A6A2A" /></g></g>}
        {/* giá gác chèo */}
        <path d="M-150 -300 v26 M150 -300 v26" stroke="#6A4A2A" strokeWidth={12} />
        {lai && <g transform="translate(-62 -300) rotate(-90) scale(1.16)"><MaiCheo line={LINE} /></g>}
        {/* mái: tốc nửa bên phải khi "do" */}
        <path d={lai ? "M-400 -490 Q-350 -520 -400 -580 Q-280 -560 -220 -650 H220 Q280 -560 400 -580 Q350 -520 400 -490Z" : "M-400 -490 Q-350 -520 -400 -580 Q-280 -560 -220 -650 H30 L60 -610 L20 -570 L70 -530 L40 -490Z"} fill="#9A4A34" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
        {Array.from({ length: lai ? 16 : 10 }).map((_, i) => <path key={i} d={`M${-208 + i * 27.6} -642 L${-350 + i * 46} -496`} stroke="#6A2E20" strokeWidth={4} />)}
        {!lai && <g stroke="#6A4A2E" strokeWidth={14} strokeLinecap="round"><path d="M60 -620 L390 -500 M40 -560 L350 -480 M150 -590 L130 -490 M260 -550 L240 -490" /></g>}
      </g>
      {!lai && (
        <g>
          {[[820, 1440], [900, 1490], [780, 1520]].map(([x, y], i) => <path key={i} d={`M${x - 40} ${y} q40 18 80 0 l-6 -26 q-34 14 -68 0Z`} fill="#9A4A34" stroke={LINE} strokeWidth={4} transform={`rotate(${i * 24 - 20} ${x} ${y})`} />)}
          {/* ông Quảng áo mưa, ngoái nhìn, rút mái chèo vào trong vạt */}
          <Nguoi look={{ ...L_QUANG, shirt: "#4A8AA8", robe: "#4A8AA8", trim: "#CDE6EE", belt: undefined, prop: "cheoDung" }} x={600} y={1700 - go * 10} size={800} pose="hold" expr="surprised" flip={Math.floor(f / 40) % 2 === 0} />
        </g>
      )}
    </g>
  );
};

/* ========== 9. TẤM BẠT XANH TRÊN NỀN NHÀ ĐỔ ========== moi: nhà lợp ngói mới, tường quét vôi (ngồi hiên y≈1640) */
export const NenBat: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const moi = has("moi");
  const g = Math.sin(f / 16) * 12;
  return (
    <g>
      <defs><linearGradient id={`hbB-${moi ? "m" : "b"}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={moi ? "#7EBCE0" : "#8C969E"} /><stop offset="100%" stopColor={moi ? "#F6EED2" : "#D4D2C6"} /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#hbB-${moi ? "m" : "b"})`} />
      <path d="M0 900 Q300 850 560 890 Q860 840 1080 892 V1200 H0Z" fill={moi ? "#8AB05A" : "#8A8E6A"} />
      <Cau x={930} y={1140} h={640} s={1.1} c={moi ? "#3E8A4A" : "#5A6A3E"} />
      <path d="M0 1130 H1080 V1920 H0Z" fill={moi ? "#C8A878" : "#8E7654"} stroke={LINE} strokeWidth={4} />
      {moi ? (
        <g>
          <rect x={110} y={700} width={860} height={560} fill="#F4ECD4" stroke={LINE} strokeWidth={6} /><rect x={110} y={1160} width={860} height={100} fill="#6A9AA8" stroke={LINE} strokeWidth={5} />
          <path d="M30 720 L190 420 H890 L1050 720Z" fill="#D0563A" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M${176 - r * 26} ${474 + r * 46} ${Array.from({ length: 17 }).map(() => `q${(364 + r * 26) / 17} 24 ${(728 + r * 52) / 17} 0`).join(" ")}`} stroke="#9A3420" strokeWidth={5} fill="none" />)}
          <path d="M176 424 H904 V392 H176Z" fill="#E06A4A" stroke={LINE} strokeWidth={6} />
          <path d="M420 1260 V860 H660 V1260Z" fill="#5A3A22" stroke={LINE} strokeWidth={6} /><path d="M540 860 V1260" stroke={LINE} strokeWidth={5} /><path d="M420 860 L360 880 V1276 L420 1260Z M660 860 L720 880 V1276 L660 1260Z" fill="#3E7A8A" stroke={LINE} strokeWidth={5} />
          {[200, 800].map((x) => <g key={x}><rect x={x - 6} y={880} width={120} height={160} fill="#3A2A20" stroke="#3E7A8A" strokeWidth={12} /><path d={`M${x + 54} 880 v160 M${x - 6} 960 h120`} stroke="#3E7A8A" strokeWidth={7} /></g>)}
          <path d="M60 1260 H1020 L1060 1330 H20Z" fill="#D8C8A8" stroke={LINE} strokeWidth={5} />
          {/* vạch lũ cũ còn mờ trên cây, chồng ngói thừa */}
          <g transform="translate(960 1430)">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-70 ${-i * 22} q70 24 140 0 v-16 q-70 24 -140 0Z`} fill="#D0563A" stroke={LINE} strokeWidth={4} />)}</g>
        </g>
      ) : (
        <g>
          {/* tường gãy, gạch vụn, khung cửa trơ */}
          <path d="M60 1180 V800 L130 760 L170 830 L230 790 L250 900 L310 930 V1180Z" fill="#D0BFA0" stroke={LINE} strokeWidth={6} /><path d="M60 1180 V980 H310 V1180Z" fill="#8A6238" opacity={0.5} /><path d="M120 1180 V900 H210 V1180" fill="none" stroke="#6A4A2E" strokeWidth={14} />
          {Array.from({ length: 26 }).map((_, i) => <rect key={i} x={40 + ((i * 89) % 380)} y={1150 + ((i * 41) % 90)} width={46} height={22} fill={["#B85A3E", "#9A4A34", "#C8785A"][i % 3]} stroke={LINE} strokeWidth={3.5} transform={`rotate(${(i * 37) % 60 - 30} ${60 + ((i * 89) % 380)} ${1160 + ((i * 41) % 90)})`} />)}
          {/* bạt căng trên cọc tre */}
          {[180, 900].map((x) => <path key={x} d={`M${x} 1400 V${x < 500 ? 900 : 820}`} stroke="#B8A050" strokeWidth={20} strokeLinecap="round" />)}<path d="M540 1330 V690" stroke="#A08C44" strokeWidth={18} />
          <path d={`M70 ${960 + g * 0.4} Q300 ${800 + g} 540 690 Q780 ${740 - g} 1020 ${860 + g * 0.5} L980 ${980 + g} Q760 ${850 - g} 540 830 Q320 ${900 + g} 110 ${1070 - g * 0.4}Z`} fill="#2E7AC0" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M110 ${1000 + g * 0.4} Q330 ${850 + g} 540 750 M540 750 Q780 ${800 - g} 1000 ${920 + g}`} stroke="#7AB4E4" strokeWidth={6} fill="none" /><path d={`M70 ${960 + g * 0.4} L20 1280 M1020 ${860 + g * 0.5} L1070 1240`} stroke="#E8E0C8" strokeWidth={5} />
          <path d="M150 1400 H930 L1000 1640 H80Z" fill="#E0CE98" stroke={LINE} strokeWidth={5} /><path d="M190 1420 H890 L945 1616 H135Z" fill="none" stroke="#B89A58" strokeWidth={6} />
          {/* thùng mì, nồi, bếp gạch */}
          <g transform="translate(840 1560)"><rect x={-100} y={-140} width={200} height={140} fill="#D89A50" stroke={LINE} strokeWidth={5} /><rect x={-100} y={-104} width={200} height={50} fill="#C8261E" /><text x={0} y={-68} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#FFE9A0">MÌ TÔM</text><rect x={-84} y={-44} width={168} height={34} fill="#F4F0E4" /><text x={0} y={-19} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={18} fill="#B82018">HẠN: CÒN 9 NGÀY</text></g>
          <g transform="translate(210 1800)"><path d="M-70 0 v-34 h40 v34Z M30 0 v-34 h40 v34Z" fill="#B85A3E" stroke={LINE} strokeWidth={4} /><path d="M-60 -36 h120 q10 -60 -20 -66 h-80 q-30 6 -20 66Z" fill="#6A6A70" stroke={LINE} strokeWidth={5} /><path d={`M0 -110 q${10 + g} -30 0 -60`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} /></g>
        </g>
      )}
    </g>
  );
};

/* ========== 10. NGÕ XÓM SAU LŨ ========== tường gạch còn vạch nước, cổng sắt, dây phơi (đứng y≈1720) */
export const NgoXom: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="hbNgo" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9AC4DA" /><stop offset="100%" stopColor="#F6E4C0" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#hbNgo)" />
      <Cau x={600} y={1060} h={460} s={0.9} c="#3E7A4A" /><Mai x={540} y={1010} s={0.6} />
      <path d="M470 1060 H640 L1080 1920 H0Z" fill="#C0B49A" stroke={LINE} strokeWidth={4} />{[1140, 1260, 1430, 1660].map((y) => <path key={y} d={`M${470 - (y - 1060) * 0.55} ${y} H${640 + (y - 1060) * 0.51}`} stroke="#9A8E76" strokeWidth={4} />)}
      {/* tường trái, phải hun hút */}
      <path d="M0 560 L470 880 V1060 L0 1890Z" fill="#E2C8A0" stroke={LINE} strokeWidth={5} /><path d="M1080 500 L640 870 V1060 L1080 1880Z" fill="#CFAE88" stroke={LINE} strokeWidth={5} />
      <path d="M0 1190 L470 960 V1060 L0 1890Z" fill="#8A6238" opacity={0.36} /><path d="M1080 1150 L640 958 V1060 L1080 1880Z" fill="#8A6238" opacity={0.36} />
      <path d="M0 1190 L470 960 M1080 1150 L640 958" stroke="#6A4320" strokeWidth={9} />
      <path d="M0 540 L470 866 M1080 480 L640 856" stroke="#B85A3E" strokeWidth={26} />
      {/* cổng sắt xanh mở */}
      <path d="M830 792 L990 716 V1650 L830 1400Z" fill="#3A2A22" stroke={LINE} strokeWidth={6} /><path d="M990 716 L1062 760 V1700 L990 1650Z" fill="#2E7A8A" stroke={LINE} strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M${1004 + i * 18} ${740 + i * 10} V${1650 + i * 12}`} stroke="#8ACAD4" strokeWidth={5} />)}
      <path d="M130 870 L290 960 V1280 L130 1500Z" fill="#4A3A30" stroke="#2E7A8A" strokeWidth={14} />
      {/* dây phơi quần áo */}
      <path d="M180 690 Q540 860 900 660" stroke="#4A4A4A" strokeWidth={5} fill="none" />
      {[[330, 748, "#C86A6A"], [460, 772, "#F2E6C8"], [600, 768, "#6A8AC8"], [730, 738, "#E8C25A"]].map(([x, y, c], i) => <path key={i} d={`M${x} ${y} h92 l${6 + Math.sin(f / 13 + i) * 8} 120 h-96Z`} fill={c as string} stroke={LINE} strokeWidth={4} />)}
      <path d="M560 1100 L700 1920 H420Z" fill="#fff" opacity={0.12} />
    </g>
  );
};

/* ==================== CẬN CẢNH (closeup, khóa hb…) ==================== */
const Nen: React.FC<{ id: string; c0: string; c1: string }> = ({ id, c0, c1 }) => (
  <g><defs><radialGradient id={id} cx="50%" cy="40%" r="80%"><stop offset="0%" stopColor={c0} /><stop offset="100%" stopColor={c1} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>
);
/* lá chèo lớn: gốc (0,0) = giữa cổ chèo, lá xuống dưới ~900; chỗ mẻ ở mép phải (170, 560) */
const LaCheo: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-42 -900 H42 L50 60 H-50Z" fill="#8E5E34" stroke={LINE} strokeWidth={8} /><path d="M-16 -900 L-20 40 M14 -900 L20 40" stroke="#5E3A1C" strokeWidth={5} opacity={0.7} />
    <path d="M-50 20 Q-196 130 -190 420 L-172 800 Q-120 930 0 940 Q120 930 170 800 L180 640 Q96 640 92 560 Q96 474 186 470 L184 400 Q186 130 50 20Z" fill="#A87746" stroke={LINE} strokeWidth={9} />
    <path d="M184 636 Q104 634 100 560 Q104 482 188 476" stroke="#E8C48A" strokeWidth={10} fill="none" />
    <path d="M0 60 V900 M-60 110 Q-96 400 -70 860 M-120 200 Q-146 480 -118 800 M62 110 Q90 240 84 420 M64 700 Q70 800 50 880 M120 200 Q136 300 132 420" stroke="#6E4726" strokeWidth={7} fill="none" opacity={0.65} />
    <ellipse cx={-30} cy={340} rx={17} ry={30} fill="none" stroke="#6E4726" strokeWidth={6} opacity={0.65} />
    {[-70, -34, 2].map((y) => <path key={y} d={`M-50 ${y} Q0 ${y + 18} 50 ${y}`} stroke="#E3C27A" strokeWidth={13} fill="none" />)}
  </g>
);
const CuCheoMe: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 24) * 9;
  return (
    <g>
      <Nen id="hbC1" c0="#2E4C5A" c1="#07131B" /><Mua n={60} o={0.35} />
      <g transform={`translate(540 480) rotate(${a} 0 -500)`}><LaCheo /><path d="M-176 780 Q-110 900 0 916" stroke="#CFE8F0" strokeWidth={8} fill="none" opacity={0.6} />
        {[0, 1, 2, 3, 4].map((i) => { const t = ((f + i * 11) % 44) / 44; return <path key={i} d={`M${-120 + i * 58} ${920 + t * 220} q-12 26 0 34 q12 -8 0 -34Z`} fill="#CFE8F0" opacity={1 - t} />; })}
      </g>
      <path d={`M0 1440 Q270 ${1400 + a * 2} 540 1440 Q810 ${1480 - a * 2} 1080 1436 V1920 H0Z`} fill="#0C2430" opacity={0.93} />
      {[0, 1, 2].map((i) => { const t = ((f + i * 18) % 54) / 54; return <ellipse key={i} cx={540 + a * 12} cy={1460} rx={130 + t * 420} ry={24 + t * 74} fill="none" stroke="#9CC8D4" strokeWidth={7 - t * 5} opacity={(1 - t) * 0.7} />; })}
      {/* đầu bé Na từ sau lưng, ngước nhìn */}
      <g transform="translate(250 1660) rotate(8)"><path d="M-240 320 Q-230 60 0 40 Q230 60 250 320Z" fill="#F2C23A" stroke={LINE} strokeWidth={8} /><circle cx={0} cy={-60} r={180} fill="#1A1418" stroke={LINE} strokeWidth={8} /><path d="M0 -236 V110" stroke="#4A3A40" strokeWidth={6} /><path d="M-150 10 q-70 60 -60 190 M150 10 q70 60 60 190" stroke="#1A1418" strokeWidth={56} strokeLinecap="round" fill="none" />{[-206, 206].map((x) => <circle key={x} cx={x} cy={190} r={30} fill="#D8443A" stroke={LINE} strokeWidth={6} />)}<path d="M-90 -170 Q-30 -210 60 -196" stroke="#6E8A98" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
      <g transform="translate(540 480)"><g transform={`rotate(${a} 0 -500)`}><circle cx={150} cy={558} r={96 + Math.sin(f / 10) * 5} fill="none" stroke="#FFE9A8" strokeWidth={7} opacity={0.75} strokeDasharray="20 14" /></g></g>
    </g>
  );
};
/* mặt ông Quảng: gat = false (khựng, liếc điện thoại) · true (gật) */
const MatQuang: React.FC<{ gat?: boolean }> = ({ gat }) => {
  const f = useCurrentFrame();
  const g = gat ? interpolate(f, [12, 40, 58, 82], [0, 1, 1, 0.12], clamp) : 0;
  const li = gat ? 0.2 : interpolate(f, [26, 40, 74, 86], [-0.5, 1, 1, 0.5], clamp);
  return (
    <g>
      <Nen id="hbC2" c0="#DCE8E4" c1="#8AA6AC" />
      <path d="M0 1010 Q540 950 1080 1004 V1920 H0Z" fill="#A8AE98" />
      {/* tay dân ôm quanh vai, đầu người úp vào ngực */}
      <g transform="translate(540 1000)">
        <path d="M-480 940 Q-470 420 -250 330 Q0 270 250 330 Q470 420 480 940Z" fill="#F07A1E" stroke={LINE} strokeWidth={9} />
        <path d="M-140 310 L-60 940 M140 310 L60 940" stroke="#C85A10" strokeWidth={10} /><path d="M-470 640 H-80 M470 640 H80 M-480 780 H-70 M480 780 H70" stroke="#F4E24A" strokeWidth={34} />
        <path d="M-330 400 l160 60 M-350 500 l170 50 M330 400 l-160 60 M350 500 l-170 50" stroke="#FFB070" strokeWidth={6} /><path d="M-40 620 h80 v46 h-80Z" fill="#1A1A1E" stroke={LINE} strokeWidth={5} />
      </g>
      <g transform={`translate(0 ${g * 74}) rotate(${g * 1.5} 540 1300)`}>
        <path d="M400 1180 L392 1330 Q540 1420 688 1330 L680 1180Z" fill="#C8946C" stroke={LINE} strokeWidth={8} />
        <g transform={`translate(540 ${840}) scale(1 ${1 - g * 0.09})`}>
          <path d="M-296 -60 q-70 -20 -58 80 q12 90 70 84 M296 -60 q70 -20 58 80 q-12 90 -70 84" fill="#D8A27A" stroke={LINE} strokeWidth={8} />
          <path d="M-300 -90 Q-310 200 -210 330 Q-100 440 0 440 Q100 440 210 330 Q310 200 300 -90 Q280 -370 0 -376 Q-280 -370 -300 -90Z" fill="#DDAE88" stroke={LINE} strokeWidth={9} />
          <path d="M-190 352 Q0 470 190 352" stroke="#B8845E" strokeWidth={8} fill="none" /><ellipse cx={-190} cy={130} rx={72} ry={46} fill="#E08A72" opacity={0.4} /><ellipse cx={190} cy={130} rx={72} ry={46} fill="#E08A72" opacity={0.4} />
          <path d="M-312 -70 Q-340 -330 -160 -410 Q40 -470 200 -400 Q340 -320 312 -70 Q280 -190 250 -240 Q120 -210 20 -270 Q-120 -200 -250 -230 Q-290 -170 -312 -70Z" fill="#1E1A1C" stroke={LINE} strokeWidth={8} /><path d="M-160 -370 Q0 -420 150 -366" stroke="#4A444A" strokeWidth={12} fill="none" strokeLinecap="round" />
          <path d="M-150 -170 H150 M-120 -200 H120" stroke="#B8845E" strokeWidth={5} opacity={0.6} />
          {[-128, 128].map((x) => (
            <g key={x} transform={`translate(${x} -30)`}>
              <path d={`M-78 10 Q0 ${-66 + g * 40} 78 10 Q0 ${56 - g * 10} -78 10Z`} fill="#FFFDF6" stroke={LINE} strokeWidth={6} />
              <clipPath id={`hbEye${x < 0 ? "l" : "r"}${gat ? "g" : ""}`}><path d={`M-78 10 Q0 ${-66 + g * 40} 78 10 Q0 ${56 - g * 10} -78 10Z`} /></clipPath>
              <g clipPath={`url(#hbEye${x < 0 ? "l" : "r"}${gat ? "g" : ""})`}><circle cx={li * 40} cy={2 + g * 26} r={32} fill="#4A2E1E" /><circle cx={li * 40} cy={2 + g * 26} r={17} fill="#0E0808" /><circle cx={li * 40 + 10} cy={-8 + g * 26} r={8} fill="#fff" /></g>
              <path d={`M-84 6 Q0 ${-74 + g * 44} 84 6`} stroke="#1A1012" strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M-66 52 Q0 76 66 52" stroke="#B8845E" strokeWidth={5} fill="none" />
              <path d={`M-88 ${-92 + (gat ? 10 : -8)} Q0 -134 88 ${-92 + (gat ? 4 : -4)}`} stroke="#1E1A1C" strokeWidth={24} fill="none" strokeLinecap="round" />
            </g>
          ))}
          <path d="M-20 10 Q-64 120 -44 142 Q0 166 46 142 Q62 122 24 70" stroke="#A87048" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d={gat ? "M-104 236 Q0 268 104 232" : "M-120 214 Q0 300 120 214 Q0 246 -120 214Z"} fill={gat ? "none" : "#FFF8F0"} stroke="#7A2E26" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
          <path d="M-150 170 Q-176 220 -146 262 M150 170 Q176 220 146 262" stroke="#B8845E" strokeWidth={7} fill="none" strokeLinecap="round" />
          {/* giọt mồ hôi */}
          <path d={`M-226 ${-150 + (f % 90) * 2.2} q-22 40 0 54 q22 -14 0 -54Z`} fill="#CDEBF6" stroke="#6FA4B8" strokeWidth={4} opacity={1 - (f % 90) / 100} />
        </g>
      </g>
      {/* hai mái đầu người ôm */}
      <g transform="translate(190 1560)"><path d="M-260 420 Q-240 120 20 120 Q200 160 230 420Z" fill="#4E6A58" stroke={LINE} strokeWidth={8} /><circle cx={20} cy={0} r={160} fill="#2A2422" stroke={LINE} strokeWidth={8} /><path d="M-60 -110 q60 -40 130 -10" stroke="#5A504A" strokeWidth={9} fill="none" /></g>
      {/* điện thoại đang quay ở tiền cảnh phải */}
      <g transform={`translate(880 1500) rotate(${-8 + Math.sin(f / 20) * 0.8})`}>
        <rect x={-170} y={-330} width={340} height={640} rx={44} fill="#16161A" stroke={LINE} strokeWidth={9} /><rect x={-148} y={-300} width={296} height={580} rx={22} fill="#A8C4C6" />
        <path d="M-120 280 Q-110 80 0 60 Q110 80 120 280Z" fill="#F07A1E" /><g transform={`translate(0 ${g * 16})`}><ellipse cx={0} cy={-30} rx={76} ry={94} fill="#DDAE88" stroke={LINE} strokeWidth={5} /><path d="M-78 -50 Q-80 -140 0 -136 Q80 -140 78 -50 Q0 -110 -78 -50Z" fill="#1E1A1C" /><circle cx={-28} cy={-30} r={7} fill="#1A1012" /><circle cx={28} cy={-30} r={7} fill="#1A1012" /><path d="M-26 16 Q0 34 26 16" stroke="#7A2E26" strokeWidth={6} fill="none" /></g>
        <circle cx={-110} cy={-262} r={15} fill="#FF2A1E" opacity={Math.floor(f / 15) % 2 ? 1 : 0.2} /><text x={-82} y={-250} fontFamily={FONT} fontWeight={900} fontSize={36} fill="#FF2A1E">REC</text>
        <path d="M-190 120 q-50 10 -44 60 q10 40 60 30 M-190 210 q-46 10 -38 56 q12 36 58 22" fill="#DDB08C" stroke={LINE} strokeWidth={7} />
      </g>
    </g>
  );
};
const CuClip: React.FC = () => {
  const f = useCurrentFrame();
  const xem = Math.round(interpolate(f, [0, 70], [1.2, 3.0], clamp) * 10) / 10;
  const BL = ["Đội ơn bác Quảng!", "Khóc luôn ạ", "Xin số tài khoản để góp", "Người tốt việc tốt", "Thế chú chèo thuyền đâu?", "Đoàn mình có tâm quá"];
  return (
    <g>
      <Nen id="hbC3" c0="#3A3444" c1="#121018" />
      <g transform="rotate(-2 540 820)">
        <rect x={190} y={180} width={700} height={1330} rx={70} fill="#16161A" stroke={LINE} strokeWidth={12} />
        <clipPath id="hbMH"><rect x={220} y={212} width={640} height={1266} rx={46} /></clipPath>
        <g clipPath="url(#hbMH)">
          <rect x={220} y={212} width={640} height={1266} fill="#A9BEC0" /><path d="M220 760 H860 V1480 H220Z" fill="#B4AE9E" /><g transform="translate(540 640) scale(.62)"><rect x={-420} y={-230} width={800} height={380} fill="#E9E6DC" stroke={LINE} strokeWidth={6} /><rect x={-390} y={-180} width={740} height={150} fill="#C8261E" /><text x={-20} y={-84} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#FFE08A">CHUNG TAY VÌ VÙNG LŨ</text></g>
          <Nguoi look={L_DAN[2]} x={370} y={1130} size={560} pose="hug" expr="cry" /><Nguoi look={{ ...L_QUANG, robe: undefined, belt: undefined, shirt: "#F07A1E", trim: "#F4E24A" }} x={540} y={1140} size={640} pose="idle" expr="happy" /><Nguoi look={L_DAN[1]} x={700} y={1140} size={560} pose="hug" expr="cry" flip />
          <rect x={220} y={212} width={640} height={110} fill="#0008" /><circle cx={280} cy={266} r={30} fill="#F07A1E" /><text x={326} y={280} fontFamily={FONT} fontWeight={800} fontSize={36} fill="#fff">Quảng Thiện Tâm</text>
          <path d="M220 1060 H860 V1480 H220Z" fill="#000" opacity={0.5} />
          {BL.map((b, i) => { const t = (f * 1.5 + i * 100) % 600; const y = 1480 - t; const nong = i === 4; return y > 1080 ? <g key={i} opacity={Math.min(1, (y - 1080) / 60)}><rect x={244} y={y - 46} width={b.length * 19 + 76} height={66} rx={33} fill={nong ? "#FFE9A0" : "#0009"} /><circle cx={278} cy={y - 13} r={20} fill={["#C86A6A", "#6A8AC8", "#D8B24A"][i % 3]} /><text x={312} y={y} fontFamily={FONT} fontWeight={700} fontSize={34} fill={nong ? "#8A1C14" : "#fff"}>{b}</text></g> : null; })}
          {/* tim bay */}
          {Array.from({ length: 9 }).map((_, i) => { const t = ((f * 1.6 + i * 31) % 110) / 110; return <path key={i} d="M0 12 Q-26 -12 -12 -24 Q0 -28 0 -14 Q0 -28 12 -24 Q26 -12 0 12Z" fill={i % 3 ? "#FF4A5E" : "#FF9AB0"} opacity={1 - t} transform={`translate(${800 + Math.sin(t * 8 + i) * 26} ${1420 - t * 560}) scale(${1.4 + (i % 3) * 0.5})`} />; })}
        </g>
      </g>
      <g transform="translate(540 1600)"><rect x={-330} y={-66} width={660} height={120} rx={60} fill="#C8261E" stroke="#FFE08A" strokeWidth={6} /><text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#fff">{xem.toLocaleString("vi-VN", { minimumFractionDigits: 1 })} triệu lượt xem</text></g>
    </g>
  );
};
const CuSo: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [16, 96], [0, 1], clamp);
  const D = "400.000.000";
  return (
    <g>
      <Nen id="hbC4" c0="#A8805A" c1="#4A3020" />{[300, 760, 1240, 1660].map((y) => <path key={y} d={`M0 ${y} Q540 ${y + 24} 1080 ${y - 10}`} stroke="#5E3E26" strokeWidth={7} fill="none" opacity={0.5} />)}
      <g transform="rotate(-3 540 840)">
        <path d="M96 300 Q320 260 540 310 Q760 260 984 300 V1430 Q760 1390 540 1440 Q320 1390 96 1430Z" fill="#FBF6E4" stroke={LINE} strokeWidth={9} /><path d="M540 310 V1440" stroke="#C8BC9A" strokeWidth={7} />
        <text x={540} y={420} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill="#2A3A6A">SỔ THU CHI QUỸ CỨU LŨ</text>
        {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M130 ${520 + i * 82} H950`} stroke="#A8C0D8" strokeWidth={4} />)}<path d="M690 450 V1390" stroke="#E08A8A" strokeWidth={5} />
        {[["Mì tôm, 60 thùng", "6.000.000"], ["Nước uống", "2.400.000"], ["Áo phao", "9.500.000"], ["Xe tải, xăng", "5.200.000"], ["Nhà nghỉ, 1 đêm", "4.800.000"]].map(([a, b], i) => <g key={a} fontFamily={FONT} fontWeight={600} fontSize={40} fill="#2A3A6A"><text x={150} y={506 + i * 82}>{a}</text><text x={930} y={506 + i * 82} textAnchor="end">{b}</text></g>)}
        <g fontFamily={FONT} fontWeight={900} fill="#C8201A"><text x={150} y={984} fontSize={46}>Thuê thuyền máy</text><text x={150} y={1062} fontSize={46}>cứu 62 người</text><text x={930} y={1062} fontSize={60} textAnchor="end">{D.slice(0, Math.round(t * D.length))}</text></g>
        <path d={`M140 1096 H${140 + t * 800}`} stroke="#C8201A" strokeWidth={9} />
      </g>
      {/* bàn tay viết, bút bi đỏ */}
      <g transform={`translate(${720 + t * 230} ${1070 + Math.sin(f / 2.2) * 9 * (t < 1 ? 1 : 0)})`}>
        <path d="M0 0 L26 -36 L250 250 L206 286Z" fill="#D8261C" stroke={LINE} strokeWidth={7} /><path d="M0 0 L26 -36 L44 -14 L16 20Z" fill="#E8E2D8" stroke={LINE} strokeWidth={5} />
        <path d="M60 110 Q30 70 70 60 Q110 60 150 120 L330 260 L420 520 L140 560 Q60 420 50 300 Q20 200 60 110Z" fill="#E8C0A0" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><path d="M54 190 Q100 170 140 210 M58 270 Q110 250 150 290 M74 350 Q120 336 160 366" stroke="#A87850" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M120 560 L420 500 L520 860 L180 900Z" fill="#E8D8E0" stroke={LINE} strokeWidth={9} />
      </g>
    </g>
  );
};
const CuTuKinh: React.FC = () => {
  const f = useCurrentFrame();
  const q = (f * 7) % 900;
  return (
    <g>
      <Nen id="hbC5" c0="#A8342A" c1="#3A0C10" />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d="M0 -20 L14 0 L0 20 L-14 0Z" fill={GOLD} opacity={0.22} transform={`translate(${(i % 6) * 200 + 40 + (Math.floor(i / 6) % 2) * 100} ${Math.floor(i / 6) * 360 + 120})`} />)}
      <path d="M250 190 H830 L800 130 H280Z" fill={GOLD} stroke={LINE} strokeWidth={8} /><rect x={270} y={190} width={540} height={1180} fill="#F6E6B8" stroke={GOLD_D} strokeWidth={24} />
      <path d="M440 200 H640 L780 1360 H300Z" fill="#FFF9E0" opacity={0.85} />
      <g transform="translate(540 560) scale(.76)"><LaCheo /></g>
      <circle cx={672} cy={984} r={86 + Math.sin(f / 10) * 4} fill="none" stroke="#C8201A" strokeWidth={5} strokeDasharray="14 12" opacity={interpolate(f, [60, 90], [0, 0.6], clamp)} />
      <clipPath id="hbKinh"><rect x={282} y={202} width={516} height={1156} /></clipPath>
      <g clipPath="url(#hbKinh)"><rect x={282} y={202} width={516} height={1156} fill="#CFE6EE" opacity={0.13} /><path d={`M${q - 100} 202 h90 l-260 1156 h-90Z M${q + 30} 202 h36 l-260 1156 h-36Z`} fill="#fff" opacity={0.36} /></g>
      <rect x={230} y={1370} width={620} height={230} fill="#5A2A18" stroke={LINE} strokeWidth={9} /><rect x={270} y={1406} width={540} height={156} rx={8} fill="#D8A93E" stroke="#6A4A14" strokeWidth={7} /><g fontFamily={FONT} fontWeight={900} textAnchor="middle" fill="#3A1C08"><text x={540} y={1470} fontSize={56}>MÁI CHÈO</text><text x={540} y={1538} fontSize={56}>ĐÊM CỨU LŨ</text></g>{[[286, 1422], [794, 1422], [286, 1546], [794, 1546]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={7} fill="#6A4A14" />)}
    </g>
  );
};
const CuChanTuong: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [8, 80], [0, 1], clamp); // mắt lần theo vạch chạy quanh góc phòng
  const D = "M0 1010 L610 850 L1080 1010";
  return (
    <g>
      <path d="M0 0 H610 V960 L0 1180Z" fill="#F3E8CE" /><path d="M610 0 H1080 V1180 L610 960Z" fill="#DFD0AC" /><path d="M610 0 V960" stroke={LINE} strokeWidth={6} />
      <path d="M0 1010 L610 850 L1080 1010 V1180 L610 960 L0 1180Z" fill="#7E5630" opacity={0.38} />
      <path d={D} transform="translate(0 12)" stroke="#8A5C30" strokeWidth={34} opacity={0.5} fill="none" /><path d={D} stroke="#4E2E12" strokeWidth={15} fill="none" strokeLinejoin="round" />
      {Array.from({ length: 20 }).map((_, i) => { const x = 20 + i * 54; const y = x < 610 ? 1010 - (x / 610) * 160 : 850 + ((x - 610) / 470) * 160; return <path key={i} d={`M${x} ${y + 8} v${24 + ((i * 29) % 60)}`} stroke="#6A4320" strokeWidth={6} opacity={0.55} strokeLinecap="round" />; })}
      <path d={D} stroke="#FFF2CC" strokeWidth={9} fill="none" strokeDasharray="170 1400" strokeDashoffset={-t * 1300} strokeLinecap="round" opacity={0.85} />
      <path d="M0 1180 L610 960 L1080 1180 V1920 H0Z" fill="#B0643C" /><path d="M0 1180 L610 960 L1080 1180" stroke="#F0E0BC" strokeWidth={26} fill="none" /><path d="M0 1196 L610 976 L1080 1196" stroke={LINE} strokeWidth={5} fill="none" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${610 - i * 210} ${976 + i * 76} L${1080 + 400 - i * 60} ${1500 + i * 130} M${610 + i * 190} ${976 + i * 88} L${-300 + i * 60} ${1560 + i * 120}`} stroke="#6E3218" strokeWidth={5} opacity={0.55} />)}
      <path d="M120 0 L420 0 L250 1090 L0 1180 V500Z" fill="#FFF6D0" opacity={0.35} />
      {/* hai đôi chân đứng sững: gấu áo gấm giày đen, ống quần giày búp bê */}
      <g transform="translate(330 1500)"><path d="M-190 -330 H190 L226 40 Q0 76 -226 40Z" fill="#7E1A26" stroke={LINE} strokeWidth={9} /><path d="M-224 10 Q0 46 224 10 L228 44 Q0 80 -228 44Z" fill={GOLD} stroke={LINE} strokeWidth={6} /><path d="M-60 -330 L-80 10 M70 -330 L96 10" stroke="#56101A" strokeWidth={7} />{[-96, 96].map((x) => <path key={x} d={`M${x - 70} 66 q4 -36 66 -36 q70 0 80 40 q4 34 -20 36 h-106 q-24 -4 -20 -40Z`} fill="#1E1A1C" stroke={LINE} strokeWidth={8} />)}</g>
      <g transform="translate(790 1540)">{[-72, 72].map((x) => <g key={x}><path d={`M${x - 48} -370 H${x + 48} L${x + 42} 0 H${x - 42}Z`} fill="#2A2F44" stroke={LINE} strokeWidth={9} /><path d={`M${x - 30} 0 h60 v34 h-60Z`} fill="#EFCDB2" stroke={LINE} strokeWidth={6} /><path d={`M${x - 56} 46 q4 -30 56 -24 q58 -6 62 28 q0 30 -18 32 h-84 q-18 -4 -16 -36Z`} fill="#E8E2D6" stroke={LINE} strokeWidth={8} /></g>)}</g>
    </g>
  );
};
const CuSonUot: React.FC = () => {
  const f = useCurrentFrame();
  const lan = interpolate(f, [0, 50], [1180, 250], { ...clamp, easing: (t) => 1 - (1 - t) ** 2 });
  const hien = interpolate(f, [46, 110], [0, 1], clamp);
  return (
    <g>
      <rect width={W} height={H} fill="#EFE6D0" />
      <path d="M0 940 H1080" stroke="#6A4320" strokeWidth={17} /><path d="M0 962 H1080" stroke="#A87C4C" strokeWidth={34} opacity={0.5} />
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${20 + i * 42} 950 v${30 + ((i * 29) % 80)}`} stroke="#7A5230" strokeWidth={6} opacity={0.5} strokeLinecap="round" />)}
      {/* lớp sơn trắng còn ướt */}
      <path d={`M${lan} 520 H1080 V1330 H${lan} q-20 -100 6 -200 q-26 -120 0 -240 q-20 -180 -6 -370Z`} fill="#FDFCF6" />
      {[620, 760, 900, 1040, 1180, 1290].map((y) => <path key={y} d={`M${lan + 30} ${y} H1080`} stroke="#E4DECB" strokeWidth={7} />)}
      {Array.from({ length: 9 }).map((_, i) => { const x = 330 + i * 88; return x > lan ? <path key={i} d={`M${x} 1330 q-12 ${30 + Math.min(f, 90) * (0.4 + (i % 3) * 0.3)} 0 ${40 + Math.min(f, 90) * (0.4 + (i % 3) * 0.3)} q12 -6 0 -40Z`} fill="#FDFCF6" stroke="#E4DECB" strokeWidth={3} /> : null; })}
      {/* vạch xuyên lên, cao hơn một đốt */}
      <g opacity={hien}><path d="M270 866 H1080" stroke="#6A4320" strokeWidth={15} /><path d="M270 886 H1080" stroke="#A87C4C" strokeWidth={30} opacity={0.45} />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${290 + i * 42} 874 v${(24 + ((i * 31) % 70)) * hien}`} stroke="#7A5230" strokeWidth={6} opacity={0.5} strokeLinecap="round" />)}</g>
      {/* con lăn */}
      <g transform={`translate(${lan} 900)`}><rect x={-84} y={-380} width={110} height={780} rx={50} fill="#F8F4E8" stroke={LINE} strokeWidth={9} />{[-300, -180, -60, 60, 180, 300].map((y) => <path key={y} d={`M-70 ${y + ((f * 6) % 120) - 60} h82`} stroke="#D8D0BC" strokeWidth={6} />)}<path d="M-30 400 V470 H-170 V620" stroke="#8A9098" strokeWidth={20} fill="none" /><rect x={-206} y={610} width={74} height={330} rx={26} fill="#2E6FA8" stroke={LINE} strokeWidth={8} /></g>
      {/* đốt ngón tay đo chênh */}
      <g opacity={interpolate(f, [96, 116], [0, 1], clamp)} transform="translate(620 0)"><path d="M-70 866 H70 M-70 940 H70" stroke="#C8201A" strokeWidth={8} /><path d="M0 876 V930 M-12 890 L0 874 L12 890 M-12 916 L0 932 L12 916" stroke="#C8201A" strokeWidth={8} fill="none" /><text x={96} y={926} fontFamily={FONT} fontWeight={900} fontSize={54} fill="#C8201A">1 đốt</text></g>
      <path d="M0 1560 H1080 V1920 H0Z" fill="#8E4228" /><path d="M0 1560 H1080" stroke={LINE} strokeWidth={8} /><path d="M0 1680 H1080 M200 1560 L60 1920 M620 1560 L660 1920 M960 1560 L1080 1860" stroke="#5E2816" strokeWidth={6} />
    </g>
  );
};
const CuDoNoi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#EFE2C6" /><path d="M0 830 H1080 V1920 H0Z" fill="#8A6238" opacity={0.24} /><path d="M0 830 H1080" stroke="#6A4320" strokeWidth={15} /><path d="M0 850 H1080" stroke="#A87C4C" strokeWidth={30} opacity={0.45} />
      <path d="M0 0 H330 L120 1920 H0Z" fill="#FFF2C8" opacity={0.5} />
      {/* tủ gỗ thấp, mặt tủ ngang vạch */}
      <path d="M110 900 H970 L1030 960 H50Z" fill="#B0683A" stroke={LINE} strokeWidth={8} /><rect x={80} y={960} width={920} height={620} fill="#8A4A26" stroke={LINE} strokeWidth={8} /><path d="M540 960 V1580 M110 1000 H510 V1540 H110Z M570 1000 H970 V1540 H570Z" stroke="#5E2E14" strokeWidth={9} fill="none" /><circle cx={484} cy={1270} r={18} fill={GOLD} stroke={LINE} strokeWidth={5} /><circle cx={596} cy={1270} r={18} fill={GOLD} stroke={LINE} strokeWidth={5} />
      {/* thùng mì nghiêng, dép, bó hương, chổi, cốc nhựa: mắc lại như rác lũ */}
      <g transform="translate(700 850) rotate(-17)"><rect x={-150} y={-190} width={300} height={210} fill="#D89A50" stroke={LINE} strokeWidth={8} /><rect x={-150} y={-140} width={300} height={74} fill="#C8261E" /><text x={0} y={-86} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#FFE9A0">MÌ TÔM</text></g>
      {[[230, 906, -24], [380, 930, 158]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-100 0 Q-100 -40 -40 -36 H60 Q110 -34 110 0 Q110 34 60 34 H-40 Q-100 38 -100 0Z" fill="#2E8AA8" stroke={LINE} strokeWidth={7} /><path d="M-20 -34 Q30 -84 60 -30 M-20 34 Q30 -20 60 30" stroke="#8AD0E0" strokeWidth={17} fill="none" /></g>)}
      <g transform="translate(470 820) rotate(26)">{[-14, -7, 0, 7, 14].map((x) => <path key={x} d={`M${x} 60 L${x * 2.4} -190`} stroke="#A83A2A" strokeWidth={6} />)}<rect x={-24} y={-20} width={48} height={50} fill="#F4D03A" stroke={LINE} strokeWidth={6} /></g>
      <g transform="translate(920 930) rotate(70)"><path d="M-30 -60 H30 L22 50 H-22Z" fill="#E86A8A" stroke={LINE} strokeWidth={6} /></g>
      <path d="M130 900 q60 -26 110 4 q80 -30 150 6 q90 -20 160 8 q120 -30 220 -2 q80 -20 160 4" stroke="#8A7A4A" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M300 884 l60 -26 M560 900 l70 -18 M820 896 l50 -30" stroke="#6A5A34" strokeWidth={7} strokeLinecap="round" />
      {/* bụi khô bay trong nắng: khô cong */}
      {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={120 + ((i * 167) % 820) + Math.sin(f / 40 + i) * 18} cy={520 + ((i * 91 + f * 0.5) % 420)} r={3 + (i % 3)} fill="#fff" opacity={0.7} />)}
      <path d="M0 1580 H1080 V1920 H0Z" fill="#8E4228" stroke={LINE} strokeWidth={6} /><path d="M0 1720 H1080 M260 1580 L140 1920 M700 1580 L740 1920" stroke="#5E2816" strokeWidth={6} />
    </g>
  );
};
const CuCamera: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [230, 330, 400], [-320, 500, 800], clamp); // khớp lời: "Rồi trên trần nhà, có một cái bóng đi qua. Dài. Nhọn hai đầu."
  return (
    <g>
      <Nen id="hbC6" c0="#22262E" c1="#08090C" />
      <rect x={50} y={330} width={980} height={1010} rx={26} fill="#16181C" stroke={LINE} strokeWidth={12} /><clipPath id="hbCam"><rect x={86} y={366} width={908} height={938} /></clipPath>
      <g clipPath="url(#hbCam)">
        <rect x={86} y={366} width={908} height={938} fill="#33504A" />
        {/* góc camera: nhìn lên trần và rèm */}
        <path d="M86 366 H994 V640 L800 560 H280 L86 640Z" fill="#54766C" /><path d="M280 560 L400 366 M540 560 V366 M800 560 L680 366 M180 600 H900" stroke="#3A564E" strokeWidth={7} fill="none" /><path d="M280 560 H800 V1010 H280Z" fill="#49685F" /><path d="M280 1010 H800 L994 1304 H86Z" fill="#2A433D" />
        <g transform="translate(540 900)"><path d="M-110 110 V-120 Q0 -220 110 -120 V110Z" fill="#2C463F" /><path d="M-140 20 H140 V110 H-140Z" fill="#253B35" /><path d="M-20 18 V-70 Q0 -92 20 -70 V18Z" fill="#86AA9C" opacity={0.7} /></g>
        <path d="M86 900 L280 800 H800 L994 900" stroke="#1E322D" strokeWidth={9} fill="none" />
        {/* bóng đáy thuyền trôi trên trần */}
        <g transform={`translate(${x} 474)`}><path d="M-300 0 Q-170 -74 0 -74 Q170 -74 300 0 Q170 74 0 74 Q-170 74 -300 0Z" fill="#0A1614" opacity={0.86} /><path d="M-270 0 H270" stroke="#22382F" strokeWidth={7} /><path d={`M110 60 q${40 + Math.sin(f / 12) * 60} 70 ${20 + Math.sin(f / 12) * 90} 130`} stroke="#0A1614" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.85} /></g>
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${100 + i * 160} ${430 + (i % 2) * 90 + Math.sin(f / 18 + i) * 9} q40 -22 80 0 q40 22 80 0`} stroke="#B8E0D0" strokeWidth={5} fill="none" opacity={0.35} />)}
        {/* rèm bay ngược lên như rong */}
        {[230, 850].map((cx, k) => Array.from({ length: 5 }).map((_, i) => { const s = Math.sin(f / 24 + i * 0.7 + k * 2); return <path key={`${k}${i}`} d={`M${cx - 60 + i * 30} 1080 Q${cx - 100 + i * 30 + s * 70} 900 ${cx - 50 + i * 30 - s * 60} 760 Q${cx - 10 + i * 30 + s * 80} 660 ${cx - 40 + i * 30 + s * 90} 590`} stroke={i % 2 ? "#7E9C90" : "#93B2A4"} strokeWidth={33} strokeLinecap="round" fill="none" opacity={0.92} />; }))}
        {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={86} y={366 + i * 32} width={908} height={3} fill="#000" opacity={0.2} />)}<rect x={86} y={366 + ((f * 5) % 938)} width={908} height={30} fill="#fff" opacity={0.05} />
        <g fontFamily={FONT} fontWeight={800} fill="#E8FFF4"><text x={120} y={426} fontSize={42}>CAM 02</text><text x={956} y={1274} textAnchor="end" fontSize={54}>{`03:07:${String(Math.floor(f / 30) + 12).padStart(2, "0")}`}</text></g><circle cx={318} cy={412} r={12} fill="#FF3A2A" opacity={Math.floor(f / 15) % 2 ? 1 : 0.2} />
      </g>
      <path d="M460 1340 H620 L650 1470 H430Z" fill="#16181C" stroke={LINE} strokeWidth={8} /><path d="M340 1470 H740 V1500 H340Z" fill="#22252B" stroke={LINE} strokeWidth={8} /><ellipse cx={540} cy={840} rx={700} ry={700} fill="#8AE0C0" opacity={0.05} />
    </g>
  );
};
const CuNacChi: React.FC = () => {
  const f = useCurrentFrame();
  const buoc = Math.floor(f / 13);
  const y = 1500 - ((buoc % 9) + 1) * 92;
  return (
    <g>
      <Nen id="hbC7" c0="#FBF2DC" c1="#CDB98E" />
      <path d="M0 700 H1080 V1920 H0Z" fill="#8A6238" opacity={0.2} /><path d="M0 698 H1080" stroke="#6A4320" strokeWidth={17} /><path d="M0 720 H1080" stroke="#A87C4C" strokeWidth={34} opacity={0.45} />
      {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${24 + i * 46} 712 v${30 + ((i * 37) % 80)}`} stroke="#7A5230" strokeWidth={6} opacity={0.5} strokeLinecap="round" />)}
      {/* nấc chì, mỗi nấc một đốt */}
      <path d="M300 690 V1920" stroke="#4A4A54" strokeWidth={5} />{Array.from({ length: 14 }).map((_, i) => <g key={i}><path d={`M${250} ${698 + i * 92} H${i % 5 === 0 ? 430 : 380}`} stroke="#3A3A44" strokeWidth={8} strokeLinecap="round" /><text x={216} y={(i ? 714 : 676) + i * 92} textAnchor="end" fontFamily={FONT} fontWeight={i === 0 ? 900 : 600} fontSize={i === 0 ? 84 : 46} fill={i === 0 ? "#B8201A" : "#4A4A54"}>{62 - i}</text></g>)}
      {/* bàn tay: ngón trỏ ép ngang, đo từng đốt */}
      <g transform={`translate(0 ${y})`}>
        <path d="M400 -34 Q372 0 400 36 L700 56 Q760 130 880 140 L1120 160 V-210 L900 -190 Q780 -180 700 -60Z" fill="#EFCDB2" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><path d="M520 -36 Q506 4 522 44 M630 -44 Q614 6 632 50" stroke="#B88A68" strokeWidth={7} fill="none" /><path d="M408 -24 Q440 -34 462 -14 Q466 14 440 24 Q404 22 408 -24Z" fill="#F8E0D4" stroke="#C89A84" strokeWidth={5} />
        <path d="M720 60 Q690 100 730 130 L900 160 M760 136 Q740 180 790 200 L940 210" stroke={LINE} strokeWidth={8} fill="#EFCDB2" /><path d="M980 -230 H1120 V230 H980 Q940 0 980 -230Z" fill="#9AB8D8" stroke={LINE} strokeWidth={9} />
      </g>
    </g>
  );
};
/* Ông hiện thân, cận nửa người trên mũi thuyền */
/* nền điện dát vàng sau lưng Ông (ánh vàng ấm; đổi 15/12/2026 cho khỏi giống cận Cô Bơ trên sông trăng: nền lam, vòng tròn sau đầu, chèo bên phải) */
const NenVang: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Nen id={id} c0="#FFD98A" c1="#6A1A14" />
    <path d="M0 0 H1080 V210 L860 400 H220 L0 210Z" fill="#8E2420" opacity={0.75} /><path d="M220 400 L0 210 M860 400 L1080 210 M380 400 L270 0 M540 400 V0 M700 400 L810 0 M110 300 H970 M0 120 H1080" stroke={GOLD} strokeWidth={9} fill="none" opacity={0.7} />
    {[70, 1010].map((cx) => <g key={cx}><rect x={cx - 74} y={250} width={148} height={1700} fill="#A82A20" stroke={LINE} strokeWidth={8} /><rect x={cx - 74} y={250} width={40} height={1700} fill="#D8503A" opacity={0.6} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${cx - 74} ${360 + i * 170} Q${cx} ${440 + i * 170} ${cx + 74} ${360 + i * 170}`} stroke={GOLD} strokeWidth={22} fill="none" />)}</g>)}
  </g>
);
const CuOngHien: React.FC = () => {
  const f = useCurrentFrame();
  const lo = Math.sin(f / 26) * 8;
  return (
    <g>
      <NenVang id="hbC8" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d="M0 0 L-60 -1700 L60 -1700Z" fill="#FFF6D0" opacity={0.13} transform={`translate(380 1500) rotate(${-70 + i * 19 + Math.sin(f / 60 + i) * 3})`} />)}
      {/* cá chép vàng uốn sau lưng Ông, đầu vươn bên trái */}
      <g transform={`rotate(${-12 + Math.sin(f / 30) * 2} 520 1200)`}><CaChepVang x={520} y={1200 + lo} s={1.04} flip /></g>
      <defs><radialGradient id="hbQuang"><stop offset="0%" stopColor="#FFFDF0" stopOpacity={0.95} /><stop offset="45%" stopColor="#FFF0B8" stopOpacity={0.5} /><stop offset="100%" stopColor="#FFE08A" stopOpacity={0} /></radialGradient></defs>
      <circle cx={745} cy={800} r={400 + Math.sin(f / 18) * 14} fill="url(#hbQuang)" />
      <g transform={`translate(0 ${lo}) rotate(3 700 1800)`}><OngHoangBo x={690} y={2090} s={1.26} flip tran cheoKhua id="can" /></g>
      <AnhNuoc y0={300} y1={1500} o={0.3} />
      <g transform={`translate(0 ${lo}) rotate(-5 540 1780)`}><path d="M-160 1700 Q540 1800 1240 1640 L1240 2060 H-160Z" fill="#6E4A2C" stroke={LINE} strokeWidth={9} /><path d="M-160 1700 Q540 1800 1240 1640" stroke="#B08450" strokeWidth={24} fill="none" /><path d="M-160 1830 Q540 1930 1240 1780" stroke="#4A2F1A" strokeWidth={8} fill="none" /></g>
      {Array.from({ length: 26 }).map((_, i) => { const t = ((f * 0.8 + i * 19) % 200) / 200; return <circle key={i} cx={(i * 173) % 1080} cy={1700 - t * 1600} r={3 + (i % 4) * 2} fill="#FFFBE6" opacity={Math.sin(t * Math.PI) * 0.8} />; })}
    </g>
  );
};
const CuMatOng: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenVang id="hbC9" />
      <g transform={`translate(0 ${Math.sin(f / 28) * 6})`}><OngHoangBo x={600} y={3500} s={2.75} flip tran id="mat" /></g>
      <AnhNuoc y0={300} y1={1700} o={0.22} />
      {Array.from({ length: 18 }).map((_, i) => { const t = ((f * 0.8 + i * 23) % 200) / 200; return <circle key={i} cx={(i * 211) % 1080} cy={1800 - t * 1700} r={4 + (i % 4) * 2} fill="#FFFBE6" opacity={Math.sin(t * Math.PI) * 0.7} />; })}
    </g>
  );
};
const CuTayCheo: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [10, 60], [1, 0], { ...clamp, easing: (t) => 1 - (1 - t) ** 2 });
  const keo = interpolate(f, [80, 180], [0, 60], clamp);
  return (
    <g>
      <Nen id="hbC10" c0="#3E86A8" c1="#082236" /><AnhNuoc y0={40} y1={1800} o={0.42} />
      <path d="M540 -60 L180 1920 H900Z" fill="#FFF6D0" opacity={0.12} />
      {/* bàn tay Ông ở trên cao, tay áo trắng, đang chìa chèo xuống */}
      <g transform={`translate(0 ${-keo}) rotate(8 540 600)`}>
        <g transform="translate(520 560)"><LaCheo /></g>
        <path d="M120 -260 Q420 -120 440 40 L650 60 Q760 -60 900 -300Z" fill="#F6F8FA" stroke={LINE} strokeWidth={9} /><path d="M436 30 L654 52" stroke={GOLD} strokeWidth={30} />
        <path d="M452 50 Q436 180 470 210 Q520 240 590 214 Q640 190 634 66Z" fill="#F4D4B8" stroke={LINE} strokeWidth={9} /><path d="M456 110 H604 M460 150 H604 M470 188 H590" stroke="#B88A68" strokeWidth={7} />
        {/* tay ông Quảng bám đúng chỗ mẻ */}
        <g transform={`translate(${690 + v * 260} ${1120 + v * 330})`}>
          <path d="M40 -40 Q200 20 330 200 L560 560 L330 760 L120 330 Q-10 240 -40 110Z" fill="#DDAE88" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><path d="M300 190 L610 520 L340 800 L90 320Z" fill="#7E1A26" stroke={LINE} strokeWidth={9} /><path d="M292 186 L86 326" stroke={GOLD} strokeWidth={32} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${60 - i * 6} ${-62 + i * 46} Q${-120 + i * 6} ${-84 + i * 44} ${-134 + i * 8} ${-44 + i * 44} Q${-126 + i * 6} ${-14 + i * 44} ${50 - i * 4} ${-8 + i * 46}Z`} fill="#E6BA96" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />)}
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-124 + i * 8} ${-58 + i * 44} q24 -8 34 6 q0 20 -30 20`} fill="#F8E2D4" stroke="#B88A68" strokeWidth={4} />)}
        </g>
      </g>
      <Bot x={860} y={1700} y1={120} n={14} s={1.2} />
      {f > 58 && <circle cx={650} cy={1120} r={60 + (f - 58) * 7} fill="none" stroke="#FFE9A8" strokeWidth={10} opacity={Math.max(0, 1 - (f - 58) / 34)} />}
    </g>
  );
};
const CuVachHa: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(12, Math.floor(f / 8));
  return (
    <g>
      <Nen id="hbC11" c0="#FFF6E2" c1="#D8C69C" /><path d="M0 0 H420 L200 1920 H0Z" fill="#FFF0C0" opacity={0.45} />
      {Array.from({ length: 13 }).map((_, i) => { const y = 300 + i * 92; const hien = i === 12 ? 1 : i > n ? 0.95 : i === n ? 0.6 : 0.05; return <g key={i} opacity={hien}><path d={`M0 ${y} H1080`} stroke="#6A4320" strokeWidth={13} /><path d={`M0 ${y + 18} H1080`} stroke="#A87C4C" strokeWidth={26} opacity={0.4} />{Array.from({ length: 12 }).map((_, k) => <path key={k} d={`M${40 + k * 92 + (i % 2) * 30} ${y + 6} v${20 + ((k * 29 + i * 13) % 40)}`} stroke="#7A5230" strokeWidth={5} opacity={0.5} strokeLinecap="round" />)}</g>; })}
      <g transform="translate(900 0)"><path d={`M0 330 V${300 + n * 92 - 20} M-22 ${300 + n * 92 - 48} L0 ${300 + n * 92 - 18} L22 ${300 + n * 92 - 48}`} stroke="#2E7AA8" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
      <path d="M0 1500 H1080 V1920 H0Z" fill="#A8542E" stroke={LINE} strokeWidth={8} /><path d="M0 1480 H1080 V1512 H0Z" fill="#E8D8B4" stroke={LINE} strokeWidth={6} /><path d="M0 1660 H1080 M260 1512 L120 1920 M720 1512 L780 1920" stroke="#6E2E16" strokeWidth={7} />
    </g>
  );
};
const CuMotDot: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.sin(f / 20);
  return (
    <g>
      <Nen id="hbC12" c0="#4A5E88" c1="#0C1428" /><path d="M0 0 H1080 V1080 H0Z" fill="#C8CCDC" opacity={0.2} />
      {/* ô trăng hắt lên tường */}
      <path d="M420 130 H840 L900 820 H380Z" fill="#DCE8FF" opacity={0.28} /><path d="M630 130 V820 M406 470 H870" stroke="#1E2A4A" strokeWidth={17} opacity={0.4} />
      <path d="M0 1150 H1080 V1920 H0Z" fill="#5E3830" /><path d="M0 1330 H1080 M0 1580 H1080 M300 1150 L130 1920 M720 1150 L800 1920" stroke="#35201E" strokeWidth={8} />
      <path d="M380 1200 H900 L980 1640 H300Z" fill="#DCE8FF" opacity={0.13} />
      {/* một đốt nước trong vắt đứng sát chân tường khô */}
      <defs><linearGradient id="hbDot" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#CFEFFF" stopOpacity={0.92} /><stop offset="100%" stopColor="#3E86B8" stopOpacity={0.75} /></linearGradient><clipPath id="hbDotC"><path d="M-10 1020 H1090 V1180 H-10Z" /></clipPath></defs>
      <path d={`M0 1020 Q270 ${1012 + k * 6} 540 1020 Q810 ${1028 - k * 6} 1080 1020 V1180 H0Z`} fill="url(#hbDot)" />
      <g clipPath="url(#hbDotC)">
        {/* bóng thuyền nhỏ và mái chèo khua trong nước */}
        <g transform={`translate(${430 + (f * 0.9) % 400} 1100)`} opacity={0.85}><path d="M-120 -22 Q-80 14 0 14 Q80 14 120 -22 L96 34 Q0 50 -96 34Z" fill="#123048" /><path d="M40 -10 V-64 Q34 -78 44 -84 Q56 -78 50 -64 V-10Z" fill="#E8F4FF" opacity={0.85} /><path d={`M52 -54 L${88 + k * 18} 46`} stroke="#123048" strokeWidth={8} strokeLinecap="round" /></g>
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${((i * 131 + f * 0.5) % 1200) - 60} ${1050 + (i % 4) * 30} q30 -10 64 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} />)}
      </g>
      <path d={`M0 1020 Q270 ${1012 + k * 6} 540 1020 Q810 ${1028 - k * 6} 1080 1020`} stroke="#FFFFFF" strokeWidth={9} fill="none" /><path d="M0 1180 H1080" stroke="#BFE6FF" strokeWidth={6} opacity={0.8} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d="M0 -22 L5 -5 L22 0 L5 5 L0 22 L-5 5 L-22 0 L-5 -5Z" fill="#fff" opacity={Math.max(0, Math.sin(f / 10 + i * 1.9))} transform={`translate(${80 + i * 118} ${1030 + (i % 3) * 44})`} />)}
      {[0, 1].map((i) => { const t = ((f + i * 30) % 60) / 60; return <ellipse key={i} cx={540} cy={1020} rx={60 + t * 440} ry={4 + t * 12} fill="none" stroke="#EAF8FF" strokeWidth={6 - t * 4} opacity={(1 - t) * 0.7} />; })}
    </g>
  );
};

const CLOSEUP_HB_LIST: Record<string, [string, React.FC]> = {
  hbCheoMe: ["(Hoàng Bơ) lá mái chèo mẻ vảy cá khua nước trước mắt bé gái, đêm lũ", CuCheoMe],
  hbMatQuang: ["(Hoàng Bơ) mặt ông Quảng khựng lại, liếc điện thoại đang quay (phụ đề 1620)", () => <MatQuang />],
  hbGat: ["(Hoàng Bơ) ông Quảng từ từ gật đầu (phụ đề 1620)", () => <MatQuang gat />],
  hbClip: ["(Hoàng Bơ) điện thoại phát trực tiếp 'Quảng Thiện Tâm', 3 triệu lượt xem", CuClip],
  hbSo: ["(Hoàng Bơ) sổ thu chi quỹ cứu lũ, bút đỏ ghi 'Thuê thuyền máy 400.000.000'", CuSo],
  hbTuKinh: ["(Hoàng Bơ) mái chèo trong tủ kính, biển đồng MÁI CHÈO ĐÊM CỨU LŨ", CuTuKinh],
  hbChanTuong: ["(Hoàng Bơ) góc phòng sát sàn: vạch nước nâu thẳng băng chạy quanh chân tường, hai đôi chân đứng sững", CuChanTuong],
  hbSonUot: ["(Hoàng Bơ) con lăn sơn trắng lăn qua, vạch nước hiện xuyên sơn, cao hơn một đốt", CuSonUot],
  hbDoNoi: ["(Hoàng Bơ) dép, thùng mì, bó hương mắc trên mặt tủ ngang vạch nước, khô cong", CuDoNoi],
  hbCamera: ["(Hoàng Bơ) màn hình camera 03:07: rèm bay ngược như rong, bóng đáy thuyền trôi trên trần", CuCamera],
  hbNacChi: ["(Hoàng Bơ) ngón tay đo từng nấc chì trên tường, số 62 ngang vạch nước", CuNacChi],
  hbOngHien: ["(Hoàng Bơ) Ông Hoàng Bơ hiện thân trên mũi thuyền, nửa người, hào quang (phụ đề 1500)", CuOngHien],
  hbMatOng: ["(Hoàng Bơ) cận gương mặt Ông Hoàng Bơ (phụ đề 1500)", CuMatOng],
  hbTayCheo: ["(Hoàng Bơ) Ông chìa mái chèo, bàn tay bám đúng chỗ mẻ", CuTayCheo],
  hbVachHa: ["(Hoàng Bơ) các nấc vạch nước mờ dần, hạ xuống tới nấc cuối", CuVachHa],
  hbMotDot: ["(Hoàng Bơ) đêm trăng, một đốt nước trong vắt đứng ở chân tường khô, bóng thuyền khua chèo trong đó", CuMotDot],
};
export const CLOSEUP_HB = Object.keys(CLOSEUP_HB_LIST);
export const CLOSEUP_HB_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP_HB_LIST).map(([k, v]) => [k, v[0]]));
export const CloseupHB: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP_HB_LIST[item]?.[1];
  return C ? <C /> : null;
};

type HBDef = { label: string; variants?: Record<string, string>; outdoor?: boolean; render: (v?: string) => React.ReactNode };
export const HB_BACKGROUNDS: Record<string, HBDef> = {
  hoangBoLang: { label: "(Hoàng Bơ) Làng ngập đêm nhìn từ NÓC NHÀ mình: nước đen đứng im, nóc nhà lô nhô có người cầm đèn pin, ngọn cau, dây điện, đê xa (ngồi sống mái: sit x≈0.4 y≈1560 size 540)", outdoor: true, variants: { toan: "không có mái tiền cảnh (toàn cảnh)", sat: "nước đã liếm gần chân", thuyen: "thuyền gỗ không đèn ghé tới, người chèo áo trắng khuất mặt", rang: "trời rạng" }, render: (v) => <LangNgap variant={v} /> },
  hoangBoThuyen: { label: "(Hoàng Bơ) Trên thuyền đêm lũ: người chèo áo trắng khuất mặt, dân ngồi kín, mưa dừng ở vòm quanh thuyền (không cần diễn viên)", outdoor: true, variants: { gan: "thêm mưa tiền cảnh" }, render: (v) => <TrenThuyen variant={v} /> },
  hoangBoDe: { label: "(Hoàng Bơ) Mặt đê nhìn ra nước mênh mông (đứng y≈1720)", outdoor: true, variants: { rang: "rạng sáng, cả xóm đứng quay lưng nhìn ra nước", sang: "sáng, xe tải đoàn thiện nguyện, băng rôn, thùng mì, người quay điện thoại" }, render: (v) => <MatDe variant={v} /> },
  hoangBoDien: { label: "(Hoàng Bơ) Trong điện mới dát vàng: ban thờ giữa, cột rồng, đèn chùm, tường trắng (đứng giữa y≈1520 size 560; tiền cảnh y≈1760; khách ngồi hai bên có sẵn khi 'dan')", variants: { v1: "vạch nước ở chân tường", v20: "vạch cao tới gối", v40: "vạch ngang bụng", v62: "vạch ngang mắt", tu: "tủ kính treo mái chèo bên phải", tuMo: "tủ kính mở, trống", tuTrong: "tủ kính đóng, trống", dem: "đêm tắt đèn", hau: "đêm hầu: băng rôn LỄ TẠ ƠN, đèn quay, máy quay", dan: "dân ngồi chiếu quay lưng hai bên", kin: "(kèm dan) dân ngồi kín cả giữa", dung: "dân đứng dậy nhìn thẳng vào máy", chay: "vạch nước chạy vòng quanh tường rồi dâng", ngap: "ông Quảng lơ lửng, bọt khí lên trần, dân ngồi khô", thuyen: "thuyền gỗ chở Ông Hoàng Bơ trôi giữa nhà, cá chép vàng lượn dưới (mỗi tập một lần)", cua: "quay ngược máy: nhìn ra cửa lớn, đêm ngoài đồi (không có ban thờ); cua ngay = ban ngày", danMat: "dân ngồi hai bên, mặt nhìn máy (dùng với cua)", buon: "(kèm danMat) dân mặt buồn", ngay: "(kèm cua) ban ngày", can: "phóng gần ban thờ, làm nền cho cận mặt", can2: "phóng gần vách phải, tủ kính", goc: "tủ kính lớn bên phải (kèm tu/tuMo/tuTrong)", tranhLu: "thành NHÀ TRÁNH LŨ: kệ chăn, phao, can nước" }, render: (v) => <DienMoi variant={v} /> },
  hoangBoTran: { label: "(Hoàng Bơ) Sát trần điện: ông Quảng ôm cột, mặt áp trần, bọt khí (không cần diễn viên)", variants: { ong: "Ông Hoàng Bơ trên thuyền bên dưới ngước nhìn", chia: "Ông chìa mái chèo lên" }, render: (v) => <SatTran variant={v} /> },
  hoangBoDoi: { label: "(Hoàng Bơ) Điện ba tầng mới tinh trên đồi, bậc đá, cờ hội (đứng y≈1760)", outdoor: true, variants: { dem: "đêm trăng, ông Quảng trùm chăn ngồi trên nóc" }, render: (v) => <DienDoi variant={v} /> },
  hoangBoCanhDong: { label: "(Hoàng Bơ) Đêm trăng, cá chép vàng chở Ông áo trắng đi trên đồng khô, vệt sáng như sóng", outdoor: true, render: () => <DongKho /> },
  hoangBoMieu: { label: "(Hoàng Bơ) Miếu nhỏ đầu đê 'MIẾU ÔNG HOÀNG BƠ' (ngồi bậc sit y≈1640)", outdoor: true, variants: { do: "sau lũ tốc mái, ông Quảng áo mưa gỡ mái chèo", lai: "sửa lại, mái chèo trên giá, nải chuối xanh" }, render: (v) => <MieuDe variant={v} /> },
  hoangBoBat: { label: "(Hoàng Bơ) Nền nhà đổ, tấm bạt xanh căng trên cọc tre, thùng mì (ngồi chiếu sit y≈1600)", outdoor: true, variants: { moi: "nhà đã lợp ngói mới (đứng y≈1640)" }, render: (v) => <NenBat variant={v} /> },
  hoangBoNgo: { label: "(Hoàng Bơ) Ngõ xóm sau lũ: tường gạch còn vạch nước, cổng sắt xanh, dây phơi (đứng y≈1720)", outdoor: true, render: () => <NgoXom /> },
};
