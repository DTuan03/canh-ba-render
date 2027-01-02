import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Lên đền phải mua lễ năm triệu ở cổng" (le-cong-den, 24/12/2026): NGƯỜI, áo mũ.
 * Khung rối Roi chép từ KhucCuaNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc; cong = lưng còng; gay = gậy chống). */
export const L = "#2B2233";
export const useUid = () => `leCong-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh story dùng bối cảnh + biến thể ấy ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
const tim = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `leCong${bg}` && c.variant === variant);
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = tim(bg, variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh); chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = tim(bg, variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** độ dài cảnh (khung) của cảnh dùng bối cảnh + biến thể ấy; chưa có thì d */
export const useDai = (bg: string, variant: string | undefined, d: number) => { const n = tim(bg, variant); const t = (timings.scenes as unknown as { durationInFrames: number }[])[n]; return n < 0 || !t ? d : t.durationInFrames; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
/* ---------- màu ----------
 * Bảng màu tập: xanh rừng núi Lục Yên, đá xám ướt sương, bê tông mới sơn đỏ của đền · ĐỒ QUẦY: giấy bóng kính lấp lánh, đỏ chóe, vàng nhũ (đồ mua, đồ ép)
 * · ĐỒ NHÀ: buồng chuối tây xanh, quang gánh tre, làn mây, nâu chàm (đồ thật) · giá Chầu: xanh lá cây rừng. */
export const XANH = "#2E8A4E", XANH_D = "#1C5C32", XANH_S = "#6CC48A", NHU = "#E8B83A", NHU_D = "#A8801E", CHUOI = "#7FB23E", CHUOI_D = "#4E7A24", CHUOI_S = "#B8DA6A";
export const DA_MUNG = "#C89670", DA_DUOM = "#E2B08E", DA_NGHE = "#E8BC96", DA_THOANG = "#BE8A66", DA_XINH = "#E6B892", DA_MEN = "#E0B894";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo bông cũ xanh rêu của Mừng: chần bông từng đường ngang, cổ bẻ, vá một miếng ở vạt */
const AoBong: React.FC = () => <g strokeLinejoin="round">{[160, 184, 208, 232].map((y) => <path key={y} d={`M56 ${y} Q100 ${y + 6} 144 ${y}`} stroke="#3E4A30" strokeWidth={2.4} fill="none" opacity={0.7} />)}<path d="M82 130 L100 152 L118 130 L114 146 L100 158 L86 146Z" fill="#4E5A3A" stroke={L} strokeWidth={2.2} /><path d="M100 158 V262" stroke="#3E4A30" strokeWidth={2.6} /><rect x={66} y={236} width={22} height={18} fill="#6A5A40" stroke={L} strokeWidth={1.8} transform="rotate(-6 77 245)" /></g>;
/** áo dạ đỏ bà Đượm: cúc to vàng, cổ lông đen; túi tiền da đen đeo chéo trước bụng */
const AoDa: React.FC = () => <g strokeLinejoin="round"><path d="M76 130 Q100 150 124 130 L128 146 Q100 166 72 146Z" fill="#2A1E22" stroke={L} strokeWidth={2.4} />{[0, 1, 2].map((i) => <path key={i} d={`M${80 + i * 14} 140 q4 6 8 0 M${108 + i * 8} 142 q4 6 8 0`} stroke="#4A3A3E" strokeWidth={2} fill="none" />)}{[178, 210].map((y) => <circle key={y} cx={110} cy={y} r={5} fill={NHU} stroke={L} strokeWidth={1.6} />)}<path d="M62 142 L138 232" stroke="#1A1416" strokeWidth={5} /><rect x={94} y={214} width={52} height={36} rx={6} fill="#1E1A1C" stroke={L} strokeWidth={2.4} /><path d="M98 226 H142" stroke="#C8A050" strokeWidth={2.4} /></g>;
/** áo len rộng mù tạt của thằng Nghé: sọc ngang, cổ tròn */
const AoLen: React.FC = () => <g><path d="M84 132 Q100 142 116 132" stroke="#8A6A1E" strokeWidth={4} fill="none" />{[190, 214].map((y) => <path key={y} d={`M54 ${y} H146`} stroke="#B84A2A" strokeWidth={6} />)}</g>;
/** áo cánh nâu bà cụ: cổ tròn, hàng cúc vải, vá vai */
const AoCanh: React.FC = () => <g><path d="M86 132 Q100 142 114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />{[166, 192, 218, 244].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#9A8466" stroke={L} strokeWidth={1} />)}<path d="M120 140 h18 v20 h-18Z" fill="#5A4636" stroke={L} strokeWidth={1.6} /></g>;
/** khăn vuông đen của bà cụ, chít kiểu mỏ quạ (trước và sau) */
const KhanMo: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M44 82 Q40 26 100 20 Q160 26 156 82 Q100 66 44 82Z" fill="#2A2426" stroke={L} strokeWidth={3} /><path d="M50 62 Q100 42 150 62" stroke="#3E383A" strokeWidth={4} fill="none" />{back ? <g><path d="M44 82 Q40 24 100 20 Q160 24 156 82 Q154 112 100 118 Q46 112 44 82Z" fill="#2A2426" stroke={L} strokeWidth={3} /><path d="M60 52 Q100 34 140 52 M54 76 Q100 62 146 76" stroke="#3E383A" strokeWidth={4} fill="none" /><path d="M88 100 L100 128 L112 100Z" fill="#2A2426" stroke={L} strokeWidth={2.4} /></g> : <path d="M86 30 L100 8 L114 30Z" fill="#2A2426" stroke={L} strokeWidth={2.4} />}</g>;
/** áo khoác dạ mận của chị Xinh (ngày): cổ bẻ, khuy */
const AoXinh: React.FC = () => <g><path d="M80 130 L100 156 L120 130 L116 150 L100 162 L84 150Z" fill="#6A2A3E" stroke={L} strokeWidth={2.2} />{[180, 206, 232].map((y) => <circle key={y} cx={104} cy={y} r={3.4} fill="#2A1A20" />)}</g>;
/** áo giá Chầu Đệ Nhị: xanh lá, vân kiên ở vai thêu chỉ vàng, ĐAI BẢN TO thêu, kim tuyến dọc ngực */
const AoChau: React.FC = () => <g strokeLinejoin="round"><path d="M58 140 Q100 170 142 140 Q146 172 132 180 Q100 194 68 180 Q54 172 58 140Z" fill={XANH_D} stroke={L} strokeWidth={2.4} />{[72, 88, 104, 120].map((x, i) => <path key={i} d={`M${x} ${160 + (i % 2) * 6} q6 -8 12 0`} stroke={NHU} strokeWidth={2.4} fill="none" />)}
  <path d="M84 132 L100 152 L116 132" stroke={NHU} strokeWidth={4} fill="none" /><path d="M100 180 V212" stroke={NHU} strokeWidth={4} />
  <path d="M52 210 H148 V240 H52Z" fill={XANH_S} stroke={L} strokeWidth={2.6} /><path d="M52 216 H148 M52 234 H148" stroke={NHU} strokeWidth={2.4} />{[62, 82, 102, 122].map((x) => <path key={x} d={`M${x} 225 q5 -7 10 0 q5 7 10 0`} stroke={XANH_D} strokeWidth={2.2} fill="none" />)}
  <path d="M118 240 l-6 26 M132 240 l2 24" stroke={XANH_S} strokeWidth={7} strokeLinecap="round" /></g>;
/** khăn vành xanh của giá Chầu: vòng khăn quấn nhiều nếp, mối khăn bên trái; sau gáy có hai dải buông */
const KhanChau: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  {back && <path d="M90 104 L84 150 L96 152 L100 108 L106 152 L118 150 L110 104Z" fill={XANH} stroke={L} strokeWidth={2.4} />}
  <path d="M42 78 Q40 40 100 32 Q160 40 158 78 Q100 60 42 78Z" fill={back ? "#26202A" : "none"} stroke="none" />
  <path d="M40 80 Q100 56 160 80 L156 46 Q100 18 44 46Z" fill={XANH} stroke={L} strokeWidth={3} />
  {[0, 1, 2].map((i) => <path key={i} d={`M${44 + i * 2} ${70 - i * 10} Q100 ${48 - i * 10} ${156 - i * 2} ${70 - i * 10}`} stroke={XANH_D} strokeWidth={3} fill="none" />)}
  {vach(7).map((_, i) => <path key={i} d={`M${56 + i * 15} ${44 - Math.abs(i - 3) * 2} l6 26`} stroke={XANH_S} strokeWidth={2} opacity={0.7} />)}
  {!back && <g><circle cx={54} cy={60} r={9} fill={XANH_S} stroke={L} strokeWidth={2} /><path d="M54 68 l-6 22 M58 68 l2 20" stroke={NHU} strokeWidth={3} strokeLinecap="round" /></g>}</g>;
/** khăn vấn nâu bà Mến (Roi không tự vẽ khăn vấn ở đầu quay lưng) */
const KhanVanMen: React.FC = () => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill="#5A3A22" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke="#3E2614" strokeWidth={4} fill="none" /></g>;
/** áo the, khăn xếp cung văn */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#2A2430" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#0E0C10" strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8A870" strokeWidth={4} strokeLinecap="round" />)}</g>;
const KhanXep: React.FC = () => <g strokeLinejoin="round"><path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill="#26222A" stroke={L} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke="#4A4250" strokeWidth={3} fill="none" />)}</g>;
/** mũ lưỡi trai cũ người lái xe chợ */
const MuLuoi: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M48 72 Q46 26 100 24 Q154 26 152 72 Q100 60 48 72Z" fill="#3A4A5E" stroke={L} strokeWidth={3} />{!back && <path d="M50 70 Q100 56 156 66 Q166 82 150 82 Q100 74 50 82Z" fill="#2A3646" stroke={L} strokeWidth={3} />}</g>;
/** khăn len đỏ đô quàng cổ (khách đi lễ) */
const KhanLen: React.FC = () => <g><path d="M70 128 Q100 146 130 128 L134 142 Q100 162 66 142Z" fill="#9A2A34" stroke={L} strokeWidth={2.4} /><path d="M118 142 l6 40 l12 -2 l-6 -40" fill="#9A2A34" stroke={L} strokeWidth={2.2} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  leCongAoBong: { than: ({ back }) => (back ? null : <AoBong />) },
  leCongAoDa: { than: ({ back }) => (back ? null : <AoDa />) },
  leCongAoLen: { than: ({ back }) => (back ? null : <AoLen />) },
  leCongAoCanh: { than: ({ back }) => (back ? null : <AoCanh />) }, leCongKhanMo: { dau: ({ back }) => <KhanMo back={back} /> },
  leCongAoXinh: { than: ({ back }) => (back ? null : <AoXinh />) },
  leCongAoChau: { than: ({ back }) => (back ? null : <AoChau />) }, leCongKhanChau: { dau: ({ back }) => <KhanChau back={back} /> },
  leCongKhanVan: { dau: () => <KhanVanMen /> },
  leCongAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, leCongKhanXep: { dau: () => <KhanXep /> },
  leCongMuLuoi: { dau: ({ back }) => <MuLuoi back={back} /> }, leCongKhanLen: { than: ({ back }) => (back ? null : <KhanLen />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-le-cong-den.py) ----------
 * MỪNG 48: gầy, da sạm, tóc ngắn muối tiêu, râu lún phún, áo bông cũ xanh rêu, quần kaki, dép tổ ong, tay cầm cuốn sổ con
 * BÀ ĐƯỢM 55: đẫy đà, tóc uốn nhuộm nâu đen, áo dạ đỏ cổ lông, túi tiền đeo trước bụng · NGHÉ 9: áo len rộng mù tạt sọc đỏ
 * BÀ THOẢNG 76: gầy, lưng còng, áo cánh nâu, khăn vuông đen chít mỏ quạ, chân đất · XINH 38: áo khoác dạ mận, quần đen, tóc buộc;
 *   lúc hầu: áo xanh lá, khăn vành xanh, đai bản to, quạt · BÀ MẾN · cung văn bản áo the khăn xếp · hầu dâng · lái xe · khách k1–k8 */
const D = "#1F181E";
const MUNG: CharacterLook = { hair: "short", hairColor: "#6A6264", skin: DA_MUNG, shirt: "#5E6A44", pants: "#6A5E44", tap: "leCongAoBong", feet: "dep", stubble: "#4A3A34", build: "thin" };
const DUOM: CharacterLook = { hair: "bun", hairColor: "#3A2420", skin: DA_DUOM, shirt: "#B8282E", pants: "#2A2228", tap: "leCongAoDa", feet: "shoe", build: "stout" };
const THOANG: CharacterLook = { hair: "bun", hairColor: "#D2CEC6", skin: DA_THOANG, shirt: "#6A5240", pants: "#2E2A2C", wrinkles: true, gaunt: true, build: "thin", tap: "leCongAoCanh leCongKhanMo", feet: "bare" };
const XINH: CharacterLook = { hair: "bun", hairColor: "#2A1E1C", skin: DA_XINH, shirt: "#7A3248", pants: "#22222A", tap: "leCongAoXinh", feet: "shoe" };
export const TL: Record<string, CharacterLook> = {
  mung: MUNG, mungToi: { ...MUNG, shirt: "#4A5436" },
  duom: DUOM, nghe: { hair: "short", hairColor: D, skin: DA_NGHE, shirt: "#D8A23A", pants: "#3A4A6A", tap: "leCongAoLen", child: true, feet: "dep" },
  thoang: THOANG, xinh: XINH, thoangXua: { ...THOANG, hairColor: "#2A2226", wrinkles: false, gaunt: false, skin: "#C8946C", shirt: "#5A4232" },
  ongTu: { hair: "short", hairColor: "#3A3438", skin: "#C48E66", shirt: "#4A3A2A", pants: "#2E2A28", tap: "leCongKhanXep", feet: "bare", build: "thin" },
  xinhChau: { ...XINH, shirt: XANH, robe: XANH, pants: XANH_D, trim: NHU, tap: "leCongAoChau leCongKhanChau", feet: "bare" },
  xinhTrum: { ...XINH, shirt: XANH, robe: XANH, pants: XANH_D, trim: NHU, tap: "leCongAoChau", feet: "bare" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN, tap: "leCongKhanVan" },
  cv: { hair: "short", hairColor: "#C8C4BE", skin: "#C89A74", shirt: "#2A2430", robe: "#2A2430", pants: "#EFEAE0", wrinkles: true, tap: "leCongAoThe leCongKhanXep" },
  hd1: { hair: "bun", hairColor: "#2A2226", skin: "#E2B890", shirt: "#3E7A52", pants: "#2A2228" }, hd2: { hair: "short", hairColor: D, skin: "#D4A07A", shirt: "#E8E2D2", pants: "#2A2A30" },
  taiXe: { hair: "short", hairColor: D, skin: "#C8946C", shirt: "#4A5A7A", pants: "#3A3632", feet: "dep", tap: "leCongMuLuoi", stubble: "#4A3A34" },
  dbXoi: { hair: "bun", hairColor: "#2A2226", skin: "#DDB088", shirt: "#3A5A7A", pants: "#2A2A34", tap: "leCongKhanLen" },
  k1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#3E5A7A", pants: "#3A3438" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#C88A4A", pants: "#33303A", tap: "leCongKhanLen" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#5A4E6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#4A443C", pants: "#2A2A30", wrinkles: true, collar: "canh" },
  k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#2A6A8A", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#3A3A44", pants: "#33303A" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#8A4A6A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#6A5E3E", pants: "#33303A", wrinkles: true, glasses: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];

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