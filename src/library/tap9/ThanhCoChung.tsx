import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid } from "../SceneryVotVong";

/* Vai vẽ sẵn trong nền và nét dùng chung của tập "thanh-co-12-tuoi" (khớp K.CAST ở scripts/build-thanh-co-12-tuoi.py). */
const TOC = "#1F1A24";
export const LK: Record<string, CharacterLook> = {
  myCo: { hair: "haiBim", hairColor: TOC, shirt: "#2F9E9A", tay: "#2F9E9A", pants: "#F4F1E8", child: true, tie: "#2F9E9A", feet: "bare", tap: "thanhCoAo thanhCoPhan thanhCoChan" },
  myCoDung: { hair: "haiBim", hairColor: TOC, shirt: "#2F9E9A", robe: "#2F9E9A", tay: "#2F9E9A", pants: "#F4F1E8", child: true, tie: "#2F9E9A", feet: "bare", tap: "thanhCoAo thanhCoPhan" },
  my: { hair: "haiBim", hairColor: TOC, shirt: "#F2C24A", pants: "#4A6A9A", child: true, tie: "#E86A5A" },
  myBe: { hair: "haiBim", hairColor: TOC, shirt: "#F2A08A", pants: "#6A7AA0", child: true, tie: "#E86A5A" },
  khai: { hair: "messy", hairColor: "#1C181E", shirt: "#6E7C5A", pants: "#38343C", skin: "#CE9A70", stubble: "#4A3E3A", build: "thin" },
  khaiTre: { hair: "short", hairColor: "#1C181E", shirt: "#8AA8C0", pants: "#38343C", skin: "#CE9A70", build: "thin" },
  bao: { hair: "short", hairColor: "#17131A", shirt: "#7A2A5A", robe: "#7A2A5A", pants: "#2A2028", skin: "#E6BE9A", build: "stout", tap: "thanhCoAoGam thanhCoRia" },
  baoHau: { hair: "short", hairColor: "#17131A", shirt: "#3A8AB0", robe: "#3A8AB0", pants: "#F4F1E8", skin: "#E6BE9A", build: "stout", hauDong: true, belt: "#1F5E80", thread: "#E8D28A", tap: "thanhCoKhanHau thanhCoRia" },
  khach: { hair: "bun", hairColor: TOC, shirt: "#7E8A94", pants: "#33303A", tap: "thanhCoAoKhoac thanhCoCheMat" },
  hanh: { hair: "bun", hairColor: TOC, shirt: "#7E8A94", pants: "#33303A", tap: "thanhCoAoKhoac" },
  dang: { hair: "bun", hairColor: TOC, shirt: "#4A5E96", robe: "#4A5E96", pants: "#F0EADC", headwear: "khanVan", hatColor: "#35457A", trim: "#D8B24A" },
  mo: { hair: "short", hairColor: "#2A2428", shirt: "#F4F4F0", pants: "#2A2C36", skin: "#D8A67C", build: "stout", tap: "thanhCoDaiGia" },
  ban: { hair: "braid", hairColor: TOC, shirt: "#FFFFFF", pants: "#2E3E66", child: true, tie: "#3E9A6A", tap: "thanhCoHocSinh" },
};
export const KHACH: CharacterLook[] = [
  { hair: "greyBun", hairColor: "#C9C6C2", shirt: "#8A5A4A", pants: "#2F2A33", wrinkles: true }, { hair: "short", hairColor: "#2A2428", shirt: "#5A7A96", pants: "#2F2A33", skin: "#CE9A70" }, { hair: "bun", hairColor: "#241E24", shirt: "#B0607A", pants: "#2F2A33" },
  { hair: "short", hairColor: "#4A4446", shirt: "#D8A050", pants: "#2F2A33" }, { hair: "short", hairColor: "#8A8684", shirt: "#7A8A5A", pants: "#3A3A40", skin: "#D8AA80", wrinkles: true }, { hair: "bun", hairColor: "#5A5256", shirt: "#7A6AA0", pants: "#2F2A33", skin: "#E0B48E" },
  { hair: "short", hairColor: TOC, shirt: "#A85A40", pants: "#2F2A33", build: "stout" }, { hair: "greyBun", hairColor: "#ECE8E0", shirt: "#6A6A70", pants: "#2F2A33", wrinkles: true },
];
export const Nguoi: React.FC<{ look: CharacterLook; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; talk?: boolean; mo?: number; loc?: string; xoay?: number }> = ({ look, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, talk, mo = 1, loc, xoay }) => (
  <g transform={xoay ? `rotate(${xoay} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={look} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);
export const uid = (t: string, u: string) => `tc${t}-${u}-`;
export const Nen: React.FC<{ x: number; y: number; i?: number; h?: number; c?: string }> = ({ x, y, i = 0, h = 70, c = "#E8E2D0" }) => {
  const f = useCurrentFrame() + i * 11;
  return <g transform={`translate(${x} ${y})`}><rect x={-9} y={-h} width={18} height={h} fill={c} stroke={LINE} strokeWidth={3} /><path d={`M0 ${-h - 40 + Math.sin(f / 4) * 3} Q14 ${-h - 14} 0 ${-h - 2} Q-14 ${-h - 14} 0 ${-h - 40}Z`} fill="#FFC04A" /><path d={`M0 ${-h - 24} Q6 ${-h - 10} 0 ${-h - 4} Q-6 ${-h - 10} 0 ${-h - 24}Z`} fill="#FFF3C0" /></g>;
};
export const Khoi: React.FC<{ x: number; y: number; h?: number; k?: number; w?: number; n?: number; c?: string }> = ({ x, y, h = 600, k = 0.35, w = 26, n = 3, c = "#F0F4F4" }) => {
  const f = useCurrentFrame();
  return <g fill="none" stroke={c} strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const s = Math.sin(f / 26 + i * 2), q = Math.cos(f / 31 + i); return <path key={i} d={`M${x + (i - n / 2) * 12} ${y} C${x + s * 46} ${y - h * 0.3} ${x - 60 * q + i * 14} ${y - h * 0.55} ${x + s * 90 + (i - 1) * 40} ${y - h}`} strokeWidth={w * (0.5 + i * 0.28)} opacity={k * (0.6 - i * 0.13)} />; })}</g>;
};
/** tối góc */
export const Oi: React.FC<{ k?: number; c?: string }> = ({ k = 0.5, c = "#06060E" }) => { const id = uid("oi", useUid()); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="72%"><stop offset="45%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></g>; };
export const Troi: React.FC<{ a: string; b: string; h?: number }> = ({ a, b, h = H }) => { const id = uid("tr", useUid()); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></linearGradient></defs><rect width={W} height={h} fill={`url(#${id})`} /></g>; };
export const May: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 0.9 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x + f * 0.25} ${y}) scale(${s})`} fill="#FFF" opacity={o}><ellipse rx={90} ry={26} /><ellipse cx={-36} cy={-18} rx={42} ry={30} /><ellipse cx={26} cy={-24} rx={50} ry={36} /></g>; };
/** núi đá vôi Hữu Lũng: chóp tròn dựng đứng */
export const NuiDa: React.FC<{ y?: number; a?: string; b?: string; c?: string }> = ({ y = 900, a = "#8FB0A8", b = "#6E9484", c = "#4E7A5E" }) => (
  <g strokeLinejoin="round">
    <path d={`M0 ${y} V${y - 260} Q60 ${y - 380} 130 ${y - 250} L170 ${y - 200} Q230 ${y - 440} 330 ${y - 390} Q400 ${y - 330} 420 ${y - 180} L520 ${y - 130} Q580 ${y - 330} 680 ${y - 300} Q740 ${y - 260} 760 ${y - 170} Q840 ${y - 470} 960 ${y - 420} Q1040 ${y - 360} 1080 ${y - 210} V${y}Z`} fill={a} />
    <path d={`M0 ${y} V${y - 130} Q90 ${y - 250} 190 ${y - 130} Q260 ${y - 70} 330 ${y - 110} Q420 ${y - 270} 520 ${y - 160} Q600 ${y - 60} 690 ${y - 90} Q780 ${y - 220} 880 ${y - 150} Q980 ${y - 60} 1080 ${y - 130} V${y}Z`} fill={b} />
    {[[240, -320], [300, -260], [880, -340], [940, -260], [640, -220], [80, -270]].map(([x, d], i) => <path key={i} d={`M${x} ${y + d} q14 40 -4 86`} stroke="#FFF" strokeWidth={7} opacity={0.35} fill="none" strokeLinecap="round" />)}
    <path d={`M0 ${y} Q180 ${y - 80} 360 ${y - 30} Q560 ${y - 90} 760 ${y - 34} Q940 ${y - 84} 1080 ${y - 20} V${y + 20} H0Z`} fill={c} />
  </g>
);
export const Gach: React.FC<{ y: number; a: string; v?: number; o?: number }> = ({ y, a, v = 540, o = 0.28 }) => <g><rect y={y} width={W} height={H - y} fill={a} />{[0.05, 0.14, 0.27, 0.44, 0.68].map((t) => <path key={t} d={`M0 ${y + (H - y) * t} H1080`} stroke={LINE} strokeWidth={3} opacity={o} />)}{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${v + (i - 6) * 110} ${y} L${v + (i - 6) * 215} ${H}`} stroke={LINE} strokeWidth={3} opacity={o} />)}</g>;
export const Cay: React.FC<{ x: number; y: number; s?: number; a?: string; b?: string }> = ({ x, y, s = 1, a = "#5E9E4A", b = "#3F7A38" }) => { const f = useCurrentFrame(); const w = Math.sin(f / 24 + x) * 6; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22 0 Q-12 -160 -30 -300 L24 -300 Q14 -150 26 0Z" fill="#7A5434" stroke={LINE} strokeWidth={5} /><g transform={`translate(${w} 0)`} stroke={LINE} strokeWidth={5}><circle cx={-90} cy={-330} r={100} fill={b} /><circle cx={92} cy={-340} r={108} fill={b} /><circle cx={0} cy={-430} r={130} fill={a} /></g><g transform={`translate(${w} 0)`} stroke="#9CCB6A" strokeWidth={6} fill="none" opacity={0.7}><path d="M-60 -470 q30 -30 60 -4 M20 -400 q30 -26 56 0 M-120 -340 q24 -24 48 0" /></g></g>; };
export const XeMay: React.FC<{ x: number; y: number; c?: string; s?: number; flip?: boolean }> = ({ x, y, c = "#C8382A", s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><ellipse cy={4} rx={110} ry={12} fill="#000" opacity={0.2} />{[-72, 74].map((a) => <g key={a}><circle cx={a} cy={-34} r={34} fill="#26222A" stroke={LINE} strokeWidth={4} /><circle cx={a} cy={-34} r={17} fill="#A8B0B8" stroke={LINE} strokeWidth={3} /></g>)}<path d="M-96 -72 Q-60 -92 -30 -84 L10 -60 L44 -120 L62 -116 L74 -70 L40 -44 H-50Z" fill={c} stroke={LINE} strokeWidth={4} strokeLinejoin="round" /><path d="M-92 -84 Q-50 -112 -4 -94 L-10 -80 H-88Z" fill="#2A262E" stroke={LINE} strokeWidth={4} /><path d="M46 -118 L36 -148 M30 -150 L58 -146" stroke={LINE} strokeWidth={7} strokeLinecap="round" /><circle cx={62} cy={-124} r={10} fill="#FFF3B0" stroke={LINE} strokeWidth={3} /></g>
);
export { W, H, LINE };
