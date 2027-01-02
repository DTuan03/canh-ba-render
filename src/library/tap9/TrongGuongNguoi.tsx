import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Người thứ hai trong gương" (nguoi-trong-guong, loạt Về đền, 25/12/2026): NGƯỜI, áo mũ, son môi.
 * Khung rối Roi chép từ DongTinhNguoi.tsx, thêm `son` = màu môi (hồng nhạt SON_NHAT / đỏ cam SON_DO).
 * DÀN VAI: GIÁNG 22: tóc dài xõa, áo len tím nhạt, da tái, môi HỒNG NHẠT (sau cảnh 22 ĐỎ CAM); bốn ngón có sơn đỏ, ngón TRỎ chưa (tay TRÁI, xem BanTay ở TrongGuongChung.tsx)
 * HÂN 31 (thợ trang điểm): tóc buộc đuôi ngựa, sơ mi xanh két, tạp dề đen cài chổi · BÀ NHUẦN 53 (bà đồng, mẹ Giáng): hốc hác, tóc búi muối tiêu, áo cánh nâu nhạt có túi
 *   (túi ở phía tay PHẢI của bà: nhìn thẳng mặt là bên TRÁI khung `nhuan`, soi trong gương là bên PHẢI khung `nhuanG`) · GIÁ CÔ CHÍN trên bà: áo hồng đào, khăn vấn hồng, quạt
 * ÔNG BỐ 56: tóc hoa râm, áo khoác xám · BÀ MẾN: áo dài nâu sồng, khăn vấn nâu, chuỗi hạt · hai hầu dâng áo dài lam nhạt · khách k1–k8 · mẹ khác ở cảnh 27 */
export const L = "#2B2233";
export const useUid = () => `trongGuong-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập, thêm n<số> cho khác nhau) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `trongGuong${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `trongGuong${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
/* ---------- màu ---------- */
export const DA_GIANG = "#EBD6CA", DA_HAN = "#F0CBAE", DA_NHUAN = "#DDB594", DA_BO = "#C4916C", DA_MEN = "#D8AE8C";
/** hai màu son phải phân biệt được từ xa: hồng rất nhạt / đỏ cam tươi */
export const SON_NHAT = "#E6A9B0", SON_DO = "#E8401C", SON_DO_D = "#A82408";
export const TIM = "#B4A8D4", TIM_D = "#8A7CB0", KET = "#2F7F86", NAU = "#B08A66", NAU_D = "#85623F";
export const TRANG = "#F4F2EC", KIM = "#EFC24A", HONG = "#F493AC", HONG_D = "#CC4A72", HONG_S = "#FCD6E0", LAM = "#8FB2CC", LAM_D = "#5C83A2";
/** trộn hai màu hex, k 0→1 */
export const tron = (a: string, b: string, k: number) => { const n = (c: string) => parseInt(c.slice(1), 16), x = n(a), y = n(b), g = (q: number) => Math.round(((x >> q) & 255) * (1 - k) + ((y >> q) & 255) * k); return `rgb(${g(16)},${g(8)},${g(0)})`; };
/** môi tô son: khép thì hai cánh môi, nói thì há nhỏ có viền son; e buồn thì mép trễ */
export const Moi: React.FC<{ c: string; o: number; e: Expression; da: string }> = ({ c, o, e, da }) => { const m = e === "happy" ? -3 : e === "sad" || e === "cry" ? 3 : 0, h = o * 11; return <g strokeLinejoin="round">
  <path d="M86 102 H114 V114 Q100 121 86 114Z" fill={da} />
  <path d={`M85 ${110 + m} Q92 103 97 104 Q100 106 103 104 Q108 103 115 ${110 + m} Q110 ${119 + h} 100 ${120 + h} Q90 ${119 + h} 85 ${110 + m}Z`} fill={c} stroke={L} strokeWidth={2} />
  {o > 0.05 ? <path d={`M90 ${110 + m * 0.6} Q100 ${108 - o * 2} 110 ${110 + m * 0.6} Q100 ${112 + h * 1.25} 90 ${110 + m * 0.6}Z`} fill="#4A1E24" /> : <path d={`M86 ${110 + m} Q93 ${110 - m * 0.3} 100 ${111 - m * 0.5} Q107 ${110 - m * 0.3} 114 ${110 + m}`} stroke={L} strokeWidth={2} fill="none" strokeLinecap="round" />}
  <path d={`M95 ${115 + h * 0.9} Q100 ${117 + h * 0.9} 105 ${115 + h * 0.9}`} stroke="#FFF" strokeOpacity={0.55} strokeWidth={2} fill="none" strokeLinecap="round" /></g>; };
/* ---------- áo, khăn vẽ đè (hệ tọa độ đầu tâm 100,84; thân x 54–146, y 140–260) ---------- */
const VanKien: React.FC<{ c: string; k: string; d: string; back: boolean; hoa?: React.ReactNode }> = ({ c, k, d, back, hoa }) => <g strokeLinejoin="round">
  <path d="M58 138 Q100 182 142 138 L146 160 Q100 204 54 160Z" fill={c} stroke={L} strokeWidth={2.4} /><path d="M60 147 Q100 188 140 147" stroke={k} strokeWidth={2.8} fill="none" />{[66, 82, 100, 118, 134].map((x, i) => <circle key={x} cx={x} cy={153 + Math.sin((i / 4) * Math.PI) * 19} r={2.4} fill={k} />)}
  {!back && <g><path d="M86 132 L100 154 L114 132" stroke={k} strokeWidth={3} fill="none" />{hoa}</g>}
  <path d="M54 222 Q100 232 146 222 L146 234 Q100 244 54 234Z" fill={d} stroke={L} strokeWidth={2} />{!back && <path d="M108 234 l-4 28 M118 234 l4 26" stroke={d} strokeWidth={5} strokeLinecap="round" />}
</g>;
const AoHong: React.FC<{ back: boolean }> = ({ back }) => <VanKien c={HONG_D} k="#F8F0F2" d={HONG_D} back={back} hoa={<g>{[[74, 200], [100, 220], [126, 198], [88, 246], [118, 244]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-5} rx={2.6} ry={4.6} fill={HONG_S} transform={`rotate(${q})`} />)}<circle r={1.8} fill={KIM} /></g>)}</g>} />;
/** khăn vấn hồng, hoa cài, hoa tai vàng */
const KhanHong: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M46 76 Q42 28 100 24 Q158 28 154 76 Q100 60 46 76Z" fill={HONG_D} stroke={L} strokeWidth={3} /><path d="M50 66 Q100 46 150 66" stroke={HONG_S} strokeWidth={2.6} fill="none" />{!back && <g><g transform="translate(140 44)">{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-7} rx={4} ry={7} fill={HONG_S} stroke={L} strokeWidth={1.2} transform={`rotate(${q})`} />)}<circle r={3} fill={KIM} /></g>{[52, 148].map((x) => <path key={x} d={`M${x} 102 v12`} stroke={KIM} strokeWidth={3} strokeLinecap="round" />)}</g>}{back && <path d="M60 74 Q100 66 140 74 L138 84 Q100 76 62 84Z" fill="#A83858" stroke={L} strokeWidth={2} />}</g>;
const KhanVan: React.FC<{ back: boolean; c: string; d: string }> = ({ back, c, d }) => <g strokeLinejoin="round"><path d="M46 78 Q42 30 100 26 Q158 30 154 78 Q100 62 46 78Z" fill={c} stroke={L} strokeWidth={3} /><path d="M50 66 Q100 46 150 66" stroke={d} strokeWidth={2.6} fill="none" />{back && <path d="M60 76 Q100 68 140 76 L136 90 Q100 82 64 90Z" fill={d} stroke={L} strokeWidth={2} />}</g>;
/** áo len tím nhạt của Giáng: cổ tròn, gân len, bo gấu */
const AoLen: React.FC = () => <g><path d="M78 133 Q100 156 122 133 L118 128 Q100 142 82 128Z" fill={TIM_D} stroke={L} strokeWidth={2.2} strokeLinejoin="round" />{[68, 80, 92, 108, 120, 132].map((x) => <path key={x} d={`M${x} 160 V248`} stroke={TIM_D} strokeWidth={2} opacity={0.55} />)}<path d="M53 250 H147 V262 H53Z" fill={TIM_D} stroke={L} strokeWidth={2} /></g>;
/** áo cánh nâu nhạt bà Nhuần: cổ tim, khuy giữa, hai túi dưới; tui = bên có thỏi son ("t" trái khung, "p" phải khung), phồng lên */
const AoCanh: React.FC<{ tui: "t" | "p" | "0" }> = ({ tui }) => <g strokeLinejoin="round"><path d="M86 130 L100 156 L114 130" stroke={NAU_D} strokeWidth={5} fill="none" /><path d="M100 156 V260" stroke={NAU_D} strokeWidth={3} />{[172, 196, 220, 244].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#F2E6D0" stroke={L} strokeWidth={1} />)}
  {([["t", 60], ["p", 110]] as const).map(([k, x]) => <g key={k}><path d={`M${x} 206 h30 v30 q-15 6 -30 0Z`} fill={NAU} stroke={NAU_D} strokeWidth={3} />{tui === k && <g><path d={`M${x + 10} 210 q5 -6 10 0 l2 20 h-14Z`} fill="#FFF" opacity={0.28} /><path d={`M${x + 9} 212 v18 M${x + 21} 212 v18`} stroke={NAU_D} strokeWidth={2.4} /></g>}<path d={`M${x - 1} 206 h32`} stroke={NAU_D} strokeWidth={5} /></g>)}</g>;
/** sơ mi két + tạp dề đen cài chổi, dây đeo cổ (Hân); nhìn sau: dây tạp dề thắt nơ */
const TapDe: React.FC<{ back: boolean }> = ({ back }) => back ? <g><path d="M80 136 L100 170 L120 136" stroke="#1E1C24" strokeWidth={6} fill="none" /><path d="M53 214 H147" stroke="#1E1C24" strokeWidth={7} /><path d="M100 214 q-22 -14 -24 2 q4 12 24 -2 q22 -14 24 2 q-4 12 -24 -2 M98 216 l-8 30 M102 216 l8 30" stroke="#1E1C24" strokeWidth={5} fill="none" /></g>
  : <g strokeLinejoin="round"><path d="M84 130 L100 148 L116 130 L122 138 L100 156 L78 138Z" fill="#256870" stroke={L} strokeWidth={2.2} /><path d="M78 134 L74 168 M122 134 L126 168" stroke="#1E1C24" strokeWidth={6} /><path d="M70 166 H130 L140 262 H60Z" fill="#2A2830" stroke={L} strokeWidth={2.6} /><rect x={80} y={196} width={40} height={30} fill="#3A3844" stroke={L} strokeWidth={2} />{[[86, "#D8B08A"], [96, "#F0D0C0"], [106, "#C86A7A"], [115, "#E8E0D0"]].map(([x, c]) => <g key={x as number}><path d={`M${x} 200 V184`} stroke="#8A5A34" strokeWidth={3} /><path d={`M${(x as number) - 3.5} 184 q3.5 -14 7 0Z`} fill={c as string} stroke={L} strokeWidth={1.4} /></g>)}</g>;
/** tóc buộc đuôi ngựa: nhìn trước thấy đuôi vắt qua vai; nhìn sau thấy đuôi giữa gáy, dây buộc */
const DuoiNgua: React.FC<{ back: boolean }> = ({ back }) => back ? <g strokeLinejoin="round"><path d="M84 84 Q74 150 92 204 Q100 214 108 204 Q126 150 116 84Z" fill="#2E2220" stroke={L} strokeWidth={3} /><path d="M94 100 Q90 150 97 196 M106 100 Q110 150 103 196" stroke="#FFF" strokeOpacity={0.14} strokeWidth={2.4} fill="none" /><rect x={82} y={78} width={36} height={13} rx={6} fill="#E0A03A" stroke={L} strokeWidth={2.4} /></g>
  : <g strokeLinejoin="round"><path d="M50 88 Q44 32 100 32 Q156 32 150 88 Q146 62 116 54 Q84 74 56 66 Q52 76 50 88Z" fill="#2E2220" stroke={L} strokeWidth={3} /><path d="M70 46 Q96 36 124 48" stroke="#FFF" strokeOpacity={0.16} strokeWidth={3} fill="none" /></g>;
const DuoiNguaSau: React.FC = () => <g strokeLinejoin="round"><path d="M140 60 Q176 74 166 128 Q160 168 146 182 Q140 140 138 100Z" fill="#2E2220" stroke={L} strokeWidth={3} /><path d="M154 86 Q160 122 150 160" stroke="#FFF" strokeOpacity={0.14} strokeWidth={2.4} fill="none" /></g>;
/** áo dài nâu sồng bà Mến: cổ cao, chuỗi hạt */
const AoMen: React.FC = () => <g strokeLinejoin="round"><path d="M86 128 H114 V140 Q100 146 86 140Z" fill="#5E3E26" stroke={L} strokeWidth={2.2} /><path d="M100 142 Q122 150 132 174 V258" stroke="#5E3E26" strokeWidth={3} fill="none" /><path d="M76 140 Q100 206 124 140" stroke={L} strokeWidth={6} fill="none" /><path d="M76 140 Q100 206 124 140" stroke="#C9A25A" strokeWidth={3.4} fill="none" strokeDasharray="4 2.5" /></g>;
/** áo khoác xám kéo khóa của ông bố */
const AoKhoac: React.FC = () => <g><path d="M80 130 L100 144 L120 130 L126 146 L100 160 L74 146Z" fill="#4A525C" stroke={L} strokeWidth={2.2} strokeLinejoin="round" /><path d="M100 158 V262" stroke="#C8CCD2" strokeWidth={3} strokeDasharray="4 3" /><path d="M62 210 l22 8 M138 210 l-22 8" stroke="#4A525C" strokeWidth={4} /></g>;
const AoHau: React.FC<{ back: boolean }> = ({ back }) => <g>{!back && <path d="M84 130 L100 160 L116 130" stroke="#F4F2EA" strokeWidth={5} fill="none" />}<path d="M54 210 H146 V222 H54Z" fill={LAM_D} stroke={L} strokeWidth={2} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  trongGuongAoHong: { than: ({ back }) => <AoHong back={back} /> }, trongGuongKhanHong: { dau: ({ back }) => <KhanHong back={back} /> },
  trongGuongKhanVanDen: { dau: ({ back }) => <KhanVan back={back} c="#1A1418" d="#3A3038" /> }, trongGuongKhanVanLam: { dau: ({ back }) => <KhanVan back={back} c={LAM_D} d="#40627E" /> }, trongGuongKhanVanNau: { dau: ({ back }) => <KhanVan back={back} c="#5A3A22" d="#7A5638" /> },
  trongGuongAoLen: { than: ({ back }) => (back ? null : <AoLen />) }, trongGuongAoCanhT: { than: ({ back }) => (back ? null : <AoCanh tui="t" />) }, trongGuongAoCanhP: { than: ({ back }) => (back ? null : <AoCanh tui="p" />) }, trongGuongAoCanh0: { than: ({ back }) => (back ? null : <AoCanh tui="0" />) },
  trongGuongTapDe: { than: ({ back }) => <TapDe back={back} /> }, trongGuongDuoiNgua: { dau: ({ back }) => <DuoiNgua back={back} />, sau: () => <DuoiNguaSau /> },
  trongGuongAoMen: { than: ({ back }) => (back ? null : <AoMen />) }, trongGuongAoKhoac: { than: ({ back }) => (back ? null : <AoKhoac />) }, trongGuongAoHau: { than: ({ back }) => <AoHau back={back} /> },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-nguoi-trong-guong.py) ---------- */
const D = "#1E1614";
const GIANG: CharacterLook = { hair: "long", hairColor: "#241A1C", skin: DA_GIANG, shirt: TIM, pants: "#4A4A5E", build: "thin", tap: "trongGuongAoLen", feet: "bare" };
const HAN: CharacterLook = { hair: "short", hairColor: "#2E2220", skin: DA_HAN, shirt: KET, pants: "#2E2A34", tap: "trongGuongTapDe trongGuongDuoiNgua", feet: "shoe" };
const NHUAN: CharacterLook = { hair: "bun", hairColor: "#5E5452", skin: DA_NHUAN, shirt: NAU, pants: "#3A3034", wrinkles: true, gaunt: true, build: "thin", tap: "trongGuongAoCanhT", feet: "dep" };
const HD = { hair: "bun" as const, hairColor: D, shirt: LAM, robe: LAM, pants: "#F1ECE0", trim: "#F4F2EA", tap: "trongGuongAoHau trongGuongKhanVanLam", feet: "bare" as const };
const K_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A7A9A", pants: "#3B3540", feet: "bare", ...k });
const SON_CUA: Record<string, string> = { giang: SON_NHAT, giangDo: SON_DO, giangSong: SON_DO, nhuanHong: "#D9657F" };
/** người có lông mi */
const MI: Record<string, boolean> = { giang: true, giangDo: true, giangSong: true, han: true, nhuanHong: true };
export const TL: Record<string, CharacterLook> = {
  giang: GIANG, giangDo: GIANG, giangSong: { ...GIANG, skin: "#F2CFB4", shirt: "#F2D27A", tap: "trongGuongAoLen" },
  han: HAN, nhuan: NHUAN, nhuanG: { ...NHUAN, tap: "trongGuongAoCanhP" }, nhuan0: { ...NHUAN, tap: "trongGuongAoCanh0" },
  nhuanTang: { ...NHUAN, shirt: "#5C6470", tap: "" },
  nhuanDo: { ...NHUAN, shirt: "#C22A22", robe: "#C22A22", pants: "#C22A22", trim: KIM, tap: "trongGuongKhanVanDen" },
  nhuanHong: { ...NHUAN, hairColor: D, skin: "#EDC4A2", wrinkles: false, gaunt: false, shirt: HONG, robe: HONG, pants: "#F4E6EA", trim: "#F8F0F2", tap: "trongGuongAoHong trongGuongKhanHong", feet: "bare" },
  bo: { hair: "short", hairColor: "#9A948E", skin: DA_BO, shirt: "#6A7480", pants: "#2E3038", wrinkles: true, tap: "trongGuongAoKhoac", feet: "shoe" },
  men: { hair: "greyBun", hairColor: "#E8E4DC", skin: DA_MEN, shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, tap: "trongGuongAoMen trongGuongKhanVanNau", feet: "bare" },
  hd1: { ...HD, skin: "#EFC8A8" }, hd2: { ...HD, hairColor: "#3A2E2A", skin: "#E2B898" },
  cv: K_({ hairColor: "#8A8480", skin: "#CE9C74", shirt: "#1E1A22", robe: "#1E1A22", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#1E1A24", wrinkles: true }),
  meKhac: { hair: "bun", hairColor: "#6A625E", skin: "#D8AC88", shirt: "#7A8E6A", pants: "#2E2A30", wrinkles: true, collar: "canh", feet: "dep" },
  k1: K_({ hair: "bun", shirt: "#9A4E6A", skin: "#E8C09C" }), k2: K_({ hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", wrinkles: true }),
  k3: K_({ hair: "greyBun", hairColor: "#A8A29C", skin: "#D8AC88", shirt: "#6A5478", wrinkles: true }), k4: K_({ shirt: "#B87A3A" }),
  k5: K_({ hair: "bun", hairColor: "#3A2A22", shirt: "#4E7E9A", skin: "#EFCBAC" }), k6: K_({ hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#C8963E" }),
  k7: K_({ hair: "messy", shirt: "#3A4A5A", skin: "#C48E64" }), k8: K_({ hair: "bun", hairColor: "#3A2A22", shirt: "#C85A5A", skin: "#E6BC98" }),
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
/** khăn phủ diện đỏ trùm kín đầu, rủ tới vai: vẽ ĐÈ lên đầu Roi (x, y = điểm vẽ Roi; quy: đang quỳ; ha: 0→1 khăn đang hạ xuống (0 còn lơ lửng trên đầu)) */
export const KhanPhu: React.FC<{ x: number; y: number; s: number; quy?: boolean; ha?: number }> = ({ x, y, s, quy, ha = 1 }) => { const f = useCurrentFrame(), cy = y + ((quy ? 76 : 0) + 84 - 384) * s - (1 - ha) * 260 * s, k = 0.55 + 0.45 * ha; return <g transform={`translate(${x} ${cy}) scale(${s})`} strokeLinejoin="round"><path d={`M-62 -10 Q-60 -64 0 -66 Q60 -64 62 -10 Q70 ${50 * k} ${84 + Math.sin(f / 30) * 2} ${100 * k} Q0 ${116 * k} ${-84 - Math.sin(f / 30) * 2} ${100 * k} Q-70 ${50 * k} -62 -10Z`} fill="#C8241E" stroke={L} strokeWidth={3} /><path d={`M-40 -40 Q0 -56 40 -40 M-56 ${30 * k} Q0 ${50 * k} 56 ${30 * k}`} stroke="#8A1612" strokeWidth={3} fill="none" /><path d={`M-80 ${96 * k} Q0 ${110 * k} 80 ${96 * k}`} stroke="#E8C24A" strokeWidth={4} fill="none" />{[-60, -30, 0, 30, 60].map((c) => <path key={c} d={`M${c} ${104 * k} v12`} stroke="#E8C24A" strokeWidth={3} />)}</g>; };
/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
/** cánh tay: dai chỉ là TRẦN; tay gần vai thì tự rút còn nửa khoảng cách cộng 12% để khuỷu sát thân, không bành như chống nạnh */
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number; chun: number }> = ({ vai, tay, gap, look, dai, chun }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(Math.min(dai, (d / 2) * chun), d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; chun?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; son?: string; run?: number };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái · run = vai run (biên độ px) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, chun = 1.12, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, run = 0, son: sonP }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, son = sonP ?? SON_CUA[who], da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const rr = run ? Math.sin(f / 1.7) * run * (0.6 + 0.4 * Math.sin(f / 9)) : 0;
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy + rr]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} chun={chun} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy - rr]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} chun={chun} />;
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
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M84 104 L83 137 H117 L116 104Z" fill={da} /><path d="M84 116 L83 137 Q100 144 117 137 L116 116" stroke={L} strokeWidth={3} fill="none" /><path d="M88 130 Q100 134 112 130" stroke="#000" strokeOpacity={0.12} strokeWidth={2.4} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 108 136 114 Q118 110 100 116 Q82 110 64 114 Q48 108 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[78, 40, 70, 86], [122, 40, 130, 86]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 3 : -3)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.14 : 0.2} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <ellipse cx={100} cy={92} rx={22} ry={16} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /> : null}{look.headwear && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{(look.gaunt || tham) && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {tham && <g fill="#6A4A5A" opacity={0.28}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        {MI[who] && <path d={mat === "mo" || mat === "to" ? `M${79 + nhin} 86 q-4 0 -6 -1 M${121 + nhin} 86 q4 0 6 -1` : "M77 87 l-6 2 M123 87 l6 2"} stroke={L} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
        <g transform={`translate(${nhin * 0.6} 0)`}>{son ? <Moi c={son} o={open} e={mieng ?? e} da={da} /> : open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
