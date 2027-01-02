import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Thầy chọn ngày khai trương, quán phở mẹ tôi đóng cửa ba tháng chờ ngày đẹp" (cho-ngay-khai-truong, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở KhaiTruongChung.tsx; bối cảnh ở KhaiTruongDuong/Quan/Dien/Doi/Can.tsx. Khung rối Roi chép từ NhaMaNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc). */
export const L = "#2B2233";
export const useUid = () => `khaiTruong-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `khaiTruong${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `khaiTruong${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DA_GUNG = "#ECC4A0", DA_SAN = "#D4A27C", DA_PHUOC = "#D0A07A", DA_NHOT = "#E6BA96";
/** tím giá Chầu Bảy: áo, khăn (DINH-HUONG-KENH mục 4: áo tím hoặc xanh, chọn tím) */
export const TIM = "#6E3E92", TIM_D = "#4A2466", TIM_S = "#A878C8", KIM = "#E8C85A";

/* ---------- áo, khăn, tóc vẽ đè ---------- */
/** tạp dề vải (yếm): dây quàng cổ, túi giữa. c = màu vải */
const TapDe: React.FC<{ c: string; d: string }> = ({ c, d }) => <g strokeLinejoin="round"><path d="M84 134 Q78 150 76 170 M116 134 Q122 150 124 170" stroke={d} strokeWidth={4} fill="none" /><path d="M74 168 H126 L132 214 Q140 216 148 222 L150 262 H50 L52 222 Q60 216 68 214Z" fill={c} stroke={L} strokeWidth={2.6} /><rect x={84} y={222} width={32} height={22} rx={3} fill="none" stroke={d} strokeWidth={2.4} /><path d="M52 214 Q30 220 26 236 M148 214 Q170 220 174 236" stroke={d} strokeWidth={3.4} fill="none" /></g>;
/** áo cánh vải hoa nhỏ của bà Sắn (cổ tròn, khuy vải) */
const AoCanh: React.FC = () => <g>{Array.from({ length: 24 }).map((_, i) => <g key={i} transform={`translate(${60 + ((i * 37) % 82)} ${146 + ((i * 53) % 110)})`}><circle r={3.2} fill="#F4F0E2" opacity={0.85} /><circle r={1.3} fill="#C86A6A" /></g>)}<path d="M88 132 Q100 142 112 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />{[150, 170].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#F4F0E2" stroke={L} strokeWidth={1} />)}</g>;
/** áo the nâu của thầy Phước: cổ đứng, hàng khuy tết chéo bên phải, vạt chéo */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V140 Q100 146 84 140Z" fill="#4A3220" stroke={L} strokeWidth={2.4} /><path d="M100 142 Q118 170 128 200 V262" stroke="#3A2414" strokeWidth={3} fill="none" />{[154, 176, 198].map((y, i) => <path key={y} d={`M${106 + i * 7} ${y} h12`} stroke="#E8D2A0" strokeWidth={3.4} strokeLinecap="round" />)}<path d="M60 150 Q100 160 140 150" stroke="#000" strokeOpacity={0.1} strokeWidth={8} fill="none" /></g>;
/** ria mép đen dày, hơi rủ hai đầu (thầy Phước) */
const Ria: React.FC<{ back: boolean }> = ({ back }) => back ? null : <path d="M84 106 Q92 100 100 104 Q108 100 116 106 Q118 112 112 112 Q106 108 100 110 Q94 108 88 112 Q82 112 84 106Z" fill="#2A2224" stroke={L} strokeWidth={1.6} strokeLinejoin="round" />;
/** áo giá Chầu Bảy: áo tím, vân kiên tím sẫm viền kim tuyến trên vai, hoa thêu bạc, đai tím thả */
const AoTim: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M58 138 Q100 180 142 138 L146 158 Q100 200 54 158Z" fill={TIM_D} stroke={L} strokeWidth={2.4} /><path d="M60 146 Q100 186 140 146" stroke={KIM} strokeWidth={2.8} fill="none" />{[66, 82, 100, 118, 134].map((x, i) => <circle key={x} cx={x} cy={152 + Math.sin((i / 4) * Math.PI) * 18} r={2.4} fill={KIM} />)}
  {!back && <path d="M86 132 L100 154 L114 132" stroke={KIM} strokeWidth={3} fill="none" />}
  {[[72, 204], [128, 204], [86, 240], [114, 240]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-5} rx={3} ry={5.4} fill="#E6DCF0" transform={`rotate(${a})`} />)}<circle r={2.2} fill={KIM} /></g>)}
  <path d="M54 220 Q100 230 146 220 L146 230 Q100 240 54 230Z" fill={TIM_S} stroke={L} strokeWidth={2} />{!back && <path d="M110 230 l-4 32 M120 230 l4 30" stroke={TIM_S} strokeWidth={5} strokeLinecap="round" />}
</g>;
/** khăn vấn tím giá Chầu: nhiều vòng, dải kim tuyến, tua ngắn hai bên */
const KhanTim: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M44 72 Q40 22 100 18 Q160 22 156 72 Q100 50 44 72Z" fill={TIM} stroke={L} strokeWidth={3} /><path d="M48 58 Q100 34 152 58 M46 44 Q100 22 154 44" stroke={TIM_D} strokeWidth={4} fill="none" /><path d="M47 51 Q100 28 153 51" stroke={KIM} strokeWidth={2.4} fill="none" />
  {[46, 154].map((c) => <path key={c} d={`M${c} 70 q${c < 100 ? -6 : 6} 14 ${c < 100 ? -2 : 2} 30`} stroke={KIM} strokeWidth={3} fill="none" />)}
  {!back && <circle cx={100} cy={36} r={6} fill={KIM} stroke={L} strokeWidth={1.4} />}
</g>;
/** áo khoác gió xanh than của Gừng: khóa kéo, mũ trùm gập sau cổ, viền tay */
const AoKhoac: React.FC = () => <g><path d="M78 128 Q100 120 122 128 L118 146 Q100 140 82 146Z" fill="#26304A" stroke={L} strokeWidth={2.2} /><path d="M100 146 V262" stroke="#C8CCD8" strokeWidth={2.6} /><path d="M100 150 l-4 6" stroke="#C8CCD8" strokeWidth={2} /><path d="M64 222 Q76 226 88 222 M112 222 Q124 226 136 222" stroke="#1E2640" strokeWidth={3} fill="none" /><path d="M58 250 H142" stroke="#1E2640" strokeWidth={5} /></g>;
/** áo len cổ lọ hồng cánh sen của chị Nhót, vặn thừng dọc */
const AoLen: React.FC = () => <g><path d="M84 124 H116 V140 Q100 146 84 140Z" fill="#C85A7A" stroke={L} strokeWidth={2.2} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${64 + i * 14} 150 q4 26 0 52 q-4 26 0 52`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} fill="none" />)}</g>;
/** tóc uốn xoăn ngắn bồng (chị Nhót), có lọn */
const TocUon: React.FC<{ back: boolean }> = ({ back }) => { const c = "#2E2224", lon = back ? [[54, 60], [70, 40], [92, 30], [116, 32], [136, 44], [148, 64], [60, 88], [140, 88], [80, 64], [104, 56], [124, 66], [96, 88], [72, 104], [128, 104]] : [[52, 62], [64, 42], [84, 30], [108, 28], [130, 36], [146, 54], [150, 78], [48, 82], [70, 56], [118, 50]]; return <g>{lon.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={back ? 17 : 15} fill={c} stroke={L} strokeWidth={2.4} />)}{lon.map(([x, y], i) => <path key={`l${i}`} d={`M${x - 7} ${y} q7 -8 14 0`} stroke="#5A4448" strokeWidth={2} fill="none" />)}</g>; };
/** áo đồng phục công nhân xanh nhạt: cổ bẻ, túi ngực có miếng đáp xanh sẫm (không chữ) */
const AoCN: React.FC = () => <g><path d="M84 130 L100 148 L116 130 L112 144 L100 152 L88 144Z" fill="#6A9AC0" stroke={L} strokeWidth={2} /><rect x={110} y={162} width={22} height={16} fill="#2E5A86" stroke={L} strokeWidth={1.4} /><path d="M100 150 V262" stroke="#5A88B0" strokeWidth={2.4} /></g>;
/** áo the đen cung văn: khuy tết */
const AoDen: React.FC = () => <g><path d="M100 140 V262" stroke="#14121A" strokeWidth={3} />{[160, 186, 212].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8B890" strokeWidth={3} strokeLinecap="round" />)}</g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  khaiTruongTapDe: { than: ({ back }) => (back ? null : <TapDe c="#A8483A" d="#6A2A20" />) }, khaiTruongTapDeXanh: { than: ({ back }) => (back ? null : <TapDe c="#3A8A7A" d="#1E5A4E" />) },
  khaiTruongAoCanh: { than: ({ back }) => (back ? null : <AoCanh />) }, khaiTruongAoThe: { than: ({ back }) => (back ? null : <AoThe />) },
  khaiTruongRia: { dau: ({ back }) => <Ria back={back} /> }, khaiTruongAoTim: { than: ({ back }) => <AoTim back={back} /> }, khaiTruongKhanTim: { dau: ({ back }) => <KhanTim back={back} /> },
  khaiTruongAoKhoac: { than: ({ back }) => (back ? null : <AoKhoac />) }, khaiTruongAoLen: { than: ({ back }) => (back ? null : <AoLen />) },
  khaiTruongTocUon: { dau: ({ back }) => <TocUon back={back} /> }, khaiTruongAoCN: { than: ({ back }) => (back ? null : <AoCN />) }, khaiTruongAoDen: { than: ({ back }) => (back ? null : <AoDen />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-cho-ngay-khai-truong.py) ----------
 * GỪNG 27 (người kể): tóc dài đen, áo khoác gió xanh than, quần bò · BÀ SẮN 52: tóc búi muối tiêu, áo cánh xanh nhạt hoa nhỏ, tạp dề nâu đỏ
 * THẦY PHƯỚC 56: béo, tóc ngắn muối tiêu, ria mép đen, áo the nâu; giá Chầu Bảy: áo tím vân kiên kim tuyến, khăn vấn tím
 * CHỊ NHÓT 48 (vợ thầy): tóc uốn xoăn ngắn, áo len cổ lọ hồng; ở quán em gái đeo tạp dề xanh; hầu dâng: áo dài xanh ngọc
 * ÔNG CUNG VĂN già: tóc bạc, áo the đen, khăn đóng · công nhân cn1–cn6 áo xanh nhạt · con nhang k1–k6 · bà cụ hỏi thầy */
const D = "#1F181E";
const GUNG: CharacterLook = { hair: "long", hairColor: "#2A1E1C", skin: DA_GUNG, shirt: "#2E3A56", pants: "#3E5276", tap: "khaiTruongAoKhoac", feet: "dep" };
const SAN: CharacterLook = { hair: "bun", hairColor: "#5A5054", skin: DA_SAN, shirt: "#86A8BE", pants: "#2E2A30", wrinkles: true, collar: "canh", tap: "khaiTruongAoCanh khaiTruongTapDe", feet: "dep" };
const PHUOC: CharacterLook = { hair: "short", hairColor: "#4A4446", skin: DA_PHUOC, shirt: "#6E4C30", robe: "#6E4C30", pants: "#2A2420", wrinkles: true, build: "stout", tap: "khaiTruongAoThe khaiTruongRia", feet: "shoe" };
const NHOT: CharacterLook = { hair: "short", hairColor: "#2E2224", skin: DA_NHOT, shirt: "#D86A8A", pants: "#3A3440", build: "stout", tap: "khaiTruongTocUon khaiTruongAoLen", feet: "dep" };
const CN = (shirt: string, k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D2A07A", shirt, pants: "#2E3446", tap: "khaiTruongAoCN", feet: "dep", ...k });
export const TL: Record<string, CharacterLook> = {
  gung: GUNG, san: SAN, sanAo: { ...SAN, tap: "khaiTruongAoCanh" }, phuoc: PHUOC,
  phuocLot: { ...PHUOC, shirt: "#EDE4D0", robe: "#EDE4D0", pants: "#EDE4D0", tap: "khaiTruongRia", feet: "bare" },
  phuocTim: { ...PHUOC, shirt: TIM, robe: TIM, pants: TIM, trim: KIM, tap: "khaiTruongAoTim khaiTruongKhanTim khaiTruongRia", feet: "bare" },
  nhot: NHOT, nhotTapDe: { ...NHOT, tap: "khaiTruongTocUon khaiTruongAoLen khaiTruongTapDeXanh" },
  nhotHau: { ...NHOT, shirt: "#2E8A86", robe: "#2E8A86", pants: "#F1ECE0", trim: "#E8D28A", tap: "khaiTruongTocUon" },
  cv: { hair: "short", hairColor: "#CFCBC6", skin: "#D2A078", shirt: "#2A2832", robe: "#2A2832", pants: "#F1ECE0", wrinkles: true, headwear: "khanDong", hatColor: "#1E1A24", tap: "khaiTruongAoDen" },
  cuBa: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#6A4A3A", pants: "#3A3438", wrinkles: true, build: "thin" },
  cn1: CN("#8AB8D8", {}), cn2: CN("#8AB8D8", { hair: "long", hairColor: "#2A1E1C", skin: "#EFC8A6" }), cn3: CN("#9CC4E0", { hair: "messy", skin: "#C48E64" }),
  cn4: CN("#8AB8D8", { hair: "bun", hairColor: "#2A1E1C", skin: "#E6BC98" }), cn5: CN("#9CC4E0", { build: "stout", skin: "#C89068" }), cn6: CN("#8AB8D8", { hair: "short", hairColor: "#3A2A22", skin: "#DCAE88", build: "thin" }),
  k1: { hair: "bun", hairColor: D, shirt: "#9A4E6A", pants: "#2F2A33", skin: "#E8C09C" }, k2: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", pants: "#3B3540", wrinkles: true },
  k3: { hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", pants: "#2F2A33", wrinkles: true }, k4: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#B87A3A", pants: "#3B3540" },
  k5: { hair: "long", hairColor: D, shirt: "#5A86A8", pants: "#3B3540", skin: "#EFCBAC" }, k6: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#C8963E", pants: "#3B3540" },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6"];
export const CNH = ["cn1", "cn2", "cn3", "cn4", "cn5", "cn6"];
/** khăn phủ diện đỏ trùm kín đầu, rủ tới vai: vẽ ĐÈ lên đầu Roi (x, y = điểm vẽ Roi; quy: đang quỳ) */
export const KhanPhu: React.FC<{ x: number; y: number; s: number; quy?: boolean }> = ({ x, y, s, quy }) => { const f = useCurrentFrame(), cy = y + ((quy ? 76 : 0) + 84 - 384) * s; return <g transform={`translate(${x} ${cy}) scale(${s})`} strokeLinejoin="round"><path d={`M-62 -10 Q-60 -64 0 -66 Q60 -64 62 -10 Q70 50 ${84 + Math.sin(f / 30) * 2} 100 Q0 116 ${-84 - Math.sin(f / 30) * 2} 100 Q-70 50 -62 -10Z`} fill="#C8241E" stroke={L} strokeWidth={3} /><path d="M-40 -40 Q0 -56 40 -40 M-56 30 Q0 50 56 30" stroke="#8A1612" strokeWidth={3} fill="none" /><path d="M-80 96 Q0 110 80 96" stroke="#E8C24A" strokeWidth={4} fill="none" />{[-60, -30, 0, 30, 60].map((c) => <path key={c} d={`M${c} 104 v12`} stroke="#E8C24A" strokeWidth={3} />)}</g>; };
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
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
