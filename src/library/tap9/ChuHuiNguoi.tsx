import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Cô đồng làm chủ hụi" (co-dong-chu-hui, 24/12/2026): NGƯỜI, áo mũ. Khung rối Roi chép từ BangNgheNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc).
 * Đồ vật ở ChuHuiChung.tsx; bối cảnh ở ChuHuiDien/Cho/Ben/Can.tsx.
 * `trum` = khăn phủ diện đỏ trùm kín đầu, không vẽ mặt. */
export const L = "#2A2230";
export const useUid = () => `chuHui-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
const timCanh = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `chuHui${bg}` && c.variant === variant);
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = timCanh(bg, variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = timCanh(bg, variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
/** bảng màu tập: ĐIỆN CÔ THIỀNG vàng nghệ (ban Chầu Mười sơn vàng, rèm vàng, đèn led đỏ), tường sơn xanh ngọc nhạt, gạch hoa · CHỢ NA xanh lá na, xám sương núi đá vôi
 *  · SỔ HỤI bìa nâu kẻ ô · BẾN XE xanh lam rạng sáng, đèn cao áp cam. Tháng Chạp miền núi: người mặc áo phao, mũ len. */
export const VANG = "#E8B62A", VANG_D = "#A87A10", VANG_S = "#FFE48A", DO = "#B8281E", DO_D = "#7A1610", NA = "#8AAE4A", NA_D = "#5A7A2A", NAU = "#7A4A2A", NAU_D = "#4E2E18", NGOC = "#9CC8BC", NGOC_D = "#6A9A8E";
export const DA_NGOAN = "#D8A47E", DA_THIENG = "#E0B490", DA_CHINH = "#E4BA94", DA_HOI = "#B88058", DA_MEN = "#E0B894";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo phao chần bông: đường chần ngang, khóa kéo giữa */
const AoPhao: React.FC = () => <g><path d="M100 138 V262" stroke="#000" strokeOpacity={0.3} strokeWidth={3} />{[164, 190, 216, 242].map((y) => <path key={y} d={`M56 ${y} Q100 ${y + 6} 144 ${y}`} stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />)}<path d="M84 132 Q100 140 116 132 L116 124 Q100 130 84 124Z" fill="#000" opacity={0.15} /></g>;
/** áo khoác da đen của Chĩnh: ve lật, khóa kéo bạc, áo phông trắng trong */
const AoDa: React.FC = () => <g strokeLinejoin="round"><path d="M88 132 L100 150 L112 132Z" fill="#EEEAE4" /><path d="M82 132 L98 176 L86 182 L66 146Z M118 132 L102 176 L114 182 L134 146Z" fill="#1A1618" stroke={L} strokeWidth={2.4} /><path d="M100 176 V262" stroke="#B8BCC4" strokeWidth={3} /><path d="M70 150 Q80 140 84 136 M130 150 Q120 140 116 136" stroke="#3A3438" strokeWidth={2} fill="none" /><path d="M60 200 Q66 196 72 200 M128 200 Q134 196 140 200" stroke="#4A4448" strokeWidth={2.4} fill="none" /></g>;
/** áo bảo hộ xanh công nhân của anh Hới: hai túi nắp, vệt cháy hàn */
const AoBaoHo: React.FC = () => <g strokeLinejoin="round"><path d="M86 132 L100 148 L114 132" stroke="#2A3E5A" strokeWidth={4} fill="none" />{[70, 112].map((x) => <g key={x}><rect x={x} y={166} width={22} height={24} fill="#3E5A7E" stroke={L} strokeWidth={1.8} /><path d={`M${x} 166 h22 v7 h-22z`} fill="#34506E" stroke={L} strokeWidth={1.4} /></g>)}{[[80, 228, 6], [118, 214, 4], [96, 246, 5]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#1E1A1A" opacity={0.5} />)}</g>;
/** áo hầu giá Chầu Mười: vàng, vân kiên đỏ viền kim tuyến ở vai, dải kim tuyến dọc ngực, đai đỏ (DINH-HUONG mục 4: Chầu Mười áo vàng) */
const AoGia: React.FC = () => <g strokeLinejoin="round"><path d="M60 140 Q100 168 140 140 Q144 170 132 178 Q100 192 68 178 Q56 170 60 140Z" fill={DO} stroke={L} strokeWidth={2.4} />{[72, 86, 100, 114, 128].map((x, i) => <circle key={i} cx={x} cy={160 + (i % 2) * 6} r={3.4} fill={VANG_S} stroke={L} strokeWidth={0.8} />)}
  <path d="M84 132 L100 152 L116 132" stroke={VANG_S} strokeWidth={4} fill="none" /><path d="M100 178 V250" stroke={VANG_S} strokeWidth={4} /><path d="M54 214 H146 V230 H54Z" fill={DO} stroke={L} strokeWidth={2.4} />{[64, 84, 104, 124].map((x) => <path key={x} d={`M${x} 222 h10`} stroke={VANG_S} strokeWidth={3} />)}<path d="M120 230 l-4 30 M130 230 l2 26" stroke={DO} strokeWidth={6} strokeLinecap="round" /></g>;
/** áo lụa tím than cô Thiềng ngày thường: cổ tròn, hàng khuy bọc, vòng vàng ở cổ */
const AoLua: React.FC = () => <g><path d="M86 132 Q100 142 114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />{[170, 198, 226].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#8A6A8A" stroke={L} strokeWidth={1} />)}<path d="M84 134 Q100 152 116 134" stroke="#E8C24A" strokeWidth={2.4} fill="none" /></g>;
/** áo công an xã: xanh lá, cầu vai, túi ngực */
const AoCongAn: React.FC = () => <g strokeLinejoin="round"><path d="M86 132 L100 146 L114 132" stroke="#2E4A2A" strokeWidth={4} fill="none" />{[[58, 138], [118, 138]].map(([x, y], i) => <rect key={i} x={x} y={y} width={24} height={8} fill="#3A5A32" stroke={L} strokeWidth={1.6} />)}{[70, 112].map((x) => <rect key={x} x={x} y={168} width={20} height={20} fill="#4E7044" stroke={L} strokeWidth={1.6} />)}<circle cx={100} cy={200} r={2.6} fill="#E8C24A" /></g>;
/** áo the cung văn */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#2A2430" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#0E0C10" strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8A870" strokeWidth={4} strokeLinecap="round" />)}</g>;
/** khăn xếp đen cung văn */
const KhanXep: React.FC = () => <g strokeLinejoin="round"><path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill="#26222A" stroke={L} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke="#4A4250" strokeWidth={3} fill="none" />)}</g>;
/** mũ len (tháng Chạp miền núi) */
const MuLen: React.FC<{ c: string }> = ({ c }) => <g strokeLinejoin="round"><path d="M48 72 Q44 22 100 20 Q156 22 152 72 Q100 60 48 72Z" fill={c} stroke={L} strokeWidth={3} /><path d="M48 72 Q100 60 152 72 L152 60 Q100 48 48 60Z" fill="#000" opacity={0.18} />{[64, 82, 100, 118, 136].map((x) => <path key={x} d={`M${x} 58 V30`} stroke="#000" strokeOpacity={0.12} strokeWidth={3} />)}</g>;
/** mũ bảo hiểm xe máy nửa đầu */
const MuBH: React.FC<{ c: string; back: boolean }> = ({ c, back }) => <g strokeLinejoin="round"><path d="M44 78 Q40 18 100 16 Q160 18 156 78 Q100 64 44 78Z" fill={c} stroke={L} strokeWidth={3} /><path d="M60 40 Q100 26 140 40" stroke="#FFF" strokeOpacity={0.35} strokeWidth={5} fill="none" />{!back && <path d="M58 80 Q60 118 72 126 M142 80 Q140 118 128 126" stroke="#1A1A1E" strokeWidth={2.4} fill="none" />}</g>;
/** khăn quàng len */
const KhanQuang: React.FC<{ c: string }> = ({ c }) => <g strokeLinejoin="round"><path d="M76 128 Q100 146 124 128 L128 142 Q100 160 72 142Z" fill={c} stroke={L} strokeWidth={2.4} /><path d="M112 146 L118 196 L106 198 L102 150Z" fill={c} stroke={L} strokeWidth={2.2} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  chuHuiAoPhao: { than: ({ back }) => (back ? null : <AoPhao />) }, chuHuiAoDa: { than: ({ back }) => (back ? null : <AoDa />) },
  chuHuiAoBaoHo: { than: ({ back }) => (back ? null : <AoBaoHo />) }, chuHuiAoGia: { than: ({ back }) => (back ? null : <AoGia />) },
  chuHuiAoLua: { than: ({ back }) => (back ? null : <AoLua />) }, chuHuiAoCongAn: { than: ({ back }) => (back ? null : <AoCongAn />) },
  chuHuiAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, chuHuiKhanXep: { dau: () => <KhanXep /> },
  chuHuiMuLenDo: { dau: () => <MuLen c="#A83A3A" /> }, chuHuiMuLenXam: { dau: () => <MuLen c="#5A6070" /> }, chuHuiMuLenNau: { dau: () => <MuLen c="#7A5A3A" /> },
  chuHuiMuBH: { dau: ({ back }) => <MuBH c="#2E6AA8" back={back} /> }, chuHuiMuBHDo: { dau: ({ back }) => <MuBH c="#B8302A" back={back} /> },
  chuHuiKhanQuang: { than: ({ back }) => (back ? null : <KhanQuang c="#C88A2A" />) }, chuHuiKhanQuangXanh: { than: ({ back }) => (back ? null : <KhanQuang c="#3A6A8A" />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-co-dong-chu-hui.py) ----------
 * NGOÃN 46, người kể: bán na, tóc búi đen, da sạm nắng, áo phao mận, khăn quàng vàng nghệ, dép tổ ong (ngày thường áo len nâu)
 * CÔ THIỀNG 54, thanh đồng chủ hụi: tóc búi đen lẫn sợi bạc, da sáng, áo lụa tím than, vòng vàng; giá Chầu Mười: áo vàng vân kiên đỏ, khăn chầu vàng; trùm khăn đỏ
 * CHĨNH 29: tóc vuốt keo, áo khoác da đen, quần bò · ANH HỚI 50, thợ hàn: gầy, da sạm, tóc muối tiêu, áo bảo hộ xanh vệt cháy · BÀ MẾN: áo dài nâu sồng, khăn vấn nâu
 * CON (con trai Ngoãn) 19: áo phông xám, tóc ngắn · CHỒNG Ngoãn · XE ÔM mũ bảo hiểm · CÔNG AN xã · CUNG VĂN áo the · k1–k8 người trong dây (áo phao, mũ len) */
const D = "#1E1820";
const NGOAN: CharacterLook = { hair: "bun", hairColor: "#2A2024", skin: DA_NGOAN, shirt: "#7A3046", pants: "#2A2630", tap: "chuHuiAoPhao chuHuiKhanQuang", feet: "dep" };
const THIENG: CharacterLook = { hair: "bun", hairColor: "#4A4248", skin: DA_THIENG, shirt: "#4A3A5E", pants: "#2A2630", collar: undefined, tap: "chuHuiAoLua", feet: "dep" };
export const TL: Record<string, CharacterLook> = {
  ngoan: NGOAN, ngoanLen: { ...NGOAN, shirt: "#8A6A4A", tap: undefined, collar: "canh" },
  thieng: THIENG, thiengPhao: { ...THIENG, shirt: "#3A3A4A", tap: "chuHuiAoPhao chuHuiMuLenNau" },
  thiengGia: { ...THIENG, shirt: VANG, robe: VANG, pants: VANG, trim: DO, headwear: "khanChau", hatColor: VANG, tap: "chuHuiAoGia", feet: "bare" },
  thiengTrum: { ...THIENG, shirt: VANG, robe: VANG, pants: VANG, trim: DO, tap: "chuHuiAoGia", feet: "bare" },
  thiengGac: { ...THIENG, hairColor: "#6A6268", shirt: "#5A5A62", tap: "chuHuiAoPhao", wrinkles: true },
  chinh: { hair: "messy", hairColor: "#1A1418", skin: DA_CHINH, shirt: "#1E1A1C", pants: "#3A4A6A", tap: "chuHuiAoDa", feet: "shoe" },
  hoi: { hair: "short", hairColor: "#8A8488", skin: DA_HOI, shirt: "#3A5A80", pants: "#2E3E58", build: "thin", wrinkles: true, gaunt: true, tap: "chuHuiAoBaoHo", feet: "dep" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN },
  con: { hair: "short", hairColor: D, skin: "#E0B08A", shirt: "#6E7680", pants: "#2E3440", feet: "dep" },
  chong: { hair: "short", hairColor: "#3A3438", skin: "#C48E64", shirt: "#4A5A3A", pants: "#33303A", tap: "chuHuiAoPhao chuHuiMuLenXam", feet: "dep" },
  xeOm: { hair: "short", hairColor: D, skin: "#C08A60", shirt: "#3A4E3A", pants: "#2E2E36", tap: "chuHuiAoPhao chuHuiMuBH", feet: "dep" },
  congAn: { hair: "short", hairColor: D, skin: "#D8A882", shirt: "#5E7E4E", pants: "#3E5A36", tap: "chuHuiAoCongAn", feet: "shoe" },
  cv: { hair: "short", hairColor: "#C8C4BE", skin: "#C89A74", shirt: "#2A2430", robe: "#2A2430", pants: "#EFEAE0", wrinkles: true, tap: "chuHuiAoThe chuHuiKhanXep" },
  k1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#2E4A6A", pants: "#3A3438", tap: "chuHuiAoPhao chuHuiMuLenXam" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#B85A4A", pants: "#33303A", tap: "chuHuiAoPhao" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#6A4E6A", pants: "#33303A", wrinkles: true, tap: "chuHuiKhanQuangXanh" }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#7A6A4A", pants: "#4A443C", wrinkles: true, tap: "chuHuiAoPhao chuHuiMuLenNau" },
  k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#4A7A8A", pants: "#4A4A6A", tap: "chuHuiAoPhao" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#3A3A3E", pants: "#33303A", tap: "chuHuiAoPhao" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#8A5A2A", pants: "#5A3A4A", build: "stout", tap: "chuHuiAoPhao chuHuiMuLenDo" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#4E5E4E", pants: "#33303A", wrinkles: true, glasses: true, tap: "chuHuiAoPhao" },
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
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; trum?: boolean };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái (thức trắng) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, trum }) => {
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
        {trum ? <Headwear kind="phuDien" color="#B03028" /> : lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M78 118 Q100 126 122 118" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 96 Q44 28 100 27 Q156 28 150 96 Q152 120 132 124 Q100 130 68 124 Q48 120 50 96Z" : "M50 104 Q44 28 100 27 Q156 28 150 104 Q150 122 134 125 Q120 130 112 123 Q100 130 88 123 Q80 130 66 125 Q50 122 50 104Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke="#000" strokeOpacity={0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={70} rx={26} ry={21} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M80 66 Q100 54 120 66 M82 78 Q100 88 118 76" stroke="#000" strokeOpacity={0.28} strokeWidth={2.4} fill="none" /><path d="M70 60 L132 80" stroke="#6A4A2A" strokeWidth={4} strokeLinecap="round" /></g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{(look.gaunt || tham) && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {tham && <g fill="#6A4A5A" opacity={0.28}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? ((mieng ?? e) === "happy" ? <path d={`M86 106 Q100 103 114 106 Q${111 - open} ${113 + open * 9} 100 ${114 + open * 10} Q${89 + open} ${113 + open * 9} 86 106Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /> : <MiengNghiem o={open} da={da} />) : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
