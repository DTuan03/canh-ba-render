import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Chữ Ông Hoàng Chín viết lúc ngự, hai triệu một chữ" (24/12/2026): NGƯỜI, áo mũ. Chữ, khay, đồ vật ở ChuOngChu.tsx.
 * Dàn vai ở cuối file (khớp K.CAST trong scripts/build-chu-ong-chin-viet.py). */
export const L = "#241A1E";
export const useUid = () => `chuOng-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: theo đúng nhịp giọng của cảnh story dùng bối cảnh + biến thể ấy ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `chuOng${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
/** áo the đen giá Ông Hoàng Chín (thầy Cảo): đen ánh nâu, chữ thọ chìm, sóng nước ở gấu, cổ trong trắng */
export const THE = "#1C181C", THE_S = "#3A3236", TRANG = "#F2EEE4", NAU_DO = "#6A2A20";
export const DA_CAO = "#D6A882", DA_GIAO = "#D2A880", DA_CU = "#CF9A72";

/* ---------- áo, khăn ---------- */
/** khăn xếp: vành cuộn nhiều lớp, chữ nhân trước trán */
export const KhanXep: React.FC<{ c: string; d: string; s?: string }> = ({ c, d, s }) => (
  <g strokeLinejoin="round">
    <path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill={c} stroke={L} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke={d} strokeWidth={3} fill="none" />)}
    <path d="M72 74 L100 30 L128 74" stroke={s ?? d} strokeWidth={4} fill="none" />
    <path d="M45 78 Q100 60 155 78" stroke={s ?? d} strokeWidth={4} fill="none" />
  </g>
);
/** chữ thọ tròn chìm (hoa văn, không phải chữ đọc được) */
const ThoTron: React.FC<{ x: number; y: number; r?: number; c: string }> = ({ x, y, r = 9, c }) => <g transform={`translate(${x} ${y})`} fill="none" stroke={c} strokeWidth={1.6}><circle r={r} /><path d={`M${-r * 0.6} 0 H${r * 0.6} M0 ${-r * 0.6} V${r * 0.6} M${-r * 0.4} ${-r * 0.35} H${r * 0.4} M${-r * 0.4} ${r * 0.35} H${r * 0.4}`} /></g>;
/** áo the đen giá Ông: cổ giao lĩnh, cổ trong trắng, chữ thọ chìm, sóng nước gấu. quy: vạt ngắn */
const AoThe: React.FC<{ quy?: boolean }> = ({ quy }) => { const h = quy ? 300 : 362; return <g strokeLinejoin="round">
  <path d="M74 130 L100 176 L126 130" stroke={L} strokeWidth={12} fill="none" /><path d="M74 130 L100 176 L126 130" stroke={THE_S} strokeWidth={7} fill="none" /><path d="M84 130 L100 160 L116 130Z" fill={TRANG} stroke={L} strokeWidth={2} />
  {[[70, 196], [130, 204], [80, 240], [122, 246]].map(([x, y], i) => <ThoTron key={i} x={x} y={y} c="#4A4046" />)}
  <path d="M100 176 V262" stroke="#0E0C0E" strokeWidth={2.4} />
  <path d={`M46 ${h - 30} q9 -9 18 0 t18 0 t18 0 t18 0 t18 0 t18 0`} stroke="#5A5056" strokeWidth={3} fill="none" /><path d={`M44 ${h - 14} Q100 ${h - 4} 156 ${h - 14}`} stroke="#4A4046" strokeWidth={4} fill="none" />
</g>; };
/** áo the nâu đỏ của thầy Cảo lúc thường: khuy tết vàng */
const AoTheNau: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#4A1A14" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#3A120C" strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#D8B060" strokeWidth={4} strokeLinecap="round" />)}<circle cx={100} cy={150} r={4} fill="#E8C060" /></g>;
/** áo bông cũ ông giáo: chần trám, cài kín cổ, cúc vải */
const AoBong: React.FC = () => <g strokeLinejoin="round"><path d="M80 128 Q100 138 120 128 V140 Q100 150 80 140Z" fill="#3E4A3A" stroke={L} strokeWidth={2.4} />{[[62, 160], [92, 160], [122, 160], [62, 200], [92, 200], [122, 200], [62, 240], [92, 240], [122, 240]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l14 14 l14 -14`} stroke="#3A4434" strokeWidth={2} fill="none" />)}<path d="M100 142 V262" stroke="#2E3828" strokeWidth={3} />{[158, 188, 218, 246].map((y) => <circle key={y} cx={100} cy={y} r={4} fill="#C8BC9A" stroke={L} strokeWidth={1.2} />)}</g>;
/** áo sơ mi trắng ông giáo hồi trẻ: túi ngực, bút cài */
const SoMi: React.FC = () => <g><path d="M84 128 L100 146 L116 128" stroke="#D8D4C8" strokeWidth={5} fill="none" /><path d="M100 146 V262" stroke="#D0CCC0" strokeWidth={2.4} /><rect x={66} y={168} width={24} height={22} fill="none" stroke="#C8C4B8" strokeWidth={2} /><path d="M72 160 V182" stroke="#2A4A8A" strokeWidth={4} strokeLinecap="round" /></g>;
/** áo da ông Cự: khóa kéo, cổ bẻ, dây chuyền vàng to */
const AoDa: React.FC = () => <g strokeLinejoin="round"><path d="M76 128 L92 160 L100 146 L108 160 L124 128" fill="#2A1C16" stroke={L} strokeWidth={2.4} /><path d="M86 134 Q100 168 114 134" stroke="#E8C050" strokeWidth={4} fill="none" /><path d="M100 160 V262" stroke="#9A9AA4" strokeWidth={3} strokeDasharray="4 3" /><path d="M64 150 Q70 200 64 250 M136 150 Q130 200 136 250" stroke="#5A4034" strokeWidth={3} fill="none" opacity={0.7} /></g>;
/** áo hầu dâng: áo dài vàng đất, viền trắng */
const AoHauDang: React.FC = () => <g><path d="M78 130 L100 166 L122 130" stroke="#F4EEDC" strokeWidth={6} fill="none" /><path d="M54 206 H146 V218 H54Z" fill="#A8742A" stroke={L} strokeWidth={2} /></g>;
/** áo cung văn: áo dài xanh rêu, khuy tết */
const AoCungVan: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#2A3A2C" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#22302A" strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8B070" strokeWidth={4} strokeLinecap="round" />)}</g>;
/** áo len mẹ tôi: vặn thừng */
const AoLen: React.FC = () => <g fill="none">{[76, 100, 124].map((x) => <path key={x} d={`M${x} 140 q6 10 0 20 q-6 10 0 20 q6 10 0 20 q-6 10 0 20 q6 10 0 20`} stroke="#5A3058" strokeWidth={3} />)}<path d="M82 130 Q100 142 118 130" stroke="#5A3058" strokeWidth={5} /></g>;
/** áo khoác tôi: khóa kéo, mũ trùm sau gáy */
const AoKhoac: React.FC = () => <g><path d="M76 128 Q100 120 124 128 L120 138 Q100 132 80 138Z" fill="#2E5070" stroke={L} strokeWidth={2} /><path d="M100 136 V262" stroke="#C8CCD4" strokeWidth={2.4} /><path d="M70 220 H90 M110 220 H130" stroke="#2A4A66" strokeWidth={3} /></g>;
/** khăn vấn nâu bà Mến (Roi chỉ vẽ tóc) */
const KhanVan: React.FC = () => <g strokeLinejoin="round"><path d="M48 76 Q44 28 100 24 Q156 28 152 76 Q130 58 100 58 Q70 58 48 76Z" fill="#5B3A2E" stroke={L} strokeWidth={3} /><path d="M54 66 Q100 44 146 66 M58 52 Q100 34 142 52" stroke="#4A2C20" strokeWidth={3} fill="none" /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  chuOngAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, chuOngAoTheQuy: { than: ({ back }) => (back ? null : <AoThe quy />) },
  chuOngKhanDen: { dau: () => <KhanXep c={THE} d="#3A3236" s="#4A4046" /> },
  chuOngKhanNau: { dau: () => <KhanXep c="#4A3424" d="#2E2016" /> },
  chuOngAoTheNau: { than: ({ back }) => (back ? null : <AoTheNau />) },
  chuOngAoBong: { than: ({ back }) => (back ? null : <AoBong />) }, chuOngSoMi: { than: ({ back }) => (back ? null : <SoMi />) },
  chuOngAoDa: { than: ({ back }) => (back ? null : <AoDa />) }, chuOngHauDang: { than: ({ back }) => (back ? null : <AoHauDang />) },
  chuOngCungVan: { than: ({ back }) => (back ? null : <AoCungVan />) }, chuOngAoLen: { than: ({ back }) => (back ? null : <AoLen />) },
  chuOngAoKhoac: { than: ({ back }) => (back ? null : <AoKhoac />) }, chuOngKhanVan: { dau: ({ back }) => (back ? null : <KhanVan />) },
};

/* ---------- DÀN VAI ----------
 * THẦY CẢO ~55: tóc chải ngược, mặt đầy, áo the nâu đỏ · giá Ông: áo the đen, khăn xếp đen, cổ trong trắng
 * ÔNG GIÁO HOÀNH 84: tóc bạc, gầy, kính, áo bông xanh rêu cài kín cổ · hồi trẻ: tóc đen, sơ mi trắng
 * ÔNG CỰ ~50: đậm người, áo da nâu đen, dây chuyền vàng · TÔI: tóc rối, áo khoác lam · MẸ: tóc búi, áo len tím
 * hầu dâng áo dài vàng đất · cung văn áo dài xanh rêu khăn xếp nâu · bà Mến: khăn vấn nâu, áo nâu */
const D = "#1D1618";
const CAO: CharacterLook = { hair: "short", hairColor: "#2A2226", skin: DA_CAO, shirt: NAU_DO, robe: NAU_DO, pants: "#3A1A14", build: "stout", stubble: "#5A4A44", tap: "chuOngAoTheNau" };
const ONG: CharacterLook = { hair: "short", hairColor: "#2A2226", skin: DA_CAO, shirt: THE, robe: THE, trim: TRANG, pants: THE, build: "stout", tap: "chuOngAoThe chuOngKhanDen" };
const GIAO: CharacterLook = { hair: "short", hairColor: "#E6E2DC", skin: DA_GIAO, shirt: "#56624E", pants: "#3A3630", build: "thin", wrinkles: true, glasses: true, tap: "chuOngAoBong" };
const HD: CharacterLook = { hair: "bun", hairColor: D, skin: "#EEC8A6", shirt: "#C8963E", robe: "#C8963E", trim: "#F4EEDC", pants: "#F1ECE0", tap: "chuOngHauDang" };
export const TL: Record<string, CharacterLook> = {
  cao: CAO, caoOng: ONG, caoOngQuy: { ...ONG, tap: "chuOngAoTheQuy chuOngKhanDen" }, caoTrum: { ...ONG, tap: "chuOngAoTheQuy" },
  giao: GIAO, giaoTre: { ...GIAO, hairColor: "#1E181C", skin: "#DDB08A", wrinkles: false, build: undefined, shirt: "#F2F0E8", pants: "#4A4A52", tap: "chuOngSoMi" },
  cu: { hair: "short", hairColor: "#16121A", skin: DA_CU, shirt: "#3A2A22", pants: "#26262C", build: "stout", tap: "chuOngAoDa" },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#3E6A8A", pants: "#2E2E36", tap: "chuOngAoKhoac" },
  be: { hair: "short", hairColor: D, skin: "#F0D0B2", shirt: "#F4F2EA", pants: "#3A5A8A", child: true },
  beXom: { hair: "haiBim", hairColor: D, skin: "#EECBA8", shirt: "#E87A5A", pants: "#3A4A7A", child: true },
  beXom2: { hair: "short", hairColor: D, skin: "#DDB08C", shirt: "#4A9A6A", pants: "#3A3A4A", child: true },
  me: { hair: "bun", hairColor: "#2A2024", skin: "#E8C2A0", shirt: "#8A5288", pants: "#33303A", tap: "chuOngAoLen" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: "#E0B894", tap: "chuOngKhanVan" },
  hd1: HD, hd2: { ...HD, hair: "short", skin: "#D8A47C" }, hd3: { ...HD, hairColor: "#4A2A20", skin: "#E4BC98" },
  cv: { hair: "short", hairColor: "#8A8480", skin: "#C99A74", shirt: "#3E5A44", robe: "#3E5A44", pants: "#2A2A24", wrinkles: true, tap: "chuOngCungVan chuOngKhanNau" },
  k1: { hair: "short", hairColor: D, skin: "#CE9C74", shirt: "#6A8A3E", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#3AA0A8", pants: "#33303A" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#B05A6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#E0D2B0", pants: "#4A443C", wrinkles: true },
  k5: { hair: "bun", hairColor: "#4A2A20", skin: "#F2D2B4", shirt: "#E8A8B8", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#C87A3A", pants: "#33303A" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#5A7AB8", pants: "#5A3A4A" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#7A6A9A", pants: "#33303A", wrinkles: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg>
);

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "lim" | "xa"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; chiTay?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~350; đầu ở (x, y − 300·s), quỳ/ngồi chiếu thì (x, y − 224·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat: lim = mắt lim dim, nhìn xa (giá Ông về thật) · xa = mắt mở, con ngươi nhỏ, không chớp */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, them, khongT, khongP, mieng, chiTay }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1, mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = mat === "xa" ? 1 : cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g><ellipse cx={100} cy={384} rx={quy ? 66 : 54} ry={8} fill="#000" opacity={0.2} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{[73, 127].map((c) => <circle key={c} cx={c + nhin * 0.5} cy={102} r={9} fill="#E9A3A0" opacity={0.3} />)}
        <Hair look={look} />{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.stubble && <path d="M76 104 Q100 132 124 104" stroke={look.stubble} strokeWidth={7} fill="none" opacity={0.25} strokeLinecap="round" />}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          : mat === "lim" ? <g>{[85, 115].map((c) => <g key={c}><path d={`M${c - 9} 84 Q${c} 80 ${c + 9} 84`} stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" /><ellipse cx={c + nhin} cy={88} rx={4.2} ry={2.6} fill={L} /></g>)}</g>
          : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : mat === "xa" ? 3.6 : 4.6} ry={(mat === "to" ? 7.5 : mat === "xa" ? 4.4 : 5.6) * b} fill={L} />{b > 0.5 && mat !== "xa" && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.18)"><circle cx={85} cy={87} r={12} /><circle cx={115} cy={87} r={12} /><path d="M97 87 H103 M73 85 L56 80 M127 85 L144 80" /></g>}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      </g>}{!tSau && T}{!pSau && Ph}
    </g>
  );
};

/** tóc nhìn từ sau gáy (Ng back với tóc bạc/sáng dễ thành khối trắng trơn): x, y, size như Ng. c = màu tóc */
export const TocLung: React.FC<{ x: number; y: number; size: number; c?: string; d?: string }> = ({ x, y, size, c = "#C8C2BA", d = "#7A746C" }) => { const k = size / 900; return <g transform={`translate(${x} ${y - 0.79 * size}) scale(${k})`} strokeLinecap="round"><circle r={112} fill={c} stroke={L} strokeWidth={6} />{[-70, -40, -12, 16, 44, 72].map((dx, i) => <path key={i} d={`M${dx * 0.9} -100 Q${dx} -20 ${dx * 1.1} 70`} stroke={d} strokeWidth={6} fill="none" opacity={0.7} />)}<path d="M-96 50 Q0 96 96 50" stroke={d} strokeWidth={8} fill="none" /><ellipse cx={-112} cy={10} rx={16} ry={26} fill="#C99A74" stroke={L} strokeWidth={5} /><ellipse cx={112} cy={10} rx={16} ry={26} fill="#C99A74" stroke={L} strokeWidth={5} /></g>; };
