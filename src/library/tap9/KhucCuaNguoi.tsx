import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Khúc cua Cô quở, đêm nào cũng có xe thủng lốp" (khuc-cua-co-quo, 24/12/2026): NGƯỜI, áo mũ.
 * Khung rối Roi chép từ TranVuNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc), thêm: cong (lưng còng, xoay nửa thân trên quanh hông),
 * tay (màu bàn tay: tay đen dầu của Đôn), gay (gậy chống ở bàn tay trái/phải khung). */
export const L = "#2B2233";
export const useUid = () => `khucCua-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh story dùng bối cảnh + biến thể ấy ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
const tim = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `khucCua${bg}` && c.variant === variant);
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = tim(bg, variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh); chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = tim(bg, variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** độ dài cảnh (khung) của cảnh dùng bối cảnh + biến thể ấy; chưa có thì d */
export const useDai = (bg: string, variant: string | undefined, d: number) => { const n = tim(bg, variant); const t = (timings.scenes as unknown as { durationInFrames: number }[])[n]; return n < 0 || !t ? d : t.durationInFrames; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const CHAM = "#2C3A5C", CHAM_D = "#1C2640", KHAN = "#4E8A5E", KHAN_BAC = "#7FA68A", DAU = "#3A3430";
export const DA_DON = "#C99470", DA_SU = "#C08A64", DA_DU = "#D8A882", DA_THA = "#C48A62", DA_NHINH = "#B88460", DA_MEN = "#E0B894";

/* ---------- áo, khăn vẽ đè ---------- */
/** kính râm thầy Dũ */
const Kinh: React.FC = () => <g stroke={L} strokeWidth={2.6} strokeLinejoin="round"><path d="M70 80 H96 Q98 98 84 98 Q70 98 70 80Z M104 80 H130 Q130 98 116 98 Q102 98 104 80Z" fill="#1A1C24" /><path d="M96 84 H104 M70 82 L52 78 M130 82 L148 78" fill="none" /><path d="M76 84 L84 90" stroke="#6A7488" strokeWidth={2} /></g>;
/** áo gió xanh đen thầy Dũ: khóa kéo giữa, cổ đứng */
const AoGio: React.FC = () => <g strokeLinejoin="round"><path d="M80 128 L84 146 H116 L120 128" fill="#2A3442" stroke={L} strokeWidth={2.4} /><path d="M100 146 V262" stroke="#C8CCD4" strokeWidth={3} /><path d="M62 200 H86 M114 200 H138" stroke="#1A222C" strokeWidth={3} /><path d="M58 236 H142" stroke="#1A222C" strokeWidth={6} /></g>;
/** mũ lưỡi trai Thà (trước và sau) */
const MuLuoi: React.FC<{ back: boolean }> = ({ back }) => back
  ? <g strokeLinejoin="round"><path d="M48 76 Q46 26 100 24 Q154 26 152 76 Q100 64 48 76Z" fill="#3A4A3A" stroke={L} strokeWidth={3} /><path d="M86 70 Q100 62 114 70" stroke="#C8C0A0" strokeWidth={4} fill="none" /></g>
  : <g strokeLinejoin="round"><path d="M50 72 Q48 26 100 24 Q152 26 150 72Z" fill="#3A4A3A" stroke={L} strokeWidth={3} /><path d="M46 70 Q100 56 160 66 Q170 82 150 82 Q100 74 50 82Z" fill="#2A382A" stroke={L} strokeWidth={3} /><circle cx={100} cy={28} r={4} fill="#2A382A" /></g>;
/** khăn Tày của bà Nhình: khăn vải xanh lục bạc màu quấn vòng quanh đầu, mối khăn bẻ góc ở trán (trước và sau) */
const KhanTay: React.FC<{ back: boolean; c?: string }> = ({ back, c = KHAN_BAC }) => (
  <g strokeLinejoin="round">
    <path d="M44 78 Q40 30 100 22 Q160 30 156 78 Q100 64 44 78Z" fill={c} stroke={L} strokeWidth={3} />
    <path d="M46 64 Q100 40 154 64 M46 50 Q100 26 154 50" stroke="#000" strokeOpacity={0.18} strokeWidth={4} fill="none" />
    {back ? <path d="M86 70 Q100 90 114 70 L110 98 Q100 104 90 98Z" fill={c} stroke={L} strokeWidth={2.6} /> : <path d="M74 40 L100 22 L126 40 L100 52Z" fill={c} stroke={L} strokeWidth={2.4} />}
  </g>
);
/** áo chàm Tày: cài vạt bên nách phải, năm khuy, thắt lưng vải xanh nhạt */
const AoCham: React.FC = () => <g strokeLinejoin="round"><path d="M86 132 Q100 140 112 134 Q126 150 136 168" stroke={CHAM_D} strokeWidth={4} fill="none" />{[146, 156, 166].map((y, i) => <circle key={y} cx={118 + i * 7} cy={y} r={2.6} fill="#C8C0B0" />)}<path d="M54 224 Q100 234 146 224 L147 238 Q100 248 53 238Z" fill="#7AA6B8" stroke={L} strokeWidth={2.4} /><path d="M140 238 l6 30 M132 240 l4 26" stroke="#7AA6B8" strokeWidth={5} strokeLinecap="round" /></g>;
/** áo phông xám lao động của Đôn: túi ngực, vệt dầu */
const AoDon: React.FC = () => <g><path d="M84 132 Q100 144 116 132" stroke="#3A4248" strokeWidth={3} fill="none" /><rect x={112} y={160} width={22} height={24} fill="none" stroke="#3A4248" strokeWidth={2.4} /><path d="M70 214 q10 -6 18 2 q-6 10 -16 6Z M120 236 q8 -4 14 2 q-4 8 -12 4Z" fill={DAU} opacity={0.45} /></g>;
/** áo sơ mi bạc màu ông Sử: cổ bẻ, hàng khuy */
const AoSu: React.FC = () => <g><path d="M82 130 L100 152 L118 130 L112 146 L100 156 L88 146Z" fill="#C8BCA4" stroke={L} strokeWidth={2} />{[176, 204, 232].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#E8E0CC" stroke={L} strokeWidth={1} />)}</g>;
/** áo công nhân xanh có đai phản quang (năm 1997, ông Sử trẻ, người công trường) */
const AoCongTruong: React.FC = () => <g><path d="M84 130 L100 150 L116 130" stroke="#24405A" strokeWidth={4} fill="none" /><path d="M56 206 H144" stroke="#E8D84A" strokeWidth={8} /><path d="M100 150 V262" stroke="#24405A" strokeWidth={2.6} /></g>;
/** áo cảnh phục (công an huyện): túi nắp hai bên, cầu vai; không phù hiệu */
const AoCongAn: React.FC = () => <g strokeLinejoin="round"><path d="M84 130 L100 148 L116 130" stroke="#5A6438" strokeWidth={4} fill="none" />{[70, 112].map((x) => <g key={x}><rect x={x} y={164} width={20} height={22} fill="none" stroke="#5A6438" strokeWidth={2.4} /><path d={`M${x} 170 H${x + 20}`} stroke="#5A6438" strokeWidth={2.4} /></g>)}<path d="M58 140 L76 136 M142 140 L124 136" stroke="#C8242A" strokeWidth={5} strokeLinecap="round" /></g>;
/** mũ kê-pi không quân hiệu */
const MuKepi: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M44 64 Q46 20 100 18 Q154 20 156 64 Q100 54 44 64Z" fill="#7A8450" stroke={L} strokeWidth={3} /><path d="M46 62 Q100 50 154 62 L152 74 Q100 64 48 74Z" fill="#C8242A" stroke={L} strokeWidth={2.4} />{!back && <path d="M52 72 Q100 64 148 72 Q140 86 100 82 Q60 86 52 72Z" fill="#1E2218" stroke={L} strokeWidth={2.4} />}</g>;
/** khăn vấn nâu bà Mến (Roi không tự vẽ khăn vấn ở đầu quay lưng) */
const KhanVanMen: React.FC = () => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill="#5A3A22" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke="#3E2614" strokeWidth={4} fill="none" /></g>;
/** áo the cung văn */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#2A2430" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#0E0C10" strokeWidth={3} /></g>;
/** áo phao hồng của bé (con cô giáo) */
const AoPhao: React.FC = () => <g><path d="M60 180 H140 M58 220 H142" stroke="#C85A7A" strokeWidth={4} /><path d="M100 140 V262" stroke="#C85A7A" strokeWidth={3} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  khucCuaKinh: { dau: ({ back }) => (back ? null : <Kinh />) }, khucCuaAoGio: { than: ({ back }) => (back ? null : <AoGio />) },
  khucCuaMuLuoi: { dau: ({ back }) => <MuLuoi back={back} /> },
  khucCuaKhanTay: { dau: ({ back }) => <KhanTay back={back} /> }, khucCuaKhanTuoi: { dau: ({ back }) => <KhanTay back={back} c={KHAN} /> },
  khucCuaAoCham: { than: ({ back }) => (back ? null : <AoCham />) },
  khucCuaAoDon: { than: ({ back }) => (back ? null : <AoDon />) }, khucCuaAoSu: { than: ({ back }) => (back ? null : <AoSu />) },
  khucCuaAoCT: { than: ({ back }) => (back ? null : <AoCongTruong />) }, khucCuaAoCA: { than: ({ back }) => (back ? null : <AoCongAn />) }, khucCuaKepi: { dau: ({ back }) => <MuKepi back={back} /> },
  khucCuaKhanVan: { dau: () => <KhanVanMen /> }, khucCuaAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, khucCuaAoPhao: { than: ({ back }) => (back ? null : <AoPhao />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-khuc-cua-co-quo.py) ----------
 * ĐÔN 42: da ngăm, tóc ngắn, áo phông xám, quần kaki, TAY ĐEN DẦU · ÔNG SỬ 69: gầy, tóc bạc ngắn, sơ mi bạc màu, chống gậy;
 *   năm 1997 (40): tóc đen, áo công nhân xanh, mũ cối · THẦY DŨ ngoài 50: áo gió xanh đen, kính râm, tóc vuốt ngược
 * THÀ: gầy, mũ lưỡi trai xanh rêu, áo khoác bụi · BÀ NHÌNH 84 người Tày: áo chàm, khăn xanh lục bạc màu, lưng còng, chống gậy; năm 1997 (55): lưng thẳng
 * BÀ MẾN: áo dài nâu sồng, khăn vấn nâu · cô giáo, bé gái mũ hồng, tài xế, cung văn, người bản (áo chàm), công an huyện */
const D = "#1F181E";
const DON: CharacterLook = { hair: "short", hairColor: D, skin: DA_DON, shirt: "#7A8690", pants: "#6A5E44", tap: "khucCuaAoDon", feet: "dep", stubble: "#4A3A34" };
const SU: CharacterLook = { hair: "short", hairColor: "#D2CEC6", skin: DA_SU, shirt: "#A89A80", pants: "#3E3A36", wrinkles: true, build: "thin", gaunt: true, tap: "khucCuaAoSu", feet: "dep" };
const SU97: CharacterLook = { hair: "short", hairColor: "#2A2226", skin: DA_SU, shirt: "#3E6688", pants: "#2E3A4A", tap: "khucCuaAoCT", headwear: "muCoi", hatColor: "#4A6A3A", feet: "shoe" };
const DU: CharacterLook = { hair: "short", hairColor: "#2A2428", skin: DA_DU, shirt: "#2E3A4A", pants: "#26262C", tap: "khucCuaAoGio khucCuaKinh", feet: "shoe", build: "stout" };
const THA: CharacterLook = { hair: "short", hairColor: D, skin: DA_THA, shirt: "#6A5A44", pants: "#2E3440", tap: "khucCuaMuLuoi", feet: "dep", build: "thin" };
const NHINH: CharacterLook = { hair: "bun", hairColor: "#CFCAC2", skin: DA_NHINH, shirt: CHAM, pants: CHAM_D, wrinkles: true, gaunt: true, build: "thin", tap: "khucCuaAoCham khucCuaKhanTay", feet: "bare" };
export const TL: Record<string, CharacterLook> = {
  don: DON, donToi: { ...DON, shirt: "#5E6A74" },
  su: SU, su97: SU97, su97Dem: { ...SU97, headwear: undefined, tap: "khucCuaAoCT" },
  du: DU, duKhan: { ...DU, tap: "khucCuaAoGio" },
  tha: THA, nhinh: NHINH, nhinhTrum: { ...NHINH, tap: "khucCuaAoCham" }, nhinh97: { ...NHINH, hairColor: "#3A3034", gaunt: false, wrinkles: true, build: undefined, tap: "khucCuaAoCham khucCuaKhanTuoi", skin: "#C48E66" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN },
  co: { hair: "long", hairColor: "#2A1E1C", skin: "#EEC6A4", shirt: "#E8E0D2", pants: "#3A4A6A", feet: "dep", build: "thin" },
  be: { hair: "haiBim", hairColor: "#2A1E1C", skin: "#F2CDB0", shirt: "#F0A0B8", pants: "#5A6A9A", child: true, tap: "khucCuaAoPhao", build: "thin", feet: "shoe" },
  taiXe: { hair: "short", hairColor: D, skin: "#C8946C", shirt: "#3E6A4E", pants: "#3A3632", feet: "dep", stubble: "#4A3A34" },
  taiXe2: { hair: "short", hairColor: "#5A5054", skin: "#D0A07A", shirt: "#8A4A3A", pants: "#2E2E34", feet: "dep", build: "stout" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#3A3040", robe: "#3A3040", pants: "#F1ECE0", wrinkles: true, tap: "khucCuaAoThe" },
  hd1: { hair: "bun", hairColor: "#2A2226", skin: "#E2B890", shirt: "#C8303A", pants: "#2A2228" }, hd2: { hair: "short", hairColor: D, skin: "#D4A07A", shirt: "#E8E2D2", pants: "#2A2A30" },
  ca: { hair: "short", hairColor: D, skin: "#D0A07A", shirt: "#A8A86A", pants: "#4A5030", tap: "khucCuaAoCA khucCuaKepi", feet: "shoe" },
  ct1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#3E6688", pants: "#2E3A4A", tap: "khucCuaAoCT", headwear: "muCoi", hatColor: "#4A6A3A", feet: "shoe" },
  ct2: { hair: "short", hairColor: D, skin: "#B88460", shirt: "#4A6E8A", pants: "#2E3A4A", tap: "khucCuaAoCT", headwear: "muCoi", hatColor: "#5A6A3A", feet: "shoe", build: "stout" },
  b1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: CHAM, pants: "#2A2A34" }, b2: { hair: "bun", hairColor: D, skin: "#D8AC88", shirt: "#3A4A6A", pants: CHAM_D, tap: "khucCuaAoCham" },
  b3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#C89A78", shirt: CHAM, pants: CHAM_D, wrinkles: true, tap: "khucCuaAoCham" }, b4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#8A7A5A", pants: "#4A443C", wrinkles: true, collar: "canh" },
  b5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#C86A5A", pants: "#3A3A5A" }, b6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#4A6A8A", pants: "#33303A" },
  b7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#2E5A6A", pants: CHAM_D, build: "stout" }, b8: { hair: "short", hairColor: D, skin: "#D0A07A", shirt: "#6A3E3A", pants: "#33303A" },
};
export const KH = ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"];

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number; daTay: string }> = ({ vai, tay, gap, look, dai, daTay }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={daTay} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong" | "sang"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; cong?: number; tay?: string; gay?: "t" | "p" };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
const xoay = (q: P2, o: P2, a: number): P2 => { const r = (a * Math.PI) / 180, dx = q[0] - o[0], dy = q[1] - o[1]; return [o[0] + dx * Math.cos(r) - dy * Math.sin(r), o[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · "sang" = mắt sáng (lúc Cô về) · lung = quay lưng · ngoi = ngồi bệt · chiTay = chỉ vẽ hai cánh tay · cong = độ còng (độ, dương: gập về phía PHẢI khung)
 *  tay = màu bàn tay · gay = gậy chống ở bàn tay t hoặc p, xuống tới mặt đất (y) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, cong = 0, tay, gay }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, cg = cong * (flip ? -1 : 1), hong: P2 = [100, 262 + dy];
  const vT = xoay([62, 148 + dy], hong, cg), vP = xoay([138, 148 + dy], hong, cg);
  const T = khongT ? null : <Canh vai={vT} tay={t ? vao(t) : xoay([49, 253 + dy], hong, cg)} gap={gt} look={look} dai={dai} daTay={tay ?? da} />, Ph = khongP ? null : <Canh vai={vP} tay={p ? vao(p) : xoay([151, 253 + dy], hong, cg)} gap={gp} look={look} dai={dai} daTay={tay ?? da} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  const tg = gay === "t" ? t : gay === "p" ? p : undefined;
  return (
    <g>
    {tg && <g strokeLinecap="round"><path d={`M${tg[0]} ${tg[1] - 26 * s} L${tg[0] + (gay === "t" ? -8 : 8) * s} ${y}`} stroke={L} strokeWidth={13 * s} /><path d={`M${tg[0]} ${tg[1] - 26 * s} L${tg[0] + (gay === "t" ? -8 : 8) * s} ${y}`} stroke="#7A5A34" strokeWidth={7 * s} /><path d={`M${tg[0] - 14 * s} ${tg[1] - 26 * s} H${tg[0] + 12 * s}`} stroke={L} strokeWidth={13 * s} /><path d={`M${tg[0] - 14 * s} ${tg[1] - 26 * s} H${tg[0] + 12 * s}`} stroke="#8A6A40" strokeWidth={7 * s} /></g>}
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} />
      <g transform={`rotate(${cg} 100 ${262 + dy})`}><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g></g>{tSau && T}{pSau && Ph}
      {!lung && look.hair === "long" && <g transform={`rotate(${cg} 100 ${262 + dy})`}><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g></g>}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <g transform={`rotate(${cg} 100 262)`}>
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {!lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
        </g>
      </g>
      <g transform={`rotate(${cg} 100 ${262 + dy})`}><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M78 118 Q100 126 122 118" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q140 100 126 96 Q114 106 100 101 Q86 106 74 96 Q60 100 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke="#000" strokeOpacity={0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={104} rx={22} ry={16} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M84 100 Q100 110 116 100" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && look.headwear !== "muCoi" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.headwear === "muCoi" && <path d="M36 78 Q40 14 100 12 Q160 14 164 78 Q100 66 36 78Z" fill={look.hatColor ?? "#4A6A3A"} stroke={L} strokeWidth={3} />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{(look.gaunt || tham) && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {tham && <g fill="#6A4A5A" opacity={0.28}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}>{mat === "sang" && <ellipse cx={c + nhin} cy={86} rx={9} ry={9} fill="#FFFFFF" stroke={L} strokeWidth={1.6} />}<ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={mat === "sang" ? "#1E3A2A" : L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={mat === "sang" ? 2.4 : 1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g></g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
    </g>
  );
};
