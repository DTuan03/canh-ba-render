import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Chú tôi giả mù tám năm ở cổng đền" (23/12/2026): NGƯỜI, áo mũ, đồ cầm tay. Đồ vật, bối cảnh ở GiaMuChung.tsx.
 * CHÚ ĐẢN: gầy, da sạm, áo nâu bạc, KÍNH RÂM tròng đen gọng vàng hơi lệch, gậy tre; chân phải bó nẹp (cảnh 5), về sau đi tập tễnh. Tóc đen tới cảnh 10, BẠC từ cảnh 11.
 * MẮT ĐỤC: lòng đen mờ xám như sương, nhìn chệch sang bên; không ghê, không đỏ (chú ở 29–31, bà Hến 16–17).
 * ÔNG DỰC: sơ mi trắng bụng phệ, dây chuyền vàng, tóc chải bóng. GIÁ CÔ NĂM (bà Nhự): áo hầu xanh ngọc, khăn vành xanh. */
const L = "#2B2233";
export const useUid = () => `giaMu-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const DA_TUE = "#D6A27A", DA_DAN = "#B9845E", DA_DUC = "#E6B892", DA_HEN = "#D2A684", DA_NHU = "#EEC8A4", AO_CO = "#22A08A", KHAN_CO = "#178270";

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `giaMu${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** giaMuMieng<n>: miệng nghiêm đè lên người nói ở cảnh story n, tự khớp nhịp giọng (script dựng tự gắn) */
const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`giaMuMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- kính râm, mắt đục, băng mắt ---------- */
/** KÍNH RÂM của chú Đản: tròng đen bóng, gọng vàng, lệch xuống bên phải một chút */
export const KinhRam: React.FC<{ r?: number }> = ({ r = 3 }) => <g transform={`rotate(${r} 100 88)`} strokeLinejoin="round"><path d="M52 82 L70 84 M148 82 L130 84" stroke="#C89A3A" strokeWidth={4} /><path d="M70 78 Q84 74 96 79 Q98 96 86 100 Q70 100 70 78Z M104 79 Q116 74 130 78 Q130 100 114 100 Q102 96 104 79Z" fill="#14161C" stroke="#C89A3A" strokeWidth={3.2} /><path d="M96 82 Q100 78 104 82" stroke="#C89A3A" strokeWidth={3.2} fill="none" /><path d="M76 82 L84 80 M110 82 L118 80" stroke="#8A9AB8" strokeWidth={3} strokeLinecap="round" opacity={0.8} /></g>;
/** MẮT ĐỤC: lòng đen phủ màng xám sữa, nhìn chệch (lech < 0: sang trái khung). Không ghê. */
export const MatDuc: React.FC<{ da: string; lech?: number }> = ({ da, lech = -4 }) => <g>{[85, 115].map((c) => <g key={c}><ellipse cx={c} cy={86} rx={10} ry={9} fill={da} /><ellipse cx={c} cy={86.5} rx={8.4} ry={5.6} fill="#F4F2EE" stroke={L} strokeWidth={2.2} /><circle cx={c + lech} cy={87} r={4.6} fill="#9AA6AE" /><circle cx={c + lech} cy={87} r={4.6} fill="#E8ECEE" opacity={0.55} /><circle cx={c + lech + 1.5} cy={85.4} r={1.3} fill="#FFF" opacity={0.7} /></g>)}</g>;
const BangMat: React.FC = () => <g strokeLinejoin="round"><path d="M50 76 Q100 66 150 76" stroke="#EDEAE2" strokeWidth={8} fill="none" /><path d="M50 76 Q100 66 150 76" stroke={L} strokeWidth={1.4} fill="none" opacity={0.4} /><ellipse cx={116} cy={87} rx={15} ry={13} fill="#FBFAF6" stroke={L} strokeWidth={2.4} /><path d="M106 82 L126 92 M106 92 L126 82" stroke="#D8D2C6" strokeWidth={2} /></g>;

/* ---------- áo ---------- */
/** Ông Dực: sơ mi trắng căng bụng, túi ngực cài bút, dây chuyền vàng */
const AoDuc: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{back ? <path d="M52 200 Q44 236 56 262 H144 Q156 236 148 200" fill="#F4F2EC" stroke={L} strokeWidth={3} /> : <g><path d="M54 196 Q40 236 58 264 H142 Q160 236 146 196Z" fill="#F7F5F0" stroke={L} strokeWidth={3} /><path d="M100 150 V262" stroke="#C8C4BC" strokeWidth={2.4} />{[172, 198, 222, 246].map((y) => <circle key={y} cx={100 + (y > 200 ? 3 : 0)} cy={y} r={3} fill="#FFF" stroke={L} strokeWidth={1.4} />)}<path d="M112 160 H134 V180 H112Z" fill="none" stroke="#C8C4BC" strokeWidth={2.2} /><path d="M120 152 V170" stroke="#2A56B0" strokeWidth={3.6} strokeLinecap="round" /><path d="M84 132 Q100 156 116 132" stroke="#E8B830" strokeWidth={3} fill="none" /><path d="M64 232 Q100 248 136 232" stroke="#DAD6CE" strokeWidth={3} fill="none" /></g>}</g>;
/** Nẹp chân phải (chân bên trái khung): hai thanh gỗ, băng trắng quấn */
const Nep: React.FC = () => <g strokeLinejoin="round"><rect x={66} y={274} width={36} height={84} rx={6} fill="#F2EEE4" stroke={L} strokeWidth={2.6} />{[284, 300, 316, 332, 348].map((y) => <path key={y} d={`M66 ${y} L102 ${y + 6}`} stroke="#CFC8B8" strokeWidth={2.2} />)}<rect x={62} y={270} width={7} height={92} fill="#B88A54" stroke={L} strokeWidth={2} /><rect x={99} y={270} width={7} height={92} fill="#B88A54" stroke={L} strokeWidth={2} /></g>;
/** Micro cài cổ áo: đầu micro đen có lông gió, kẹp bạc, dây chạy xuống */
const Mic: React.FC = () => <g><path d="M120 150 Q130 190 126 258" stroke="#1A1A20" strokeWidth={2.4} fill="none" /><rect x={114} y={136} width={12} height={8} rx={2} fill="#B8BEC8" stroke={L} strokeWidth={1.6} /><ellipse cx={120} cy={146} rx={8} ry={10} fill="#22242C" stroke={L} strokeWidth={2} /><path d="M114 142 q6 -4 12 0 M114 148 q6 -4 12 0" stroke="#4A4E5A" strokeWidth={1.6} fill="none" /></g>;
/** Áo nâu bạc của chú Đản: hai túi, mảng bạc màu vai */
const AoDan: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M64 170 H86 V194 H64Z M114 170 H136 V194 H114Z" fill="none" stroke="#5A4630" strokeWidth={2.4} /><path d="M100 146 V258" stroke="#5A4630" strokeWidth={2.2} />{[166, 196, 226].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#D8C8A8" stroke={L} strokeWidth={1.2} />)}<path d="M60 140 Q72 134 84 138 L80 152 Q70 150 60 152Z" fill="#A89070" opacity={0.6} /><path d="M80 222 l8 4 l-2 8" stroke="#5A4630" strokeWidth={1.8} fill="none" /></g>;
/** Áo phông Tuệ có in chữ mờ (không thương hiệu) */
const AoTue: React.FC<{ back: boolean; mau: string }> = ({ back, mau }) => back ? null : <g><path d="M84 132 Q100 146 116 132" stroke={mau} strokeWidth={5} fill="none" /><path d="M78 184 H122 M82 196 H118" stroke={mau} strokeWidth={4} opacity={0.6} strokeLinecap="round" /></g>;
/** áo blouse bác sĩ: ve áo, túi, ống nghe */
const Blouse: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M82 130 L100 168 L118 130" stroke={L} strokeWidth={2.4} fill="#6E9EC8" /><path d="M100 168 V260" stroke="#C8CCD4" strokeWidth={2.4} /><path d="M112 200 H136 V222 H112Z" fill="none" stroke="#C8CCD4" strokeWidth={2.2} /><path d="M80 136 Q70 190 92 206 Q100 212 106 204" stroke="#2A2E3A" strokeWidth={3.4} fill="none" /><circle cx={106} cy={204} r={6} fill="#B8BEC8" stroke={L} strokeWidth={1.6} /></g>;

/* ---------- đồ cầm tay (gốc = bàn tay) ---------- */
const KinhTay: React.FC = () => <g transform="translate(-8 -24) scale(0.9)"><KinhRam r={-8} /></g>;
export const La: React.FC<{ s?: number; r?: number }> = ({ s = 1, r = 0 }) => <g transform={`rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 Q-30 -26 -8 -70 Q22 -40 0 0Z" fill="#2FA85A" stroke={L} strokeWidth={3} /><path d="M0 0 Q-6 -36 -8 -66 M-3 -22 L-14 -30 M-5 -40 L-16 -48 M-2 -28 L6 -36 M-4 -48 L4 -54" stroke="#1C6A3A" strokeWidth={2} fill="none" /><path d="M-14 -40 Q-16 -52 -10 -58" stroke="#B8F0C8" strokeWidth={2.4} fill="none" strokeLinecap="round" /><circle cx={-12} cy={-28} r={2.6} fill="#DFF4FF" /><circle cx={-4} cy={-56} r={2} fill="#DFF4FF" /></g>;
const DenPin: React.FC<{ f: number }> = ({ f }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF6C8" stopOpacity={0.75} /><stop offset="100%" stopColor="#FFF6C8" stopOpacity={0} /></linearGradient></defs><path d={`M14 6 L260 ${70 + Math.sin(f / 20) * 6} L260 ${150 + Math.sin(f / 20) * 6} L14 18Z`} fill={`url(#${id})`} /><rect x={-14} y={2} width={30} height={14} rx={4} fill="#3A4A6A" stroke={L} strokeWidth={2.4} /><rect x={14} y={0} width={6} height={18} rx={2} fill="#C8D0DC" stroke={L} strokeWidth={2} /></g>; };
const Tien: React.FC = () => <g transform="rotate(-12)"><rect x={-30} y={-46} width={62} height={30} rx={3} fill="#5AA8C8" stroke={L} strokeWidth={2.4} /><circle cx={12} cy={-31} r={8} fill="#8ACAE0" stroke="#3A7A9A" strokeWidth={1.6} /><text x={-24} y={-24} fontSize={10} fontWeight={800} fill="#1E4A6A" fontFamily="Be Vietnam Pro, sans-serif">500</text></g>;
const Gay: React.FC = () => <g><path d="M0 -40 L6 140" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d="M0 -40 L6 140" stroke="#D8B868" strokeWidth={6} strokeLinecap="round" />{[-4, 40, 88].map((y) => <path key={y} d={`M-5 ${y} l12 1`} stroke="#8A6A2A" strokeWidth={3} />)}</g>;
const Phieu: React.FC = () => <g transform="rotate(-6)"><rect x={-34} y={-58} width={70} height={46} rx={3} fill="#FFF6D8" stroke={L} strokeWidth={2.4} /><rect x={-34} y={-58} width={70} height={11} fill="#22A08A" /><path d="M-26 -38 H26 M-26 -30 H18 M-26 -22 H22" stroke="#8A7A5A" strokeWidth={2.2} /><circle cx={22} cy={-22} r={7} fill="none" stroke="#D02A1A" strokeWidth={2.2} /></g>;
const MayQuayTay: React.FC<{ f: number }> = ({ f }) => <g transform="translate(-10 -30)" strokeLinejoin="round"><rect x={-40} y={-30} width={84} height={48} rx={8} fill="#26282E" stroke={L} strokeWidth={3} /><circle cx={52} cy={-6} r={18} fill="#3A3E48" stroke={L} strokeWidth={3} /><circle cx={52} cy={-6} r={9} fill="#5A8AC8" /><rect x={-30} y={-46} width={30} height={14} rx={3} fill="#3A3E48" stroke={L} strokeWidth={2} /><circle cx={-30} cy={-18} r={4} fill={f % 30 < 15 ? "#FF3A2A" : "#6A1A14"} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  giaMuKinh: { truoc: () => <KinhRam /> },
  giaMuMatDuc: { truoc: () => <MatDuc da={DA_DAN} lech={-4.5} /> },
  giaMuMatDucHen: { truoc: () => <MatDuc da={DA_HEN} lech={3} /> },
  giaMuBangMat: { dau: ({ back }) => (back ? null : <BangMat />) },
  giaMuDuc: { than: ({ back }) => <AoDuc back={back} /> },
  giaMuDan: { than: ({ back }) => <AoDan back={back} /> },
  giaMuNep: { than: () => <Nep /> },
  giaMuMic: { than: ({ back }) => (back ? null : <Mic />) },
  giaMuTue19: { than: ({ back }) => <AoTue back={back} mau="#B8862A" /> },
  giaMuTue: { than: ({ back }) => <AoTue back={back} mau="#2A4A66" /> },
  giaMuBlouse: { than: ({ back }) => <Blouse back={back} /> },
  giaMuKinhTay: { tay: () => <KinhTay /> }, giaMuLa: { tay: () => <La s={1} r={20} /> }, giaMuDenPin: { tay: ({ f }) => <DenPin f={f} /> }, giaMuTien: { tay: () => <Tien /> },
  giaMuGay: { tay: () => <Gay /> }, giaMuPhieu: { tay: () => <Phieu /> }, giaMuMayQuay: { tay: ({ f }) => <MayQuayTay f={f} /> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-gia-mu-cong-den.py, script đọc thẳng TL) ---------- */
const DAN: CharacterLook = { hair: "short", hairColor: "#1E1A1E", skin: "#B9845E", shirt: "#8A7356", pants: "#3E3A36", build: "thin", gaunt: true, stubble: "#3E3430", collar: "canh", tap: "giaMuDan giaMuKinh" };
const BAC = { hairColor: "#CFCBC4", stubble: "#9A948E", wrinkles: true };
const TUE: CharacterLook = { hair: "messy", hairColor: "#201A20", skin: "#D6A27A", shirt: "#3E78A0", pants: "#34343E", stubble: "#5A4A44", tap: "giaMuTue" };
const DUC: CharacterLook = { hair: "short", hairColor: "#141014", skin: "#E6B892", shirt: "#F7F5F0", pants: "#2A2A36", build: "stout", collar: "soMi", feet: "shoe", tap: "giaMuDuc" };
const HEN: CharacterLook = { hair: "greyBun", hairColor: "#E2DED8", skin: "#D2A684", shirt: "#7A6A9A", pants: "#2F2A33", wrinkles: true, hunch: true, headwear: "moQua", hatColor: "#3A3040", collar: "canh", tap: "giaMuMatDucHen" };
const NHU: CharacterLook = { hair: "bun", hairColor: "#1E1A1E", skin: "#EEC8A4", shirt: "#22A08A", robe: "#22A08A", belt: "#F2C84A", pants: "#F1ECE0", hauDong: true, thread: "#F2D46A", headwear: "khanVanh", hatColor: "#178270" };
const DT = "#1F181E";
export const TL: Record<string, CharacterLook> = {
  dan: DAN, danTran: { ...DAN, tap: "giaMuDan" }, danNep: { ...DAN, tap: "giaMuDan giaMuNep" }, danGay: { ...DAN, prop: "tap:giaMuGay" }, danTien: { ...DAN, prop: "tap:giaMuTien" },
  danBac: { ...DAN, ...BAC }, danBacTran: { ...DAN, ...BAC, tap: "giaMuDan" },danBacGay: { ...DAN, ...BAC, prop: "tap:giaMuGay" }, danBacMic: { ...DAN, ...BAC, tap: "giaMuDan giaMuKinh giaMuMic" }, danBacTien: { ...DAN, ...BAC, prop: "tap:giaMuTien" },
  danMu: { ...DAN, ...BAC, tap: "giaMuDan giaMuMatDuc" }, danMuMic: { ...DAN, ...BAC, tap: "giaMuDan giaMuMatDuc giaMuMic" },
  tue19: { ...TUE, stubble: undefined, shirt: "#E2B444", pants: "#3E4660", tap: "giaMuTue19" }, tue19Gay: { ...TUE, stubble: undefined, shirt: "#E2B444", pants: "#3E4660", tap: "giaMuTue19", prop: "tap:giaMuGay" },
  tue19Den: { ...TUE, stubble: undefined, shirt: "#E2B444", pants: "#3E4660", tap: "giaMuTue19", prop: "tap:giaMuDenPin" }, tue19Ganh: { ...TUE, stubble: undefined, shirt: "#E2B444", pants: "#3E4660", tap: "giaMuTue19", prop: "ganh" },
  tue: TUE, tueLa: { ...TUE, prop: "tap:giaMuLa" }, tueDen: { ...TUE, prop: "tap:giaMuDenPin" }, tueTien: { ...TUE, prop: "tap:giaMuTien" }, tueChoi: { ...TUE, prop: "choiDot" },
  duc: DUC, ducKinh: { ...DUC, prop: "tap:giaMuKinhTay" }, ducPhieu: { ...DUC, prop: "tap:giaMuPhieu" },
  hen: HEN, henBang: { ...HEN, hunch: false, tap: "giaMuBangMat" }, nhu: NHU, nhuPhu: { ...NHU, headwear: "phuDien", hatColor: "#C8281E" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true }, toi: { hair: "messy", hairColor: DT, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E" },
  chau: { hair: "haiBim", hairColor: DT, skin: "#E8C4A0", shirt: "#E86A8A", pants: "#3A4A6A", child: true },
  quay: { hair: "short", hairColor: DT, skin: "#CE9C74", shirt: "#26282E", pants: "#3A3A44", headwear: "muCoi", hatColor: "#3A3E48", prop: "tap:giaMuMayQuay" },
  bs: { hair: "short", hairColor: "#5A5458", skin: "#E8C4A0", shirt: "#F6F8FA", pants: "#5A6A7A", glasses: true, tap: "giaMuBlouse" },
  hd1: { hair: "bun", hairColor: DT, skin: "#F0CFB2", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#22A08A", pants: "#F1ECE0", headwear: "khanVan", hatColor: "#178270" }, hd2: { hair: "short", hairColor: DT, skin: "#E2B892", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#22A08A", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#178270" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#5A2E3E", robe: "#5A2E3E", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#2A1A22", prop: "dan" },
  k1: { hair: "short", hairColor: DT, skin: "#CE9C74", shirt: "#C8603A", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: DT, skin: "#EFC8A6", shirt: "#E8C24A", pants: "#33303A" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#9A4E7A", pants: "#33303A", wrinkles: true },
  k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#F0E2C0", pants: "#4A443C", wrinkles: true, collar: "canh" }, k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#7AA8E0", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: DT, skin: "#C88E66", shirt: "#4A6A3E", pants: "#33303A", stubble: "#4A3A34" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#D8784A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#5E62A0", pants: "#33303A", wrinkles: true, glasses: true },
  tho1: { hair: "short", hairColor: DT, skin: "#B98058", shirt: "#E89A3A", pants: "#3A3A44", feet: "bare" }, tho2: { hair: "messy", hairColor: DT, skin: "#C8936A", shirt: "#6A8AA8", pants: "#3A3A44", feet: "bare" },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; r?: number; them?: Partial<CharacterLook>; talk?: boolean; mo?: number };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, r, them, talk, mo }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước (học từ GiaNhapNguoi.tsx) ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "duc"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; kinh?: boolean; flip?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384. t/p = điểm bàn tay bên trái/phải KHUNG (tọa độ khung). mat "duc" = mắt đục nhìn chệch. ngoi = ngồi bệt duỗi chân */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, kinh, flip }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").filter((k) => k !== "giaMuKinh" && !k.startsWith("giaMuMatDuc")).map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {look.hauDong && <g><path d="M70 136 Q100 170 130 136 L126 160 Q100 186 74 160Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /><path d="M52 218 H148 V232 H52Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /></g>}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{look.gaunt && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        <Hair look={look} />{look.headwear === "khanVanh" && <g><path d="M48 66 Q100 20 152 66 Q100 44 48 66Z" fill={look.hatColor} stroke={L} strokeWidth={3} /><path d="M52 64 Q100 30 148 64" stroke="#F2D46A" strokeWidth={3} fill="none" /></g>}{look.headwear === "moQua" && <path d="M46 84 Q40 26 100 22 Q160 26 154 84 Q150 52 100 46 Q50 52 46 84Z" fill={look.hatColor} stroke={L} strokeWidth={3} />}
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "duc" ? <MatDuc da={da} lech={nhin || -4.5} /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        {kinh && <KinhRam />}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
