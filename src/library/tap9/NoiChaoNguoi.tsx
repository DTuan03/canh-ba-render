import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Nồi cháo đêm nào cũng vơi một bát" (noi-chao-voi, loạt Về đền, 25/12/2026): NGƯỜI, áo mũ, khung rối Roi (có thêm dáng ngồi ghế, ngồi xổm).
 * Đồ vật ở NoiChaoChung.tsx; bối cảnh ở NoiChaoQuan/Ngoai/Den/Can.tsx.
 * DÀN VAI: ANH SÁO 19 (hồn, hiền): gầy, tóc cắt ngắn, áo lính bạc phếch không phù hiệu, dép cao su, hơi trong, viền sáng nhạt (ma).
 * BÀ MẬN 73: nhỏ, còng nhẹ, tóc búi bạc, áo cánh màu hoa cà cũ, gi-lê len xám, quần đen, gậy tre · MẬN BÉ 13 (hồi ức 1966): tóc tết hai bên, nơ đỏ, áo trắng vá.
 * CHỊ THƠM 41: tóc búi thấp, áo hoa đỏ gạch, tạp dề xanh rêu · CHÁU bà Mận 20: áo khoác cam đất, mũ bảo hiểm · TÔI 35: áo khoác chàm
 * BÀ MẾN: đúng màu ba_men.py · THANH ĐỒNG 45 (giá Ông Hoàng Mười): áo vàng, khăn xếp vàng · HẦU DÂNG áo the xanh chàm · khách k1–k8 */
export const L = "#2B2233";
export const useUid = () => `noiChao-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng, mốc theo giọng ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const soCanh = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `noiChao${bg}` && c.variant === variant);
/** mốc các cụm phụ đề của cảnh dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = soCanh(bg, variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(), c = useCum(bg, variant); if (!/\bnoi\b/.test(variant ?? "")) return 0; return c.some((k) => f >= k.from && f < k.to - 3) ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** khung bắt đầu cụm thứ i (âm: đếm từ cuối), mặc định d khi chưa có giọng */
export const useMoc = (bg: string, variant: string | undefined, i: number, d: number) => { const c = useCum(bg, variant), k = c[i < 0 ? c.length + i : i]; return k ? k.from : d; };
/** khung kết thúc lời (chưa có giọng: d) */
export const useHet = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].to : d; };
/** miệng nói mà vẫn nghiêm, buồn */
const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M89 ${110 + o} Q100 ${106 - o * 12} 111 ${110 + o} Q100 ${110 + o * 7} 89 ${110 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
/** miệng nói có son (Thánh Mẫu tập Mẹ còn sống, 26/12/2026) */
const MiengSon: React.FC<{ o: number; da: string }> = ({ o, da }) => <g strokeLinejoin="round"><path d="M87 99 H113 V115 Q100 122 87 115Z" fill={da} /><path d={`M89.5 106 Q95 ${101 - o * 2} 100 ${103 - o * 2} Q105 ${101 - o * 2} 110.5 106 Q106 ${112 + o * 8} 100 ${112 + o * 8} Q94 ${112 + o * 8} 89.5 106Z`} fill="#C8302A" stroke="#8A1A1A" strokeWidth={1.4} /><path d={`M93 106 Q100 ${105 - o} 107 106 Q100 ${107 + o * 9} 93 106Z`} fill="#4A1E24" /></g>;
/** miệng nói hiền, thoáng cười (chỉ dùng câu anh Sáo nhắc ván ô ăn quan) */
const MiengHien: React.FC<{ o: number }> = ({ o }) => <path d={`M89 104 Q100 ${108 + o * 14} 111 104 Q100 ${107 + o * 2} 89 104Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />;

/* ---------- màu ---------- */
export const DA_SAO = "#E9C3A0", DA_THOM = "#DDAE86", DA_MAN = "#DDB491", DA_DONG = "#D8A880";
export const LINH = "#A3AA8E", LINH_D = "#7C846A", GACHDO = "#B4573F", REU = "#5E7048", HOACA = "#A99AB4", LEN = "#6E7078", CHAM = "#33475E", VANG = "#F0B92E", VANG_D = "#B87E16", DO_ = "#B8281E";

/* ---------- áo, khăn vẽ đè (đầu tâm 100,84; thân x 54–146, y 140–260) ---------- */
const AoLinh: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <ellipse cx={74} cy={236} rx={18} ry={22} fill="#C2C7B0" opacity={0.45} /><ellipse cx={126} cy={170} rx={18} ry={14} fill="#C2C7B0" opacity={0.4} />
  {back ? <g><path d="M58 158 Q100 172 142 158" stroke={LINH_D} strokeWidth={2.4} fill="none" /><path d="M100 166 V260" stroke={LINH_D} strokeWidth={2} opacity={0.6} /><rect x={110} y={196} width={22} height={20} fill="#8E967A" stroke={LINH_D} strokeWidth={2} strokeDasharray="4 3" /><path d="M78 134 Q100 144 122 134 L124 144 Q100 154 76 144Z" fill="#B0B79C" stroke={L} strokeWidth={2.2} /></g>
    : <g><path d="M82 130 L100 150 L118 130 L126 140 L102 162 L98 162 L74 140Z" fill="#B0B79C" stroke={L} strokeWidth={2.2} /><path d="M100 160 V262" stroke={LINH_D} strokeWidth={2.4} />{[178, 202, 226, 248].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#6A6E58" />)}
      {[64, 112].map((x) => <g key={x}><rect x={x} y={176} width={26} height={28} fill="none" stroke={LINH_D} strokeWidth={2.2} /><path d={`M${x - 1} 176 h28 v8 l-14 6 l-14 -6Z`} fill="#B0B79C" stroke={LINH_D} strokeWidth={2} /></g>)}</g>}
</g>;
const Hoa: React.FC<{ d: number[][]; c: string; n: string }> = ({ d, c, n }) => <g>{d.map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`} fill={c}>{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={Math.cos(q / 57.3) * 3.6} cy={Math.sin(q / 57.3) * 3.6} r={2.4} />)}<circle r={1.8} fill={n} /></g>)}</g>;
/** áo hoa đỏ gạch, tạp dề xanh rêu có túi của chị Thơm */
const AoThom: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><Hoa d={[[64, 156], [88, 150], [134, 154], [66, 190], [136, 188], [62, 222], [140, 226], ...(back ? [[100, 180], [84, 210], [118, 214]] : [])]} c="#F0D8B8" n="#7A2E22" />
  {back ? <g><path d="M74 136 L112 226 M126 136 L88 226" stroke={REU} strokeWidth={8} /><path d="M52 222 H148 V234 H52Z" fill={REU} stroke={L} strokeWidth={2} /><path d="M100 226 l-14 26 M100 226 l14 26" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M100 226 l-14 26 M100 226 l14 26" stroke={REU} strokeWidth={5} strokeLinecap="round" /></g>
    : <g><path d="M78 136 L82 170 M122 136 L118 170" stroke={L} strokeWidth={9} /><path d="M78 136 L82 170 M122 136 L118 170" stroke={REU} strokeWidth={5} /><path d="M76 168 H124 L142 208 L146 262 H54 L58 208Z" fill={REU} stroke={L} strokeWidth={2.6} /><rect x={78} y={218} width={44} height={28} rx={4} fill="#6E8256" stroke={L} strokeWidth={2} /><path d="M96 184 q6 -6 12 0" stroke="#8AA06C" strokeWidth={3} fill="none" /></g>}</g>;
/** áo cánh hoa cà, gi-lê len xám đan vặn thừng của bà Mận */
const AoMan: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d={back ? "M58 138 Q100 128 142 138 L146 250 H54Z" : "M60 137 L84 132 L98 190 V252 H54Z M140 137 L116 132 L102 190 V252 H146Z"} fill={LEN} stroke={L} strokeWidth={2.4} />
  {[66, 78, 122, 134, ...(back ? [92, 108] : [])].map((x) => <path key={x} d={`M${x} 150 ${[0, 1, 2, 3, 4, 5].map((i) => `q${i % 2 ? -5 : 5} 8 0 16`).join(" ")}`} stroke="#90929A" strokeWidth={2.6} fill="none" />)}<path d="M54 244 H146" stroke="#90929A" strokeWidth={3} strokeDasharray="4 4" />
  {!back && <g><path d="M86 133 L100 152 L114 133" stroke="#7E6E8C" strokeWidth={3} fill="none" />{[206, 228].map((y) => <circle key={y} cx={100} cy={y} r={3.4} fill="#E8E0D0" stroke={L} strokeWidth={1.4} />)}</g>}</g>;
const TocTet: React.FC<{ back: boolean }> = () => <g>{[-1, 1].map((k) => <g key={k}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={100 + k * (54 + i * 2.5)} cy={100 + i * 19} rx={11 - i * 0.8} ry={12} fill="#1E1614" stroke={L} strokeWidth={2.6} />)}<path d={`M${100 + k * 61} 168 l-13 -7 v14Z M${100 + k * 61} 168 l13 -7 v14Z`} fill="#D8382E" stroke={L} strokeWidth={2} /><path d={`M${100 + k * 61} 172 l-5 20 h10Z`} fill="#1E1614" stroke={L} strokeWidth={2} /></g>)}</g>;
const TocNgoi: React.FC = () => <path d="M50 84 Q46 32 100 31 Q154 32 150 84 Q140 58 104 54 L100 34 L96 54 Q60 58 50 84Z" fill="#1E1614" stroke={L} strokeWidth={3} />;
/** áo giá Ông Hoàng Mười: vàng, vân kiên đỏ viền kim, rồng đỏ trước ngực, đai đỏ */
const AoMuoi: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M58 138 Q100 184 142 138 L146 162 Q100 206 54 162Z" fill={DO_} stroke={L} strokeWidth={2.4} /><path d="M60 148 Q100 190 140 148" stroke="#FFE08A" strokeWidth={2.8} fill="none" />{[66, 82, 100, 118, 134].map((x, i) => <circle key={x} cx={x} cy={154 + Math.sin((i / 4) * Math.PI) * 20} r={2.4} fill="#FFE08A" />)}
  {!back && <g><path d="M72 216 Q80 196 96 204 Q114 214 122 196 Q126 186 116 184" stroke={DO_} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M116 178 l-10 4 l6 9Z" fill={DO_} />{[[82, 200], [98, 206], [114, 206]].map(([x, y]) => <path key={x} d={`M${x} ${y} l-4 -7 M${x} ${y} l5 -6`} stroke={DO_} strokeWidth={2.4} />)}<path d="M70 252 q8 -8 15 0 t15 0 t15 0 t15 0" stroke={DO_} strokeWidth={3} fill="none" /></g>}
  <path d="M54 224 Q100 234 146 224 L146 238 Q100 248 54 238Z" fill={DO_} stroke={L} strokeWidth={2} />{!back && <path d="M108 238 l-4 24 M118 238 l4 22" stroke={DO_} strokeWidth={5} strokeLinecap="round" />}</g>;
/** khăn xếp vàng nhiều nếp, viền kim, mặt đá đỏ */
const KhanMuoi: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M46 74 Q42 24 100 20 Q158 24 154 74 Q100 58 46 74Z" fill={VANG} stroke={L} strokeWidth={3} />{[32, 44, 56].map((y, i) => <path key={y} d={`M${49 - i} ${y + 10} Q100 ${y - 8} ${151 + i} ${y + 10}`} stroke={VANG_D} strokeWidth={3.2} fill="none" />)}{!back && <g><circle cx={100} cy={48} r={9} fill={DO_} stroke="#FFF0B0" strokeWidth={3} /></g>}{back && <path d="M58 72 Q100 64 142 72 L140 84 Q100 74 60 84Z" fill={VANG_D} stroke={L} strokeWidth={2} />}</g>;
const KhanVan: React.FC<{ back: boolean; c: string; d: string }> = ({ back, c, d }) => <g strokeLinejoin="round"><path d="M46 78 Q42 30 100 26 Q158 30 154 78 Q100 62 46 78Z" fill={c} stroke={L} strokeWidth={3} /><path d="M50 66 Q100 46 150 66" stroke={d} strokeWidth={2.6} fill="none" />{back && <path d="M60 76 Q100 68 140 76 L136 90 Q100 82 64 90Z" fill={d} stroke={L} strokeWidth={2} />}</g>;
const AoKhoac: React.FC<{ back: boolean; c: string }> = ({ back, c }) => (back ? <path d="M58 158 Q100 170 142 158" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" /> : <g strokeLinejoin="round"><path d="M84 130 H116 L108 262 H92Z" fill={c} stroke={L} strokeWidth={2.2} /><path d="M82 129 L94 160 M118 129 L106 160" stroke={L} strokeWidth={3} /><path d="M66 214 h18 M116 214 h18" stroke="#000" strokeOpacity={0.35} strokeWidth={3} /></g>);
const MuBaoHiem: React.FC = () => <g strokeLinejoin="round"><path d="M44 80 Q40 20 100 18 Q160 20 156 80 Q100 62 44 80Z" fill="#E8E4DA" stroke={L} strokeWidth={3.4} /><path d="M52 62 Q100 44 148 62" stroke="#C8402E" strokeWidth={7} fill="none" /><path d="M50 80 Q54 118 84 130 M150 80 Q146 118 116 130" stroke={L} strokeWidth={3} fill="none" /></g>;
/** áo dài bà Mến: cổ cao, khuy chéo, chuỗi hạt */
const AoMen: React.FC = () => <g><path d="M86 128 H114 V140 Q100 146 86 140Z" fill="#5A3A22" stroke={L} strokeWidth={2.2} /><path d="M100 142 Q122 150 132 174 V258" stroke="#C9A25A" strokeWidth={3} fill="none" /><path d="M76 140 Q100 196 124 140" stroke={L} strokeWidth={6} fill="none" /><path d="M76 140 Q100 196 124 140" stroke="#8A5A3A" strokeWidth={3.4} fill="none" strokeDasharray="4 2.5" /></g>;

export const LOP: Record<string, DoTap> = {
  noiChaoAoLinh: { than: ({ back }) => <AoLinh back={back} /> }, noiChaoAoThom: { than: ({ back }) => <AoThom back={back} /> }, noiChaoAoMan: { than: ({ back }) => <AoMan back={back} /> },
  noiChaoTocTet: { dau: ({ back }) => <g>{!back && <TocNgoi />}<TocTet back={back} /></g> }, noiChaoAoMuoi: { than: ({ back }) => <AoMuoi back={back} /> }, noiChaoKhanMuoi: { dau: ({ back }) => <KhanMuoi back={back} /> },
  noiChaoKhanCham: { dau: ({ back }) => <KhanVan back={back} c="#1E2A3E" d="#3E5270" /> }, noiChaoKhanNau: { dau: ({ back }) => <KhanVan back={back} c="#5A3A22" d="#8A6440" /> },
  noiChaoKhoacCham: { than: ({ back }) => <AoKhoac back={back} c="#D8D0C0" /> }, noiChaoKhoacCam: { than: ({ back }) => <AoKhoac back={back} c="#3A3A42" /> }, noiChaoMuBaoHiem: { dau: () => <MuBaoHiem /> }, noiChaoAoMen: { than: ({ back }) => (back ? null : <AoMen />) },
};

/* ---------- DÀN VAI (giọng ở scripts/build-noi-chao-voi.py) ---------- */
const D = "#1E1614";
const K_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A7A9A", pants: "#3B3540", feet: "bare", ...k });
export const TL: Record<string, CharacterLook> = {
  sao: { hair: "short", hairColor: "#26201E", skin: DA_SAO, shirt: LINH, pants: "#8C947A", build: "thin", tap: "noiChaoAoLinh", feet: "dep" },
  man: { hair: "greyBun", hairColor: "#CFCBC8", skin: DA_MAN, shirt: HOACA, pants: "#2E2A34", wrinkles: true, build: "thin", tap: "noiChaoAoMan", feet: "dep" },
  manBe: { hair: "short", hairColor: D, skin: "#EFCBA8", shirt: "#ECE6D8", pants: "#2E2A34", build: "thin", collar: "canh", tap: "noiChaoTocTet", feet: "bare" } as CharacterLook,
  thom: { hair: "bun", hairColor: "#2A201E", skin: DA_THOM, shirt: GACHDO, pants: "#3A3440", tap: "noiChaoAoThom", feet: "dep" },
  chau: { hair: "short", hairColor: D, skin: "#D8A47C", shirt: "#B86A34", pants: "#2E3440", tap: "noiChaoKhoacCam noiChaoMuBaoHiem", feet: "shoe" },
  toi: { hair: "short", hairColor: "#2A2224", skin: "#DDB08A", shirt: CHAM, pants: "#2E2C38", tap: "noiChaoKhoacCham", feet: "shoe" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", skin: "#E0B690", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, headwear: "khanVan", hatColor: "#5A3A22", tap: "noiChaoAoMen noiChaoKhanNau", feet: "bare" },
  dong: { hair: "short", hairColor: D, skin: DA_DONG, shirt: VANG, robe: VANG, trim: DO_, pants: VANG_D, tap: "noiChaoAoMuoi noiChaoKhanMuoi", feet: "bare" },
  hd1: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#3A5270", robe: "#3A5270", trim: "#D8D0C0", pants: "#F1ECE0", tap: "noiChaoKhanCham", feet: "bare" },
  hd2: { hair: "bun", hairColor: D, skin: "#EBC4A2", shirt: "#3A5270", robe: "#3A5270", trim: "#D8D0C0", pants: "#F1ECE0", tap: "noiChaoKhanCham", feet: "bare" },
  k1: K_({ hair: "bun", shirt: "#9A4E6A", skin: "#E8C09C" }), k2: K_({ hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", wrinkles: true }), k3: K_({ hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", wrinkles: true }), k4: K_({ shirt: "#8A6A3A" }),
  k5: K_({ hair: "bun", shirt: "#5A86A8", skin: "#EFCBAC" }), k6: K_({ hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#A8763E" }), k7: K_({ hair: "messy", shirt: "#3A3A42", skin: "#C48E64" }), k8: K_({ hair: "greyBun", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#4A6A6A", wrinkles: true }),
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
const tocSau = (c: string) => { const [r, g, b] = sang3(c); return r + g + b < 420 ? c : `rgb(${Math.round(r * 0.66)},${Math.round(g * 0.66)},${Math.round(b * 0.66)})`; };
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
        {who === "man" && <path d="M58 66 Q80 46 100 50 M142 66 Q120 46 100 50" stroke="#8A8688" strokeWidth={2} fill="none" opacity={0.6} />}
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116 M88 66 Q100 62 112 66" /></g>}
        <g transform={`translate(${nhin * 0.4} ${nhinY * 0.4})`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <g><path d="M77 85 Q85 90 93 85 M107 85 Q115 90 123 85" stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" /><path d="M81 88 v4 M85 89 v4 M89 88 v4 M111 88 v4 M115 89 v4 M119 88 v4" stroke={L} strokeWidth={1.6} /></g>
          : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86 + nhinY} rx={mat === "to" || mat === "uot" ? 6.2 : 4.6} ry={(mat === "to" || mat === "uot" ? 7.2 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.4 + nhinY} r={mat === "uot" ? 2.4 : 1.9} fill="#FFF" />}{mat === "uot" && b > 0.5 && <g><circle cx={c + nhin - 2} cy={89 + nhinY} r={1.4} fill="#FFF" opacity={0.8} /><path d={`M${c - 8} ${95} Q${c} ${99 + Math.sin(f / 9) * 0.6} ${c + 8} 95`} stroke="#8FC4E8" strokeWidth={3} fill="none" strokeLinecap="round" /></g>}</g>)}
        <g transform={`translate(${nhin * 0.6} ${nhinY * 0.4 + (runMoi && open < 0.05 ? Math.sin(f / 1.6) * 0.9 : 0)})`}>{open > 0.05 ? (hien ? <MiengHien o={open} /> : who === "csMau" ? <MiengSon o={open} da={da} /> : <MiengNghiem o={open} da={da} />) : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
      </g>
    </g>
  );
};
