import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Đổi tiền lẻ ở cổng đền Bà Chúa Kho, mười triệu đổi được tám" (doi-tien-le-ba-chua-kho, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở DoiTienChung.tsx; bối cảnh ở DoiTienCong/Den/Gian/Nha/Can/Khac.tsx. Khung rối Roi chép từ TranVuNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc). */
export const L = "#2B2233";
export const useUid = () => `doiTien-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `doiTien${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `doiTien${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;


/* ---------- màu ---------- */
export const DA_LANH = "#EEC6A4", DA_BA = "#D6AA88", DA_ON = "#C48C66", DA_CHIEN = "#B88A64", DA_MEN = "#E0B894", DA_VIT = "#D8A47E";
export const AO_DA = "#3A2A24", AO_DA_S = "#6A5248", AO_LANH = "#3E5E78", AO_BA = "#6E3E4E", AO_CN = "#4A78A8";

/* ---------- áo, khăn vẽ đè ---------- */
/** khẩu trang vải xanh nhạt của Lanh (ngồi bàn đổi tiền) */
const KhauTrang: React.FC = () => <g strokeLinejoin="round"><path d="M70 96 Q100 90 130 96 L134 120 Q100 138 66 120Z" fill="#BFD6E6" stroke={L} strokeWidth={2.6} /><path d="M72 104 H128 M72 112 Q100 118 128 112" stroke="#8EAAC0" strokeWidth={2} fill="none" /><path d="M66 100 L52 92 M134 100 L148 92" stroke="#E8EEF2" strokeWidth={2.4} /></g>;
/** túi đeo trước bụng (túi đựng tiền đổi): quai chéo, túi da đen khóa kéo */
const TuiBung: React.FC = () => <g strokeLinejoin="round"><path d="M64 140 L132 222" stroke="#1A1618" strokeWidth={7} /><rect x={70} y={210} width={66} height={42} rx={10} fill="#22201E" stroke={L} strokeWidth={2.6} /><path d="M76 222 H130" stroke="#8A8478" strokeWidth={2} /><circle cx={128} cy={222} r={3} fill="#C8C0A8" /></g>;
/** áo khoác da nâu đen của chú Ổn: ve áo bẻ, khóa kéo, vệt bóng da */
const AoDa: React.FC = () => <g strokeLinejoin="round"><path d="M80 130 L96 176 L100 140 L104 176 L120 130" fill={AO_DA_S} stroke={L} strokeWidth={2.4} /><path d="M100 150 V262" stroke="#C8B8A0" strokeWidth={2.4} strokeDasharray="4 3" /><path d="M66 150 Q70 200 64 250" stroke="#8A7266" strokeWidth={4} fill="none" opacity={0.6} /><path d="M126 150 Q132 190 130 240" stroke="#8A7266" strokeWidth={3} fill="none" opacity={0.4} /><rect x={62} y={214} width={22} height={6} rx={2} fill="#1A1412" /><rect x={116} y={214} width={22} height={6} rx={2} fill="#1A1412" /></g>;
/** áo bông chần của bà Thìa: đường chần trám */
const AoBong: React.FC = () => <g stroke="#4E2A36" strokeWidth={2} fill="none" opacity={0.7}>{[160, 186, 212, 238].map((y) => <path key={y} d={`M58 ${y} H142`} />)}<path d="M86 134 Q100 146 114 134" strokeWidth={3} /><path d="M100 146 V262" strokeWidth={2.4} /></g>;
/** khăn len nâu quấn đầu bà Thìa (mùa đông): trùm đỉnh đầu, hai mép ôm má, buộc dưới cằm; back: nhìn từ sau thấy nút buộc và nếp len */
const KhanLen: React.FC<{ back: boolean }> = ({ back }) => back
  ? <g strokeLinejoin="round"><path d="M44 92 Q36 22 100 18 Q164 22 156 92 Q160 128 142 136 Q100 130 58 136 Q40 128 44 92Z" fill="#6A4A3A" stroke={L} strokeWidth={3} />{[40, 56, 72, 88, 104].map((y) => <path key={y} d={`M${50 - (y - 40) * 0.05} ${y} Q100 ${y - 14} ${150 + (y - 40) * 0.05} ${y}`} stroke="#4E3428" strokeWidth={2.4} fill="none" />)}</g>
  : <g strokeLinejoin="round"><path d="M42 96 Q34 20 100 16 Q166 20 158 96 Q160 120 146 132 L140 96 Q132 46 100 42 Q68 46 60 96 L54 132 Q40 120 42 96Z" fill="#6A4A3A" stroke={L} strokeWidth={3} />{[0, 1, 2].map((i) => <path key={i} d={`M${52 + i * 6} ${70 - i * 16} Q100 ${36 - i * 14} ${148 - i * 6} ${70 - i * 16}`} stroke="#4E3428" strokeWidth={2.4} fill="none" />)}<path d="M62 128 Q80 146 100 140 Q120 146 138 128" stroke="#6A4A3A" strokeWidth={8} fill="none" /><path d="M94 140 l-8 18 M106 140 l8 18" stroke="#6A4A3A" strokeWidth={7} strokeLinecap="round" /></g>;
/** mũ cối xanh cũ của ông Chiên */
const MuCoi: React.FC = () => <g strokeLinejoin="round"><path d="M36 74 Q40 10 100 8 Q160 10 164 74 Q100 60 36 74Z" fill="#6A7A52" stroke={L} strokeWidth={3} /><path d="M30 76 Q100 56 170 76 L166 84 Q100 66 34 84Z" fill="#56663E" stroke={L} strokeWidth={2.6} /><path d="M100 10 V60" stroke="#56663E" strokeWidth={3} /></g>;
/** nón quai thao của chị buôn vịt (nón phẳng to, viền tua đen): vẽ cả khi quay lưng */
const NonQuai: React.FC = () => <g strokeLinejoin="round"><ellipse cx={100} cy={40} rx={118} ry={26} fill="#E6D29A" stroke={L} strokeWidth={3} /><ellipse cx={100} cy={40} rx={82} ry={17} fill="none" stroke="#C4A866" strokeWidth={2.4} /><path d="M-14 44 Q100 78 214 44 L212 54 Q100 88 -12 54Z" fill="#2A2224" stroke={L} strokeWidth={2} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${-6 + i * 26} ${52 + Math.sin(i / 8 * Math.PI) * 30} v14`} stroke="#2A2224" strokeWidth={3} />)}<path d="M40 64 Q60 140 92 138 M160 64 Q140 140 108 138" stroke="#C8384A" strokeWidth={3} fill="none" /></g>;
/** áo công nhân xanh có túi ngực trái (bên phải khung) */
const AoCN: React.FC = () => <g strokeLinejoin="round"><path d="M84 132 L100 152 L116 132" stroke="#2E5A86" strokeWidth={4} fill="none" /><rect x={112} y={170} width={26} height={30} rx={3} fill="#3E6E9E" stroke={L} strokeWidth={2.2} /><path d="M112 178 H138" stroke={L} strokeWidth={1.6} /><path d="M100 152 V262" stroke="#2E5A86" strokeWidth={2.4} /></g>;
/** khăn vấn nâu của bà Mến (Roi không tự vẽ khăn vấn ở đầu quay lưng) */
const KhanVan: React.FC = () => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill="#5A3A22" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke="#3E2614" strokeWidth={4} fill="none" /></g>;
/** áo hoa của chị buôn vịt */
const AoHoa: React.FC = () => <g>{[[70, 160], [118, 176], [84, 214], [126, 234], [66, 244]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#F2D27A" opacity={0.8} />)}</g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  doiTienKhau: { dau: ({ back }) => (back ? null : <KhauTrang />) }, doiTienTui: { than: ({ back }) => (back ? null : <TuiBung />) },
  doiTienAoDa: { than: ({ back }) => (back ? null : <AoDa />) }, doiTienAoBong: { than: ({ back }) => (back ? null : <AoBong />) },
  doiTienKhanLen: { dau: ({ back }) => <KhanLen back={back} /> }, doiTienMuCoi: { dau: () => <MuCoi /> }, doiTienNon: { dau: () => <NonQuai /> },
  doiTienAoCN: { than: ({ back }) => (back ? null : <AoCN />) }, doiTienKhanVan: { dau: () => <KhanVan /> }, doiTienAoHoa: { than: ({ back }) => (back ? null : <AoHoa />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-doi-tien-le-ba-chua-kho.py) ----------
 * LANH 22: tóc dài buộc thấp, áo khoác gió xanh đậm, túi đeo bụng, khẩu trang khi ngồi bàn · BÀ THÌA 78: gầy, còng, khăn len nâu, áo bông chần mận
 * CHÚ ỔN 48: đậm người, da ngăm, râu lún phún, áo khoác da nâu đen · ÔNG CHIÊN: gầy còng, tóc bạc, mũ cối, áo bộ đội cũ
 * BÀ MẾN: áo dài nâu sồng, khăn vấn nâu · CHỊ BUÔN VỊT: nón quai thao, áo hoa đỏ gạch · khách k1–k8, ban làng */
const D = "#1F181E";
const LANH: CharacterLook = { hair: "long", hairColor: "#2A1E1C", skin: DA_LANH, shirt: AO_LANH, pants: "#26262E", tap: "doiTienTui", feet: "shoe", build: "thin" };
const BA: CharacterLook = { hair: "greyBun", hairColor: "#DCD6CE", skin: DA_BA, shirt: AO_BA, pants: "#2E2A30", wrinkles: true, build: "thin", gaunt: true, tap: "doiTienAoBong doiTienKhanLen", feet: "dep" };
const ON: CharacterLook = { hair: "short", hairColor: "#2E2A2C", skin: DA_ON, shirt: AO_DA, pants: "#262630", stubble: "#4A3E3A", build: "stout", tap: "doiTienAoDa", feet: "shoe" };
export const TL: Record<string, CharacterLook> = {
  lanh: LANH, lanhKT: { ...LANH, tap: "doiTienTui doiTienKhau" }, lanhNha: { ...LANH, shirt: "#8A5A6A", tap: undefined, feet: "dep" }, lanhCN: { ...LANH, shirt: AO_CN, pants: "#2E4A6E", tap: "doiTienAoCN" },
  ba: BA, on: ON, onDem: { ...ON, shirt: "#2A1E1A" },
  chien: { hair: "short", hairColor: "#D6D2CC", skin: DA_CHIEN, shirt: "#5E6E4A", pants: "#3E4434", wrinkles: true, build: "thin", gaunt: true, tap: "doiTienMuCoi", feet: "dep" },
  chienNgu: { hair: "short", hairColor: "#D6D2CC", skin: DA_CHIEN, shirt: "#5E6E4A", pants: "#3E4434", wrinkles: true, build: "thin", gaunt: true, feet: "dep" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN, tap: "doiTienKhanVan" },
  vit: { hair: "bun", hairColor: "#2A2226", skin: DA_VIT, shirt: "#B8503A", pants: "#2E2A30", build: "stout", tap: "doiTienNon doiTienAoHoa", feet: "dep" },
  bl1: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#E8E2D2", pants: "#33303A", wrinkles: true, glasses: true, collar: "soMi" },
  bl2: { hair: "short", hairColor: "#5A5054", skin: "#C88E66", shirt: "#4A5E7A", pants: "#33303A", wrinkles: true, collar: "soMi" },
  bl3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#7A4E5E", pants: "#33303A", wrinkles: true },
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

