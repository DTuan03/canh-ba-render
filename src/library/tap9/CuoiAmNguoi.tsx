import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Em gái mất năm hai mươi tuổi, thầy bảo em đòi lấy chồng, nhà tôi làm đám cưới âm" (cuoi-am-em-gai, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở CuoiAmChung.tsx; bối cảnh ở CuoiAmNha/Ngoai/Dien/Cuoi/Men/Can.tsx. Khung rối Roi chép từ NhaMaNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc). */
export const L = "#2B2233";
export const useUid = () => `cuoiAm-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `cuoiAm${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `cuoiAm${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;


/* ---------- màu ---------- */
export const DA_XUYEN = "#C8946C", DA_ME = "#D6A47E", DA_NGAN = "#EAC2A0", DA_TRIEN = "#D8A47C", DA_HIM = "#E0AE88", DA_METHAO = "#CC9A74", DA_MEN = "#E0B894";
/** áo vàng nhạt giá Cô Tư (màu Địa phủ, nhạt) */
export const VANG_CO = "#F2DE96", VANG_CO_D = "#C8AC58", VANG_CO_S = "#FFF4C8";
/** áo khoác công nhân may: xanh dương, cổ bẻ, khóa kéo, logo trắng không chữ */
export const XANH_CN = "#3A7AB8", XANH_CN_D = "#28588A";

/* ---------- áo, khăn, tóc vẽ đè ---------- */
/** áo khoác công nhân xanh (Ngấn; mẹ mặc ở kết): cổ bẻ, khóa kéo, túi chéo, ô vuông trắng ở ngực trái (không chữ) */
const AoCN: React.FC = () => <g><path d="M78 130 L100 150 L122 130 L118 152 L100 158 L82 152Z" fill={XANH_CN_D} stroke={L} strokeWidth={2.2} /><path d="M100 152 V262" stroke="#D8E0E8" strokeWidth={2.6} /><rect x={112} y={170} width={20} height={14} rx={2} fill="#F2F4F6" stroke={L} strokeWidth={1.4} /><path d="M64 222 L84 214 M136 222 L116 214" stroke={XANH_CN_D} strokeWidth={3} /><path d="M54 256 H146" stroke={XANH_CN_D} strokeWidth={6} /></g>;
/** áo khoác gió xanh than của Xuyên: khóa kéo, hai sọc trắng ở vai */
const AoGio: React.FC = () => <g><path d="M82 130 L100 146 L118 130 L116 150 L100 156 L84 150Z" fill="#26324A" stroke={L} strokeWidth={2.2} /><path d="M100 150 V262" stroke="#B8C0CC" strokeWidth={2.4} /><path d="M58 150 Q62 146 70 144 M142 150 Q138 146 130 144" stroke="#E8ECF0" strokeWidth={4} fill="none" /><path d="M66 216 H88 M112 216 H134" stroke="#1E283C" strokeWidth={3} /></g>;
/** áo cánh của mẹ: kẻ ô nhỏ xanh rêu, khuy vải */
const AoCanhMe: React.FC = () => <g opacity={0.9}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${62 + i * 15} 142 V258`} stroke="#4A5A3E" strokeOpacity={0.35} strokeWidth={2} />)}{[160, 186, 212, 238].map((y) => <path key={y} d={`M58 ${y} H142`} stroke="#4A5A3E" strokeOpacity={0.35} strokeWidth={2} />)}<path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />{[168, 196, 224].map((y) => <circle key={y} cx={104} cy={y} r={3.2} fill="#E8E0C8" stroke={L} strokeWidth={1} />)}</g>;
/** áo cánh tím than hoa nhỏ của mẹ Thạo */
const AoCanhThao: React.FC = () => <g>{Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={62 + ((i * 41) % 80)} cy={150 + ((i * 47) % 104)} r={2.8} fill="#C8B8E0" opacity={0.75} />)}<path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" /></g>;
/** áo phông + tạp dề xanh của chị Hĩm (bán bánh cuốn) */
const TapDe: React.FC = () => <g strokeLinejoin="round"><path d="M74 150 H126 L134 262 H66Z" fill="#3E7A86" stroke={L} strokeWidth={2.4} /><path d="M74 150 Q100 128 126 150" stroke="#3E7A86" strokeWidth={5} fill="none" /><rect x={86} y={196} width={28} height={22} rx={3} fill="#346A74" stroke={L} strokeWidth={1.6} /></g>;
/** kẹp tóc càng cua đỏ của chị Hĩm (đè sau búi) */
const KepToc: React.FC<{ back: boolean }> = ({ back }) => <g transform={`translate(${back ? 100 : 128} ${back ? 70 : 28})`}><rect x={-14} y={-6} width={28} height={12} rx={4} fill="#D83A4A" stroke={L} strokeWidth={2} /><path d="M-10 6 v8 M0 6 v9 M10 6 v8" stroke="#D83A4A" strokeWidth={3} /></g>;
/** dây buộc tóc của Ngấn: đuôi tóc buộc cao thả sau gáy (vẽ SAU đầu) */
const DuoiToc: React.FC = () => <g><path d="M118 44 Q160 60 150 130 Q146 150 134 160 Q140 120 124 72Z" fill="#2A1E1E" stroke={L} strokeWidth={3} strokeLinejoin="round" /></g>;
/** áo the đen của thầy Triển: cổ đứng, khuy tết vàng, dây chuyền vàng to */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#1E1C28" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#0E0C16" strokeWidth={3} />{[172, 200, 228].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#E0B850" strokeWidth={4} strokeLinecap="round" />)}<path d="M78 138 Q100 176 122 138" stroke="#E8C050" strokeWidth={3.4} fill="none" /><circle cx={100} cy={160} r={5} fill="#E8C050" stroke={L} strokeWidth={1.2} /></g>;
/** tóc đen bóng chải lật của thầy Triển */
const TocLat: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><path d="M52 72 Q48 28 100 24 Q152 28 148 72 Q144 44 104 42 Q62 44 52 72Z" fill="#1A1618" stroke={L} strokeWidth={3} /><path d="M64 56 Q90 30 132 40" stroke="#5A5460" strokeWidth={3} fill="none" /></g>;
/** áo giá Cô Tư: áo vàng nhạt, vân kiên trên vai màu ngà viền kim tuyến, hoa thêu nhỏ, đai vàng thả */
const AoHau: React.FC<{ back: boolean; xoc?: boolean }> = ({ back, xoc }) => <g strokeLinejoin="round" transform={xoc ? "rotate(-5 100 200)" : undefined}>
  <path d="M60 138 Q100 176 140 138 L144 156 Q100 196 56 156Z" fill="#F6ECCC" stroke={L} strokeWidth={2.4} /><path d="M62 146 Q100 182 138 146" stroke="#E0B040" strokeWidth={2.6} fill="none" />
  {!back && <path d="M86 132 L100 154 L114 132" stroke="#B8902E" strokeWidth={3} fill="none" />}
  {[[74, 204], [126, 204], [92, 238], [112, 238]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-5} rx={3} ry={5.4} fill="#F6B8C4" transform={`rotate(${a})`} />)}<circle r={2.4} fill="#E0B040" /></g>)}
  <path d="M54 218 Q100 228 146 218 L146 228 Q100 238 54 228Z" fill={VANG_CO_D} stroke={L} strokeWidth={2} />{!back && <path d="M110 228 l-4 34 M120 228 l4 30" stroke={VANG_CO_D} strokeWidth={5} strokeLinecap="round" />}
</g>;
/** khăn vấn vàng nhạt có trâm hoa (giá Cô Tư); back: khăn quấn tròn sau đầu, trâm vẫn thấy */
const KhanCo: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M44 72 Q40 24 100 20 Q160 24 156 72 Q100 50 44 72Z" fill={VANG_CO} stroke={L} strokeWidth={3} /><path d="M48 58 Q100 34 152 58 M46 44 Q100 22 154 44" stroke={VANG_CO_D} strokeWidth={4} fill="none" />
  <g transform={`translate(${back ? 70 : 132} 30)`}><path d="M0 0 L-22 -26" stroke="#C8A040" strokeWidth={3} />{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx={0} cy={-8} rx={5} ry={8} fill="#F4B8C8" stroke={L} strokeWidth={1.2} transform={`rotate(${a})`} />)}<circle r={4} fill="#F2D23A" stroke={L} strokeWidth={1} /></g>
</g>;
/** khăn đỏ trùm kín đầu (lúc chưa khai khăn): phủ quá vai, viền vàng, tua */
const KhanDo: React.FC = () => { const f = useCurrentFrame(); return <g strokeLinejoin="round"><path d={`M38 90 Q30 10 100 8 Q170 10 162 90 L178 ${168 + Math.sin(f / 20) * 3} Q100 186 22 ${168 - Math.sin(f / 20) * 3}Z`} fill="#C8202A" stroke={L} strokeWidth={3} /><path d="M26 162 Q100 180 174 162" stroke="#F2C23C" strokeWidth={4} fill="none" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${34 + i * 19} ${168 + (i > 3 ? 7 - i : i) * 2} v12`} stroke="#F2C23C" strokeWidth={3} />)}<path d="M70 40 Q100 30 130 40" stroke="#9A1018" strokeWidth={3} fill="none" /></g>; };
/** mũ bảo hiểm cũ (cầm tay): gốc = tay */
/** khăn vấn nâu của bà Mến */
const KhanVan: React.FC = () => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill="#5A3A22" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke="#3E2614" strokeWidth={4} fill="none" /></g>;
/** mắt sưng húp (mẹ Thạo, mẹ Xuyên lúc khóc): bọng đỏ dưới mắt */
const MatSung: React.FC = () => <g fill="#C86A6A" opacity={0.4}><ellipse cx={85} cy={95} rx={12} ry={5} /><ellipse cx={115} cy={95} rx={12} ry={5} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  cuoiAmAoCN: { than: ({ back }) => (back ? null : <AoCN />) }, cuoiAmAoGio: { than: ({ back }) => (back ? null : <AoGio />) },
  cuoiAmAoMe: { than: ({ back }) => (back ? null : <AoCanhMe />) }, cuoiAmAoThao: { than: ({ back }) => (back ? null : <AoCanhThao />) },
  cuoiAmTapDe: { than: ({ back }) => (back ? null : <TapDe />) }, cuoiAmKep: { dau: ({ back }) => <KepToc back={back} /> },
  cuoiAmDuoi: { sau: () => <DuoiToc /> }, cuoiAmAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, cuoiAmTocLat: { dau: ({ back }) => <TocLat back={back} /> },
  cuoiAmAoHau: { than: ({ back }) => <AoHau back={back} /> }, cuoiAmAoHauXoc: { than: ({ back }) => <AoHau back={back} xoc /> },
  cuoiAmKhanCo: { dau: ({ back }) => <KhanCo back={back} /> }, cuoiAmKhanDo: { dau: ({ back }) => (back ? <KhanDo /> : null), truoc: () => <KhanDo /> },
  cuoiAmKhanVan: { dau: () => <KhanVan /> }, cuoiAmMatSung: { dau: ({ back }) => (back ? null : <MatSung />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-cuoi-am-em-gai.py) ----------
 * XUYÊN 27 (người kể): da ngăm vừa, tóc ngắn, áo khoác gió xanh than, quần bò · MẸ 55: gầy, tóc búi muối tiêu sẫm, áo cánh kẻ ô xanh rêu
 * NGẤN 20 (hồi ức, ảnh thờ): tóc buộc đuôi cao, áo khoác công nhân xanh · THẦY TRIỂN 50: to béo, tóc đen bóng chải lật, áo the đen khuy vàng, dây chuyền vàng
 *   (giá Cô Tư: áo vàng nhạt, khăn vàng trâm hoa; lúc trùm khăn: khăn đỏ kín đầu) · CHỊ HĨM 32: tóc búi kẹp đỏ, áo phông hồng đất, tạp dề xanh
 * MẸ THẠO ngoài 50: tóc ngắn muối tiêu, áo cánh tím than hoa nhỏ, mắt sưng · CÔ HÀNG XÓM: áo hoa đỏ · BÀ MẾN: áo dài nâu sồng, khăn vấn nâu */
const D = "#1F181E";
const XUYEN: CharacterLook = { hair: "short", hairColor: "#1E1A1E", skin: DA_XUYEN, shirt: "#2E3C58", pants: "#3A4A66", tap: "cuoiAmAoGio", feet: "dep" };
const ME: CharacterLook = { hair: "bun", hairColor: "#4A4448", skin: DA_ME, shirt: "#7A8A66", pants: "#2E2A30", wrinkles: true, build: "thin", tap: "cuoiAmAoMe", feet: "dep" };
const NGAN: CharacterLook = { hair: "bun", hairColor: "#2A1E1E", skin: DA_NGAN, shirt: XANH_CN, pants: "#2E3446", ribbon: "#E84A6A", tap: "cuoiAmAoCN cuoiAmDuoi", feet: "shoe" };
const TRIEN: CharacterLook = { hair: "short", hairColor: "#1A1618", skin: DA_TRIEN, shirt: "#24222E", robe: "#24222E", pants: "#1A1820", build: "stout", tap: "cuoiAmAoThe cuoiAmTocLat", feet: "shoe" };
const HAU: CharacterLook = { hair: "short", hairColor: D, skin: DA_TRIEN, shirt: VANG_CO, robe: VANG_CO, pants: VANG_CO, trim: "#E0B040", build: "stout", tap: "cuoiAmAoHau cuoiAmKhanCo", feet: "bare" };
const HIM: CharacterLook = { hair: "bun", hairColor: "#2A1E20", skin: DA_HIM, shirt: "#C2705C", pants: "#2E2E3A", tap: "cuoiAmTapDe cuoiAmKep", feet: "dep" };
const METHAO: CharacterLook = { hair: "short", hairColor: "#6E686C", skin: DA_METHAO, shirt: "#463A5C", pants: "#2A2630", wrinkles: true, collar: "canh", tap: "cuoiAmAoThao cuoiAmMatSung", feet: "dep" };
export const TL: Record<string, CharacterLook> = {
  xuyen: XUYEN, xuyenAo: { ...XUYEN, shirt: "#E8E4DA", tap: "" },
  me: ME, meSung: { ...ME, tap: "cuoiAmAoMe cuoiAmMatSung" }, meAo: { ...ME, shirt: XANH_CN, tap: "cuoiAmAoCN" },
  ngan: NGAN, trien: TRIEN, hau: HAU, hauXoc: { ...HAU, tap: "cuoiAmAoHauXoc" }, hauKhan: { ...TRIEN, tap: "cuoiAmAoThe cuoiAmKhanDo" },
  him: HIM, himAo: { ...HIM, shirt: "#5A4A5E", tap: "cuoiAmKep" }, meThao: METHAO,
  coXom: { hair: "bun", hairColor: D, skin: "#DCA882", shirt: "#C8484A", pants: "#2E2A30", collar: "canh", feet: "dep" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#2E2A3A", robe: "#2E2A3A", pants: "#F1ECE0", wrinkles: true },
  hd: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#B84A5A", robe: "#B84A5A", pants: "#F1ECE0" },
  hd2: { hair: "bun", hairColor: D, skin: "#E8BC98", shirt: "#3A6A8A", robe: "#3A6A8A", pants: "#F1ECE0" },
  nv: { hair: "bun", hairColor: D, skin: "#F0CCAA", shirt: "#F4F4F0", pants: "#2A3A5A", collar: "canh" },
  cb: { hair: "short", hairColor: D, skin: "#CC9A74", shirt: "#E8E2D0", pants: "#3A3A44", glasses: true },
  cn1: { hair: "short", hairColor: D, skin: "#C8946C", shirt: XANH_CN, pants: "#2E3446", tap: "cuoiAmAoCN" }, cn2: { hair: "bun", hairColor: "#3A2420", skin: "#EAC0A0", shirt: XANH_CN, pants: "#2E3446", tap: "cuoiAmAoCN" },
  cn3: { hair: "long", hairColor: D, skin: "#E2B490", shirt: XANH_CN, pants: "#2E3446", tap: "cuoiAmAoCN" }, cn4: { hair: "messy", hairColor: D, skin: "#C08A62", shirt: XANH_CN, pants: "#2E3446", tap: "cuoiAmAoCN" },
  x1: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#5A6A7A", pants: "#3A3438", wrinkles: true }, x2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#8A4A5A", pants: "#33303A" },
  x3: { hair: "greyBun", hairColor: "#B6B2AC", skin: "#D8AC88", shirt: "#4A5A4A", pants: "#33303A", wrinkles: true }, x4: { hair: "short", hairColor: D, skin: "#C88E66", shirt: "#6A5A42", pants: "#4A443C" },
  x5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#7A6A9A", pants: "#4A4A5A" }, x6: { hair: "messy", hairColor: D, skin: "#C08A62", shirt: "#3A4A5A", pants: "#33303A" },
};
export const KH = ["x1", "x2", "x3", "x4", "x5", "x6"];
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
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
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
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M74 104 L72 156 H128 L126 104Z" fill={da} /><path d="M74 112 L72 156 M126 112 L128 156" stroke={L} strokeWidth={3} fill="none" /><path d="M92 112 Q93 122 91 132 M108 112 Q107 122 109 132" stroke="#000" strokeOpacity={0.18} strokeWidth={2.4} fill="none" /><path d="M66 140 Q100 130 134 140 L138 160 H62Z" fill={look.shirt ?? "#888"} stroke={L} strokeWidth={3} />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 104 142 108 L134 101 L126 110 L117 102 L108 111 L100 103 L92 111 L83 102 L74 110 L66 101 L58 108 Q48 104 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.2 : 0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={88} rx={24} ry={18} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M82 84 Q100 96 118 84" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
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
        {!lung && mon.map((m, i) => (m.truoc ? <m.truoc key={`t${i}`} f={f} /> : null))}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
