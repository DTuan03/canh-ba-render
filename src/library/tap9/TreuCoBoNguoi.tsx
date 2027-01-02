import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Trêu Cô Bơ một câu" (treu-co-bo, thư thật, 26/12/2026): NGƯỜI, áo khăn, khung rối Roi (chép khung của NoiChaoNguoi.tsx).
 * Đồ vật ở TreuCoBoChung.tsx; bối cảnh ở TreuCoBoSong/Nha/Dien/Den/Can.tsx.
 * DÀN VAI: ÔNG LƯU 68 (lái đò, hay đùa): da nâu nắng, tóc muối tiêu cắt ngắn, áo cánh nâu gụ, dây lưng vải lam · luuBung: bụng trướng · luuOm: má hóp, áo ngà rộng · luuGia 92: tóc trắng, áo trắng là phẳng
 * BÀ THỈNH 64: tóc hoa râm búi, áo cánh chàm, khăn vuông tím than choàng cổ · thinhGia 88: tóc trắng · CÔ DIỆM 37 (thanh đồng, giá Cô Bơ): áo trắng sóng bạc, khăn vành dây trắng
 * BÀ VỌNG (giữ điện): khăn nhung đen, áo cánh gạch non, yếm nâu · ANH CON TRAI: áo xanh công nhân · HẦU DÂNG áo the thâm · khách k1–k8 */
export const L = "#2B2233";
export const useUid = () => `treuCoBo-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng, mốc theo giọng ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const soCanh = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `treuCoBo${bg}` && c.variant === variant);
/** mốc các cụm phụ đề của cảnh dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = soCanh(bg, variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(), c = useCum(bg, variant); if (!/\bnoi\b/.test(variant ?? "")) return 0; return c.some((k) => f >= k.from && f < k.to - 3) ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** khung bắt đầu cụm thứ i (âm: đếm từ cuối), mặc định d khi chưa có giọng */
export const useMoc = (bg: string, variant: string | undefined, i: number, d: number) => { const c = useCum(bg, variant), k = c[i < 0 ? c.length + i : i]; return k ? k.from : d; };
/** khung kết thúc lời (chưa có giọng: d) */
export const useHet = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].to : d; };
/** miệng nói mà vẫn nghiêm, buồn */
const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M89 ${110 + o} Q100 ${106 - o * 12} 111 ${110 + o} Q100 ${110 + o * 7} 89 ${110 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
/** miệng nói mà cười (ông Lưu đùa) */
const MiengHien: React.FC<{ o: number }> = ({ o }) => <path d={`M89 104 Q100 ${108 + o * 14} 111 104 Q100 ${107 + o * 2} 89 104Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />;

/* ---------- màu ---------- */
export const DA_LUU = "#C48F66", DA_THINH = "#DDB08A", DA_VONG = "#E0B892", NAU = "#7C5238", CHAM = "#3C5A7C", BAC = "#CFE4F2", BAC_D = "#8FB4CC";

/* ---------- áo, khăn vẽ đè (đầu tâm 100,84; thân x 54–146, y 140–260) ---------- */
/** áo cánh cài khuy giữa, hai túi dưới */
const AoCanh: React.FC<{ back: boolean; d: string; tui?: boolean }> = ({ back, d, tui = true }) => (back ? <path d="M60 160 Q100 172 140 160 M100 168 V260" stroke={d} strokeWidth={2.4} fill="none" /> : <g fill="none" stroke={d}><path d="M84 131 L100 152 L116 131" strokeWidth={4} /><path d="M100 152 V262" strokeWidth={2.6} />{[170, 194, 218].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#E8DCC0" strokeWidth={1.4} />)}{tui && [62, 110].map((x) => <rect key={x} x={x} y={214} width={28} height={30} rx={3} strokeWidth={2.4} />)}</g>);
const DayLung: React.FC<{ long?: boolean }> = ({ long }) => <g strokeLinejoin="round"><path d={long ? "M52 248 Q100 268 148 248 L148 258 Q100 280 52 258Z" : "M53 238 Q100 246 147 238 V250 Q100 258 53 250Z"} fill="#4F7F9A" stroke={L} strokeWidth={2.4} /><path d={long ? "M84 266 q-10 20 -4 44 M92 268 q2 22 10 40" : "M84 250 q-4 12 -2 24 M92 252 q2 12 6 22"} stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" /><path d={long ? "M84 266 q-10 20 -4 44 M92 268 q2 22 10 40" : "M84 250 q-4 12 -2 24 M92 252 q2 12 6 22"} stroke="#4F7F9A" strokeWidth={5.5} fill="none" strokeLinecap="round" /></g>;
const Bung: React.FC<{ back: boolean; c: string; d: string }> = ({ back, c, d }) => (back ? null : <g strokeLinejoin="round"><path d="M50 196 Q38 262 100 272 Q162 262 150 196 Q100 168 50 196Z" fill={c} stroke={L} strokeWidth={2.8} /><path d="M100 184 V270" stroke={d} strokeWidth={2.4} fill="none" />{[200, 226, 250].map((y) => <g key={y}><circle cx={100} cy={y} r={3.2} fill="#E8DCC0" stroke={d} strokeWidth={1.4} /><path d={`M88 ${y} q-12 -3 -20 2 M112 ${y} q12 -3 20 2`} stroke={d} strokeWidth={2.2} fill="none" /></g>)}</g>);
const KhanCo: React.FC<{ back: boolean; c: string; d: string }> = ({ back, c, d }) => <g strokeLinejoin="round"><path d="M70 130 Q100 148 130 130 L136 146 Q100 168 64 146Z" fill={c} stroke={L} strokeWidth={2.6} />{!back && <path d="M94 154 L80 202 L98 198 L104 156Z M104 156 L112 196 L126 188 L112 150Z" fill={c} stroke={L} strokeWidth={2.4} />}<path d="M72 138 Q100 156 128 138" stroke={d} strokeWidth={2.4} fill="none" /></g>;
/** áo giá Cô Bơ: trắng, sóng bạc, dải lụa lam nhạt, kiềng bạc */
const AoCo: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round" fill="none">{!back && <g><path d="M78 134 Q100 176 122 134" stroke={L} strokeWidth={7} /><path d="M78 134 Q100 176 122 134" stroke="#E4EEF4" strokeWidth={4} /><path d="M100 140 Q126 152 130 190 V258" stroke={BAC_D} strokeWidth={2.6} />{[[108, 144], [122, 158], [129, 182]].map(([x, y]) => <circle key={y} cx={x} cy={y} r={3} fill="#F4FAFD" stroke={L} strokeWidth={1.4} />)}</g>}<path d="M54 222 Q100 232 146 222 V238 Q100 248 54 238Z" fill={BAC} stroke={L} strokeWidth={2.2} />{!back && <path d="M86 240 q-6 40 -2 80 M96 242 q2 34 6 66" stroke={BAC} strokeWidth={9} strokeLinecap="round" />}{[62, 84, 106, 128].map((x) => <path key={x} d={`M${x} 262 q6 -12 13 -2 q4 7 -3 6`} stroke={BAC_D} strokeWidth={2.4} />)}{[46, 68, 90, 112, 134].map((x) => <path key={x} d={`M${x} 350 q7 -14 15 -2 q4 7 -4 7`} stroke={BAC_D} strokeWidth={2.6} />)}</g>;
/** khăn vành dây trắng nhiều vòng, trâm bạc */
const KhanVanhTrang: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M34 74 Q30 12 100 8 Q170 12 166 74 Q150 48 100 46 Q50 48 34 74Z" fill="#F8FCFE" stroke={L} strokeWidth={3.2} />{[18, 27, 36].map((y, i) => <path key={y} d={`M${38 + i * 3} ${62 - i} Q${46 + i * 3} ${y} 100 ${y - 2} Q${154 - i * 3} ${y} ${162 - i * 3} ${62 - i}`} stroke="#A9C3D4" strokeWidth={2.6} fill="none" />)}{!back && <g>{[66, 82, 100, 118, 134].map((x, i) => <circle key={x} cx={x} cy={[47, 42, 40, 42, 47][i]} r={i === 2 ? 6.5 : 4} fill={i === 2 ? "#8FD0F0" : "#E4EEF4"} stroke={L} strokeWidth={1.8} />)}{[-1, 1].map((k) => <path key={k} d={`M${100 + k * 58} 72 v26`} stroke="#DDE9F0" strokeWidth={3} strokeDasharray="4 3" />)}</g>}</g>;
const KhanVan: React.FC<{ back: boolean; c: string; d: string }> = ({ back, c, d }) => <g strokeLinejoin="round"><path d="M46 78 Q42 30 100 26 Q158 30 154 78 Q100 58 46 78Z" fill={c} stroke={L} strokeWidth={3} /><path d="M50 66 Q100 44 150 66" stroke={d} strokeWidth={2.6} fill="none" />{back && <path d="M60 76 Q100 68 140 76 L136 90 Q100 82 64 90Z" fill={d} stroke={L} strokeWidth={2} />}</g>;
const AoBlu: React.FC<{ back: boolean }> = ({ back }) => (back ? null : <g><path d="M82 130 L100 172 L118 130" fill="#7FB0C8" stroke={L} strokeWidth={2.4} /><path d="M100 172 V262" stroke="#A8B4BA" strokeWidth={2.4} /><path d="M80 136 Q76 176 96 184 M120 136 Q124 168 116 190" stroke="#3A4650" strokeWidth={4} fill="none" /><circle cx={116} cy={194} r={6} fill="#B8C4CA" stroke={L} strokeWidth={2} /></g>);
export const LOP: Record<string, DoTap> = {
  treuCoBoAoNau: { than: ({ back }) => <g><AoCanh back={back} d="#53331F" /><DayLung /></g> },
  treuCoBoAoBung: { than: ({ back }) => <g><Bung back={back} c={NAU} d="#53331F" /><DayLung long /></g> },
  treuCoBoAoNga: { than: ({ back }) => <AoCanh back={back} d="#A8987A" /> }, treuCoBoAoNgaBung: { than: ({ back }) => <Bung back={back} c="#E2D6BC" d="#A8987A" /> },
  treuCoBoAoTrang: { than: ({ back }) => <AoCanh back={back} d="#A9B6C0" /> }, treuCoBoAoCham: { than: ({ back }) => <AoCanh back={back} d="#24384E" tui={false} /> },
  treuCoBoKhanCo: { than: ({ back }) => <KhanCo back={back} c="#6E4A6E" d="#4A2E4C" /> }, treuCoBoAoVong: { than: ({ back }) => <AoCanh back={back} d="#7E3E2E" tui={false} /> },
  treuCoBoKhanDen: { dau: ({ back }) => <KhanVan back={back} c="#2A2230" d="#574A60" /> }, treuCoBoKhanThe: { dau: ({ back }) => <KhanVan back={back} c="#22283A" d="#46526E" /> },
  treuCoBoAoCo: { than: ({ back }) => <AoCo back={back} /> }, treuCoBoKhanCo2: { dau: ({ back }) => <KhanVanhTrang back={back} /> }, treuCoBoAoBlu: { than: ({ back }) => <AoBlu back={back} /> },
  treuCoBoAoTrai: { than: ({ back }) => <AoCanh back={back} d="#2E4A44" /> },
};

/* ---------- DÀN VAI (giọng ở scripts/build-noi-chao-voi.py) ---------- */
const D = "#1E1614";
const K_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A7A9A", pants: "#3B3540", feet: "bare", ...k });
const LUU: CharacterLook = { hair: "short", hairColor: "#8C8684", skin: DA_LUU, shirt: NAU, pants: "#33303C", wrinkles: true, tap: "treuCoBoAoNau", feet: "dep" } as CharacterLook;
const THINH: CharacterLook = { hair: "greyBun", hairColor: "#9A9492", skin: DA_THINH, shirt: CHAM, pants: "#26222E", wrinkles: true, tap: "treuCoBoAoCham treuCoBoKhanCo", feet: "dep" } as CharacterLook;
const HAU: CharacterLook = { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#33405E", robe: "#33405E", trim: "#D8D0C0", pants: "#F1ECE0", tap: "treuCoBoKhanThe", feet: "bare" } as CharacterLook;
export const TL: Record<string, CharacterLook> = {
  luu: LUU, luuBung: { ...LUU, tap: "treuCoBoAoBung" }, luuOm: { ...LUU, build: "thin", gaunt: true, skin: "#C9A27E", shirt: "#E2D6BC", tap: "treuCoBoAoNga" } as CharacterLook,
  luuOmBung: { ...LUU, gaunt: true, skin: "#C9A27E", shirt: "#E2D6BC", tap: "treuCoBoAoNgaBung" } as CharacterLook, luuGay: { ...LUU, build: "thin", gaunt: true, skin: "#C9A27E" } as CharacterLook,
  luuGia: { ...LUU, hairColor: "#F2F0EC", skin: "#CE9E78", shirt: "#F4F4F0", tap: "treuCoBoAoTrang" }, luuGiaNau: { ...LUU, hairColor: "#F2F0EC", skin: "#CE9E78" },
  thinh: THINH, thinhGia: { ...THINH, hairColor: "#F2F0EC", build: "thin" },
  trai: { hair: "short", hairColor: D, skin: "#CB9468", shirt: "#4E7A70", pants: "#2E2C38", tap: "treuCoBoAoTrai", feet: "dep" },
  vong: { hair: "short", hairColor: "#E4E0DA", skin: DA_VONG, shirt: "#B8674C", pants: "#2A2230", wrinkles: true, tap: "treuCoBoAoVong treuCoBoKhanDen", feet: "bare" },
  dong: { hair: "bun", hairColor: D, skin: "#F0CDB0", shirt: "#F6FAFC", robe: "#F6FAFC", trim: BAC_D, pants: "#E4EEF4", tap: "treuCoBoAoCo treuCoBoKhanCo2", feet: "bare" },
  hd1: HAU, hd2: { ...HAU, hair: "bun", skin: "#EBC4A2" }, bacSi: K_({ hairColor: "#4A4446", shirt: "#F4F6F6", robe: "#F4F6F6", tap: "treuCoBoAoBlu", feet: "shoe" }), mua: K_({ hair: "messy", shirt: "#8A7A3E", skin: "#B8845A", feet: "dep" }),
  be1: K_({ hair: "messy", shirt: "#E8A03C" }), be2: K_({ hair: "bun", shirt: "#D86A7A", skin: "#EFCBAC" }),
  k1: K_({ hair: "bun", shirt: "#9A4E6A", skin: "#E8C09C" }), k2: K_({ hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", wrinkles: true }), k3: K_({ hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", wrinkles: true }), k4: K_({ shirt: "#8A6A3A" }),
  k5: K_({ hair: "bun", shirt: "#5A86A8", skin: "#EFCBAC" }), k6: K_({ hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#A8763E" }), k7: K_({ hair: "messy", shirt: "#4A4A56", skin: "#C48E64" }), k8: K_({ hair: "greyBun", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#4A6A6A", wrinkles: true }),
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];

/* ---------- RỐI: hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const CanhTay: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.min(Math.max(d * 0.54, 32), Math.max(dai, d / 2 + 0.5)) /* dài hơn nửa khoảng cách 13%: khuỷu gập nhẹ, sát thân */, h = Math.sqrt(l * l - (d / 2) ** 2);
  const ben = vai[0] < 100 ? -1 : 1, thu = [1, -1].map((g) => [(vai[0] + tay[0]) / 2 - (dy / d) * h * g, (vai[1] + tay[1]) / 2 + (dx / d) * h * g]), [ex, ey] = (thu[0][1] * 0.9 + ben * thu[0][0] >= thu[1][1] * 0.9 + ben * thu[1][0]) === (gap < 9) ? thu[0] : thu[1], /* khuỷu tự chọn phía NGOÀI/DƯỚI; gap ≥ 9 = ép ngược */ ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong" | "uot"; nhin?: number; nhinY?: number; o?: number; hien?: boolean; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; ghe?: boolean; xom?: boolean; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; run?: number; runMoi?: boolean; ma?: boolean; mo?: number };
const sang3 = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toi_ = (c: string) => sang3(c).reduce((a, b) => a + b, 0) < 300;
const tocSau = (c: string) => { const [r, g, b] = sang3(c); return r + g + b < 420 ? c : r + g + b > 690 ? "#DCDAD6" : `rgb(${Math.round(r * 0.66)},${Math.round(g * 0.66)},${Math.round(b * 0.66)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ −224; ngồi bệt −204; ngồi ghế −244; xổm −214). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  ghe = ngồi ghế đẩu (vẽ kèm chân, không kèm ghế) · xom = ngồi xổm · ma = hồn: trong, viền sáng · mo = độ đậm riêng · mat "uot" = mắt mở long lanh nước · chiTay = chỉ hai cánh tay (PHẢI cùng dáng với lớp thân) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, nhinY = 0, o, hien, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 50, quy, ngoi, ghe, xom, khongT, khongP, mieng, flip, chiTay, lung, run = 0, runMoi, ma, mo }) => {
  const f = useCurrentFrame(), look = TL[who], da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const rr = run ? Math.sin(f / 1.7) * run * (0.6 + 0.4 * Math.sin(f / 9)) : 0;
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : ghe ? 56 : xom ? 86 : 0;
  const T = khongT ? null : <CanhTay vai={[62, 148 + dy + rr]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <CanhTay vai={[138, 148 + dy - rr]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1, chan = look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#4A3628", tho = Math.sin(f / 22) * 1.2;
  const Xom = xom && <g strokeLinecap="round" fill="none">{[[72, 40, 44], [128, 160, 156]].map(([h, k, c], i) => <g key={i}><path d={`M${h} 340 L${k} 292 L${c} 368`} stroke={L} strokeWidth={30} strokeLinejoin="round" /><path d={`M${h} 340 L${k} 292 L${c} 368`} stroke={look.pants} strokeWidth={24} strokeLinejoin="round" /><ellipse cx={c + (i ? 5 : -5)} cy={377} rx={19} ry={8} fill={chan} stroke={L} strokeWidth={2.6} /></g>)}</g>;
  return (
    <g opacity={ma ? 0.8 : mo ?? 1}>
      {ma && !chiTay && <ellipse cx={x} cy={y - (384 - dy - 60) * s * 0.52} rx={120 * s} ry={210 * s} fill="#DCE8F4" opacity={0.13} />}
      <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      {!ma && <ellipse cx={100} cy={384} rx={quy || ngoi || xom ? 74 : 54} ry={8} fill="#000" opacity={0.22} />}{tSau && T}{pSau && Ph}
      {xom && lung && Xom}
      <g transform={`translate(0 ${dy}) rotate(${rr * 0.4} 100 260)`}>
        {ngoi ? <g strokeLinejoin="round" strokeLinecap="round" fill="none"><ellipse cx={26} cy={282} rx={17} ry={9} fill={chan} stroke={L} strokeWidth={2.6} /><ellipse cx={174} cy={282} rx={17} ry={9} fill={chan} stroke={L} strokeWidth={2.6} />{["M136 250 Q172 254 176 268 Q150 282 56 282", "M64 250 Q28 254 24 268 Q50 284 144 282"].map((q) => <g key={q}><path d={q} stroke={L} strokeWidth={30} /><path d={q} stroke={look.pants} strokeWidth={24} /></g>)}<path d="M40 276 Q84 290 142 287" stroke="#FFF" strokeOpacity={0.14} strokeWidth={3} /></g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" />
          : ghe ? <g>{[66, 108].map((c, i) => <g key={c}>{!lung && <path d={`M${c + 13} 258 L${c + (i ? 19 : 7)} 318`} stroke={L} strokeWidth={30} />}{!lung && <path d={`M${c + 13} 250 L${c + (i ? 19 : 7)} 316`} stroke={look.pants} strokeWidth={24} />}{!lung && <rect x={c + (i ? 5 : -9)} y={312} width={31} height={13} rx={6} fill={chan} stroke={L} strokeWidth={2.6} />}</g>)}{lung && <path d="M52 236 H148 Q156 274 146 282 H54 Q44 274 52 236Z" fill={look.pants} stroke={L} strokeWidth={3} />}{!lung && <path d="M54 240 H146 L152 268 Q100 282 48 268Z" fill={look.pants} stroke={L} strokeWidth={3} />}</g>
          : xom ? <path d="M56 240 H144 L148 280 Q100 296 52 280Z" fill={look.pants} stroke={L} strokeWidth={3} />
          : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={chan} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g>
          : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={chan} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={!!lung} /> : null))}
      </g>
      {xom && !lung && Xom}
      <g transform={`translate(0 ${dy + cui + tho}) rotate(${dau + rr * 0.3} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}
          <path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M76 104 L74 142 H126 L124 104Z" fill={da} /><path d="M76 112 L74 140 M124 112 L126 140" stroke={L} strokeWidth={3} fill="none" /><path d="M86 130 Q100 135 114 130" stroke="#000" strokeOpacity={0.14} strokeWidth={2.4} fill="none" />
          <path d={look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 88 Q44 28 100 27 Q156 28 150 88 Q150 100 138 104 Q120 112 100 112 Q80 112 62 104 Q50 100 50 88Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />
          {[[78, 40, 68, 86], [100, 34, 100, 66], [122, 40, 132, 86]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i - 1) * 3} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toi_(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toi_(look.hairColor ?? D) ? 0.15 : 0.2} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}
          {look.hair === "short" || look.hair === "messy" ? <g stroke={L} strokeOpacity={0.35} strokeWidth={2}>{vach(9).map((_, i) => <path key={i} d={`M${72 + i * 7} ${108 + Math.sin((i / 8) * 3.14) * 4} v6`} />)}</g> : null}
          {(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={94} rx={24} ry={18} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M82 92 Q100 82 118 94 M86 102 Q100 94 114 102" stroke={toi_(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={0.2} strokeWidth={2.4} fill="none" /></g> : null}
          {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g>
        : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} /><Hair look={look} /><Headwear kind={look.headwear} color={look.hatColor} />
        {look.gaunt && <path d="M62 98 Q72 106 70 122 M138 98 Q128 106 130 122 M76 97 Q85 101 94 97 M106 97 Q115 101 124 97" stroke="#7A4E34" strokeWidth={3} fill="none" opacity={0.55} strokeLinecap="round" />}
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116 M88 66 Q100 62 112 66" /></g>}
        <g transform={`translate(${nhin * 0.4} ${nhinY * 0.4})`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <g><path d="M77 85 Q85 90 93 85 M107 85 Q115 90 123 85" stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" /><path d="M81 88 v4 M85 89 v4 M89 88 v4 M111 88 v4 M115 89 v4 M119 88 v4" stroke={L} strokeWidth={1.6} /></g>
          : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86 + nhinY} rx={mat === "to" || mat === "uot" ? 6.2 : 4.6} ry={(mat === "to" || mat === "uot" ? 7.2 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.4 + nhinY} r={mat === "uot" ? 2.4 : 1.9} fill="#FFF" />}{mat === "uot" && b > 0.5 && <g><circle cx={c + nhin - 2} cy={89 + nhinY} r={1.4} fill="#FFF" opacity={0.8} /><path d={`M${c - 8} ${95} Q${c} ${99 + Math.sin(f / 9) * 0.6} ${c + 8} 95`} stroke="#8FC4E8" strokeWidth={3} fill="none" strokeLinecap="round" /></g>}</g>)}
        <g transform={`translate(${nhin * 0.6} ${nhinY * 0.4 + (runMoi && open < 0.05 ? Math.sin(f / 1.6) * 0.9 : 0)})`}>{open > 0.05 ? (hien ? <MiengHien o={open} /> : <MiengNghiem o={open} da={da} />) : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
      </g>
    </g>
  );
};
