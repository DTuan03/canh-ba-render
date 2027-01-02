import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { RongTheu } from "../TrangPhucQuanTranh";
import type { DoTap } from "./kieu";

/* Tập "Kiệu dừng trước nhà nào, nhà ấy phải cúng hai mươi triệu" (kieu-dung-truoc-nha, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở KieuDungChung.tsx; bối cảnh ở KieuDungDen/Ngoai/Nha/Can.tsx. Học khung từ CanDiNguoi.tsx (rối Roi, miệng nghiêm theo nhịp giọng). */
export const L = "#2B2233";
export const useUid = () => `kieuDung-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `kieuDung${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
/** áo giá Quan Đệ Nhị: xanh LAM SẪM (khác xanh ngọc của hai-trieu-mot-cau), rồng thêu vàng, đai vàng, khăn xếp lam */
export const LAM = "#2450A4", LAM_D = "#163470", LAM_S = "#6E9AE0", VANG = "#F2C23C", VANG_D = "#B8861E";
/** đồng phục người khiêng kiệu: áo đỏ son, đai vàng, quần trắng, khăn đỏ */
export const AO_DO = "#C42A26", AO_DO_D = "#8E1A18", QUAN_TRANG = "#F2EEE4";
export const DA_TRUONG = "#B47A50", DA_TIEP = "#A46E48", DA_PHUNG = "#E2B48C", DA_UYEN = "#D8AA84", DA_HUONG = "#D2A882", DA_CHAU = "#EAC4A0", DA_LUY = "#C8946A";

/* ---------- áo, khăn vẽ đè ---------- */
/** khăn xếp nhiều vòng: c = màu khăn, d = nếp, s = viền */
export const KhanXep: React.FC<{ c: string; d: string; s?: string }> = ({ c, d, s }) => (
  <g strokeLinejoin="round">
    <path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill={c} stroke={L} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke={d} strokeWidth={3} fill="none" />)}
    {s && <g><circle cx={100} cy={46} r={11} fill={s} stroke={L} strokeWidth={3} /><circle cx={100} cy={46} r={4.5} fill="#D8402E" /></g>}
    <path d="M45 78 Q100 60 155 78" stroke={s ?? d} strokeWidth={4} fill="none" />
  </g>
);
/** áo giá Quan Đệ Nhị: cổ giao lĩnh viền vàng, đai vàng, hai rồng vàng thêu ở vạt. quy: vạt ngắn */
const AoQuan: React.FC<{ quy?: boolean }> = ({ quy }) => { const h = quy ? 300 : 362; return <g strokeLinejoin="round">
  <path d="M74 130 L100 176 L126 130" stroke={L} strokeWidth={13} fill="none" /><path d="M74 130 L100 176 L126 130" stroke={VANG} strokeWidth={8} fill="none" /><path d="M84 130 L100 158 L116 130Z" fill="#F4F0E4" stroke={L} strokeWidth={2} />
  <path d="M52 206 H148 V228 H52Z" fill={VANG} stroke={L} strokeWidth={2.4} />{[72, 100, 128].map((x) => <circle key={x} cx={x} cy={217} r={5} fill="#D8402E" stroke={L} strokeWidth={1} />)}
  <g transform={`translate(74 ${quy ? 262 : 292})`}><RongTheu s={0.34} /></g><g transform={`translate(126 ${quy ? 262 : 302})`}><RongTheu s={0.34} flip /></g>
  <path d={`M44 ${h - 14} Q100 ${h - 2} 156 ${h - 14}`} stroke={VANG} strokeWidth={5} fill="none" /><path d={`M46 ${h - 24} q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`} stroke={LAM_S} strokeWidth={3} fill="none" /></g>; };
/** áo đỏ khiêng kiệu: cổ vàng, đai vàng thắt nút bên hông */
const AoKhieng: React.FC = () => <g strokeLinejoin="round"><path d="M80 130 Q100 146 120 130" stroke={VANG} strokeWidth={5} fill="none" /><path d="M54 220 H146 V236 H54Z" fill={VANG} stroke={L} strokeWidth={2.4} /><path d="M128 236 l6 26 M136 236 l10 22" stroke={VANG} strokeWidth={5} strokeLinecap="round" /></g>;
/** khăn đỏ người khiêng: khăn chít vòng quanh đầu, nút sau gáy */
const KhanDo: React.FC = () => <g strokeLinejoin="round"><path d="M48 66 Q100 40 152 66 L152 80 Q100 56 48 80Z" fill={AO_DO} stroke={L} strokeWidth={3} /><path d="M52 72 Q100 50 148 72" stroke={VANG} strokeWidth={2.4} fill="none" /></g>;
/** vết chai trên vai trái (bên PHẢI khung khi nhìn thẳng, đè lên áo khi vạt áo trễ) */
const Chai: React.FC = () => <g><ellipse cx={132} cy={140} rx={13} ry={7} fill="#7A4A2E" opacity={0.75} /><path d="M124 139 q8 -3 16 0" stroke="#5A321E" strokeWidth={2} fill="none" /></g>;
/** áo sơ mi trắng ông Phụng: túi ngực, bút cài, đồng hồ không vẽ */
const SoMi: React.FC = () => <g><path d="M84 132 L100 148 L116 132" stroke="#C8C4BC" strokeWidth={4} fill="none" /><path d="M100 148 V262" stroke="#C8C4BC" strokeWidth={2.4} />{[170, 200, 230].map((y) => <circle key={y} cx={104} cy={y} r={2.6} fill="#A8A49C" />)}<rect x={112} y={164} width={24} height={22} fill="none" stroke="#C8C4BC" strokeWidth={2} /><path d="M124 156 V176" stroke="#2A4A9A" strokeWidth={3.4} strokeLinecap="round" /></g>;
/** áo đồng phục học sinh: sơ mi trắng, phù hiệu trường xanh nhỏ (không chữ) */
const DongPhuc: React.FC = () => <g><path d="M84 132 L100 148 L116 132" stroke="#C8C8C4" strokeWidth={4} fill="none" /><rect x={116} y={160} width={18} height={14} rx={2} fill="#3E6AB8" /></g>;
/** áo the cung văn */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#2A2028" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#1A141A" strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8A870" strokeWidth={4} strokeLinecap="round" />)}</g>;
/** áo hầu dâng: lam nhạt viền trắng */
const AoHau: React.FC = () => <g><path d="M78 130 L100 166 L122 130" stroke="#F4F2EA" strokeWidth={6} fill="none" /><path d="M54 206 H146 V220 H54Z" fill="#7AA4D0" stroke={L} strokeWidth={2} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  kieuDungAoQuan: { than: ({ back }) => (back ? null : <AoQuan />) }, kieuDungAoQuanQuy: { than: ({ back }) => (back ? null : <AoQuan quy />) },
  kieuDungKhanQuan: { dau: () => <KhanXep c={LAM} d={LAM_D} s={VANG} /> },
  kieuDungKhanDen: { dau: () => <KhanXep c="#2A2228" d="#4A3E44" /> },
  kieuDungAoKhieng: { than: ({ back }) => (back ? null : <AoKhieng />) }, kieuDungKhanDo: { dau: () => <KhanDo /> },
  kieuDungChai: { than: ({ back }) => (back ? null : <Chai />) },
  kieuDungSoMi: { than: ({ back }) => (back ? null : <SoMi />) }, kieuDungDongPhuc: { than: ({ back }) => (back ? null : <DongPhuc />) },
  kieuDungAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, kieuDungAoHau: { than: ({ back }) => (back ? null : <AoHau />) },
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-kieu-dung-truoc-nha.py) ----------
 * TRƯỜNG 24: vai rộng, da cháy nắng, tóc ngắn, áo phông xanh rêu · khi khiêng: áo đỏ, đai vàng, quần trắng, khăn đỏ. TRƯỜNG 14 (hồi tưởng): áo phông trắng cũ.
 * ÔNG TIỆP 56: gầy rắn, da sạm, tóc muối tiêu, râu lún phún, áo cánh nâu; vết chai vai trái · ông Tiệp 46 (hồi tưởng): tóc đen.
 * ÔNG PHỤNG 62: béo, sơ mi trắng, quần tây đen, tóc chải bóng · BÀ UYỂN ~50: tóc búi, áo cánh tím than · BÀ HƯỞNG 67: khăn tang trắng, áo nâu, gầy còng
 * CHÁU (14): sơ mi trắng đồng phục, quần xanh · ÔNG ĐỒNG LŨY ngoài 60: giá Quan Đệ Nhị áo lam sẫm rồng vàng, khăn xếp lam viền vàng · cung văn áo the đen */
const D = "#1F181E";
const TRUONG: CharacterLook = { hair: "short", hairColor: D, skin: DA_TRUONG, shirt: "#5E7448", pants: "#34343C", build: "stout", feet: "dep" };
const KHIENG = { shirt: AO_DO, pants: QUAN_TRANG, feet: "bare" } as const;
const TIEP: CharacterLook = { hair: "short", hairColor: "#8E8882", skin: DA_TIEP, shirt: "#7A5E44", pants: "#3A3632", collar: "canh", wrinkles: true, stubble: "#6E6862", build: "thin", gaunt: true, feet: "dep" };
const PHUNG: CharacterLook = { hair: "short", hairColor: "#2E2A2E", skin: DA_PHUNG, shirt: "#F6F4EE", pants: "#26262E", build: "stout", wrinkles: true, tap: "kieuDungSoMi", feet: "shoe" };
const UYEN: CharacterLook = { hair: "bun", hairColor: "#3A2E2A", skin: DA_UYEN, shirt: "#5A4268", pants: "#2E2A30", wrinkles: true, collar: "canh", feet: "dep" };
const LUY: CharacterLook = { hair: "short", hairColor: "#9A948E", skin: DA_LUY, shirt: LAM, robe: LAM, trim: VANG, pants: LAM_D, wrinkles: true, tap: "kieuDungAoQuanQuy kieuDungKhanQuan" };
export const TL: Record<string, CharacterLook> = {
  truong: TRUONG, truongKhieng: { ...TRUONG, ...KHIENG, tap: "kieuDungAoKhieng kieuDungKhanDo" }, truongDo: { ...TRUONG, ...KHIENG, tap: "kieuDungAoKhieng" },
  truongBe: { hair: "messy", hairColor: D, skin: "#C08A5E", shirt: "#EEEAE0", pants: "#3A4A6A", build: "thin", feet: "dep" },
  tiep: TIEP, tiepChai: { ...TIEP, tap: "kieuDungChai" }, tiepKhieng: { ...TIEP, ...KHIENG, tap: "kieuDungAoKhieng kieuDungKhanDo" }, tiepDo: { ...TIEP, ...KHIENG, tap: "kieuDungAoKhieng" },
  tiepTre: { ...TIEP, hairColor: "#2A2226", stubble: undefined, gaunt: false, ...KHIENG, tap: "kieuDungAoKhieng kieuDungKhanDo" }, tiepTreNha: { ...TIEP, hairColor: "#2A2226", stubble: undefined, gaunt: false },
  phung: PHUNG, phungTre: { ...PHUNG, hairColor: "#1E1A1E", wrinkles: false },
  uyen: UYEN, uyenTre: { ...UYEN, wrinkles: false, hairColor: "#1E1A1E" },
  huong: { hair: "greyBun", hairColor: "#D6D2CC", headwear: "khanTang", skin: DA_HUONG, shirt: "#5E5046", pants: "#2E2A2A", wrinkles: true, build: "thin", collar: "canh", feet: "dep" },
  chau: { hair: "short", hairColor: D, skin: DA_CHAU, shirt: "#F6F6F2", pants: "#2E3E6A", build: "thin", tap: "kieuDungDongPhuc", feet: "shoe" },
  luy: LUY, luyDung: { ...LUY, tap: "kieuDungAoQuan kieuDungKhanQuan" }, luyThuong: { ...LUY, shirt: "#F0ECE2", robe: undefined, trim: undefined, pants: "#3A3634", tap: "", collar: "canh" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#2A2028", robe: "#2A2028", pants: "#F1ECE0", wrinkles: true, tap: "kieuDungAoThe kieuDungKhanDen" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#9CC0E4", robe: "#9CC0E4", trim: "#F4F2EA", pants: "#F1ECE0", tap: "kieuDungAoHau" },
  hd2: { hair: "bun", hairColor: "#4A2A20", skin: "#E4BC98", shirt: "#9CC0E4", robe: "#9CC0E4", trim: "#F4F2EA", pants: "#F1ECE0", tap: "kieuDungAoHau" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: "#E0B894" },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#6E8C9A", pants: "#34343E" },
  /* sáu người khiêng còn lại (đồng phục) */
  b1: { hair: "short", hairColor: D, skin: "#C48E64", ...KHIENG, tap: "kieuDungAoKhieng kieuDungKhanDo" }, b2: { hair: "short", hairColor: "#5A5050", skin: "#D8A47C", ...KHIENG, wrinkles: true, tap: "kieuDungAoKhieng kieuDungKhanDo" },
  b3: { hair: "short", hairColor: D, skin: "#B88460", ...KHIENG, stubble: "#4A3A34", tap: "kieuDungAoKhieng kieuDungKhanDo" }, b4: { hair: "short", hairColor: D, skin: "#E0B088", ...KHIENG, build: "thin", tap: "kieuDungAoKhieng kieuDungKhanDo" },
  b5: { hair: "short", hairColor: "#7A7474", skin: "#C89A72", ...KHIENG, wrinkles: true, tap: "kieuDungAoKhieng kieuDungKhanDo" }, b6: { hair: "short", hairColor: D, skin: "#A87250", ...KHIENG, build: "stout", tap: "kieuDungAoKhieng kieuDungKhanDo" },
  /* dân làng */
  k1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#3E6A8A", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#E8B84A", pants: "#33303A" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#8A4E6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#D8CCB0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#E07A6A", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#4A7A4E", pants: "#33303A" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#3E8A8A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#6A5E8E", pants: "#33303A", wrinkles: true, glasses: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"], BK = ["b1", "b2", "b3", "b4", "b5", "b6"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; r?: number; them?: Partial<CharacterLook>; mo?: number };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, r, them, mo }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg></g>
);

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống đất · lung = quay lưng (tóc phủ đầu, không mặt) · ngoi = ngồi bệt duỗi chân */
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {!lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M78 118 Q100 126 122 118" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" /><path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q140 100 126 96 Q114 106 100 101 Q86 106 74 96 Q60 100 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />{[[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b, c, d2], i) => <path key={i} d={`M${a} ${b} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b + d2) / 2} ${c} ${d2}`} stroke="#000" strokeOpacity={0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{look.hair === "bun" || look.hair === "greyBun" ? <g><circle cx={100} cy={80} r={20} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M88 74 Q100 84 112 74 M90 86 Q100 92 110 86" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g> : null}{look.headwear && <path d="M48 66 Q100 44 152 66 L150 46 Q100 20 50 46Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{look.gaunt && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        <Hair look={look} /><Headwear kind={look.headwear} color={look.hatColor} />
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
