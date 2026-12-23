import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Tượng Chầu biến khỏi đền, cả làng bảo tại tôi chửa hoang" (23/12/2026): NGƯỜI, áo mũ. Đồ vật ở TuongChauChung.tsx.
 * NHẠN (24): áo cánh NÂU, quần đen, tóc tết một bím, bụng sáu tháng (khóa tuongChauBung) · sau sinh bế con gái (38).
 * ÔNG THỰ (68): gầy, tóc bạc ngắn, râu cằm thưa bạc; ở đền mặc ÁO THE ĐEN cũ sờn, khăn xếp; ở nhà áo cánh xám bạc.
 * BÀ THOAN (66): khăn vấn nhung đen, áo cánh TÍM THAN, chùm chìa khóa đền ở thắt lưng.
 * GIÁ CHẦU BÁT (cô Vân): áo VÀNG thêu phượng đỏ, khăn vàng dải đỏ, đai đỏ. Lúc chưa khai khăn: trùm khăn phủ diện đỏ. */
const L = "#2B2233";
export const useUid = () => `tuongChau-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const AO_NHAN = "#8A5A3A", DA_NHAN = "#EBC3A0", AO_THU = "#8E969A", THE = "#2A2630", DA_THU = "#C99A72", AO_THOAN = "#4A3A72", DA_THOAN = "#D8A880", VANG = "#F4C22E", VANG2 = "#D89A18", DO = "#C8281E";

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `tuongChau${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** tuongChauMieng<n>: đè miệng nghiêm lên nhân vật trong story ở cảnh n; script dựng tự gắn */
export const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`tuongChauMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- áo, bụng, râu, khăn ---------- */
/** bụng sáu tháng: vạt áo nâu căng tròn, gấu áo vểnh lên */
const Bung: React.FC<{ c?: string }> = ({ c = AO_NHAN }) => <g strokeLinejoin="round"><path d="M56 196 Q50 252 70 270 Q104 292 140 272 Q160 250 150 196 Q104 176 56 196Z" fill={c} stroke={L} strokeWidth={3} /><path d="M120 204 Q146 226 138 262" stroke="#FFF" strokeWidth={6} opacity={0.22} fill="none" strokeLinecap="round" /><path d="M66 250 Q100 268 136 252" stroke="#5A3622" strokeWidth={2.6} fill="none" opacity={0.7} /><path d="M100 150 V200" stroke="#5A3622" strokeWidth={2.4} />{[164, 184].map((y) => <circle key={y} cx={100} cy={y} r={3.2} fill="#E8D6B8" stroke={L} strokeWidth={1.2} />)}<path d="M84 130 Q100 146 116 130" stroke="#E8D6B8" strokeWidth={4} fill="none" /></g>;
/** áo the đen cũ, sờn vai, cổ trắng */
const AoThe: React.FC = () => <g strokeLinejoin="round"><path d="M86 128 L100 160 L114 128" stroke="#F2EEE4" strokeWidth={9} fill="none" /><path d="M100 160 Q120 170 128 200 V262" stroke="#4A4652" strokeWidth={3} fill="none" />{[176, 204, 232].map((y) => <circle key={y} cx={122} cy={y} r={3} fill="#C8B888" />)}<path d="M62 150 Q70 146 76 154 M134 146 Q128 150 130 160" stroke="#6A6672" strokeWidth={4} opacity={0.8} fill="none" /><path d="M66 200 l8 6 l-6 4 M134 230 l-8 4" stroke="#5A5662" strokeWidth={2.4} fill="none" /></g>;
/** khăn xếp đen của ông thủ từ */
const KhanXep: React.FC = () => <g strokeLinejoin="round"><path d="M48 66 Q46 30 100 26 Q154 30 152 66 Q100 52 48 66Z" fill="#1E1A24" stroke={L} strokeWidth={3} />{[40, 50, 60].map((y) => <path key={y} d={`M${52 + (y - 40) * 0.1} ${y} Q100 ${y - 14} ${148 - (y - 40) * 0.1} ${y}`} stroke="#4A4658" strokeWidth={2.4} fill="none" />)}</g>;
/** râu cằm thưa bạc (không dùng beard chung: trông như răng) */
const RauThu: React.FC = () => <g strokeLinejoin="round"><path d="M86 128 Q100 133 114 128 Q112 146 100 158 Q88 146 86 128Z" fill="#EEEAE2" stroke="#A8A49C" strokeWidth={2.4} /><path d="M94 136 q2 8 4 14 M104 136 q-1 8 -3 14" stroke="#C8C4BC" strokeWidth={1.8} fill="none" strokeLinecap="round" /><path d="M84 112 q-10 4 -14 12 q8 -2 14 -6Z M116 112 q10 4 14 12 q-8 -2 -14 -6Z" fill="#EEEAE2" stroke="#A8A49C" strokeWidth={2} /></g>;
const MaHop: React.FC = () => <g fill="none" strokeLinecap="round"><path d="M64 100 Q72 112 72 126 M136 100 Q128 112 128 126" stroke="#9A6E52" strokeWidth={4} opacity={0.8} /><path d="M76 94 Q85 99 94 94 M106 94 Q115 99 124 94" stroke="#8A5E62" strokeWidth={4} opacity={0.6} /></g>;
/** chùm chìa khóa đồng bên hông */
const ChiaKhoa: React.FC = () => { const f = useCurrentFrame(), w = Math.sin(f / 9) * 3; return <g transform={`translate(136 226) rotate(${w})`} strokeLinecap="round"><circle r={9} fill="none" stroke={L} strokeWidth={6} /><circle r={9} fill="none" stroke="#E0B040" strokeWidth={3} />{[-14, 0, 14].map((a, i) => <g key={a} transform={`rotate(${a})`}><path d={`M0 9 V${34 + i * 4}`} stroke={L} strokeWidth={6} /><path d={`M0 9 V${34 + i * 4}`} stroke="#E0B040" strokeWidth={3} /><path d={`M0 ${30 + i * 4} h6 M0 ${24 + i * 4} h5`} stroke="#E0B040" strokeWidth={3} /></g>)}</g>; };
/** khăn vấn nhung đen (bà Thoan) */
const KhanThoan: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d={back ? "M44 80 Q36 20 100 16 Q164 20 156 80 Q100 70 44 80Z" : "M44 76 Q36 22 100 18 Q164 22 156 76 Q130 56 100 58 Q70 56 44 76Z"} fill="#1E1A26" stroke={L} strokeWidth={3} />{[0, 1, 2].map((k) => <path key={k} d={`M${50 + k * 3} ${66 - k * 14} Q100 ${42 - k * 16} ${150 - k * 3} ${66 - k * 14}`} stroke="#4A4458" strokeWidth={2.6} fill="none" />)}</g>;
/** áo giá Chầu Bát: vàng, thêu phượng đỏ, đai đỏ tua, cổ đỏ */
const AoChau: React.FC<{ quy?: boolean }> = ({ quy }) => { const f = useCurrentFrame(), h = quy ? 300 : 362; return <g strokeLinejoin="round" strokeLinecap="round">
  <path d="M80 128 L100 162 L120 128" stroke={L} strokeWidth={12} fill="none" /><path d="M80 128 L100 162 L120 128" stroke={DO} strokeWidth={7} fill="none" />
  <g transform="translate(100 196)"><path d="M-30 6 Q-10 -26 18 -14 Q30 -28 40 -16 Q28 -10 24 2 Q34 16 14 22 Q-6 26 -30 6Z" fill={DO} stroke={L} strokeWidth={2} /><path d="M-26 6 Q-40 22 -50 14 M-20 10 Q-30 30 -42 28" stroke={DO} strokeWidth={4} fill="none" /><circle cx={26} cy={-14} r={2.4} fill="#FFF3B0" /></g>
  <path d="M54 216 H146 V236 H54Z" fill={DO} stroke={L} strokeWidth={2.4} /><path d="M58 226 H142" stroke={VANG} strokeWidth={3} strokeDasharray="6 4" />
  {[84, 116].map((x, i) => <path key={x} d={`M${x} 236 q${Math.sin(f / 9 + i) * 4} 40 ${Math.sin(f / 11 + i) * 6} ${quy ? 50 : 96}`} stroke={DO} strokeWidth={7} fill="none" />)}
  <path d={`M44 ${h - 18} Q100 ${h - 6} 156 ${h - 18}`} stroke={DO} strokeWidth={8} fill="none" opacity={0.9} /></g>; };
/** khăn vàng giá Chầu: vành vàng, dải đỏ hai bên, hạt ngọc */
const KhanChau: React.FC<{ f: number; back: boolean }> = ({ f, back }) => { const w = Math.sin(f / 14) * 4; return <g strokeLinejoin="round">{[44, 156].map((x, i) => <path key={x} d={`M${x} 70 q${(i ? 8 : -8) + w} 60 ${(i ? 4 : -4) + w} 120`} stroke={DO} strokeWidth={9} fill="none" strokeLinecap="round" />)}<path d={back ? "M40 84 Q30 16 100 10 Q170 16 160 84 Q100 70 40 84Z" : "M40 80 Q30 14 100 8 Q170 14 160 80 Q130 52 100 54 Q70 52 40 80Z"} fill={VANG} stroke={L} strokeWidth={3} />{!back && <g><path d="M44 74 Q72 46 100 48 Q128 46 156 74" stroke={L} strokeWidth={10} fill="none" /><path d="M44 74 Q72 46 100 48 Q128 46 156 74" stroke={DO} strokeWidth={6} fill="none" /><path d="M54 52 Q100 18 146 52 M62 34 Q100 6 138 34" stroke={VANG2} strokeWidth={3} fill="none" /><path d="M100 14 L110 30 L100 44 L90 30Z" fill={DO} stroke={L} strokeWidth={2} /><circle cx={100} cy={30} r={4} fill="#FFF3B0" />{[68, 132].map((x) => <circle key={x} cx={x} cy={40} r={4.4} fill="#E8F0F6" stroke={L} strokeWidth={1.4} />)}</g>}</g>; };
/** khăn phủ diện đỏ trùm kín đầu (lúc chưa khai khăn) */
const PhuDien: React.FC<{ f: number }> = ({ f }) => { const w = Math.sin(f / 5) * 3; return <g strokeLinejoin="round"><path d={`M30 96 Q22 10 100 6 Q178 10 170 96 Q${176 + w} 150 ${164 + w} 176 Q100 ${190 + w} ${36 - w} 176 Q${24 - w} 150 30 96Z`} fill={DO} stroke={L} strokeWidth={3} /><path d="M50 60 Q100 20 150 60 M40 120 Q100 150 160 120" stroke="#E8584A" strokeWidth={4} fill="none" />{vach(9).map((_, i) => <path key={i} d={`M${44 + i * 14} ${176 + (i % 2) * 3} v14`} stroke={VANG} strokeWidth={4} strokeLinecap="round" />)}</g>; };
/** tóc tết một bím thả vai (Nhạn) */
const TocNhan: React.FC<{ f: number; back: boolean }> = ({ f, back }) => { const w = Math.sin(f / 18) * 3; return <g strokeLinejoin="round" strokeLinecap="round">{back ? <path d="M50 92 Q42 28 100 28 Q158 28 150 92 Q150 124 100 134 Q50 124 50 92Z" fill="#2A1E22" stroke={L} strokeWidth={3} /> : <path d="M50 96 Q42 28 100 28 Q158 28 150 96 Q146 70 128 60 Q104 74 76 60 Q56 70 50 96Z" fill="#2A1E22" stroke={L} strokeWidth={3} />}<g transform={`translate(${back ? 100 : 146} 96)`}>{vach(5).map((_, i) => <ellipse key={i} cx={w * i * 0.3} cy={10 + i * 20} rx={11 - i} ry={13} fill="#2A1E22" stroke={L} strokeWidth={2.4} />)}<path d={`M${w * 1.4} 104 l-6 16 M${w * 1.4} 104 l6 16`} stroke="#2A1E22" strokeWidth={4} /><circle cx={w * 1.2} cy={102} r={4} fill="#C8382E" /></g></g>; };

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  tuongChauBung: { than: ({ back }) => (back ? null : <Bung />) },
  tuongChauToc: { dau: ({ f, back }) => <TocNhan f={f} back={back} /> },
  tuongChauThe: { than: ({ back }) => (back ? null : <AoThe />) },
  tuongChauKhanXep: { dau: () => <KhanXep /> },
  tuongChauRau: { dau: ({ back }) => (back ? null : <RauThu />) },
  tuongChauHop: { dau: ({ back }) => (back ? null : <MaHop />) },
  tuongChauKhoa: { than: ({ back }) => (back ? null : <ChiaKhoa />) },
  tuongChauKhanThoan: { dau: ({ back }) => <KhanThoan back={back} /> },
  tuongChauAoChau: { than: ({ back }) => (back ? null : <AoChau />) }, tuongChauAoChauQuy: { than: ({ back }) => (back ? null : <AoChau quy />) },
  tuongChauKhanChau: { dau: ({ f, back }) => <KhanChau f={f} back={back} /> },
  tuongChauPhuDien: { dau: ({ f }) => <PhuDien f={f} /> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-tuong-chau-bien-mat.py, script đọc thẳng TL) ---------- */
const NHAN: CharacterLook = { hair: "bald", hairColor: "#2A1E22", skin: DA_NHAN, shirt: AO_NHAN, pants: "#2A2630", tap: "tuongChauBung tuongChauToc" };
const THU: CharacterLook = { hair: "short", hairColor: "#D8D4CC", skin: DA_THU, shirt: AO_THU, pants: "#3A3840", wrinkles: true, build: "thin", tap: "tuongChauRau tuongChauHop" };
const THOAN: CharacterLook = { hair: "greyBun", hairColor: "#9A9498", skin: DA_THOAN, shirt: AO_THOAN, pants: "#24202A", wrinkles: true, build: "stout", tap: "tuongChauKhanThoan tuongChauKhoa" };
const CHAU: CharacterLook = { hair: "bun", hairColor: "#1F1A24", skin: "#EFC6A4", shirt: VANG, robe: VANG, trim: DO, belt: DO, pants: "#1E1A20", hauDong: true, tap: "tuongChauAoChau tuongChauKhanChau" };
const D = "#1F181E";
export const TL: Record<string, CharacterLook> = {
  nhan: NHAN, nhanCon: { ...NHAN, tap: "tuongChauToc", shirt: "#9A6A48" },
  thu: THU, thuThe: { ...THU, shirt: THE, robe: THE, trim: "#F2EEE4", tap: "tuongChauThe tuongChauKhanXep tuongChauRau tuongChauHop" }, thuGia: { ...THU, hairColor: "#F2F0EA", shirt: "#7E868A", tap: "tuongChauRau tuongChauHop" },
  thoan: THOAN, noi: { hair: "greyBun", hairColor: "#ECE8E2", skin: "#D8B092", shirt: "#EDE6D2", pants: "#3A3438", wrinkles: true, build: "thin" },
  chau: CHAU, chauQuy: { ...CHAU, tap: "tuongChauAoChauQuy tuongChauKhanChau" }, van: { ...CHAU, shirt: "#F2EEE4", robe: "#F2EEE4", trim: DO, hauDong: false, tap: "tuongChauPhuDien" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true }, toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#5E7E9A", pants: "#34343E" },
  doi: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#1E1E26", pants: "#2A2A34", headwear: "muBaoHo", hatColor: "#B82A2A" },
  giu: { hair: "short", hairColor: "#8A848A", skin: "#C8956C", shirt: "#2E3036", robe: "#2E3036", trim: "#F2EEE4", pants: "#33303A", wrinkles: true, headwear: "khanDong", hatColor: "#1E1A24" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F4E8C8", robe: "#F4E8C8", trim: DO, pants: "#F1ECE0", headwear: "khanVan", hatColor: "#E8C040" }, hd2: { hair: "bun", hairColor: D, skin: "#E2B892", shirt: "#F4E8C8", robe: "#F4E8C8", trim: DO, pants: "#F1ECE0", headwear: "khanVan", hatColor: "#E8C040" },
  cv: { hair: "short", hairColor: "#6A646A", skin: "#D2A078", shirt: "#6A2A2E", robe: "#6A2A2E", pants: "#F1ECE0", headwear: "khanDong", prop: "dan" }, cv2: { hair: "short", hairColor: D, skin: "#DDB088", shirt: "#6A2A2E", robe: "#6A2A2E", pants: "#F1ECE0", headwear: "khanDong", prop: "trong" },
  k1: { hair: "short", hairColor: D, skin: "#CE9C74", shirt: "#5E7A3E", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#3A8AA0", pants: "#33303A" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#8A5A9E", pants: "#33303A", wrinkles: true, headwear: "khanVan", hatColor: "#2A2430" }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#E8DCC0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "bun", hairColor: "#4A2A20", skin: "#F2D2B4", shirt: "#D88A9A", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#3E68A8", pants: "#33303A", stubble: "#4A3A34" }, k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#C89A3A", pants: "#5A3A4A", headwear: "khanVan", hatColor: "#3A2E2A" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#6A4A3A", pants: "#33303A", wrinkles: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; r?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, r, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg></g>
);
/** một hàng người (quay lưng hoặc nhìn vào), xếp so le */
export const Hang: React.FC<{ y: number; s: number; ds: string[]; x0?: number; b?: number; seed?: number; back?: boolean; p?: Pose; e?: Expression; flipTu?: number }> = ({ y, s, ds, x0 = -40, b = 170, seed = 0, back, p = "idle", e = "neutral", flipTu = 99 }) => <g>{ds.map((k, i) => <Ng key={`${y}${i}`} who={k} x={x0 + i * b} y={y + (i % 2) * 22} size={s} back={back} p={p} e={e} flip={i >= flipTu} seed={i * 5 + seed} />)}</g>;

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; chiTay?: boolean; back?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~350. t/p = điểm bàn tay bên trái/phải KHUNG. quy = quỳ, ngoi = ngồi bệt duỗi chân. mat "xuong" = nhìn xuống */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, chiTay, back }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1, mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 110 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g><ellipse cx={100} cy={384} rx={quy || ngoi ? 76 : 54} ry={9} fill="#000" opacity={0.22} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g><path d="M50 236 H150 L176 262 Q100 284 24 262Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" />{[40, 160].map((c) => <ellipse key={c} cx={c} cy={262} rx={16} ry={9} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}</g> : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!back && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {back ? <g><path d="M49 92 Q42 30 100 30 Q158 30 151 92 Q150 126 100 136 Q50 126 49 92Z" fill={look.hairColor} stroke={L} strokeWidth={3} />{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{[73, 127].map((c) => <circle key={c} cx={c + nhin * 0.5} cy={102} r={9} fill="#E9A3A0" opacity={0.45} />)}
        <Hair look={look} />{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" || mat === "xuong" ? <path d={mat === "xuong" ? "M77 88 Q85 93 93 88 M107 88 Q115 93 123 88" : "M77 85 Q85 92 93 85 M107 85 Q115 92 123 85"} stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g></g>}
      </g>
      </g>}{!tSau && T}{!pSau && Ph}
    </g>
  );
};
