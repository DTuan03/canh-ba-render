import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Thầy mở giá Trấn Vũ, bán kiếm trấn tà ba mươi triệu một thanh" (kiem-tran-vu, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở TranVuChung.tsx; bối cảnh ở TranVuNha/Ngoai/Den/Can.tsx. Khung rối Roi học từ KieuDungNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc). */
export const L = "#2B2233";
export const useUid = () => `tranVu-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `tranVu${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `tranVu${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
/** đồng mạ bóng của kiếm bán (vàng chóe, giả) · đồng đen của tượng Quán Thánh (sẫm, ánh xanh lục) */
export const DONG = "#D8A436", DONG_D = "#8E6218", DONG_S = "#FFF0B0", DEN = "#2E3430", DEN_D = "#161A18", DEN_S = "#6E7E72";
export const AO_DEN = "#1E1C22", AO_THE = "#2A2430";
export const DA_SAM = "#C89470", DA_DOAN = "#DCAA86", DA_KHUYEN = "#EEC6A4", DA_ME = "#D6A47E", DA_BONG = "#F2CDB0", DA_MEN = "#E0B894";

/* ---------- áo, khăn, tóc vẽ đè ---------- */
/** khăn xếp đen của thầy Sâm lúc thường */
const KhanXep: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill="#26222A" stroke={L} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke="#4A4250" strokeWidth={3} fill="none" />)}
    <path d="M72 74 L100 32 L128 74" stroke="#4A4250" strokeWidth={4} fill="none" />
  </g>
);
/** áo the đen: cổ đứng, khuy tết vàng nhạt */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill={AO_THE} stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#0E0C10" strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8A870" strokeWidth={4} strokeLinecap="round" />)}</g>;
/** áo đen dài thầy Sâm khoác lúc "hầu giá": vải đen thường may, cổ giao trơn, không thêu, dây vải buộc ngang lưng (cho người xem nhận ra là người đóng) */
const AoDen: React.FC = () => <g strokeLinejoin="round"><path d="M76 130 L100 172 L124 130" stroke="#3E3A44" strokeWidth={6} fill="none" /><path d="M84 130 L100 158 L116 130Z" fill="#6A6470" /><path d="M54 214 H146" stroke="#5A5462" strokeWidth={6} /><path d="M118 214 l4 22 M126 214 l8 18" stroke="#5A5462" strokeWidth={4} strokeLinecap="round" /><path d="M64 150 Q70 200 66 250 M136 150 Q130 200 134 250" stroke="#3A3640" strokeWidth={2.4} fill="none" /></g>;
/** tóc xõa thầy Sâm (người thật, đen lẫn bạc): mảng sau lưng tới giữa lưng (lớp sau) */
const TocSau: React.FC = () => <g strokeLinejoin="round"><path d="M44 80 Q30 170 48 232 L74 210 Q62 160 70 120Z M156 80 Q170 170 152 232 L126 210 Q138 160 130 120Z" fill="#2A262C" stroke={L} strokeWidth={3} />{[[40, 120, 46, 220], [160, 120, 154, 220]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} Q${a + (i ? -8 : 8)} ${(b + d) / 2} ${c} ${d}`} stroke="#6E6A70" strokeWidth={2.4} fill="none" />)}</g>;
/** tóc xõa: phần trên đầu rẽ ngôi giữa, hai mảng rủ hai bên mặt (lớp đầu). back: nhìn từ sau phủ kín đầu, có nếp, không trắng trơn */
const TocTren: React.FC<{ back: boolean }> = ({ back }) => back
  ? <g strokeLinejoin="round"><path d="M48 92 Q40 24 100 22 Q160 24 152 92 Q158 170 146 214 Q100 226 54 214 Q42 170 48 92Z" fill="#2A262C" stroke={L} strokeWidth={3} />{vach(9).map((_, i) => <path key={i} d={`M${60 + i * 10} ${34 + Math.abs(i - 4) * 3} Q${58 + i * 10 + (i % 2 ? 4 : -4)} 130 ${60 + i * 10} 208`} stroke={i % 3 ? "#4A4650" : "#7A7680"} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}</g>
  : <g strokeLinejoin="round"><path d="M50 84 Q44 28 100 26 Q156 28 150 84 Q146 60 128 46 Q112 40 100 50 Q88 40 72 46 Q54 60 50 84Z" fill="#2A262C" stroke={L} strokeWidth={3} /><path d="M100 30 V50" stroke="#6E6A70" strokeWidth={2.4} /><path d="M50 78 Q44 130 56 150 L66 146 Q58 120 60 88Z M150 78 Q156 130 144 150 L134 146 Q142 120 140 88Z" fill="#2A262C" stroke={L} strokeWidth={2.6} /><path d="M70 40 Q60 50 56 70 M130 40 Q140 50 144 70" stroke="#7A7680" strokeWidth={2} fill="none" /></g>;
/** râu dê thưa của thầy Sâm (vẽ riêng, không dùng beard chung): chòm dưới cằm, ria mỏng */
const Rau: React.FC = () => <g strokeLinejoin="round"><path d="M88 126 Q100 134 112 126 Q110 150 100 166 Q90 150 88 126Z" fill="#3A3438" stroke={L} strokeWidth={2} /><path d="M96 134 L98 160 M104 134 L102 158" stroke="#7A7276" strokeWidth={1.6} /><path d="M84 103 Q92 99 98 102 M102 102 Q108 99 116 103" stroke="#3A3438" strokeWidth={3} fill="none" strokeLinecap="round" /></g>;
/** khăn ướt gấp trên trán bé Bông */
const KhanUot: React.FC = () => <g><path d="M60 54 Q100 44 140 54 L138 70 Q100 62 62 70Z" fill="#EAF2F6" stroke={L} strokeWidth={2.4} /><path d="M70 60 H130" stroke="#B8CCD8" strokeWidth={2} /></g>;
/** áo bà ba nâu đỏ cô Doan, khuyên vàng */
const AoDoan: React.FC = () => <g><path d="M84 132 Q100 146 116 132" stroke="#5A2224" strokeWidth={4} fill="none" />{[170, 200, 230].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#E8C070" stroke={L} strokeWidth={1} />)}</g>;
const KhuyenVang: React.FC = () => <g fill="#F2C84A" stroke={L} strokeWidth={1.6}><circle cx={50} cy={108} r={5} /><circle cx={150} cy={108} r={5} /></g>;
/** áo phông Khuyên: chữ không, một sọc ngang */
const AoPhong: React.FC = () => <g><path d="M84 134 Q100 144 116 134" stroke="#8A4A4A" strokeWidth={3} fill="none" /><path d="M56 196 H144" stroke="#F4E6DA" strokeWidth={6} /></g>;
/** khăn vấn nâu của bà Mến (Roi không tự vẽ khăn vấn ở đầu quay lưng) */
const KhanVan: React.FC = () => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill="#5A3A22" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke="#3E2614" strokeWidth={4} fill="none" /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  tranVuKhanXep: { dau: () => <KhanXep /> }, tranVuAoThe: { than: ({ back }) => (back ? null : <AoThe />) },
  tranVuAoDen: { than: ({ back }) => (back ? null : <AoDen />) },
  tranVuToc: { sau: () => <TocSau />, dau: ({ back }) => <TocTren back={back} /> },
  tranVuRau: { dau: ({ back }) => (back ? null : <Rau />) },
  tranVuKhanUot: { dau: ({ back }) => (back ? null : <KhanUot />) },
  tranVuAoDoan: { than: ({ back }) => (back ? null : <AoDoan />) }, tranVuKhuyen: { dau: ({ back }) => (back ? null : <KhuyenVang />) },
  tranVuAoPhong: { than: ({ back }) => (back ? null : <AoPhong />) },
  tranVuKhanVan: { dau: () => <KhanVan /> },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-kiem-tran-vu.py) ----------
 * KHUYÊN 22: da sáng, tóc dài buộc thấp, áo phông hồng đất, quần bò · MẸ (bà Tươi) 46: tóc búi, áo cánh lam xám, quần đen
 * BÉ BÔNG 7: tóc buộc hai bên, áo hoa vàng, khăn ướt trên trán khi sốt · THẦY SÂM 55: da ngăm, râu dê, khăn xếp đen, áo the đen;
 *   lúc "hầu giá": giật khăn, tóc xõa đen lẫn bạc, khoác áo đen dài trơn, chân trần · CÔ DOAN 50: tóc búi, áo bà ba nâu đỏ, kính, khuyên vàng
 * BÀ MẾN: áo dài nâu sồng, khăn vấn nâu, tóc bạc · TÔI: áo xanh xám · cung văn áo the, hàng xóm k1–k8 */
const D = "#1F181E";
const SAM: CharacterLook = { hair: "short", hairColor: "#4A4448", skin: DA_SAM, shirt: AO_THE, robe: AO_THE, pants: "#1E1A20", wrinkles: true, stubble: "#5A5054", tap: "tranVuAoThe tranVuKhanXep tranVuRau", feet: "dep" };
const XOA: CharacterLook = { ...SAM, hair: "bald", shirt: AO_DEN, robe: AO_DEN, tap: "tranVuAoDen tranVuToc tranVuRau", feet: "bare" };
const DOAN: CharacterLook = { hair: "bun", hairColor: "#2A2226", skin: DA_DOAN, shirt: "#8A3A36", pants: "#2A2228", wrinkles: true, glasses: true, tap: "tranVuAoDoan tranVuKhuyen", feet: "dep" };
const KHUYEN: CharacterLook = { hair: "long", hairColor: "#2A1E1C", skin: DA_KHUYEN, shirt: "#C8706A", pants: "#34466A", tap: "tranVuAoPhong", feet: "dep", build: "thin" };
const ME: CharacterLook = { hair: "bun", hairColor: "#2E2426", skin: DA_ME, shirt: "#5E7894", pants: "#2A2A30", collar: "canh", wrinkles: true, feet: "dep" };
const BONG: CharacterLook = { hair: "haiBim", hairColor: "#2A1E1C", skin: DA_BONG, shirt: "#F2D26A", pants: "#E08A8A", build: "thin", feet: "dep" };
export const TL: Record<string, CharacterLook> = {
  sam: SAM, samKhan: { ...SAM, tap: "tranVuAoThe tranVuRau" }, samXoa: XOA, samXoaGiay: { ...XOA, feet: "dep" }, samThuong: { ...SAM, shirt: "#E8E2D2", robe: undefined, pants: "#3A3632", collar: "canh", tap: "tranVuRau" },
  doan: DOAN, khuyen: KHUYEN, me: ME, meTham: { ...ME, shirt: "#4E667E" }, bong: BONG, bongSot: { ...BONG, tap: "tranVuKhanUot" }, bongVien: { ...BONG, shirt: "#9CC4E4", pants: "#9CC4E4" },
  bo: { hair: "short", hairColor: D, skin: "#B88460", shirt: "#E88A2A", pants: "#2A3A5A", headwear: "muBaoHo", hatColor: "#F2C230", build: "stout" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN },
  toi: { hair: "short", hairColor: "#1F1A24", skin: "#EBC6A4", shirt: "#8A94A8", pants: "#3A3632", glasses: true, collar: "soMi" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#3A3040", robe: "#3A3040", pants: "#F1ECE0", wrinkles: true, tap: "tranVuAoThe" },
  cu: { hair: "short", hairColor: "#D6D2CC", skin: "#B88A64", shirt: "#7A6A50", pants: "#3A3632", wrinkles: true, build: "thin", gaunt: true, collar: "canh", feet: "dep" },
  k1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#3E6A8A", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#E8B84A", pants: "#33303A" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#8A4E6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#D8CCB0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#E07A6A", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#4A7A4E", pants: "#33303A" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#3E8A8A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#6A5E8E", pants: "#33303A", wrinkles: true, glasses: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái (thức trắng) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} /><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g>{tSau && T}{pSau && Ph}
      {!lung && look.hair === "long" && <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {!lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M78 118 Q100 126 122 118" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q140 100 126 96 Q114 106 100 101 Q86 106 74 96 Q60 100 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke="#000" strokeOpacity={0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={104} rx={22} ry={16} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M84 100 Q100 110 116 100" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{(look.gaunt || tham) && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {tham && <g fill="#6A4A5A" opacity={0.28}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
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
