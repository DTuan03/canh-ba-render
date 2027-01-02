import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import type { CharacterLook } from "../Character";
import { Quang } from "./KieuDungChung";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";
import { LOP as LOP_GOC, Roi, TL as TL_GOC, type P2, type RoiP } from "./NoiChaoNguoi";

/* Tập "Mẹ còn sống, tôi đã lập bàn thờ mẹ" (me-con-song, tập thử theo luật mới, 26/12/2026): NGƯỜI, áo mũ.
 * Khung rối Roi dùng chung của NoiChaoNguoi.tsx (khuỷu tay tự tính); file này chỉ thêm vai và áo mũ có tiền tố meConSong.
 * DÀN VAI: TUẤN 44 (kể chuyện): tóc cắt ngắn, râu lún phún, áo khoác xanh rêu; ngày tang chít khăn trắng · MẸ (bà Thơi, 78): tóc bạc búi, áo cánh nâu non; `meBong` áo bông nâu trần quả trám (cái áo đã cháy); `meCanh` độc áo cánh ngà
 * HÀ 38: tóc búi, áo hoa tím than; `haTang` khăn trắng · THƠM (hộ lý): áo blu xanh nhạt · ÔNG VƯỢNG: áo da nâu đỏ, bụng to · hai chủ nợ · VỢ và CON
 * THÁNH MẪU: áo đỏ thêu vàng, mũ vàng, hiền mà nghiêm (cùng sắc áo tập "Tôi bán điện thờ của mẹ") */
export const L = "#2B2233";
export const useUid = () => `meConSong-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);
export { Roi };
export type { P2 };

/* ---------- nhịp giọng ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const cum = (bg: string, v?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `meConSong${bg}` && c.variant === v); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** o: độ mở miệng khi biến thể có "noi" · m0: khung bắt đầu lời · m1: cụm thứ hai · mc: cụm cuối · het: hết lời (chưa có giọng: số ước lượng) */
export type Nh = { f: number; o: number; m0: number; m1: number; mc: number; het: number };
export const useNhip = (bg: string, v?: string): Nh => {
  const f = useCurrentFrame(), c = cum(bg, v), n = c.length, noi = /\bnoi\b/.test(v ?? "") && c.some((k) => f >= k.from && f < k.to - 3);
  return { f, o: noi ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0, m0: n ? c[0].from : 8, m1: n > 1 ? c[1].from : 45, mc: n ? c[n - 1].from : 70, het: n ? c[n - 1].to : 110 };
};

/* ---------- màu ---------- */
export const DA_T = "#CB9870", DA_ME = "#DDB491", DA_HA = "#E8BE98", DA_MAU = "#F6D6BA";
export const REU = "#55654F", REU_D = "#3C4A38", NAU = "#A98260", BONG = "#7C4F32", BONG_D = "#573420", NGA = "#EFE6D2", THAN = "#5B4C78", BLU = "#9CCBD0", BLU_D = "#5E98A0", DO = "#C4271E", DO_D = "#861510", KIM = "#F2C44C", KIM_S = "#FFE9A6";

/* ---------- áo mũ vẽ đè (đầu tâm 100,84; thân x 54–146, y 140–260) ---------- */
const AoTuan: React.FC<{ back: boolean }> = ({ back }) => back ? <g><path d="M58 160 Q100 174 142 160" stroke={REU_D} strokeWidth={3} fill="none" /><path d="M54 250 H146" stroke={REU_D} strokeWidth={6} /><path d="M78 134 Q100 146 122 134 L124 146 Q100 156 76 146Z" fill={REU_D} stroke={L} strokeWidth={2.2} /></g>
  : <g strokeLinejoin="round"><path d="M86 131 H114 L108 262 H92Z" fill="#D9D2C2" stroke={L} strokeWidth={2.2} /><path d="M80 130 L98 164 L88 172 L70 142Z M120 130 L102 164 L112 172 L130 142Z" fill={REU_D} stroke={L} strokeWidth={2.2} /><path d="M92 172 V262 M108 172 V262" stroke={L} strokeWidth={2.6} /><rect x={62} y={196} width={22} height={24} fill="none" stroke={REU_D} strokeWidth={3} /><path d="M54 250 H92 M108 250 H146" stroke={REU_D} strokeWidth={6} /></g>;
const Rau: React.FC<{ back: boolean }> = ({ back }) => (back ? null : <g><path d="M60 100 Q70 134 100 134 Q130 134 140 100 Q134 116 118 114 Q100 98 82 114 Q66 116 60 100Z" fill="#3A2C2A" opacity={0.2} /><path d="M76 95 q9 5 17 0 M107 95 q9 5 17 0" stroke="#7A4E38" strokeWidth={2} fill="none" opacity={0.55} /></g>);
/** khăn tang trắng buộc ngang trán, đuôi khăn thả sau vai */
const KhanTang: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{back && <path d="M92 74 L80 186 L96 190 L104 78 L112 190 L128 184 L112 74Z" fill="#F4F1EA" stroke={L} strokeWidth={2.6} />}<path d="M47 76 Q50 56 100 50 Q150 56 153 76 L152 62 Q146 42 100 38 Q54 42 48 62Z" fill="#F8F6F0" stroke={L} strokeWidth={2.8} /><path d="M54 66 Q100 46 146 66" stroke="#CFC9BC" strokeWidth={2} fill="none" /></g>;
const AoMe: React.FC<{ back: boolean; d: string }> = ({ back, d }) => back ? null : <g><path d="M86 131 L100 152 L114 131" stroke={d} strokeWidth={4} fill="none" /><path d="M100 152 V260" stroke={d} strokeWidth={2.6} />{[170, 194, 218, 242].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#F2E6D0" stroke={L} strokeWidth={1.2} />)}<path d="M64 214 h24 v24 h-24Z M112 214 h24 v24 h-24Z" fill="none" stroke={d} strokeWidth={2.6} /></g>;
/** áo bông nâu trần quả trám; chay: tay áo sém */
const AoBong: React.FC<{ back: boolean }> = ({ back }) => { const id = useUid(); return <g strokeLinejoin="round"><defs><clipPath id={id}><path d="M57 142 Q100 130 143 142 L149 256 H51Z" /></clipPath></defs><path d="M55 140 Q100 126 145 140 L151 264 H49Z" fill={BONG} stroke={L} strokeWidth={2.8} /><g clipPath={`url(#${id})`}>{vach(11).map((_, i) => <path key={i} d={`M${-20 + i * 20} 262 L${50 + i * 20} 132 M${20 + i * 20} 262 L${-50 + i * 20} 132`} stroke={BONG_D} strokeWidth={2.2} opacity={0.75} />)}</g><path d="M50 258 H150" stroke={BONG_D} strokeWidth={7} />
  {!back && <g><path d="M100 146 V262" stroke={L} strokeWidth={3} />{[164, 190, 216, 242].map((y) => <path key={y} d={`M88 ${y} h24`} stroke={L} strokeWidth={5} strokeLinecap="round" />)}</g>}<path d="M78 130 Q100 142 122 130 L128 146 Q100 160 72 146Z" fill="#C8A884" stroke={L} strokeWidth={2.4} /></g>; };
const AoHa: React.FC<{ back: boolean }> = ({ back }) => <g>{[[68, 160], [88, 182], [130, 158], [116, 190], [70, 212], [134, 216], [92, 236], [116, 246]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={Math.cos(q / 57.3) * 3.8} cy={Math.sin(q / 57.3) * 3.8} r={2.5} fill="#C9B8E6" />)}<circle r={1.9} fill="#F2D27A" /></g>)}{!back && <path d="M84 130 L100 152 L116 130 L124 140 L102 164 L98 164 L76 140Z" fill="#79689A" stroke={L} strokeWidth={2.2} strokeLinejoin="round" />}</g>;
const AoBlu: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M82 130 L100 158 L118 130 L126 140 L102 172 L98 172 L74 140Z" fill="#E8F6F6" stroke={L} strokeWidth={2.2} /><path d="M100 172 V262" stroke={BLU_D} strokeWidth={3} /><rect x={112} y={184} width={24} height={26} fill="none" stroke={BLU_D} strokeWidth={2.6} /><rect x={66} y={182} width={26} height={14} fill="#FFF" stroke={L} strokeWidth={1.8} /><path d="M70 189 h18" stroke={DO} strokeWidth={2.4} /></g>;
const AoVuong: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M80 130 H120 L114 262 H86Z" fill="#EFE8DA" stroke={L} strokeWidth={2.2} /><path d="M76 130 L92 176 L78 184 L62 142Z M124 130 L108 176 L122 184 L138 142Z" fill="#5A2820" stroke={L} strokeWidth={2.4} /><path d="M82 140 Q100 176 118 140" stroke={KIM} strokeWidth={4} fill="none" strokeDasharray="5 2" /><path d="M86 236 H114" stroke="#2A2024" strokeWidth={9} /><rect x={94} y={230} width={13} height={12} fill={KIM} stroke={L} strokeWidth={1.6} /></g>;
const AoDen: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><path d="M100 134 V262" stroke="#C8CCD2" strokeWidth={3} strokeDasharray="4 3" /><path d="M82 130 L100 146 L118 130 L122 142 L100 160 L78 142Z" fill="#1E1C24" stroke={L} strokeWidth={2} /></g>;
/** áo Mẫu: đỏ, vân kiên vàng, phượng và mây thêu, đai ngọc */
const AoMau: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M56 138 Q100 184 144 138 L149 166 Q100 214 51 166Z" fill={KIM} stroke={L} strokeWidth={2.4} /><path d="M58 147 Q100 192 142 147" stroke={DO_D} strokeWidth={2.4} fill="none" />{vach(9).map((_, i) => <circle key={i} cx={62 + i * 9.5} cy={157 + Math.sin((i / 8) * Math.PI) * 25} r={2.6} fill={i % 2 ? DO : "#FFF6D0"} />)}
  {!back && <g><path d="M84 131 L100 160 L116 131" stroke={KIM_S} strokeWidth={4.5} fill="none" /><g stroke={KIM} strokeWidth={3} fill="none" strokeLinecap="round"><path d="M100 226 Q84 214 80 198 Q96 200 100 214 Q104 200 120 198 Q116 214 100 226Z" fill={KIM} fillOpacity={0.35} /><path d="M66 216 q-6 -10 4 -12 q2 -8 10 -2 M134 216 q6 -10 -4 -12 q-2 -8 -10 -2" /></g></g>}
  <path d="M52 230 Q100 242 148 230 L149 246 Q100 258 51 246Z" fill={KIM} stroke={L} strokeWidth={2.2} />{!back && <g><rect x={88} y={232} width={24} height={20} rx={4} fill="#3E9A7A" stroke={L} strokeWidth={2.2} /></g>}</g>;
/** áo tang sẫm của Hà: cổ bẻ, hàng khuy */
const AoTang: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M84 130 L100 152 L116 130 L124 140 L102 164 L98 164 L76 140Z" fill="#5A5266" stroke={L} strokeWidth={2.2} /><path d="M100 164 V260" stroke="#5A5266" strokeWidth={2.6} />{[180, 206, 232].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#B8B0C4" stroke={L} strokeWidth={1.2} />)}</g>;
/** nét mặt Mẫu vẽ dưới mắt và miệng: mày cong mảnh, mí dài, má hồng nhạt, môi son */
const MatMau: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g fill="none" strokeLinecap="round"><ellipse cx={72} cy={102} rx={9} ry={5.5} fill="#F0A08A" opacity={0.45} /><ellipse cx={128} cy={102} rx={9} ry={5.5} fill="#F0A08A" opacity={0.45} /><path d="M72 73 Q84 63 96 70 M128 73 Q116 63 104 70" stroke="#3A2024" strokeWidth={3} /><path d="M73 87 Q84 74 96 84 M127 87 Q116 74 104 84" stroke={L} strokeWidth={3.2} /><path d="M73 87 l-4 -2 M127 87 l4 -2" stroke={L} strokeWidth={2.6} /><path d="M90 105 Q95 101 100 103 Q105 101 110 105 Q105 112 100 112 Q95 112 90 105Z" fill="#C8302A" stroke="#8A1A1A" strokeWidth={1.4} /></g>;
/** mũ vàng của Mẫu: vành cánh sen, phượng giữa, tua ngọc hai bên */
const MuMau: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M44 74 Q44 26 100 18 Q156 26 156 74 Q100 54 44 74Z" fill="#1E1614" stroke={L} strokeWidth={3} /><path d="M42 72 Q46 40 62 22 Q68 34 74 38 Q80 14 100 -10 Q120 14 126 38 Q132 34 138 22 Q154 40 158 72 Q100 48 42 72Z" fill={KIM} stroke={L} strokeWidth={3} /><path d="M50 62 Q100 40 150 62" stroke={DO} strokeWidth={4} fill="none" />{!back && <g><circle cx={100} cy={26} r={8} fill={DO} stroke="#FFF2C0" strokeWidth={3} />{[[72, 50], [128, 50], [86, 42], [114, 42]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3.6} fill="#FFF6E0" stroke={L} strokeWidth={1} />)}<path d="M80 26 Q88 18 92 26 M120 26 Q112 18 108 26" stroke="#A8741C" strokeWidth={2.6} fill="none" /></g>}
  {[46, 154].map((x) => <g key={x}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x} cy={78 + i * 9} r={3.2} fill={i % 2 ? "#FFF6E0" : KIM} stroke={L} strokeWidth={1} />)}<path d={`M${x} 120 l-4 14 h8Z`} fill={DO} stroke={L} strokeWidth={1.4} /></g>)}</g>;
const MuBH: React.FC<{ back: boolean }> = () => <g strokeLinejoin="round"><path d="M44 80 Q40 20 100 18 Q160 20 156 80 Q100 62 44 80Z" fill="#8E2A24" stroke={L} strokeWidth={3.4} /><path d="M60 40 Q90 24 120 32" stroke="#FFF" strokeOpacity={0.35} strokeWidth={5} fill="none" /><path d="M50 80 Q54 118 84 131 M150 80 Q146 118 116 131" stroke={L} strokeWidth={3} fill="none" /></g>;

export const LOP: Record<string, DoTap> = {
  meConSongAoTuan: { than: ({ back }) => <AoTuan back={back} />, dau: ({ back }) => <Rau back={back} /> }, meConSongKhanTang: { dau: ({ back }) => <KhanTang back={back} /> }, meConSongMuBH: { dau: ({ back }) => <MuBH back={back} /> },
  meConSongAoMe: { than: ({ back }) => <AoMe back={back} d="#7E5C40" /> }, meConSongAoCanh: { than: ({ back }) => <AoMe back={back} d="#C2B498" /> }, meConSongAoBong: { than: ({ back }) => <AoBong back={back} /> },
  meConSongAoHa: { than: ({ back }) => <AoHa back={back} /> }, meConSongAoBlu: { than: ({ back }) => <AoBlu back={back} /> }, meConSongAoVuong: { than: ({ back }) => <AoVuong back={back} /> }, meConSongAoDen: { than: ({ back }) => <AoDen back={back} /> },
  meConSongAoMau: { than: ({ back }) => <AoMau back={back} /> }, meConSongMuMau: { dau: ({ back }) => <g><MatMau back={back} /><MuMau back={back} /></g> }, meConSongAoTang: { than: ({ back }) => <AoTang back={back} /> },
};
/* ---------- DÀN VAI (giọng ở scripts/build-me-con-song.py) ---------- */
const D = "#1E1614";
const TUAN: CharacterLook = { hair: "short", hairColor: "#241C1C", skin: DA_T, shirt: REU, pants: "#2E2C38", tap: "meConSongAoTuan", feet: "shoe" };
const ME: CharacterLook = { hair: "greyBun", hairColor: "#DAD6D0", skin: DA_ME, shirt: NAU, pants: "#2E2A34", wrinkles: true, build: "thin", tap: "meConSongAoMe", feet: "dep" };
const HA: CharacterLook = { hair: "bun", hairColor: "#241A1C", skin: DA_HA, shirt: THAN, pants: "#2A2630", tap: "meConSongAoHa", feet: "dep" };
export const VAI: Record<string, CharacterLook> = {
  csTuan: TUAN, csTuanTang: { ...TUAN, tap: "meConSongAoTuan meConSongKhanTang" }, csTuanXe: { ...TUAN, tap: "meConSongAoTuan meConSongMuBH" }, csTuanSau: { ...TUAN, hairColor: "#4A4446", shirt: "#8A7A62", tap: "meConSongAoTuan" },
  csMe: ME, csMeCanh: { ...ME, shirt: NGA, tap: "meConSongAoCanh" }, csMeBong: { ...ME, shirt: BONG, tap: "meConSongAoBong" },
  csHa: HA, csHaTang: { ...HA, shirt: "#3A3442", tap: "meConSongAoTang meConSongKhanTang" },
  csThom: { hair: "bun", hairColor: "#2E2220", skin: "#EFC8A6", shirt: BLU, pants: BLU_D, tap: "meConSongAoBlu", feet: "dep" },
  csVuong: { hair: "short", hairColor: "#3A3434", skin: "#D8A47E", shirt: "#74362A", pants: "#26222C", build: "stout", tap: "meConSongAoVuong", feet: "shoe" },
  csNo1: { hair: "short", hairColor: D, skin: "#B98462", shirt: "#33313C", pants: "#22202A", build: "stout", tap: "meConSongAoDen", feet: "shoe" }, csNo2: { hair: "bald", hairColor: D, skin: "#C48E68", shirt: "#4A3A3C", pants: "#22202A", tap: "meConSongAoDen", feet: "shoe" },
  csVo: { hair: "bun", hairColor: D, skin: "#EBC4A2", shirt: "#B85A5A", pants: "#2E2A34", feet: "shoe" }, csCon: { hair: "short", hairColor: D, skin: "#EFCBA8", shirt: "#4E88B8", pants: "#3A3A4A", feet: "shoe" },
  csXa: { hair: "short", hairColor: "#6A646A", skin: "#D8A880", shirt: "#E8ECEE", pants: "#2E3440", feet: "shoe" },
  csMau: { hair: "bun", hairColor: "#1A1214", skin: DA_MAU, shirt: DO, robe: DO, trim: KIM, pants: DO, tap: "meConSongAoMau meConSongMuMau", feet: "bare" },
};
Object.assign(LOP_GOC, LOP); Object.assign(TL_GOC, VAI);
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];

/** hồn mẹ ở cửa đền: hơi trong, quầng sáng mềm */
export const Hon: React.FC<RoiP> = (k) => <g>{!k.chiTay && <Quang x={k.x} y={k.y - 200 * k.s} r={250 * k.s} k={0.28} c="#DCE8FF" />}<Roi {...k} mo={0.93} /></g>;
/** CẬN MẶT: tâm mặt ở (x,y), R = bán kính đầu theo px; mồ hôi, má đỏ (bị tát), môi Mẫu son. Các trường khác như Roi */
export const Mat: React.FC<Omit<RoiP, "x" | "y" | "s"> & { x?: number; y?: number; R?: number; hoi?: boolean; ma5?: boolean }> = ({ x = 540, y = 840, R = 260, hoi, ma5, ...k }) => {
  const f = useCurrentFrame(), s = R / 50, X = (a: number) => x + (a - 100) * s, Y = (b: number) => y + (b - 84) * s;
  return <g><Roi {...k} x={x} y={y + 300 * s} s={s} khongT={k.t ? false : k.khongT ?? true} khongP={k.p ? false : k.khongP ?? true} />
    {hoi && [[64, 62, 0], [134, 58, 30], [142, 96, 55], [60, 104, 15]].map(([a, b, d], i) => { const t = ((f + d) % 80) / 80; return <path key={i} d={`M${X(a)} ${Y(b + t * 22)} q${-3.4 * s} ${6 * s} 0 ${7.4 * s} q${3.4 * s} ${-1.4 * s} 0 ${-7.4 * s}Z`} fill="#CDE9F8" stroke={L} strokeWidth={s * 0.6} opacity={t < 0.12 ? t * 8 : 1 - t * 0.8} />; })}
    {ma5 && <g opacity={0.6}><ellipse cx={X(130)} cy={Y(102)} rx={12 * s} ry={9 * s} fill="#E0523E" opacity={0.6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${X(120 + i * 2)} ${Y(94 + i * 5)} L${X(144)} ${Y(90 + i * 5.4)}`} stroke="#C2382A" strokeWidth={2.4 * s} strokeLinecap="round" />)}</g>}</g>;
};
