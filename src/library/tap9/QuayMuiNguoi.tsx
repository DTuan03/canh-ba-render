import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Con tàu cứ quay mũi về chỗ cũ" (tau-quay-mui, loạt Về đền, 25/12/2026): NGƯỜI, áo mũ. Khung rối Roi chép từ DongTinhNguoi.tsx.
 * SÁU NGƯỜI TÀU ÔNG BẠO: toi 20 tuổi (áo phông VÀNG NGHỆ, tóc rối) · dan 34 (áo khoác XANH RÊU, râu lún phún, thuyền phó) · bao 58 (đậm người, sơ mi NÂU, ria bạc, mũ nồi)
 *   b1 (áo kẻ ngang đỏ trắng) · b2 (mũ lưỡi trai, áo xám xanh) · b3 (yếm nhựa XANH NGỌC, áo trắng ngà)
 * BÀ CÓI 66 (mẹ Dần, Thể): tóc bạc búi, áo bà ba TÍM THAN, nón lá · THỂ: chỉ thấy lưng, áo len nâu (vẽ ở QuayMuiChung) · GIÁ ÔNG CHÍN: áo the đen, khăn xếp đen
 * hai hầu dâng áo dài trắng ngà khăn đóng lam · cung văn áo the lam · danGia (tóc muối tiêu) · toiGia (tóc điểm bạc, áo khoác xanh than) */
export const L = "#2B2233";
export const useUid = () => `quayMui-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập, thêm n<số> cho khác nhau) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `quayMui${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `quayMui${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- áo, khăn (hệ tọa độ đầu tâm 100,84; thân x 54–146, y 140–260) ---------- */
/** áo khoác xanh rêu của Dần: cổ bẻ, khóa kéo, hai túi */
const AoKhoac: React.FC<{ back: boolean; d: string }> = ({ back, d }) => back ? <g><path d="M62 136 Q100 150 138 136 L142 152 Q100 166 58 152Z" fill={d} stroke={L} strokeWidth={2.4} /><path d="M100 160 V260" stroke={d} strokeWidth={3} /></g>
  : <g strokeLinejoin="round"><path d="M88 130 L100 176 L112 130Z" fill="#C8C0AC" stroke={L} strokeWidth={2} /><path d="M84 128 L98 160 L78 158 L68 136Z M116 128 L102 160 L122 158 L132 136Z" fill={d} stroke={L} strokeWidth={2.4} /><path d="M100 162 V262" stroke={L} strokeWidth={3} /><path d="M103 164 V260" stroke="#C8C8B8" strokeWidth={1.6} strokeDasharray="3 3" /><path d="M66 206 h22 v30 h-22Z M112 206 h22 v30 h-22Z" fill="none" stroke={d} strokeWidth={3} /></g>;
/** áo phông vàng nghệ bạc màu: cổ tròn, vệt muối */
const Phong: React.FC<{ back: boolean }> = ({ back }) => <g><path d="M82 132 Q100 148 118 132" stroke="#9A6E1E" strokeWidth={5} fill="none" /><path d="M56 226 q14 -10 26 0 t26 0 t38 -2" stroke="#F2DCA0" strokeWidth={3} fill="none" opacity={0.7} />{!back && <path d="M70 180 l10 6 M124 196 l-8 8" stroke="#A8782A" strokeWidth={3} />}</g>;
/** sơ mi nâu ông Bạo: cổ bẻ, khuy, túi có bao thuốc */
const SoMiNau: React.FC<{ back: boolean }> = ({ back }) => back ? <path d="M64 138 Q100 152 136 138" stroke="#4E3420" strokeWidth={5} fill="none" /> : <g><path d="M84 130 L100 152 L116 130 L126 138 L100 166 L74 138Z" fill="#6A4A30" stroke={L} strokeWidth={2.2} /><path d="M100 166 V262" stroke="#4E3420" strokeWidth={3} />{[184, 210, 236].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#E8DCC0" stroke={L} strokeWidth={1} />)}<path d="M112 178 h22 v24 h-22Z" fill="#7A5638" stroke="#4E3420" strokeWidth={2.4} /></g>;
/** ria bạc + mũ nồi sẫm của ông Bạo */
const RiaBac: React.FC = () => <path d="M80 103 Q90 94 100 99 Q110 94 120 103 Q110 104 100 102 Q90 104 80 103Z" fill="#5E5650" stroke={L} strokeWidth={1.4} strokeLinejoin="round" />;
const MuNoi: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M44 62 Q40 20 104 16 Q166 22 156 62 Q100 44 44 62Z" fill="#3A3E4A" stroke={L} strokeWidth={3} /><path d="M48 60 Q100 42 152 60 L150 70 Q100 52 50 70Z" fill="#23262E" stroke={L} strokeWidth={2.2} />{!back && <path d="M120 24 q8 -12 -4 -14" stroke={L} strokeWidth={4} fill="none" />}</g>;
/** áo kẻ ngang */
const KeNgang: React.FC = () => <g stroke="#B83A32" strokeWidth={10}>{[158, 182, 206, 230, 252].map((y, i) => <path key={y} d={`M${57 - i} ${y} H${143 + i}`} />)}</g>;
/** mũ lưỡi trai xanh sẫm */
const MuTrai: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M50 66 Q48 24 100 22 Q152 24 150 66 Q100 52 50 66Z" fill="#2E4A6E" stroke={L} strokeWidth={3} />{back ? <path d="M78 62 Q100 46 122 62" stroke={L} strokeWidth={4} fill="none" /> : <path d="M54 64 Q100 46 146 64 Q152 76 140 76 Q100 60 60 76 Q48 76 54 64Z" fill="#1E3048" stroke={L} strokeWidth={3} />}</g>;
/** yếm nhựa đi biển xanh ngọc */
const Yem: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d={back ? "M62 262 V196 H138 V262Z M72 196 L128 138 M128 196 L72 138" : "M62 262 V178 H138 V262Z"} fill={back ? "#2E8A86" : "#2E8A86"} stroke={L} strokeWidth={2.6} />{!back && <path d="M70 178 L74 138 M130 178 L126 138" stroke="#1E5E5C" strokeWidth={8} />}{back && <path d="M72 196 L128 138 M128 196 L72 138" stroke="#1E5E5C" strokeWidth={8} />}</g>;
/** áo bà ba tím than bà Cói + khăn rằn vắt cổ */
const BaBa: React.FC<{ back: boolean }> = ({ back }) => back ? <path d="M66 138 Q100 152 134 138" stroke="#2A1E38" strokeWidth={5} fill="none" /> : <g><path d="M86 130 L100 156 L114 130" stroke="#2A1E38" strokeWidth={5} fill="none" /><path d="M100 156 V262" stroke="#2A1E38" strokeWidth={3} />{[172, 196, 220, 244].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#D8C8E0" stroke={L} strokeWidth={1} />)}<path d="M64 218 h24 v26 h-24Z M112 218 h24 v26 h-24Z" fill="none" stroke="#2A1E38" strokeWidth={2.6} /></g>;
/** nón lá đội đầu */
const Non: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M100 -22 L186 62 Q100 86 14 62Z" fill="#E8D8A8" stroke={L} strokeWidth={3} />{[0.3, 0.55, 0.8].map((k) => <path key={k} d={`M${100 - 86 * k} ${-22 + 84 * k} Q100 ${-22 + 108 * k} ${100 + 86 * k} ${-22 + 84 * k}`} stroke="#B89E62" strokeWidth={2.2} fill="none" />)}{!back && <path d="M52 72 Q58 130 100 138 Q142 130 148 72" stroke="#8A5A9A" strokeWidth={3} fill="none" />}</g>;
/** áo the đen giá Ông Chín: cổ trong trắng, cúc chéo, hoa văn chữ thọ chìm, sóng nước ở gấu */
const AoTheDen: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <g><path d="M84 128 H116 V142 Q100 150 84 142Z" fill="#F6F2E6" stroke={L} strokeWidth={2.4} /><path d="M100 146 Q122 152 132 176 V260" stroke="#4A4656" strokeWidth={3} fill="none" />{[[116, 156], [128, 170], [132, 200], [132, 230]].map(([x, y]) => <circle key={y} cx={x} cy={y} r={3.2} fill="#C8A860" stroke={L} strokeWidth={1.2} />)}</g>}
  {[[76, 186], [104, 206], [78, 232]].map(([x, y]) => <g key={y} stroke="#4E4A5E" strokeWidth={2} fill="none"><circle cx={x} cy={y} r={11} /><path d={`M${x - 7} ${y - 4} h14 M${x - 7} ${y + 1} h14 M${x - 4} ${y + 6} h8 M${x} ${y - 9} v18`} /></g>)}</g>;
/** khăn xếp đen nhiều nếp */
const KhanXepDen: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M44 74 Q38 22 100 18 Q162 22 156 74 Q100 58 44 74Z" fill="#1C1A22" stroke={L} strokeWidth={3} />{[30, 42, 54].map((y, i) => <path key={y} d={`M${50 - i} ${y + 12} Q100 ${y - 8} ${150 + i} ${y + 12}`} stroke="#56526A" strokeWidth={2.8} fill="none" />)}{!back && <path d="M84 58 L100 30 L116 58" stroke="#56526A" strokeWidth={2.4} fill="none" />}{back && <path d="M58 72 Q100 62 142 72 L139 84 Q100 74 61 84Z" fill="#0E0C12" stroke={L} strokeWidth={2} />}</g>;
/** râu cằm, ria đen ngắn của ông đồng (người hầu) */
/** áo dài hầu dâng / cung văn: cổ đứng, khuy */
const AoDai: React.FC<{ back: boolean; d: string }> = ({ back, d }) => back ? null : <g><path d="M84 128 H116 V140 Q100 148 84 140Z" fill="#F6F2E6" stroke={L} strokeWidth={2.2} /><path d="M100 144 Q120 150 130 174 V260" stroke={d} strokeWidth={3} fill="none" />{[[118, 158], [130, 186], [130, 214]].map(([x, y]) => <circle key={y} cx={x} cy={y} r={2.6} fill={d} />)}</g>;
/** áo len nâu của Thể (nhìn từ sau, ở nhà): gân dệt, miếng vá không vẽ */
const Len: React.FC = () => <g stroke="#5A3820" strokeWidth={2.2} fill="none">{[70, 84, 98, 112, 126].map((x) => <path key={x} d={`M${x} 142 V250`} strokeDasharray="6 4" />)}<path d="M54 246 H146" strokeWidth={6} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  aoKhoac: { than: ({ back }) => <AoKhoac back={back} d="#3E4E32" /> }, aoKhoacLam: { than: ({ back }) => <AoKhoac back={back} d="#1E2C44" /> }, phong: { than: Phong }, soMiNau: { than: SoMiNau }, ria: { dau: ({ back }) => (back ? null : <RiaBac />) }, muNoi: { dau: MuNoi },
  keNgang: { than: () => <KeNgang /> }, muTrai: { dau: MuTrai }, yem: { than: Yem }, baBa: { than: BaBa }, non: { dau: Non }, aoTheDen: { than: AoTheDen }, khanXepDen: { dau: KhanXepDen },
  aoDaiTrang: { than: ({ back }) => <AoDai back={back} d="#5A7A9A" /> }, aoDaiLam: { than: ({ back }) => <AoDai back={back} d="#C8D4E0" /> }, len: { than: () => <Len /> },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-tau-quay-mui.py) ---------- */
const D = "#1E1614";
export const TL: Record<string, CharacterLook> = {
  toi: { hair: "messy", hairColor: D, skin: "#D8A074", shirt: "#D8A23C", pants: "#3E4656", build: "thin", tap: "phong", feet: "bare" },
  dan: { hair: "short", hairColor: D, skin: "#BE845A", shirt: "#5C7048", pants: "#2E3038", stubble: "#3A2E2A", tap: "aoKhoac", feet: "bare" },
  bao: { hair: "short", hairColor: "#8A8480", skin: "#B87C52", shirt: "#8A6240", pants: "#33302E", build: "stout", wrinkles: true, tap: "soMiNau ria muNoi", feet: "bare" },
  b1: { hair: "short", hairColor: "#2A201C", skin: "#CC9468", shirt: "#ECE4D4", pants: "#2A3A52", tap: "keNgang", feet: "bare" },
  b2: { hair: "short", hairColor: D, skin: "#C48A60", shirt: "#8A9AAC", pants: "#4A4038", build: "thin", tap: "muTrai", feet: "bare" },
  b3: { hair: "messy", hairColor: "#3A2A20", skin: "#D09A70", shirt: "#DCD4BE", pants: "#2E8A86", tap: "yem", feet: "bare" },
  coi: { hair: "greyBun", hairColor: "#CFCAC4", skin: "#CE9C78", shirt: "#5E4A78", pants: "#26222C", wrinkles: true, build: "thin", tap: "baBa", feet: "bare" },
  coiNon: { hair: "greyBun", hairColor: "#CFCAC4", skin: "#CE9C78", shirt: "#5E4A78", pants: "#26222C", wrinkles: true, build: "thin", tap: "baBa non", feet: "dep" },
  ong: { hair: "short", hairColor: D, skin: "#DDAF88", shirt: "#24212C", robe: "#24212C", pants: "#F1ECE0", trim: "#C8A860", tap: "aoTheDen khanXepDen", feet: "bare" },
  hd1: { hair: "short", hairColor: D, skin: "#DDB08A", shirt: "#ECE6D6", robe: "#ECE6D6", pants: "#F4F0E6", tap: "aoDaiTrang", headwear: "khanDong", hatColor: "#2E4A6E", feet: "bare" },
  hd2: { hair: "short", hairColor: D, skin: "#CFA078", shirt: "#ECE6D6", robe: "#ECE6D6", pants: "#F4F0E6", tap: "aoDaiTrang", headwear: "khanDong", hatColor: "#2E4A6E", feet: "bare" },
  cv1: { hair: "short", hairColor: "#9A948E", skin: "#C8966E", shirt: "#34527A", robe: "#34527A", pants: "#F1ECE0", wrinkles: true, tap: "aoDaiLam", headwear: "khanDong", hatColor: "#1E1A24", feet: "bare" },
  cv2: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#34527A", robe: "#34527A", pants: "#F1ECE0", tap: "aoDaiLam", headwear: "khanDong", hatColor: "#1E1A24", feet: "bare" },
  the: { hair: "messy", hairColor: D, skin: "#C89064", shirt: "#8A5A34", pants: "#2E3440", tap: "len", feet: "bare" },
  danGia: { hair: "short", hairColor: "#8E8882", skin: "#A8704A", shirt: "#5C7048", pants: "#2E3038", stubble: "#6A6460", wrinkles: true, tap: "aoKhoac", feet: "bare" },
  toiGia: { hair: "short", hairColor: "#6E6A68", skin: "#C08A60", shirt: "#3A5478", pants: "#2A2E38", wrinkles: true, tap: "aoKhoacLam", feet: "bare" },
  xua1: { hair: "bun", hairColor: D, skin: "#B8805A", shirt: "#5E4632", pants: "#2E2620", feet: "bare" },
  xua2: { hair: "bun", hairColor: "#4A3E38", skin: "#A87450", shirt: "#4A5240", pants: "#2A2620", feet: "bare" },
  xua3: { hair: "bun", hairColor: D, skin: "#C89068", shirt: "#7A5A40", pants: "#2E2620", feet: "bare" },
};
export const SAU = ["toi", "dan", "bao", "b1", "b2", "b3"];
/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; run?: number };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái · run = vai run (biên độ px) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, run = 0 }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const rr = run ? Math.sin(f / 1.7) * run * (0.6 + 0.4 * Math.sin(f / 9)) : 0;
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy + rr]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy - rr]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} /><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g>{tSau && T}{pSau && Ph}
      {!lung && look.hair === "long" && <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
      <g transform={`translate(0 ${dy}) rotate(${rr * 0.4} 100 260)`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={!!lung} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau + rr * 0.3} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M76 104 L74 156 H126 L124 104Z" fill={da} /><path d="M76 112 L74 156 M124 112 L126 156" stroke={L} strokeWidth={3} fill="none" /><path d="M84 136 Q100 142 116 136" stroke="#000" strokeOpacity={0.12} strokeWidth={2.4} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : look.hair === "messy" ? "M53 80 Q44 46 60 40 L58 24 L76 30 L84 14 L98 26 L112 12 L120 28 L138 20 L140 40 Q156 48 147 80 Q146 98 134 104 L122 100 L112 107 L100 101 L88 107 L78 100 L66 104 Q54 98 53 80Z" : "M53 78 Q46 28 100 27 Q154 28 147 78 Q146 96 134 104 Q118 100 100 104 Q82 100 66 104 Q54 96 53 78Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[78, 40, 70, 86], [122, 40, 130, 86]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 3 : -3)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.14 : 0.2} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <ellipse cx={100} cy={92} rx={22} ry={16} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /> : null}{look.headwear && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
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
