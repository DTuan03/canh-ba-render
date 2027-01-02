import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Ông Tám cày ruộng hầu Quan lớn" (ong-tam-cay-ruong, loạt Có căn, 25/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở OngTamChung.tsx; bối cảnh ở OngTamDen/San/Ruong/Nha/Can.tsx. Khung rối Roi chép từ XungTuoiNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc).
 * DÀN VAI: ÔNG TÁM 62 (nông dân, tóc muối tiêu, da sạm, áo cánh nâu bạc, chân đất) · ông Tám 30 (hồi ức) · BÀ TƯƠI 60 (khăn vấn, áo nâu tím) · bà Tươi 30 (bế con)
 *   CÔ THUÝ 52 (đồng thầy, khăn vấn đỏ gụ, áo dài đỏ gụ) · VẬN 24 (cung văn, người kể: áo the đen, khăn đóng, quần trắng) · ông nội Vận (cung văn già, hồi ức)
 *   hai hầu dâng áo xanh ngọc · ba trẻ xóm · dân làng d1–d8 · bà cụ · năm đứa con (hồi ức)
 *   GIÁ QUAN ĐỆ TAM về qua ông Tám: ÁO TRẮNG THÊU RỒNG BẠC, KHĂN XẾP TRẮNG (ongTamAoRong ongTamKhanXepTrang) */
export const L = "#2B2233";
export const useUid = () => `ongTam-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `ongTam${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `ongTam${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DA_TAM = "#B8835C", DA_TUOI = "#D4A880", DA_THUY = "#E4BE9A", DA_VAN = "#E0B48C";
/** áo trắng giá Quan Đệ Tam (Thoải phủ): trắng ngà, thêu rồng bạc, viền bạc xanh */
export const TRANG = "#F4F2EC", TRANG_D = "#D8D6CC", BAC = "#9AB0C4", BAC_S = "#DCE8F2", BAC_D = "#5E7A94";
export const NAU = "#6A4A32", NAU_D = "#4A3222";
const D = "#1F181E";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo cánh nâu bạc màu của ông Tám: cổ tròn hở, khuy, miếng vá ở vai, túi ngực */
const AoNau: React.FC = () => <g strokeLinejoin="round"><path d="M86 130 L100 148 L114 130" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" /><path d="M100 148 V262" stroke={NAU_D} strokeWidth={3} />{[166, 192, 218].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#D8C8A8" stroke={L} strokeWidth={1} />)}<rect x={110} y={170} width={22} height={24} fill={NAU_D} stroke={L} strokeWidth={1.6} opacity={0.6} /><path d="M58 150 L74 170 L62 184Z" fill="#8A6A48" stroke={L} strokeWidth={1.4} opacity={0.8} /><path d="M60 156 l8 10 M62 166 l8 8" stroke={L} strokeWidth={1} opacity={0.5} /></g>;
/** áo may ô trắng (ba lỗ): vai trần, cổ khoét */
const MayO: React.FC<{ da: string }> = ({ da }) => <g strokeLinejoin="round"><path d="M58 136 Q66 150 70 170 L72 262 H52 L54 160Z M142 136 Q134 150 130 170 L128 262 H148 L146 160Z" fill={da} stroke={L} strokeWidth={2.4} /><path d="M78 134 Q100 160 122 134" stroke={L} strokeWidth={2.4} fill="none" /><path d="M72 170 Q100 158 128 170" stroke="#000" strokeOpacity={0.12} strokeWidth={3} fill="none" /></g>;
/** áo the đen cung văn: khuy tết, cổ đứng */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V138 Q100 144 84 138Z" fill="#26222C" stroke={L} strokeWidth={2.4} /><path d="M100 140 V262" stroke="#14121A" strokeWidth={3} />{[160, 186, 212].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8B890" strokeWidth={3} strokeLinecap="round" />)}</g>;
/** áo dài trắng ông Tám lúc chưa khai khăn: khuy cài lệch, nếp */
const AoDaiTrang: React.FC = () => <g><path d="M86 130 L100 146 L114 130" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" /><path d="M100 146 Q122 160 126 200" stroke="#000" strokeOpacity={0.12} strokeWidth={2.4} fill="none" />{[154, 170, 190].map((y, i) => <circle key={y} cx={110 + i * 6} cy={y} r={2.6} fill="#DCD6C8" stroke={L} strokeWidth={1} />)}</g>;
/** áo dài đỏ gụ của cô Thuý (đồng thầy): khuy chéo, viền vàng cổ, nếp vạt */
const AoDaiThuy: React.FC = () => <g strokeLinejoin="round"><path d="M86 130 L100 148 L114 130" stroke="#E8C85A" strokeWidth={2.6} fill="none" /><path d="M100 148 Q124 158 128 200" stroke="#5A1A1A" strokeWidth={2.4} fill="none" />{[156, 172, 192].map((y, i) => <circle key={y} cx={112 + i * 6} cy={y} r={2.6} fill="#E8C85A" stroke={L} strokeWidth={1} />)}<path d="M62 262 Q80 230 72 190 M138 262 Q120 230 128 190" stroke="#000" strokeOpacity={0.1} strokeWidth={3} fill="none" /></g>;
/** áo trắng giá Quan Đệ Tam: vân kiên trắng viền bạc, rồng bạc uốn trước ngực, sóng nước ở gấu, đai bạc xanh */
const AoRong: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M58 138 Q100 182 142 138 L146 160 Q100 204 54 160Z" fill={TRANG_D} stroke={L} strokeWidth={2.4} /><path d="M60 147 Q100 188 140 147" stroke={BAC} strokeWidth={2.8} fill="none" />{[66, 82, 100, 118, 134].map((x, i) => <circle key={x} cx={x} cy={153 + Math.sin((i / 4) * Math.PI) * 19} r={2.4} fill={BAC} />)}
  {!back && <g><path d="M86 132 L100 154 L114 132" stroke={BAC} strokeWidth={3} fill="none" />
    {/* rồng bạc uốn chữ S trước ngực: thân vảy, đầu nhỏ, mây */}
    <path d="M74 236 Q70 212 90 206 Q112 200 108 184 Q104 172 118 168" stroke={BAC} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M74 236 Q70 212 90 206 Q112 200 108 184 Q104 172 118 168" stroke={BAC_D} strokeWidth={2} fill="none" strokeDasharray="3 4" />
    <path d="M116 162 l10 2 l-4 8 Z" fill={BAC} stroke={BAC_D} strokeWidth={1} />{[[80, 220], [98, 204], [110, 186]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l-6 -6 M${x} ${y} l6 -7`} stroke={BAC} strokeWidth={2} />)}
    {[[126, 230], [64, 196]].map(([x, y], i) => <path key={i} d={`M${x - 10} ${y} q5 -8 10 0 q5 -8 10 0`} stroke={BAC_S} strokeWidth={2.4} fill="none" />)}
    {/* sóng nước Thoải phủ ở gấu */}<path d="M60 252 q8 -8 16 0 q8 -8 16 0 q8 -8 16 0 q8 -8 16 0 q8 -8 16 0" stroke={BAC} strokeWidth={2.4} fill="none" /></g>}
  {back && <path d="M72 230 Q100 196 128 230" stroke={BAC} strokeWidth={4} fill="none" />}
  <path d="M54 222 Q100 232 146 222 L146 232 Q100 242 54 232Z" fill={BAC_S} stroke={L} strokeWidth={2} />{!back && <path d="M110 232 l-4 30 M120 232 l4 28" stroke={BAC_S} strokeWidth={5} strokeLinecap="round" />}
</g>;
/** khăn xếp trắng: vành xếp nếp ngang ôm đầu, chóp tròn; nhìn sau thấy nếp và gáy */
const KhanXepTrang: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M46 74 Q42 26 100 22 Q158 26 154 74 Q100 60 46 74Z" fill={TRANG} stroke={L} strokeWidth={3} />
  {[34, 46, 58].map((y, i) => <path key={y} d={`M${49 - i} ${y + 10} Q100 ${y - 8} ${151 + i} ${y + 10}`} stroke={TRANG_D} strokeWidth={3.4} fill="none" />)}
  <path d="M50 70 Q100 54 150 70" stroke={BAC_S} strokeWidth={2.4} fill="none" />
  {back && <path d="M58 72 Q100 64 142 72 L140 82 Q100 74 60 82Z" fill={TRANG_D} stroke={L} strokeWidth={2} />}
</g>;
/** áo xanh ngọc hầu dâng: vân kiên vàng nhạt */
const AoHau: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M60 138 Q100 176 140 138 L144 156 Q100 196 56 156Z" fill="#1E5A4A" stroke={L} strokeWidth={2.2} /><path d="M62 146 Q100 182 138 146" stroke="#E8D28A" strokeWidth={2.4} fill="none" />{!back && <path d="M100 150 V262" stroke="#1E5A4A" strokeWidth={2.4} />}</g>;
/** áo cánh nâu nhạt xắn tay của người cày thuê trẻ (ông Tám 30) */
const AoTre: React.FC = () => <g><path d="M86 130 L100 146 L114 130" stroke="#000" strokeOpacity={0.22} strokeWidth={3} fill="none" /><path d="M100 146 V262" stroke="#3E4A32" strokeWidth={3} />{[164, 190].map((y) => <circle key={y} cx={100} cy={y} r={2.4} fill="#D8C8A8" stroke={L} strokeWidth={1} />)}</g>;
/** áo len mỏng màu tím than của bà Tươi, khuy to */
const AoTuoi: React.FC = () => <g><path d="M88 130 L100 164 L112 130" stroke="#3A2A3A" strokeWidth={3} fill="none" />{[178, 202, 226].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#D8C8B8" stroke={L} strokeWidth={1} />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${64 + i * 22} 170 v80`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}</g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  ongTamAoNau: { than: ({ back }) => (back ? null : <AoNau />) }, ongTamMayO: { than: ({ back }) => (back ? null : <MayO da={DA_TAM} />) },
  ongTamAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, ongTamAoDaiTrang: { than: ({ back }) => (back ? null : <AoDaiTrang />) },
  ongTamAoDaiThuy: { than: ({ back }) => (back ? null : <AoDaiThuy />) }, ongTamAoRong: { than: ({ back }) => <AoRong back={back} /> }, ongTamKhanXepTrang: { dau: ({ back }) => <KhanXepTrang back={back} /> },
  ongTamAoHau: { than: ({ back }) => <AoHau back={back} /> }, ongTamAoTre: { than: ({ back }) => (back ? null : <AoTre />) }, ongTamAoTuoi: { than: ({ back }) => (back ? null : <AoTuoi />) },
};

const TAM: CharacterLook = { hair: "short", hairColor: "#9A948C", skin: DA_TAM, shirt: NAU, pants: "#3A3430", wrinkles: true, tap: "ongTamAoNau", feet: "bare" };
const TUOI: CharacterLook = { hair: "greyBun", hairColor: "#8A8480", skin: DA_TUOI, shirt: "#5A4A5E", pants: "#2A2628", wrinkles: true, headwear: "khanVan", hatColor: "#3A2A24", tap: "ongTamAoTuoi", feet: "dep" };
const THUY: CharacterLook = { hair: "bun", hairColor: "#2E2426", skin: DA_THUY, shirt: "#7A2E2E", robe: "#7A2E2E", pants: "#EEE8DA", trim: "#E8C85A", headwear: "khanVan", hatColor: "#5A1E1E", tap: "ongTamAoDaiThuy", feet: "dep" };
const VAN: CharacterLook = { hair: "short", hairColor: D, skin: DA_VAN, shirt: "#26222C", robe: "#26222C", pants: "#EEE8DA", headwear: "khanDong", hatColor: "#1E1A24", tap: "ongTamAoThe", feet: "dep" };
const K_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A7A9A", pants: "#3B3540", feet: "dep", ...k });
export const TL: Record<string, CharacterLook> = {
  tam: TAM,
  tamTre: { ...TAM, hairColor: D, wrinkles: false, shirt: "#5E6A48", tap: "ongTamAoTre" },
  tamBac: { ...TAM, hairColor: "#C8C2BA" },                      // tóc bạc hơn (các mùa về sau)
  tamMayO: { ...TAM, shirt: "#ECE8DC", tap: "ongTamMayO" },
  tamTrang: { ...TAM, shirt: "#EEE8DA", robe: "#EEE8DA", pants: "#EEE8DA", tap: "ongTamAoDaiTrang" },
  tamQuan: { ...TAM, shirt: TRANG, robe: TRANG, pants: TRANG, trim: BAC, tap: "ongTamAoRong ongTamKhanXepTrang" },
  nguoiTrang: { hair: "short", hairColor: D, skin: "#E6BC98", shirt: TRANG, robe: TRANG, pants: TRANG, feet: "bare" },   // người áo trắng trong mơ, chỉ thấy lưng
  tuoi: TUOI,
  tuoiTre: { ...TUOI, hair: "bun", hairColor: "#2E2426", wrinkles: false, shirt: "#7A6A5A", headwear: undefined, tap: undefined },
  thuy: THUY,
  van: VAN,
  noi: { ...VAN, hairColor: "#D8D4CE", wrinkles: true, build: "thin" },
  hau1: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#2E7A6A", robe: "#2E7A6A", pants: "#F1ECE0", trim: "#E8D28A", tap: "ongTamAoHau", feet: "dep" },
  hau2: { hair: "bun", hairColor: "#3A2E2A", skin: "#DDB088", shirt: "#2E7A6A", robe: "#2E7A6A", pants: "#F1ECE0", trim: "#E8D28A", tap: "ongTamAoHau", feet: "dep" },
  tre1: K_({ hair: "messy", skin: "#E6BC98", shirt: "#C84A3A", pants: "#2E3446" }), tre2: K_({ hair: "haiBim", skin: "#F0C8A8", shirt: "#E8C04A", pants: "#4A3A5A" }), tre3: K_({ shirt: "#3A7AB8", skin: "#DCAE88", pants: "#2A2A30" }),
  cu: K_({ hair: "greyBun", hairColor: "#BFBAB4", skin: "#D0A080", shirt: "#4A4A52", wrinkles: true, headwear: "khanVan", hatColor: "#2A2420" }),
  d1: K_({ hair: "bun", shirt: "#9A4E6A", skin: "#E8C09C" }), d2: K_({ hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", wrinkles: true }),
  d3: K_({ hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", wrinkles: true }), d4: K_({ shirt: "#B87A3A" }),
  d5: K_({ hair: "long", shirt: "#5A86A8", skin: "#EFCBAC" }), d6: K_({ hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#C8963E" }),
  d7: K_({ hair: "messy", shirt: "#3A3A42", skin: "#C48E64" }), d8: K_({ hair: "long", hairColor: "#3A2A22", shirt: "#C85A5A", skin: "#E6BC98" }),
  con1: K_({ hair: "messy", shirt: "#D8A040", skin: "#E6BC98" }), con2: K_({ hair: "haiBim", shirt: "#E890A8", skin: "#F0C8A8" }), con3: K_({ shirt: "#5A8AB8", skin: "#DCAE88" }), con4: K_({ hair: "bun", shirt: "#7AA860", skin: "#E6BC98" }),
};
export const DAN = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"];
/** khăn phủ diện đỏ trùm kín đầu, rủ tới vai: vẽ ĐÈ lên đầu Roi (x, y = điểm vẽ Roi; quy: đang quỳ) */
export const KhanPhu: React.FC<{ x: number; y: number; s: number; quy?: boolean }> = ({ x, y, s, quy }) => { const f = useCurrentFrame(), cy = y + ((quy ? 76 : 0) + 84 - 384) * s; return <g transform={`translate(${x} ${cy}) scale(${s})`} strokeLinejoin="round"><path d={`M-62 -10 Q-60 -64 0 -66 Q60 -64 62 -10 Q70 50 ${84 + Math.sin(f / 30) * 2} 100 Q0 116 ${-84 - Math.sin(f / 30) * 2} 100 Q-70 50 -62 -10Z`} fill="#C8241E" stroke={L} strokeWidth={3} /><path d="M-40 -40 Q0 -56 40 -40 M-56 30 Q0 50 56 30" stroke="#8A1612" strokeWidth={3} fill="none" /><path d="M-80 96 Q0 110 80 96" stroke="#E8C24A" strokeWidth={4} fill="none" />{[-60, -30, 0, 30, 60].map((c) => <path key={c} d={`M${c} 104 v12`} stroke="#E8C24A" strokeWidth={3} />)}</g>; };

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  const tran = (look.tap ?? "").includes("ongTamMayO");
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={tran ? da : look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; khom?: number };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái
 *  khom = LƯNG KHOM (độ, dáng cày: thân và đầu ngả về trước quanh hông), dùng với t/p ghì sát bụng và chân choãi */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, khom = 0 }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; const u: P2 = [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; if (!khom) return u; const b = (-khom * Math.PI) / 180, ex = u[0] - 100, ey = u[1] - 250; return [ex * Math.cos(b) - ey * Math.sin(b) + 100, ex * Math.sin(b) + ey * Math.cos(b) + 250]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  const chan = khom ? <g>{[[60, 30], [140, 110]].map(([a, c], i) => <g key={i}><path d={`M${a} 246 L${c + (i ? 14 : -14)} 372`} stroke={L} strokeWidth={30} strokeLinecap="round" /><path d={`M${a} 246 L${c + (i ? 14 : -14)} 372`} stroke={look.pants} strokeWidth={24} strokeLinecap="round" /><rect x={c + (i ? 4 : -24)} y={362} width={34} height={13} rx={6.5} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g> : null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi || khom ? 70 : 54} ry={8} fill="#000" opacity={0.2} /><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g>{tSau && T}{pSau && Ph}
      {chan}
      <g transform={khom ? `rotate(${khom} 100 250)` : undefined}>
      {!lung && look.hair === "long" && <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
      <g transform={`translate(0 ${dy})`}>
        {khom ? null : ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        {khom && look.robe && <path d="M54 240 H146 L150 290 Q100 300 50 290Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" />}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {!lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
        {lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M76 100 Q72 130 74 158 H126 Q128 130 124 100Z" fill={da} stroke={L} strokeWidth={3} /><path d="M86 138 Q100 144 114 138" stroke="#000" strokeOpacity={0.16} strokeWidth={2.4} fill="none" /><path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 104 142 108 L134 101 L126 110 L117 102 L108 111 L100 103 L92 111 L83 102 L74 110 L66 101 L58 108 Q48 104 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[80, 42, 76, 88], [120, 38, 124, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.14 : 0.2} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={88} rx={24} ry={18} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M82 84 Q100 96 118 84" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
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
      </g>
      </g>}
      <g transform={khom ? `rotate(${khom} 100 250)` : undefined}>{!tSau && T}{!pSau && Ph}</g>
    </g>
  );
};
