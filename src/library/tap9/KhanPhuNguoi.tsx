import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Khăn phủ diện của bà" (khan-phu-dien-cua-ba, loạt Có căn, 25/12/2026): NGƯỜI, áo, KHĂN PHỦ DIỆN.
 * Đồ vật ở KhanPhuChung.tsx; bối cảnh ở KhanPhuBuong/Tro/Ao/Man/Nha/Den/Can.tsx. Khung rối Roi chép từ XungTuoiNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc).
 * CÁI KHĂN: một tấm khăn phủ diện đỏ điều viền chỉ vàng, hai cách đội phải khác rõ:
 *   KhanHoMat = đội NGƯỢC (Nhi quay clip): khăn trùm đầu và mặt nhưng CHỪA MỘT KHE NGANG hở hai mắt.
 *   KhanKin   = đội ĐÚNG (bà đội cho, bà Mến phủ): phủ kín từ đỉnh đầu xuống vai, không hở mắt. */
export const L = "#2B2233";
export const useUid = () => `khanPhu-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
const timCanh = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `khanPhu${bg}` && c.variant === variant);
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = timCanh(bg, variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = timCanh(bg, variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DO_KHAN = "#C8241E", DO_KHAN_D = "#8A1612", DO_KHAN_S = "#E8483A", CHI_VANG = "#E8C24A";
export const DA_NHI = "#F0C8A8", DA_BA = "#D8AC88", DA_LIEN = "#E2B892", DA_KHUONG = "#DCAE88", DA_MEN = "#D9B08E";
export const TOC_NAU = "#7A4A2A", TOC_DEN = "#1E1614";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo nỉ có mũ (hoodie) hồng đất của Nhi 19: mũ gập sau cổ, dây rút, túi bụng */
const AoHoodie: React.FC = () => <g strokeLinejoin="round"><path d="M72 132 Q100 152 128 132 Q124 148 100 154 Q76 148 72 132Z" fill="#B86A7A" stroke={L} strokeWidth={2} /><path d="M92 152 v28 M108 152 v28" stroke="#F2E6E8" strokeWidth={2.4} strokeLinecap="round" /><path d="M70 214 H130 L124 252 H76Z" fill="none" stroke="#9A5262" strokeWidth={3} /></g>;
/** áo phông xanh than có sọc ngang của Khương */
const AoPhong: React.FC = () => <g><path d="M86 132 Q100 142 114 132" stroke="#000" strokeOpacity={0.3} strokeWidth={3} fill="none" />{[176, 204, 232].map((y) => <path key={y} d={`M56 ${y} H144`} stroke="#E8E4DA" strokeWidth={5} opacity={0.75} />)}</g>;
/** áo cánh nâu của bà Tịnh: cổ tròn, hàng khuy, hai túi dưới */
const AoCanhBa: React.FC = () => <g strokeLinejoin="round"><path d="M86 130 L100 146 L114 130" stroke="#000" strokeOpacity={0.22} strokeWidth={3} fill="none" />{[156, 180, 204, 228].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#DCCFB8" stroke={L} strokeWidth={1} />)}{[62, 112].map((x) => <rect key={x} x={x} y={222} width={26} height={24} fill="none" stroke="#3A2A20" strokeWidth={2} />)}</g>;
/** áo sơ mi xanh nhạt của chị Liên: cổ bẻ, khuy */
const AoSoMi: React.FC = () => <g strokeLinejoin="round"><path d="M84 128 L100 150 L116 128 L124 136 L100 160 L76 136Z" fill="#DCE6EE" stroke={L} strokeWidth={2.2} />{[172, 198, 224].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#F6F6F2" stroke={L} strokeWidth={1} />)}<path d="M100 160 V262" stroke="#8AA0B4" strokeWidth={2.4} /></g>;
/** áo trắng trình đồng của Nhi: áo dài trắng cài khuy chéo, viền vàng nhạt */
const AoTrang: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <g><path d="M100 136 Q124 150 138 176" stroke="#D8C890" strokeWidth={3} fill="none" />{[146, 160, 174].map((y, i) => <circle key={y} cx={110 + i * 12} cy={y} r={2.6} fill="#E8D8A0" stroke={L} strokeWidth={1} />)}</g>}<path d="M54 232 Q100 240 146 232 L146 240 Q100 248 54 240Z" fill="#E8D8A0" stroke={L} strokeWidth={1.8} /></g>;
/** áo khoác dạ đen của Nhi 20 (ngoài trời tháng Chạp): ve áo, khuy, khăn len xám */
const AoKhoac: React.FC = () => <g strokeLinejoin="round"><path d="M80 128 L94 178 L100 152 L106 178 L120 128 L134 142 L112 204 H88 L66 142Z" fill="#2A2A32" stroke={L} strokeWidth={2.2} /><path d="M70 136 Q100 166 130 136 Q126 150 100 158 Q74 150 70 136Z" fill="#9A9AA0" stroke={L} strokeWidth={2} />{[214, 236].map((y) => <circle key={y} cx={100} cy={y} r={3.2} fill="#5A5A62" stroke={L} strokeWidth={1} />)}</g>;
/** áo nâu sồng của bà Mến (hình cố định scripts/ba_men.py): cổ tròn viền vàng nhạt, chuỗi hạt gỗ */
const AoMen: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M84 130 Q100 140 116 130 L118 136 Q100 148 82 136Z" fill="#C9A25A" stroke={L} strokeWidth={1.8} />{!back && vach(9).map((_, i) => <circle key={i} cx={78 + i * 5.5} cy={150 + Math.sin((i / 8) * Math.PI) * 26} r={3.2} fill="#5A3A22" stroke={L} strokeWidth={1} />)}</g>;
/** áo the đen cung văn: khuy tết */
const AoDen: React.FC = () => <g><path d="M100 140 V262" stroke="#14121A" strokeWidth={3} />{[160, 186, 212].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8B890" strokeWidth={3} strokeLinecap="round" />)}</g>;
/** áo hầu dâng xanh: vân kiên viền vàng */
const AoHauDang: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M60 138 Q100 176 140 138 L144 156 Q100 196 56 156Z" fill="#2A5A8A" stroke={L} strokeWidth={2.2} /><path d="M62 146 Q100 182 138 146" stroke="#E8D28A" strokeWidth={2.4} fill="none" />{!back && <path d="M54 224 Q100 232 146 224 L146 232 Q100 240 54 232Z" fill="#E8D28A" stroke={L} strokeWidth={1.6} />}</g>;
/** áo len cổ lọ xám của Khương mùa đông */
const AoLen: React.FC = () => <g><path d="M84 124 H116 V140 Q100 148 84 140Z" fill="#6A6A72" stroke={L} strokeWidth={2.2} strokeLinejoin="round" />{vach(5).map((_, i) => <path key={i} d={`M${62 + i * 19} 160 v96`} stroke="#000" strokeOpacity={0.1} strokeWidth={5} />)}</g>;
/** mép tóc nhuộm nâu dưới chân tóc (tóc mọc lại đen ở chân, nhuộm nâu phần đuôi): vẽ đè lên tóc dài */
const ChanTocDen: React.FC<{ back: boolean }> = ({ back }) => back ? <path d="M52 60 Q100 36 148 60 Q100 52 52 60Z" fill={TOC_DEN} opacity={0.7} /> : <path d="M58 50 Q100 30 142 50 Q100 44 58 50Z" fill={TOC_DEN} opacity={0.55} />;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  khanPhuAoHoodie: { than: ({ back }) => (back ? null : <AoHoodie />) }, khanPhuAoPhong: { than: ({ back }) => (back ? null : <AoPhong />) },
  khanPhuAoCanhBa: { than: ({ back }) => (back ? null : <AoCanhBa />) }, khanPhuAoSoMi: { than: ({ back }) => (back ? null : <AoSoMi />) },
  khanPhuAoTrang: { than: ({ back }) => <AoTrang back={back} /> }, khanPhuAoKhoac: { than: ({ back }) => (back ? null : <AoKhoac />) },
  khanPhuAoMen: { than: ({ back }) => <AoMen back={back} /> }, khanPhuAoDen: { than: ({ back }) => (back ? null : <AoDen />) },
  khanPhuAoHauDang: { than: ({ back }) => <AoHauDang back={back} /> }, khanPhuAoLen: { than: ({ back }) => (back ? null : <AoLen />) },
  khanPhuChanToc: { dau: ({ back }) => <ChanTocDen back={back} /> },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-khan-phu-dien-cua-ba.py) ----------
 * NHI 19 (nhi): tóc dài NHUỘM NÂU, chân tóc đen, hoodie hồng đất, quần bò · NHI 20 (nhi20): tóc ĐEN lại, áo khoác dạ đen; nhiTrang: áo trắng trình đồng
 * BÀ TỊNH 76 (ba): tóc bạc búi, lưng còng (vẽ bằng cui/dau), áo cánh nâu, quần đen, nếp nhăn · CHỊ LIÊN 45 (lien): tóc búi, sơ mi xanh nhạt; lienTang: khăn tang
 * KHƯƠNG 19 (khuong): tóc rối ngắn, áo phông xanh than sọc; khuongLen: áo len xám mùa đông · BÀ HỢI (hoi): bà cụ hàng xóm khăn vấn, áo tím than
 * BÀ MẾN (men): hình cố định ba_men.py (tóc bạc, khăn vấn nâu, áo nâu sồng, chuỗi hạt) · cung văn (cv), hầu dâng (hau1, hau2), người đi lễ (k1–k4) */
const D = TOC_DEN;
const NHI: CharacterLook = { hair: "long", hairColor: TOC_NAU, skin: DA_NHI, shirt: "#C8788A", pants: "#3E5276", tap: "khanPhuAoHoodie khanPhuChanToc", feet: "dep" };
const BA: CharacterLook = { hair: "greyBun", hairColor: "#D8D4CE", skin: DA_BA, shirt: "#6E4A32", pants: "#2A2628", wrinkles: true, build: "thin", tap: "khanPhuAoCanhBa", feet: "dep" };
const LIEN: CharacterLook = { hair: "bun", hairColor: "#2E2426", skin: DA_LIEN, shirt: "#BCCCDA", pants: "#3A3A44", tap: "khanPhuAoSoMi", feet: "dep" };
const KHUONG: CharacterLook = { hair: "messy", hairColor: D, skin: DA_KHUONG, shirt: "#2A3450", pants: "#2E3446", tap: "khanPhuAoPhong", feet: "shoe" };
const MEN: CharacterLook = { hair: "greyBun", hairColor: "#E8E4DC", skin: DA_MEN, shirt: "#7A5234", robe: "#7A5234", pants: "#3B3030", trim: "#C9A25A", wrinkles: true, headwear: "khanVan", hatColor: "#5A3A22", tap: "khanPhuAoMen" };
const K_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A7A9A", pants: "#3B3540", feet: "dep", ...k });
export const TL: Record<string, CharacterLook> = {
  nhi: NHI,
  nhiTang: { ...NHI, hairColor: "#4A3020", headwear: "khanTang", hatColor: "#F2EEE4", shirt: "#F2EEE4", tap: "khanPhuChanToc" },
  nhi20: { ...NHI, hairColor: D, shirt: "#2A2A32", pants: "#2E2A30", tap: "khanPhuAoKhoac" },
  nhiTrang: { ...NHI, hairColor: D, shirt: "#F4F0E6", robe: "#F4F0E6", pants: "#F4F0E6", trim: "#E8D8A0", tap: "khanPhuAoTrang", feet: "bare" },
  ba: BA,
  lien: LIEN,
  lienTang: { ...LIEN, headwear: "khanTang", hatColor: "#F2EEE4", shirt: "#F2EEE4", tap: "" },
  khuong: KHUONG,
  khuongLen: { ...KHUONG, shirt: "#6A6A72", tap: "khanPhuAoLen" },
  hoi: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#CE9C74", shirt: "#4A3A5A", pants: "#2A2628", wrinkles: true, headwear: "khanVan", hatColor: "#2A2420", feet: "dep" },
  men: MEN,
  cv: { hair: "short", hairColor: "#8A8488", skin: "#D2A078", shirt: "#2A2832", robe: "#2A2832", pants: "#F1ECE0", wrinkles: true, headwear: "khanDong", hatColor: "#1E1A24", tap: "khanPhuAoDen" },
  hau1: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#2A5A8A", robe: "#2A5A8A", pants: "#F1ECE0", trim: "#E8D28A", tap: "khanPhuAoHauDang" },
  hau2: { hair: "bun", hairColor: "#3A2E2A", skin: "#DDB088", shirt: "#2A5A8A", robe: "#2A5A8A", pants: "#F1ECE0", trim: "#E8D28A", tap: "khanPhuAoHauDang" },
  k1: K_({ hair: "bun", shirt: "#9A4E6A", skin: "#E8C09C" }), k2: K_({ hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", wrinkles: true }),
  k3: K_({ hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", wrinkles: true }), k4: K_({ shirt: "#B87A3A" }),
};

/* ---------- KHĂN PHỦ DIỆN: vẽ ĐÈ lên đầu Roi (x, y = điểm vẽ Roi; s = cỡ Roi; quy: đang quỳ) ---------- */
const tamDau = (y: number, s: number, quy?: boolean, ngoi?: boolean) => y + ((quy ? 76 : ngoi ? 96 : 0) + 84 - 384) * s;
/** đội ĐÚNG: khăn đỏ phủ kín từ đỉnh đầu xuống quá vai, viền chỉ vàng, nếp rủ; không hở mắt. lay: khăn khẽ rung (vai run) · nhac: nhấc lên (0..1, bà nhấc khăn khỏi đầu) */
export const KhanKin: React.FC<{ x: number; y: number; s: number; quy?: boolean; ngoi?: boolean; lay?: boolean; nhac?: number; tung?: number }> = ({ x, y, s, quy, ngoi, lay, nhac = 0, tung = 0 }) => {
  const f = useCurrentFrame(), cy = tamDau(y, s, quy, ngoi), r = lay ? Math.sin(f / 3) * 1.6 : 0, w = Math.sin(f / 30) * 2;
  const lift = -nhac * 150, op = 1 - tung;
  return <g transform={`translate(${x} ${cy + lift * s}) scale(${s}) rotate(${r})`} strokeLinejoin="round" opacity={op}>
    <path d={`M-64 -10 Q-62 -66 0 -68 Q62 -66 64 -10 Q72 54 ${88 + w} 112 Q0 128 ${-88 - w} 112 Q-72 54 -64 -10Z`} fill={DO_KHAN} stroke={L} strokeWidth={3} />
    <path d="M-40 -42 Q0 -58 40 -42 M-58 30 Q0 50 58 30 M-30 -10 Q-10 60 -22 100 M30 -10 Q10 60 22 100" stroke={DO_KHAN_D} strokeWidth={3} fill="none" />
    <path d="M-50 -30 Q-20 -46 0 -48" stroke={DO_KHAN_S} strokeWidth={4} fill="none" opacity={0.6} />
    <path d={`M${-84 - w} 108 Q0 122 ${84 + w} 108`} stroke={CHI_VANG} strokeWidth={4} fill="none" />{[-64, -32, 0, 32, 64].map((c) => <path key={c} d={`M${c} ${114 + Math.abs(c) * 0.02} v14`} stroke={CHI_VANG} strokeWidth={3} />)}
  </g>;
};
/** đội NGƯỢC (quay clip): khăn trùm đầu và che nửa mặt dưới, CHỪA KHE NGANG hở hai mắt (mắt của Roi lộ qua khe) */
export const KhanHoMat: React.FC<{ x: number; y: number; s: number; quy?: boolean; ngoi?: boolean; xoay?: number }> = ({ x, y, s, quy, ngoi, xoay = 0 }) => {
  const f = useCurrentFrame(), cy = tamDau(y, s, quy, ngoi), w = Math.sin(f / 24) * 3;
  return <g transform={`translate(${x} ${cy}) scale(${s}) rotate(${xoay})`} strokeLinejoin="round">
    {/* phần trên: trùm đỉnh đầu tới trên lông mày */}
    <path d="M-62 -12 Q-60 -66 0 -68 Q60 -66 62 -12 Q40 -4 0 -6 Q-40 -4 -62 -12Z" fill={DO_KHAN} stroke={L} strokeWidth={3} />
    <path d="M-40 -42 Q0 -58 40 -42" stroke={DO_KHAN_D} strokeWidth={3} fill="none" /><path d="M-48 -30 Q-20 -46 0 -48" stroke={DO_KHAN_S} strokeWidth={4} fill="none" opacity={0.6} />
    {/* phần dưới: che từ dưới mắt xuống vai (khe hở mắt ở -6..14) */}
    <path d={`M-58 14 Q0 22 58 14 Q70 54 ${84 + w} 110 Q0 126 ${-84 - w} 110 Q-70 54 -58 14Z`} fill={DO_KHAN} stroke={L} strokeWidth={3} />
    <path d="M-50 40 Q0 56 50 40 M-26 20 Q-8 60 -18 100 M26 20 Q8 60 18 100" stroke={DO_KHAN_D} strokeWidth={3} fill="none" />
    <path d={`M${-80 - w} 106 Q0 120 ${80 + w} 106`} stroke={CHI_VANG} strokeWidth={4} fill="none" />{[-60, -30, 0, 30, 60].map((c) => <path key={c} d={`M${c} 112 v14`} stroke={CHI_VANG} strokeWidth={3} />)}
    {/* hai mép khe quấn qua tai */}<path d="M-62 -12 Q-74 2 -58 14 M62 -12 Q74 2 58 14" stroke={L} strokeWidth={3} fill="none" />
  </g>;
};

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; nuocMat?: boolean };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái · nuocMat = giọt nước mắt mà mắt vẫn mở */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, nuocMat }) => {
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
        {lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M74 104 L72 156 H128 L126 104Z" fill={da} /><path d="M74 112 L72 156 M126 112 L128 156" stroke={L} strokeWidth={3} fill="none" /><path d="M90 112 Q92 128 88 146 M110 112 Q108 128 112 146" stroke="#000" strokeOpacity={0.22} strokeWidth={2.6} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 104 142 108 L134 101 L126 110 L117 102 L108 111 L100 103 L92 111 L83 102 L74 110 L66 101 L58 108 Q48 104 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.2 : 0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={88} rx={24} ry={18} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M82 84 Q100 96 118 84" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{(look.gaunt || tham) && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {tham && <g fill="#6A4A5A" opacity={0.28}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        {nuocMat && <g fill="#BFE0F8" stroke="#6A9AC8" strokeWidth={1}><path d={`M84 ${96 + (f % 40) * 0.5} q-3 6 0 10 q3 -4 0 -10Z`} /><path d={`M116 ${94 + ((f + 20) % 40) * 0.5} q-3 6 0 10 q3 -4 0 -10Z`} /></g>}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
