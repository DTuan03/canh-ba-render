import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Đêm nào con tôi cũng nói chuyện với người đứng góc màn" (nguoi-goc-man, loạt Về đền, 25/12/2026): NGƯỜI, áo mũ.
 * Khung rối Roi chép từ DongTinhNguoi.tsx, thêm TRẺ CON (look.be = tỉ lệ thân, đầu giữ cỡ) và ngồi XẾP BẰNG (xep).
 * DÀN VAI: BI 5 tuổi: tóc ngắn lòa xòa, bộ đồ ngủ dài tay xanh nhạt in ngôi sao · CHỊ MIẾN 31: tóc búi thấp, áo len mỏng hồng đất cài khuy · BÀ NGOẠT 62: tóc búi muối tiêu, áo bà ba tím than hoa nhỏ
 * CẬU 27 (người dẫn): áo phông xám xanh · THANH ĐỒNG giá quan nhà Trần: áo đỏ, khăn đỏ, đai vàng · HAI HẦU DÂNG áo dài xanh chàm · CUNG VĂN áo the · khách k1–k10
 * biLon: Bi lớp bảy, sơ mi trắng khăn quàng đỏ · baGia: bà Ngoạt bảy năm sau, tóc bạc hơn. ANH TOÁN không bao giờ vẽ. */
export const L = "#2B2233";
export const useUid = () => `gocMan-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập, thêm n<số> cho khác nhau) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `gocMan${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `gocMan${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- áo, khăn vẽ đè (hệ tọa độ đầu tâm 100,84; thân x 54–146, y 140–260) ---------- */
export const DO_Q = "#C2261E", DO_D = "#7E1410", KIM = "#F0C444";
/** vân kiên (cổ áo hầu) màu c viền kim k, đai màu d */
const VanKien: React.FC<{ c: string; k: string; d: string; back: boolean; hoa?: React.ReactNode }> = ({ c, k, d, back, hoa }) => <g strokeLinejoin="round">
  <path d="M58 138 Q100 182 142 138 L146 160 Q100 204 54 160Z" fill={c} stroke={L} strokeWidth={2.4} /><path d="M60 147 Q100 188 140 147" stroke={k} strokeWidth={2.8} fill="none" />{[66, 82, 100, 118, 134].map((x, i) => <circle key={x} cx={x} cy={153 + Math.sin((i / 4) * Math.PI) * 19} r={2.4} fill={k} />)}
  {!back && <g><path d="M86 132 L100 154 L114 132" stroke={k} strokeWidth={3} fill="none" />{hoa}</g>}
  <path d="M54 222 Q100 232 146 222 L146 234 Q100 244 54 234Z" fill={d} stroke={L} strokeWidth={2} />{!back && <path d="M108 234 l-4 28 M118 234 l4 26" stroke={d} strokeWidth={5} strokeLinecap="round" />}
</g>;
/** áo giá quan nhà Trần: đỏ, vân kiên đỏ thẫm viền vàng, bổ tử vuông vân mây trước ngực, đai vàng */
const AoQuan: React.FC<{ back: boolean }> = ({ back }) => <VanKien c={DO_D} k={KIM} d={KIM} back={back} hoa={<g><rect x={80} y={176} width={40} height={38} fill={DO_D} stroke={KIM} strokeWidth={3} /><path d="M86 202 q6 -12 14 -4 q6 -12 14 0 M88 188 q12 -8 24 0" stroke={KIM} strokeWidth={2.6} fill="none" /></g>} />;
/** khăn xếp đỏ: vành nếp ngang, thắt lét vàng */
const KhanDo: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M46 76 Q42 24 100 20 Q158 24 154 76 Q100 60 46 76Z" fill={DO_Q} stroke={L} strokeWidth={3} />{[34, 46, 58].map((y, i) => <path key={y} d={`M${49 - i} ${y + 10} Q100 ${y - 8} ${151 + i} ${y + 10}`} stroke={DO_D} strokeWidth={3.2} fill="none" />)}<path d="M48 71 Q100 54 152 71" stroke={KIM} strokeWidth={4} fill="none" />{!back && <path d="M100 26 l8 12 l-8 12 l-8 -12Z" fill={KIM} stroke={L} strokeWidth={2} />}{back && <path d="M58 72 Q100 64 142 72 L140 82 Q100 74 60 82Z" fill={DO_D} stroke={L} strokeWidth={2} />}</g>;
/** khăn vấn nhung đen (Dịu trước lúc trùm khăn, hầu dâng, bà Sa): vòng khăn quấn, đuôi khăn ở gáy */
const KhanVan: React.FC<{ back: boolean; c: string; d: string }> = ({ back, c, d }) => <g strokeLinejoin="round"><path d="M46 78 Q42 30 100 26 Q158 30 154 78 Q100 62 46 78Z" fill={c} stroke={L} strokeWidth={3} /><path d="M50 66 Q100 46 150 66" stroke={d} strokeWidth={2.6} fill="none" />{back && <path d="M60 76 Q100 68 140 76 L136 90 Q100 82 64 90Z" fill={d} stroke={L} strokeWidth={2} />}</g>;
/** áo the đen ông Vịnh: cổ đứng, khuy tết dọc, cổ trong trắng */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#F2EEE2" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#0E0C12" strokeWidth={3} />{[164, 190, 216, 242].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#B8A878" strokeWidth={3.2} strokeLinecap="round" />)}<path d="M60 150 Q100 160 140 150" stroke="#FFF" strokeOpacity={0.07} strokeWidth={8} fill="none" /></g>;
/** đồ ngủ trẻ con: cổ tròn, hàng khuy, in ngôi sao vàng, trăng nhỏ */
const DoNgu: React.FC<{ back: boolean }> = ({ back }) => <g>{[[70, 168], [128, 172], [82, 204], [120, 214], [66, 238], [102, 244], [136, 244]].map(([x, y], i) => i % 3 === 2 ? <path key={i} d={`M${x} ${y - 6} a7 7 0 1 0 5 11 a6 6 0 1 1 -5 -11Z`} fill="#F4E6A0" /> : <path key={i} d={`M${x} ${y - 7} l2 5 5 0 -4 3 2 5 -5 -3 -5 3 2 -5 -4 -3 5 0Z`} fill="#F4D870" />)}{!back && <g><path d="M80 134 Q100 152 120 134" stroke="#4E7898" strokeWidth={5} fill="none" /><path d="M100 146 V260" stroke="#6E98B8" strokeWidth={2.6} />{[166, 192, 218, 244].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#FFF" stroke={L} strokeWidth={1} />)}</g>}{back && <path d="M78 136 Q100 146 122 136" stroke="#4E7898" strokeWidth={5} fill="none" />}</g>;
/** áo len mỏng cài khuy của chị Miến, áo trong trắng ngà */
const AoLen: React.FC<{ back: boolean }> = ({ back }) => back ? <g><path d="M56 246 H144" stroke="#8E4A48" strokeWidth={7} />{vach(6).map((_, i) => <path key={i} d={`M${66 + i * 14} 150 V240`} stroke="#8E4A48" strokeWidth={1.8} opacity={0.4} />)}</g> : <g strokeLinejoin="round"><path d="M80 132 L100 182 L120 132 Q100 142 80 132Z" fill="#F0E6D4" stroke={L} strokeWidth={2.2} /><path d="M100 182 V260" stroke="#8E4A48" strokeWidth={3} />{[196, 218, 240].map((y) => <circle key={y} cx={106} cy={y} r={3.2} fill="#F0E0C8" stroke={L} strokeWidth={1.2} />)}<path d="M53 250 H147" stroke="#8E4A48" strokeWidth={7} />{vach(8).map((_, i) => <path key={i} d={`M${62 + i * 11} ${i > 2 && i < 5 ? 196 : 158} V244`} stroke="#8E4A48" strokeWidth={1.8} opacity={0.4} />)}</g>;
/** áo bà ba tím than hoa nhỏ của bà Ngoạt */
const BaBa: React.FC<{ back: boolean }> = ({ back }) => <g>{[[68, 166], [130, 168], [84, 196], [118, 202], [68, 226], [100, 236], [136, 232]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`} fill="#B8A4CC">{[0, 90, 180, 270].map((q) => <circle key={q} cx={Math.cos(q / 57.3) * 3} cy={Math.sin(q / 57.3) * 3} r={2.1} />)}</g>)}{!back && <g><path d="M84 132 Q100 156 116 132" stroke="#2E2440" strokeWidth={4} fill="none" /><path d="M100 146 V260" stroke="#2E2440" strokeWidth={2.6} />{[168, 194, 220].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#D8D0E0" />)}</g>}</g>;
/** áo phông của cậu: bo cổ, một vệt màu ngang ngực */
const AoPhong: React.FC<{ back: boolean }> = ({ back }) => <g><path d="M80 134 Q100 150 120 134" stroke="#3A5058" strokeWidth={5} fill="none" /><path d="M55 176 H145 M55 188 H145" stroke={back ? "#4A626A" : "#D8DED6"} strokeWidth={5} opacity={0.7} /></g>;
/** áo blouse bác sĩ */
const Blouse: React.FC = () => <g strokeLinejoin="round"><path d="M80 132 L100 176 L120 132 L128 138 L108 184 V262 H92 V184 L72 138Z" fill="#E4E8EC" stroke={L} strokeWidth={2.2} /><path d="M86 136 L100 168 L114 136Z" fill="#7AA8C0" stroke={L} strokeWidth={2} /><rect x={112} y={196} width={24} height={20} fill="none" stroke="#B0B8C0" strokeWidth={2.4} /><path d="M78 138 Q74 190 90 204 M122 138 Q126 180 116 196" stroke="#3A3E46" strokeWidth={3.4} fill="none" /><circle cx={91} cy={207} r={6} fill="#A8B0B8" stroke={L} strokeWidth={2} /></g>;
/** sơ mi học sinh, khăn quàng đỏ */
const HocSinh: React.FC = () => <g strokeLinejoin="round"><path d="M84 130 L100 148 L116 130 L122 138 L100 158 L78 138Z" fill="#E8E8E4" stroke={L} strokeWidth={2.2} /><path d="M100 158 V262" stroke="#C8C8C4" strokeWidth={2.4} /><path d="M76 138 Q100 162 124 138 L128 148 Q100 176 72 148Z" fill="#D82A20" stroke={L} strokeWidth={2.2} /><path d="M96 160 L84 206 L100 192 L112 210 L104 160Z" fill="#D82A20" stroke={L} strokeWidth={2.2} /></g>;
/** áo dài hầu dâng xanh chàm, đai */
const AoHau: React.FC<{ back: boolean }> = ({ back }) => <g>{!back && <path d="M84 130 L100 160 L116 130" stroke="#E8E4D8" strokeWidth={5} fill="none" />}<path d="M54 210 H146 V222 H54Z" fill="#1E3050" stroke={L} strokeWidth={2} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  gocManAoQuan: { than: ({ back }) => <AoQuan back={back} /> }, gocManKhanDo: { dau: ({ back }) => <KhanDo back={back} /> },
  gocManDoNgu: { than: ({ back }) => <DoNgu back={back} /> }, gocManAoLen: { than: ({ back }) => <AoLen back={back} /> }, gocManBaBa: { than: ({ back }) => <BaBa back={back} /> },
  gocManAoPhong: { than: ({ back }) => <AoPhong back={back} /> }, gocManBlouse: { than: ({ back }) => (back ? null : <Blouse />) }, gocManHocSinh: { than: ({ back }) => (back ? null : <HocSinh />) },
  gocManAoHau: { than: ({ back }) => <AoHau back={back} /> }, gocManKhanVan: { dau: ({ back }) => <KhanVan back={back} c="#22304E" d="#4A6088" /> },
  gocManAoThe: { than: ({ back }) => (back ? null : <AoThe />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-nguoi-goc-man.py) ---------- */
const D = "#1E1614";
export type Look = CharacterLook & { be?: number };
export const DA_BI = "#F2D2B6", DA_MIEN = "#E8C2A0", DA_NGOAT = "#D8AC88", DA_CAU = "#CFA07A", DA_QUAN = "#DDB08A", NGU = "#9CC4DC", LEN = "#B8706A", BABA = "#4E4066", PHONG = "#5E7A84";
const HD: Look = { hair: "bun", hairColor: D, skin: "#EFC8A8", shirt: "#3A5684", robe: "#3A5684", pants: "#F1ECE0", trim: "#E8E4D8", tap: "gocManAoHau gocManKhanVan", feet: "bare" };
const MIEN: Look = { hair: "bun", hairColor: "#241A18", skin: DA_MIEN, shirt: LEN, pants: "#3A3644", build: "thin", tap: "gocManAoLen", feet: "dep" };
const NGOAT: Look = { hair: "greyBun", hairColor: "#8E8882", skin: DA_NGOAT, shirt: BABA, pants: "#26222C", wrinkles: true, tap: "gocManBaBa", feet: "dep" };
const K_ = (k: Partial<Look>): Look => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A7A9A", pants: "#3B3540", feet: "bare", ...k });
export const TL: Record<string, Look> = {
  bi: { hair: "messy", hairColor: "#2A1E1A", skin: DA_BI, shirt: NGU, pants: NGU, feet: "bare", tap: "gocManDoNgu", be: 0.62 },
  biAo: { hair: "messy", hairColor: "#2A1E1A", skin: DA_BI, shirt: "#E8B848", pants: "#4A5A78", feet: "dep", be: 0.62 },
  biLon: { hair: "short", hairColor: "#2A1E1A", skin: "#E8C2A0", shirt: "#F6F6F2", pants: "#2A3450", feet: "bare", tap: "gocManHocSinh", be: 0.86 },
  mien: MIEN, mienGia: { ...MIEN, shirt: "#7E8A5E", tap: undefined, collar: "canh" }, ngoat: NGOAT, baGia: { ...NGOAT, hairColor: "#CFCAC4", skin: "#D0A27E", shirt: "#6A5A78" },
  cau: { hair: "short", hairColor: D, skin: DA_CAU, shirt: PHONG, pants: "#3A3A42", tap: "gocManAoPhong", feet: "dep" }, cauGia: { hair: "short", hairColor: D, skin: DA_CAU, shirt: "#8A6A4A", pants: "#3A3A42", collar: "canh", stubble: "#4A4040", feet: "bare" },
  quan: { hair: "short", hairColor: "#2E2624", skin: DA_QUAN, shirt: DO_Q, robe: DO_Q, pants: "#F1ECE0", trim: KIM, tap: "gocManAoQuan gocManKhanDo", feet: "bare" },
  bacSi: { hair: "short", hairColor: "#4A4442", skin: "#E0B692", shirt: "#F4F6F8", pants: "#4A5260", glasses: true, tap: "gocManBlouse", feet: "shoe" },
  hd1: HD, hd2: { ...HD, hairColor: "#3A2E2A", skin: "#E2B898" },
  cv: { hair: "short", hairColor: "#8A8480", skin: "#C99670", shirt: "#1E1A22", robe: "#1E1A22", pants: "#F1ECE0", wrinkles: true, headwear: "khanDong", hatColor: "#1E1A24", tap: "gocManAoThe", feet: "bare" },
  k1: K_({ hair: "bun", shirt: "#9A4E6A", skin: "#E8C09C" }), k2: K_({ hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", wrinkles: true }),
  k3: K_({ hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", wrinkles: true }), k4: K_({ shirt: "#B87A3A" }),
  k5: K_({ hair: "long", shirt: "#5A86A8", skin: "#EFCBAC" }), k6: K_({ hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#C8963E" }),
  k7: K_({ hair: "messy", shirt: "#3A3A42", skin: "#C48E64" }), k8: K_({ hair: "long", hairColor: "#3A2A22", shirt: "#C85A5A", skin: "#E6BC98" }),
  k9: K_({ hair: "greyBun", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#4A6A6A", wrinkles: true }), k10: K_({ hair: "bun", shirt: "#E0A050", skin: "#E8C4A0" }),
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8", "k9", "k10"];
/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number; to?: number }> = ({ vai, tay, gap, look, dai, to = 1 }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25 * to} /><path d={q} stroke={look.shirt} strokeWidth={25 * to - 6} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g}) scale(${to})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; /** ngồi xếp bằng */ xep?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; run?: number };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái · run = vai run (biên độ px) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, xep, them, khongT, khongP, mieng, flip, chiTay, lung, tham, run = 0 }) => {
  const f = useCurrentFrame(), look: Look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const rr = run ? Math.sin(f / 1.7) * run * (0.6 + 0.4 * Math.sin(f / 9)) : 0;
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi || xep ? 96 : 0, kb = look.be ?? 1, by = (v: number) => 384 - (384 - v) * kb, bx = (v: number) => 100 + (v - 100) * (0.35 + 0.65 * kb), hd = by(136 + dy) - 136 + (kb < 0.8 ? 14 : 0), to = 0.4 + 0.6 * kb, dA = dai * (0.2 + 0.8 * kb), T = khongT ? null : <Canh vai={[bx(62), by(148 + dy) + rr]} tay={t ? vao(t) : [bx(49), by(253 + dy)]} gap={gt} look={look} to={to} dai={dA} />, Ph = khongP ? null : <Canh vai={[bx(138), by(148 + dy) - rr]} tay={p ? vao(p) : [bx(151), by(253 + dy)]} gap={gp} look={look} to={to} dai={dA} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={(quy || ngoi || xep ? 70 : 54) * kb} ry={8} fill="#000" opacity={0.2} /><g transform={`translate(0 ${hd + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g>{tSau && T}{pSau && Ph}
      {!lung && look.hair === "long" && <g transform={`translate(0 ${hd + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
      <g transform={`translate(${100 - 100 * (0.35 + 0.65 * kb)} ${384 - 384 * kb}) scale(${0.35 + 0.65 * kb} ${kb}) translate(0 ${dy}) rotate(${rr * 0.4} 100 260)`}>
        {xep ? <g><path d="M56 244 Q20 262 26 282 Q60 298 100 284 Q140 298 174 282 Q180 262 144 244Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M100 284 Q70 276 60 262 M100 284 Q130 276 140 262" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" /></g> : ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={!!lung} /> : null))}
      </g>
      <g transform={`translate(0 ${hd + cui}) rotate(${dau + rr * 0.3} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} />{kb < 0.8 ? <g><path d="M84 104 L83 140 H117 L116 104Z" fill={da} /><path d="M84 112 L83 140 M116 112 L117 140" stroke={L} strokeWidth={3} fill="none" /></g> : <g><path d="M76 104 L74 156 H126 L124 104Z" fill={da} /><path d="M76 112 L74 156 M124 112 L126 156" stroke={L} strokeWidth={3} fill="none" /></g>}<path d="M84 136 Q100 142 116 136" stroke="#000" strokeOpacity={0.12} strokeWidth={2.4} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 108 136 114 Q118 110 100 116 Q82 110 64 114 Q48 108 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[78, 40, 70, 86], [122, 40, 130, 86]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 3 : -3)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.14 : 0.2} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <ellipse cx={100} cy={92} rx={22} ry={16} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /> : null}{look.headwear && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{(look.gaunt || tham) && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {tham && <g fill="#6A4A5A" opacity={0.28}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 && kb < 0.8 ? <ellipse cx={100} cy={108} rx={7.5 - open * 1.5} ry={2.5 + open * 6.5} fill="#5A2028" stroke={L} strokeWidth={2.6} /> : open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
