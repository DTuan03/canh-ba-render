import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { DanNguyet } from "../SceneryCungVan";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";
import { clamp, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Cung văn hay nhất vùng hát nhép" (23/12/2026): đồ dùng chung của các file CungVan*.tsx.
 * BẢNG MÀU: điện đền ven sông Lam tường XANH NGỌC, cột son, ban Ông Mười rèm VÀNG NGHỆ, đèn led dây hồng tím rẻ tiền;
 *   ngoài: cổng tam quan rêu xám, gốc đa rễ phụ; đêm xanh rêu thẫm, chiều giông tím chì.
 * LOA THÙNG <LoaThung>: đen, vành đèn xanh lơ, USB cắm hông dán băng dính trắng chữ "MỘT MÙA" (một hình ở mọi cảnh).
 * ẤM TÍCH <AmTich>: ấm sứ trắng hoa lam, nắp tròn núm đỏ; ông Cử gõ NẮP ẤM thay phách. Gánh nước chè, mẹt kẹo lạc, ghế nhựa xanh. */
export { Bui, Chu, clamp, FONT, Khoi, P, Quang, R, r01, useHas } from "./ToSoChung";
export { DanNguyet, LN };
export const useUid = () => `cungVan-${uidGoc()}-`;
export const len = (f: number, a: number, b: number, x0: number, x1: number) => interpolate(f, [a, b], [x0, x1], clamp);
export const vach = (n: number) => Array.from({ length: n });
export const KIM = "#FFD25A", DA_VINH = "#E2B48C", AO_THE = "#22305E", DA_CU = "#C99468", AO_NAU = "#7A5232", DA_HAO = "#E8BC98", AO_HAO = "#9E2A4E", VANG_GIA = "#F2B81E", DA_THO = "#DDA87E", AO_PHONG = "#8A8E96";

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-cung-van-hat-nhep.py) ---------- */
const D = "#1D1820";
const VINH: CharacterLook = { hair: "short", hairColor: D, skin: DA_VINH, shirt: AO_THE, robe: AO_THE, pants: "#E9E4D8", headwear: "khanDong", hatColor: "#141420", collar: "the", build: "thin" };
const CU: CharacterLook = { hair: "short", hairColor: "#ECE8E0", skin: DA_CU, shirt: AO_NAU, pants: "#4A4038", wrinkles: true, build: "thin", gaunt: true, tap: "cungVanRauCu" };
const HAO: CharacterLook = { hair: "bun", hairColor: "#2A1C1E", skin: DA_HAO, shirt: AO_HAO, pants: "#2A2430", build: "stout", tap: "cungVanTui" };
const THO: CharacterLook = { hair: "short", hairColor: D, skin: DA_THO, shirt: VANG_GIA, robe: VANG_GIA, pants: "#FFF0C0", belt: "#D8281E", hauDong: true, thread: "#C8281E", headwear: "khanDong", hatColor: "#E89A10", prop: "fan", propL: "tap:cungVanBut", wrinkles: true };
export const NT: Record<string, CharacterLook> = {
  vinh: VINH, vinhDan: { ...VINH, tap: "cungVanDanOm" }, vinhTre: { hair: "messy", hairColor: D, skin: DA_VINH, shirt: AO_PHONG, pants: "#3A3A48", build: "thin" }, vinhMu: { hair: "short", hairColor: D, skin: DA_VINH, shirt: "#4E5E3E", pants: "#2E2E38", build: "thin", tap: "cungVanMu" },
  vinhTreDan: { hair: "messy", hairColor: D, skin: DA_VINH, shirt: AO_PHONG, pants: "#3A3A48", build: "thin", tap: "cungVanDanOm" },
  cu: CU, cuNap: { ...CU, prop: "tap:cungVanNap" }, cuDan: { ...CU, tap: "cungVanRauCu cungVanDanOm" }, cuGanh: { ...CU, prop: "ganh" },
  hao: HAO, haoTien: { ...HAO, prop: "tap:cungVanTien" },
  tho: THO, thoPhu: { ...THO, prop: "none", propL: undefined, headwear: "phuDien", hatColor: "#C8281E" }, thoTien: { ...THO, prop: "tap:cungVanTien" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E", collar: "soMi" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F2E8C8", robe: "#F2E8C8", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#C8281E" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#F2E8C8", robe: "#F2E8C8", pants: "#E8E4DA", headwear: "khanDong", hatColor: "#C8281E" },
  cv2: { hair: "short", hairColor: "#6A646A", skin: "#D6A880", shirt: "#4A3A2A", robe: "#4A3A2A", pants: "#E9E4D8", headwear: "khanDong", hatColor: "#1A1416", wrinkles: true },
  tho1: { hair: "short", hairColor: D, skin: "#C08A64", shirt: "#3E6E9E", pants: "#33343E" }, chu: { hair: "short", hairColor: "#3A3438", skin: "#D8A880", shirt: "#F2F0E8", pants: "#2A2A34", build: "stout", collar: "soMi" },
  d1: { hair: "bun", hairColor: D, skin: "#E4BA96", shirt: "#C8587A", pants: "#2F2A33" }, d2: { hair: "short", hairColor: "#6A646A", skin: "#C8936A", shirt: "#4A7A9A", pants: "#3B3540", wrinkles: true }, d3: { hair: "greyBun", hairColor: "#D8D4CE", skin: "#D8AC88", shirt: "#7A5A8A", pants: "#2F2A33", wrinkles: true, headwear: "khanVan", hatColor: "#4A2A3A" },
  d4: { hair: "messy", hairColor: D, skin: "#B9805A", shirt: "#D8A24A", pants: "#3A3A48" }, d5: { hair: "long", hairColor: "#2A1C1E", skin: "#EFCBAC", shirt: "#5AA08E", pants: "#3B3540" }, d6: { hair: "short", hairColor: "#9A948E", skin: "#CE9C74", shirt: "#8A8A5A", pants: "#3B3540", wrinkles: true, build: "stout" },
  d7: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#D8784A", pants: "#3A3438", build: "stout" }, d8: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5E62A0", pants: "#33343E" }, d9: { hair: "bun", hairColor: D, skin: "#E8C0A0", shirt: "#E8D04A", pants: "#3A3438" },
};
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; mo?: number; talk?: boolean; r?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, mo, talk, r, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo}><Character look={{ ...NT[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
const L = "#2B2233";
type Nhip = { chunks?: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** miệng há mà vẫn nghiêm, buồn, giận: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** cungVanMieng<n>: đè miệng nghiêm lên nhân vật trong story ở cảnh n, tự lấy nhịp giọng và màu da người nói */
export const MIENG: Record<string, DoTap> = Object.fromEntries(vach(150).map((_, i) => [`cungVanMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- Trời, đất ---------- */
export type Gio = "ngay" | "gion" | "dem" | "som";
export const gioOf = (has: (k: string) => boolean): Gio => (["gion", "dem", "som"] as Gio[]).find((k) => has(k)) ?? "ngay";
const TROI: Record<Gio, string[]> = { ngay: ["#86C8E0", "#CFEAE4", "#F8F0CE"], gion: ["#2A2A46", "#4E4A6E", "#8A7E8E"], dem: ["#0C1A24", "#16323A", "#2E5650"], som: ["#4A5A8E", "#C8A0B4", "#FFD8A8"] };
export const Troi: React.FC<{ g: Gio; y: number; mx?: number; my?: number }> = ({ g, y, mx = 820, my = 300 }) => { const id = useUid(), f = useCurrentFrame(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{TROI[g].map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient></defs><rect x={-300} y={-300} width={1680} height={y + 420} fill={`url(#${id})`} />
  {g === "dem" && <g>{vach(30).map((_, i) => <circle key={i} cx={r01(i, 1) * 1240 - 80} cy={r01(i, 2) * y * 0.7} r={2 + r01(i, 3) * 3} fill="#DDF2EA" opacity={0.3 + 0.35 * Math.sin(f / 13 + i)} />)}</g>}
  {g === "gion" && <g>{[[180, 160, 1.3], [700, 260, 1.6], [420, 430, 1.2], [980, 120, 1.1]].map(([x, v, s], i) => <path key={i} transform={`translate(${x + f * 0.6} ${v}) scale(${s})`} d="M-170 40 Q-190 -30 -110 -34 Q-80 -100 6 -78 Q80 -110 120 -40 Q190 -30 168 40 Q0 64 -170 40Z" fill={i % 2 ? "#3A3654" : "#46425E"} opacity={0.92} />)}</g>}
  {g === "som" && <g><Quang x={mx} y={y - 60} r={520} k={1} c="#FFB07A" /><circle cx={mx} cy={y - 40} r={70} fill="#FFE8B8" /></g>}
  {g === "ngay" && [[200, 240, 1], [760, 170, 0.7], [540, 420, 0.5]].map(([x, v, s], i) => <path key={i} transform={`translate(${x + f * 0.3} ${v}) scale(${s})`} d="M-130 26 Q-140 -26 -76 -24 Q-50 -74 14 -54 Q70 -80 100 -28 Q150 -20 128 26 Q0 40 -130 26Z" fill="#fff" opacity={0.85} />)}</g>; };
/** mưa xiên */
export const Mua: React.FC<{ n?: number; o?: number }> = ({ n = 70, o = 0.5 }) => { const f = useCurrentFrame(); return <g stroke="#C8D8F0" strokeWidth={4} strokeLinecap="round" opacity={o}>{vach(n).map((_, i) => { const u = (r01(i, 1) + f / (18 + r01(i, 2) * 10)) % 1; const x = r01(i, 3) * 1400 - 200 + u * 120; return <path key={i} d={`M${x} ${u * 2300 - 200} l-18 70`} />; })}</g>; };
/** tia chớp: chop = khung bắt đầu lóe */
export const Set: React.FC<{ x: number; y: number; chop?: number; s?: number }> = ({ x, y, chop = 10, s = 1 }) => { const f = useCurrentFrame(), t = (f - chop) % 50, k = f < chop ? 0 : t < 10 ? 1 - t / 10 : 0, b = f < chop ? 0 : Math.max(0.55, k); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#E8F0FF" opacity={0.45 * k} /><g opacity={b} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 L-60 220 L10 230 L-70 480 L-10 490 L-90 760" stroke="#B8D8FF" strokeWidth={34} fill="none" strokeLinejoin="round" opacity={0.6} /><path d="M0 0 L-60 220 L10 230 L-70 480 L-10 490 L-90 760" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinejoin="round" /><path d="M10 230 L80 330 M-10 490 L50 600" stroke="#FFFFFF" strokeWidth={7} fill="none" /></g></g>; };
export const Oi: React.FC<{ k?: number; c?: string }> = ({ k = 0.35, c = "#06141A" }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="76%"><stop offset="50%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id})`} /></g>; };
/** dải tối đỡ chữ: phủ hết bề ngang, mờ dần cả hai đầu, không mép */
export const DaiToi: React.FC<{ y: number; h: number; k?: number }> = ({ y, h, k = 0.78 }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{[[0, 0], [0.18, 0.25], [0.38, 1], [0.62, 1], [0.84, 0.25], [1, 0]].map(([o, q]) => <stop key={o} offset={o} stopColor="#06121A" stopOpacity={q * k} />)}</linearGradient></defs><rect x={-400} y={y} width={1880} height={h} fill={`url(#${id})`} /></g>; };
/** tối hẳn khi mất điện: phủ màu xanh đêm, chừa quầng nến */
export const TatDien: React.FC<{ k?: number }> = ({ k = 0.62 }) => <rect x={-300} y={-300} width={1680} height={2600} fill="#06101E" opacity={k} />;

/* ---------- Nến, đèn ---------- */
/** cây nến: gốc = chân nến */
export const Nen: React.FC<{ x: number; y: number; s?: number; i?: number; q?: number }> = ({ x, y, s = 1, i = 0, q = 1 }) => { const f = useCurrentFrame() + i * 11, a = Math.sin(f / 3.4) * 4; return <g transform={`translate(${x} ${y}) scale(${s})`}>{q > 0 && <Quang x={0} y={-150} r={260 * q} k={1.1} c="#FFB24A" />}<R x={-16} y={-110} w={32} h={110} f="#F6E8D0" k={6} /><path d="M-22 0 H22 V14 H-22Z" fill="#B88A3A" stroke={LN} strokeWidth={5} /><path d={`M0 -112 Q${-16 + a} -140 ${a} -176 Q${16 + a} -140 0 -112Z`} fill="#FFB43A" stroke={LN} strokeWidth={4} /><path d={`M0 -116 Q${-6 + a} -132 ${a * 0.6} -150 Q${6 + a} -132 0 -116Z`} fill="#FFF4C0" /></g>; };
/** dây đèn led hồng tím chăng võng: từ (x0,y0) tới (x1,y1) */
export const DayLed: React.FC<{ x0: number; y0: number; x1: number; y1: number; sag?: number; tat?: boolean; n?: number }> = ({ x0, y0, x1, y1, sag = 60, tat, n = 14 }) => { const f = useCurrentFrame(), mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag; return <g><path d={`M${x0} ${y0} Q${mx} ${my + sag} ${x1} ${y1}`} stroke={LN} strokeWidth={5} fill="none" />{vach(n).map((_, i) => { const t = (i + 0.5) / n, x = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * mx + t * t * x1, y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * (my + sag) + t * t * y1, c = ["#FF5EC8", "#7A6CFF", "#4AE0F0"][(i + Math.floor(f / 8)) % 3]; return <g key={i}>{!tat && <circle cx={x} cy={y + 8} r={20} fill={c} opacity={0.35} />}<circle cx={x} cy={y + 8} r={8} fill={tat ? "#3A3A4A" : c} stroke={LN} strokeWidth={3} /></g>; })}</g>; };

/* ---------- Loa thùng ---------- */
/** LOA THÙNG đen to: gốc = giữa đáy, rộng 300, cao 520. tat = mất điện (vành đèn tắt) · usb = USB cắm hông phải dán băng dính MỘT MÙA · lat = USB bên trái */
export const LoaThung: React.FC<{ x: number; y: number; s?: number; tat?: boolean; usb?: boolean; lat?: boolean; rung?: boolean }> = ({ x, y, s = 1, tat, usb, lat, rung }) => { const f = useCurrentFrame(), b = rung && !tat ? Math.sin(f * 1.9) * 3 : 0, vien = tat ? "#2A3440" : "#3AD8F0";
  return <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round"><ellipse cy={4} rx={170} ry={18} fill="#000" opacity={0.3} /><R x={-150} y={-520} w={300} h={510} f="#1E1E24" k={11} r={14} /><path d="M-132 -500 H132" stroke="#3A3A44" strokeWidth={8} />
    {/* loa trầm, loa treble */}<circle cy={-170} r={108 + b} fill="#2A2A32" stroke={LN} strokeWidth={9} /><circle cy={-170} r={112} fill="none" stroke={vien} strokeWidth={9} opacity={tat ? 0.6 : 1} />{!tat && <circle cy={-170} r={130} fill="none" stroke={vien} strokeWidth={22} opacity={0.25} />}<circle cy={-170} r={70 + b} fill="#16161C" stroke="#3A3A44" strokeWidth={6} /><circle cy={-170} r={26} fill="#3A3A44" stroke={LN} strokeWidth={5} />
    <circle cy={-390} r={58} fill="#2A2A32" stroke={LN} strokeWidth={8} /><circle cy={-390} r={30} fill="#16161C" /><circle cy={-390} r={62} fill="none" stroke={vien} strokeWidth={6} opacity={tat ? 0.6 : 1} />
    {/* bảng nút, đèn nguồn */}<R x={-120} y={-480} w={60} h={34} f="#2E2E38" k={4} r={4} /><circle cx={-74} cy={-463} r={7} fill={tat ? "#3A2A2A" : "#FF3A3A"} />{!tat && <circle cx={-74} cy={-463} r={16} fill="#FF3A3A" opacity={0.35} />}<path d="M60 -470 h56 M60 -456 h40" stroke="#55556A" strokeWidth={5} />
    <path d="M-150 -40 H150" stroke="#2E2E38" strokeWidth={8} />{[-110, 110].map((a) => <R key={a} x={a - 18} y={-12} w={36} h={14} f="#0E0E12" k={4} />)}
    {usb && <g transform="translate(150 -300)"><R x={0} y={-24} w={26} h={48} f="#3A3A44" k={5} r={3} /><R x={22} y={-20} w={120} h={40} f="#C8CCD4" k={6} r={6} /><R x={46} y={-27} w={92} h={54} f="#F4F2EA" k={4} r={2} /><path d="M50 -22 l6 -6 M134 22 l-6 6" stroke="#D8D4C4" strokeWidth={4} /><text x={92} y={9} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={19} fill="#1E2A6A" textAnchor="middle" transform={lat ? "translate(184 0) scale(-1 1)" : undefined}>MỘT MÙA</text>{!tat && <circle cx={130} cy={0} r={4} fill="#4AF06A" />}</g>}</g>; };

/* ---------- Ấm tích, gánh nước, ghế nhựa ---------- */
/** ẤM TÍCH sứ trắng hoa lam: gốc = giữa đáy, rộng ~180. nap = có nắp · gio = có giỏ ủ (tích) */
export const AmTich: React.FC<{ x: number; y: number; s?: number; nap?: boolean; gio?: boolean; khoi?: boolean }> = ({ x, y, s = 1, nap = true, gio = true, khoi }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{gio && <g><path d="M-120 0 Q-140 -110 -110 -170 H110 Q140 -110 120 0Z" fill="#C89A4A" stroke={LN} strokeWidth={8} />{[-140, -100, -60, -20].map((v) => <path key={v} d={`M-124 ${v} H124`} stroke="#9A6A2A" strokeWidth={5} />)}</g>}
  <path d="M-80 -140 Q-104 -200 -70 -236 H70 Q104 -200 80 -140Z" fill="#F4F4EE" stroke={LN} strokeWidth={8} /><path d="M70 -210 Q130 -230 140 -280" stroke={LN} strokeWidth={18} fill="none" strokeLinecap="round" /><path d="M70 -210 Q130 -230 140 -280" stroke="#F4F4EE" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-60 -196 q14 -18 28 0 t28 0 M10 -170 q12 -14 24 0" stroke="#3E62B0" strokeWidth={6} fill="none" /><path d="M-60 -236 Q0 -300 60 -236" stroke={LN} strokeWidth={14} fill="none" /><path d="M-60 -236 Q0 -300 60 -236" stroke="#B88A3A" strokeWidth={7} fill="none" />
  {nap && <NapAm x={0} y={-236} />}{khoi && [-20, 20].map((a, i) => <path key={a} d={`M${a} -260 q${Math.sin(f / 9 + i) * 16} -30 0 -60 t0 -60`} stroke="#fff" strokeWidth={8} strokeOpacity={0.45} fill="none" strokeLinecap="round" />)}</g>; };
/** NẮP ẤM: gốc = giữa mép dưới, rộng 96 */
export const NapAm: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-48 0 Q-44 -30 0 -34 Q44 -30 48 0Z" fill="#F4F4EE" stroke={LN} strokeWidth={7} /><path d="M-30 -14 q10 -10 20 0 M10 -14 q10 -10 20 0" stroke="#3E62B0" strokeWidth={4.6} fill="none" /><circle cy={-42} r={11} fill="#C8281E" stroke={LN} strokeWidth={5} /></g>;
/** chén chè xanh */
export const Chen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 -46 H34 L24 0 H-24Z" fill="#F4F4EE" stroke={LN} strokeWidth={6} /><ellipse cy={-46} rx={34} ry={9} fill="#8AA83A" stroke={LN} strokeWidth={5} /></g>;
/** GÁNH NƯỚC CHÈ: hai thúng, đòn gánh. Gốc = giữa đất, rộng ~620. mo = thúng có chén, mẹt kẹo lạc */
export const Ganh: React.FC<{ x: number; y: number; s?: number; don?: boolean }> = ({ x, y, s = 1, don }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{[-230, 230].map((a, i) => <g key={a}><ellipse cx={a} cy={4} rx={110} ry={16} fill="#000" opacity={0.25} /><path d={`M${a - 100} -150 Q${a - 108} -40 ${a - 80} 0 H${a + 80} Q${a + 108} -40 ${a + 100} -150Z`} fill="#B88A44" stroke={LN} strokeWidth={8} />{[-120, -84, -48].map((v) => <path key={v} d={`M${a - 102} ${v} H${a + 102}`} stroke="#8A5E26" strokeWidth={5} />)}<path d={`M${a - 90} -150 L${a} -300 L${a + 90} -150`} stroke={LN} strokeWidth={6} fill="none" />
  {i === 0 ? <g><Chen x={a - 40} y={-150} s={0.9} /><Chen x={a + 30} y={-150} s={0.9} /></g> : <g><ellipse cx={a} cy={-156} rx={104} ry={20} fill="#D8B46A" stroke={LN} strokeWidth={6} />{vach(9).map((_, k) => <rect key={k} x={a - 80 + (k % 5) * 34} y={-172 - Math.floor(k / 5) * 14} width={26} height={16} rx={3} fill={k % 2 ? "#F4E2A8" : "#E8C878"} stroke={LN} strokeWidth={2.6} />)}</g>}</g>)}
  <path d={don ? "M-240 -300 Q0 -330 240 -300" : "M-240 -300 Q0 -326 240 -300"} stroke={LN} strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-240 -300 Q0 -326 240 -300" stroke="#D8B45A" strokeWidth={10} fill="none" strokeLinecap="round" /></g>;
/** ghế nhựa xanh thấp: gốc = giữa chân */
export const GheNhua: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#3A9AD0" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-70 0 L-60 -110 M70 0 L60 -110 M-50 0 L-46 -100 M50 0 L46 -100" stroke={LN} strokeWidth={16} /><path d="M-70 0 L-60 -110 M70 0 L60 -110" stroke={c} strokeWidth={8} /><P d="M-80 -110 H80 L72 -136 H-72Z" f={c} w={7} /><circle cx={-30} cy={-122} r={6} fill="#1E6A9A" /><circle cx={30} cy={-122} r={6} fill="#1E6A9A" /></g>;

/* ---------- Gốc đa ---------- */
/** CÂY ĐA cổng đền: gốc = giữa chân, thân rộng ~260, tán rộng ~1300. toi = đêm */
export const Da: React.FC<{ x: number; y: number; s?: number; g?: Gio; lat?: boolean }> = ({ x, y, s = 1, g = "ngay", lat }) => { const f = useCurrentFrame(), toi = g === "dem" || g === "gion", la = toi ? ["#183A34", "#22483E", "#2E5A4C"] : g === "som" ? ["#4A6A52", "#5E8460", "#7A9A6A"] : ["#3E7A3A", "#4E9444", "#6AAE52"], than = toi ? ["#3A3A3A", "#2A2C2E"] : ["#8A7A68", "#6E5E4E"], l = Math.sin(f / 30) * 6;
  return <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${l} 0)`}>{[[-420, -1050, 330], [380, -1080, 350], [0, -1260, 380], [-200, -900, 300], [260, -880, 300], [-560, -820, 220], [560, -860, 230]].map(([a, b, r], i) => <ellipse key={i} cx={a} cy={b} rx={r} ry={r * 0.72} fill={la[i % 3]} stroke={LN} strokeWidth={11} />)}{vach(26).map((_, i) => <ellipse key={i} cx={(r01(i, 1) - 0.5) * 1200} cy={-800 - r01(i, 2) * 520} rx={34} ry={20} fill={la[(i + 1) % 3]} opacity={0.9} />)}</g>
    {/* rễ phụ thõng */}{vach(9).map((_, i) => { const a = -330 + i * 80 + (i > 4 ? 120 : 0); return <path key={i} d={`M${a} -760 Q${a + Math.sin(f / 40 + i) * 10} -420 ${a + 6} ${-140 + (i % 3) * 60}`} stroke={than[1]} strokeWidth={9} fill="none" opacity={0.85} />; })}
    <path d="M-150 0 Q-110 -120 -120 -360 Q-130 -600 -70 -800 H80 Q130 -600 120 -360 Q114 -120 160 0 Q100 20 60 -6 Q20 22 -30 2 Q-90 24 -150 0Z" fill={than[0]} stroke={LN} strokeWidth={13} /><path d="M-60 -60 Q-80 -300 -50 -600 M20 -40 Q10 -280 30 -560 M70 -120 Q86 -340 60 -600" stroke={than[1]} strokeWidth={13} fill="none" /><path d="M-70 -800 Q-220 -900 -380 -940 M80 -800 Q240 -900 390 -960 M0 -800 Q-10 -1000 20 -1140" stroke={LN} strokeWidth={50} fill="none" /><path d="M-70 -800 Q-220 -900 -380 -940 M80 -800 Q240 -900 390 -960 M0 -800 Q-10 -1000 20 -1140" stroke={than[0]} strokeWidth={34} fill="none" /></g>; };

/* ---------- Cổng tam quan ---------- */
/** CỔNG TAM QUAN rêu xám: gốc = giữa chân, rộng ~900, cao ~820. sang = đèn trong sân hắt ra */
export const Cong: React.FC<{ x: number; y: number; s?: number; g?: Gio; sang?: boolean }> = ({ x, y, s = 1, g = "ngay", sang }) => { const toi = g === "dem" || g === "gion", tg = toi ? "#4A5A5A" : "#A8A890", tg2 = toi ? "#3A4848" : "#8A8A74", mai = toi ? "#2A3A3A" : "#5A6A5A";
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><R x={300} y={-520} w={120} h={520} f={tg} k={10} /><path d="M310 -440 h100 M310 -300 h100 M310 -160 h100" stroke={tg2} strokeWidth={7} /><P d="M280 -520 L320 -600 H400 L440 -520Z" f={mai} w={9} /><path d="M360 -600 Q330 -640 360 -690 Q390 -640 360 -600Z" fill="#D8B060" stroke={LN} strokeWidth={6} /></g>)}
    <path d="M-300 -520 V0 H300 V-520Z" fill={sang ? "#3A2A22" : toi ? "#16242A" : "#7AA0A8"} />{sang && <g><path d="M-300 -60 H300 V0 H-300Z" fill="#5A4030" /><Quang x={0} y={-260} r={380} k={1} c="#FF9A3A" />{[-200, -100, 0, 100, 200].map((a, i) => <g key={a}><path d={`M${a} -470 v20`} stroke={LN} strokeWidth={4} /><ellipse cx={a} cy={-430} rx={22} ry={28} fill={i % 2 ? "#F2B81E" : "#E8402A"} stroke={LN} strokeWidth={5} /></g>)}<path d="M-140 -60 V-300 H140 V-60" fill="#6A3424" stroke={LN} strokeWidth={6} opacity={0.8} /></g>}
    <R x={-300} y={-660} w={600} h={150} f={tg} k={10} /><R x={-180} y={-640} w={360} h={70} f="#7A2A22" k={7} /><path d="M-150 -604 q20 -24 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke={KIM} strokeWidth={7} fill="none" /><P d="M-380 -650 Q-340 -680 -300 -740 H300 Q340 -680 380 -650 Q400 -660 410 -690 Q404 -630 360 -630 H-360 Q-404 -630 -410 -690 Q-400 -660 -380 -650Z" f={mai} w={10} /><path d="M-300 -712 H300 M-320 -680 H320" stroke={toi ? "#1E2C2C" : "#46564A"} strokeWidth={7} />
    {/* rêu loang */}{vach(8).map((_, i) => <ellipse key={i} cx={(r01(i, 3) - 0.5) * 800} cy={-r01(i, 4) * 600} rx={40} ry={16} fill={toi ? "#2E4A3A" : "#6A8A4A"} opacity={0.55} />)}</g>; };

/* ---------- Đàn ôm, phách ---------- */
/** cặp phách tre + dùi: gốc = giữa */
export const Phach: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><R x={-90} y={-22} w={180} h={44} f="#D8B45A" k={7} r={10} /><path d="M-70 -6 H70" stroke="#A8843A" strokeWidth={5} /><path d="M-60 40 L80 70 M-40 60 L90 90" stroke={LN} strokeWidth={14} strokeLinecap="round" /><path d="M-60 40 L80 70 M-40 60 L90 90" stroke="#C89A4A" strokeWidth={7} strokeLinecap="round" /></g>;
/** cây đàn nguyệt đặt trong cảnh: gốc = tâm thùng đàn */
export const Dan: React.FC<{ x: number; y: number; s?: number; r?: number; rung?: boolean }> = ({ x, y, s = 1, r = 0, rung }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><DanNguyet s={s} rung={rung} /></g>;

/* ---------- Tiền ---------- */
/** xấp tiền polyme: gốc = giữa */
export const Tien: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number }> = ({ x, y, s = 1, r = 0, n = 3 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{vach(n).map((_, i) => <g key={i} transform={`translate(${i * 6} ${-i * 7}) rotate(${(i - 1) * 4})`}><R x={-110} y={-50} w={220} h={100} f={i % 2 ? "#7AC8A8" : "#E8A0C0"} k={6} r={6} /><circle cx={40} cy={0} r={28} fill="none" stroke={i % 2 ? "#3A8A6A" : "#B04A7A"} strokeWidth={6} /><path d="M-90 -30 h60 M-90 30 h40" stroke={i % 2 ? "#3A8A6A" : "#B04A7A"} strokeWidth={6} /></g>)}</g>;
