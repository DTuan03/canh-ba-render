import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { RongTheu } from "../TrangPhucQuanTranh";
import type { DoTap } from "./kieu";

/* Tập "Điện nhận đặt giá trước" (23/12/2026): NGƯỜI, áo mũ. Đồ vật ở DatGiaChung.tsx.
 * xem DÀN VAI cuối file. */
export const L = "#2B2233";
export const useUid = () => `datGia-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `datGia${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn, giận: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** datGiaMieng<n>: đè miệng nghiêm lên nhân vật trong story ở cảnh n */
export const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`datGiaMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- màu ---------- */
/** áo giá Ông của thầy Cường: lam NGỌC (ngả xanh ngọc), viền và rồng thêu bạc trắng. Khác lam trời (che-thay), lam đậm (chau-nuoc) */
export const LAM = "#1B7A96", LAM_D = "#0E4A5E", LAM_S = "#5EC0D8", BAC_T = "#E6F0F2", AO_YEN = "#B85A48", AO_CUONG = "#34343E", AO_MIT = "#F2C23C", AO_KHOAT = "#4A3628", AO_DT = "#9CC4E0";
export const DA_CUONG = "#D6A47E", DA_YEN = "#EEC8A8", DA_MIT = "#F2D2B4", DA_KHOAT = "#C99A74";

/* ---------- áo, khăn ---------- */
/** khăn xếp: vành cuộn nhiều lớp, chữ nhân trước trán. c = màu khăn */
export const KhanXep: React.FC<{ c: string; d: string; s?: string }> = ({ c, d, s }) => (
  <g strokeLinejoin="round">
    <path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill={c} stroke={L} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke={d} strokeWidth={3} fill="none" />)}
    <path d="M72 74 L100 30 L128 74" stroke={s ?? d} strokeWidth={4} fill="none" />
    <path d="M45 78 Q100 60 155 78" stroke={s ?? d} strokeWidth={4} fill="none" />
  </g>
);
/** áo giá Ông Bảy (lam ngọc): cổ giao lĩnh viền bạc, đai lam đậm, rồng thêu bạc hai vạt. quy: vạt ngắn (ngồi, quỳ) */
const AoOng: React.FC<{ quy?: boolean; uot?: boolean }> = ({ quy, uot }) => { const h = quy ? 300 : 362; return <g strokeLinejoin="round">
  <path d="M74 130 L100 176 L126 130" stroke={L} strokeWidth={13} fill="none" /><path d="M74 130 L100 176 L126 130" stroke={BAC_T} strokeWidth={8} fill="none" /><path d="M84 130 L100 158 L116 130Z" fill="#F4F0E4" stroke={L} strokeWidth={2} />
  <path d="M52 206 H148 V226 H52Z" fill={LAM_D} stroke={L} strokeWidth={2.4} />{[70, 100, 130].map((x) => <circle key={x} cx={x} cy={216} r={5} fill={BAC_T} stroke={L} strokeWidth={1} />)}
  <g transform={`translate(72 ${quy ? 262 : 290})`} opacity={0.9}><RongTheu s={0.34} /></g><g transform={`translate(128 ${quy ? 262 : 300})`} opacity={0.9}><RongTheu s={0.34} flip /></g>
  <path d={`M44 ${h - 14} Q100 ${h - 2} 156 ${h - 14}`} stroke={BAC_T} strokeWidth={5} fill="none" /><path d={`M46 ${h - 24} q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`} stroke={LAM_S} strokeWidth={3} fill="none" />
  {uot && <g fill="#0A3444" opacity={0.45}><path d="M60 140 Q100 170 140 140 L146 200 Q100 230 54 200Z" /><ellipse cx={78} cy={250} rx={18} ry={30} /><ellipse cx={126} cy={244} rx={16} ry={26} /></g>}</g>; };
/** tạp dề chị Yến: trắng ngà, dây quàng cổ, túi trước; hoa nhỏ trên áo đỏ gạch */
const TapDe: React.FC = () => <g strokeLinejoin="round">{[[70, 152], [130, 160], [64, 190], [136, 196]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#F2D0B8" />)}<path d="M80 134 Q100 150 120 134" stroke="#EDE4D0" strokeWidth={5} fill="none" /><path d="M66 180 H134 L140 262 H60Z" fill="#EDE4D0" stroke={L} strokeWidth={2.6} /><path d="M80 214 H120 V238 H80Z" fill="none" stroke="#B8AE98" strokeWidth={2.4} /><ellipse cx={118} cy={250} rx={8} ry={5} fill="#C8A888" opacity={0.6} /></g>;
/** áo phông Cường: in chữ nhỏ, dây chuyền vàng */
const AoPhong: React.FC = () => <g><path d="M80 130 Q100 150 120 130" stroke="#1E1E26" strokeWidth={6} fill="none" /><path d="M84 134 Q100 168 116 134" stroke="#E8C050" strokeWidth={2.6} fill="none" /><rect x={80} y={180} width={40} height={30} rx={4} fill="#5A5A6A" /><path d="M86 190 H114 M86 200 H108" stroke="#9A9AAA" strokeWidth={3} /></g>;
/** áo thợ hàn xưởng tàu (hồi tưởng): xanh lá xám, túi ngực, vệt cháy xém */
const AoHan: React.FC = () => <g strokeLinejoin="round"><path d="M80 130 L100 150 L120 130" stroke="#3A4A40" strokeWidth={5} fill="none" /><path d="M100 150 V262" stroke="#3A4A40" strokeWidth={3} /><rect x={66} y={170} width={26} height={24} fill="none" stroke="#3A4A40" strokeWidth={2.4} /><rect x={108} y={170} width={26} height={24} fill="none" stroke="#3A4A40" strokeWidth={2.4} />{[[74, 232], [124, 218], [88, 246]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill="#2A2A24" opacity={0.6} />)}</g>;
/** áo bảo hộ cam, hai sọc phản quang */
const AoBaoHo: React.FC = () => <g><path d="M54 196 H146 M54 236 H146" stroke="#E8F0E0" strokeWidth={9} /><path d="M54 196 H146 M54 236 H146" stroke="#B8C8C8" strokeWidth={2} /><path d="M82 130 L100 148 L118 130" stroke="#B85A1A" strokeWidth={5} fill="none" /></g>;
/** áo the cung văn: cổ đứng, khuy tết */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#33241A" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#2A1C14" strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8A870" strokeWidth={4} strokeLinecap="round" />)}</g>;
/** áo hầu dâng, đệ tử: lam nhạt viền trắng */
const AoDeTu: React.FC = () => <g><path d="M78 130 L100 166 L122 130" stroke="#F4F2EA" strokeWidth={6} fill="none" /><path d="M54 206 H146 V220 H54Z" fill="#6A9AC0" stroke={L} strokeWidth={2} /></g>;
const MoHoi: React.FC<{ f: number }> = ({ f }) => <g fill="#CFEFFF" stroke={L} strokeWidth={1.2}>{[[62, 60], [140, 70], [70, 108], [134, 112]].map(([x, y], i) => <path key={i} d={`M${x} ${y + ((f / 3 + i * 7) % 14)} q-5 9 0 13 q5 -4 0 -13Z`} />)}</g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  datGiaAoOng: { than: ({ back }) => (back ? null : <AoOng />) }, datGiaAoOngQuy: { than: ({ back }) => (back ? null : <AoOng quy />) }, datGiaAoOngUot: { than: ({ back }) => (back ? null : <AoOng quy uot />) },
  datGiaKhanOng: { dau: () => <KhanXep c={LAM} d={LAM_D} s={BAC_T} /> },
  datGiaKhanDen: { dau: () => <KhanXep c="#2A2228" d="#4A3E44" /> },
  datGiaTapDe: { than: ({ back }) => (back ? null : <TapDe />) }, datGiaAoPhong: { than: ({ back }) => (back ? null : <AoPhong />) },
  datGiaAoHan: { than: ({ back }) => (back ? null : <AoHan />) }, datGiaBaoHo: { than: ({ back }) => (back ? null : <AoBaoHo />) },
  datGiaAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, datGiaDeTu: { than: ({ back }) => (back ? null : <AoDeTu />) },
  datGiaMoHoi: { dau: ({ f, back }) => (back ? null : <MoHoi f={f} />) },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-dat-gia-ong-bay.py, script đọc thẳng TL) ----------
 * CƯỜNG 38: tóc ngắn vuốt, da nâu, áo phông xám đen, dây chuyền · giá Ông: áo lam ngọc thêu rồng bạc, khăn xếp lam ngọc
 * YẾN 36: tóc búi, áo đỏ gạch hoa nhỏ, tạp dề trắng ngà · MÍT 12: tóc tết, áo phông vàng nghệ · ÔNG KHOÁT 68: tóc bạc, khăn xếp đen, áo the nâu */
const D = "#1F181E";
const CUONG: CharacterLook = { hair: "short", hairColor: "#1E181C", skin: DA_CUONG, shirt: AO_CUONG, pants: "#2A2A30", tap: "datGiaAoPhong" };
const ONG: CharacterLook = { hair: "short", hairColor: "#1E181C", skin: DA_CUONG, shirt: LAM, robe: LAM, trim: BAC_T, pants: LAM_D, tap: "datGiaAoOng datGiaKhanOng" };
const YEN: CharacterLook = { hair: "bun", hairColor: "#2A1E22", skin: DA_YEN, shirt: AO_YEN, pants: "#3A3040", tap: "datGiaTapDe" };
export const TL: Record<string, CharacterLook> = {
  cuong: CUONG, cuongTre: { ...CUONG, skin: "#DCAE88", shirt: "#5E7A66", pants: "#3A4A40", tap: "datGiaAoHan" }, cuongBaoHo: { ...CUONG, shirt: "#E8802A", pants: "#3A3A44", tap: "datGiaBaoHo" },
  cuongThuong: { ...CUONG, shirt: "#8A8070", tap: "", collar: "soMi" },
  cuongLam: ONG, cuongLamQuy: { ...ONG, tap: "datGiaAoOngQuy datGiaKhanOng" }, cuongUot: { ...ONG, tap: "datGiaAoOngUot datGiaKhanOng datGiaMoHoi" },
  yen: YEN, yenCuoi: { ...YEN, shirt: "#C8282E", robe: "#C8282E", trim: "#F0C252", tap: "" }, yenToi: { ...YEN, skin: "#E2BC9C" },
  mit: { hair: "braid", hairColor: D, skin: DA_MIT, shirt: AO_MIT, pants: "#3A4A7A" },
  khoat: { hair: "short", hairColor: "#C8C2BE", skin: DA_KHOAT, shirt: AO_KHOAT, robe: AO_KHOAT, pants: "#2A2220", wrinkles: true, tap: "datGiaAoThe datGiaKhanDen" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: "#E0B894" },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#6E8C9A", pants: "#34343E" },
  dt1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: AO_DT, robe: AO_DT, trim: "#F4F2EA", pants: "#F1ECE0", tap: "datGiaDeTu" },
  dt2: { hair: "short", hairColor: D, skin: "#D8A47C", shirt: AO_DT, robe: AO_DT, trim: "#F4F2EA", pants: "#F1ECE0", tap: "datGiaDeTu" },
  dt3: { hair: "bun", hairColor: "#4A2A20", skin: "#E4BC98", shirt: AO_DT, robe: AO_DT, trim: "#F4F2EA", pants: "#F1ECE0", tap: "datGiaDeTu" },
  dt4: { hair: "short", hairColor: D, skin: "#E8C0A0", shirt: AO_DT, robe: AO_DT, trim: "#F4F2EA", pants: "#F1ECE0", tap: "datGiaDeTu" },
  thay: { hair: "short", hairColor: D, skin: "#E2B48E", shirt: "#C8282E", robe: "#C8282E", trim: "#F0C252", pants: "#C8282E", build: "stout" },
  k1: { hair: "short", hairColor: D, skin: "#CE9C74", shirt: "#6A8A3E", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#3AA0A8", pants: "#33303A" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#B05A6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#F0E2C0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "bun", hairColor: "#4A2A20", skin: "#F2D2B4", shirt: "#E8A8B8", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#C87A3A", pants: "#33303A" }, k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#E8B83A", pants: "#5A3A4A" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#7A6A9A", pants: "#33303A", wrinkles: true, glasses: true },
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
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; chiTay?: boolean; lat?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~350; đầu ở (x, y − 300·s), quỳ thì (x, y − 224·s). t/p = điểm bàn tay bên trái/phải KHUNG (tọa độ khung) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, them, khongT, khongP, mieng, chiTay }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1, mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g><ellipse cx={100} cy={384} rx={quy ? 66 : 54} ry={8} fill="#000" opacity={0.2} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{[73, 127].map((c) => <circle key={c} cx={c + nhin * 0.5} cy={102} r={9} fill="#E9A3A0" opacity={0.42} />)}
        <Hair look={look} />{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      </g>}{!tSau && T}{!pSau && Ph}
    </g>
  );
};
