import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Thầy phán anh tài xế hai mươi năm xung tuổi với xe" (xung-tuoi-voi-xe, 25/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở XungTuoiChung.tsx; bối cảnh ở XungTuoiBai/Xe/Nha/Dien/Can.tsx. Khung rối Roi chép từ NhaMaNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc). */
export const L = "#2B2233";
export const useUid = () => `xungTuoi-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `xungTuoi${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `xungTuoi${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DA_TUAN = "#E6B890", DA_HUU = "#C8946C", DA_SI = "#D8A882", DA_AN = "#D6A47E", DA_DAU = "#CC9C76";
/** lam giá Ông Hoàng Bảy: áo lam thêu rồng, khăn xếp lam (DINH-HUONG-KENH mục 4) */
export const LAM = "#2E5C9E", LAM_D = "#1C3C70", LAM_S = "#6A94D0", KIM = "#E8C85A";
/** áo xanh công an (đồng phục cảnh sát, cổ có phù hiệu đỏ) */
export const XCA = "#5A6A3E";

/* ---------- áo, khăn, tóc vẽ đè ---------- */
/** áo khoác dù cũ màu rêu của anh Hựu: cổ bẻ, khóa kéo, hai túi hộp, miếng vá ở vai */
const AoKhoacCu: React.FC = () => <g strokeLinejoin="round"><path d="M78 128 L100 150 L122 128 L126 146 L100 160 L74 146Z" fill="#4E5636" stroke={L} strokeWidth={2.4} /><path d="M100 158 V262" stroke="#2E3420" strokeWidth={3} />{[[62, 196], [112, 196]].map(([x, y]) => <g key={x}><rect x={x} y={y} width={26} height={22} rx={2} fill="#5E6844" stroke={L} strokeWidth={1.8} /><path d={`M${x} ${y + 7} H${x + 26}`} stroke={L} strokeWidth={1.4} /></g>)}<rect x={124} y={148} width={16} height={14} fill="#6A7450" stroke={L} strokeWidth={1.4} transform="rotate(8 132 155)" /><path d="M58 250 H142" stroke="#2E3420" strokeWidth={5} /></g>;
/** áo phông xanh than + túi đeo chéo của phụ xe Tuân (túi đựng tiền vé, sổ) */
const AoPhuXe: React.FC = () => <g strokeLinejoin="round"><path d="M86 130 Q100 140 114 130" stroke="#000" strokeOpacity={0.3} strokeWidth={3} fill="none" /><path d="M128 136 L66 236" stroke="#1A1410" strokeWidth={8} /><path d="M128 136 L66 236" stroke="#5A4030" strokeWidth={5} /><rect x={50} y={224} width={44} height={32} rx={6} fill="#3A2A20" stroke={L} strokeWidth={2.4} /><path d="M52 236 H92" stroke="#C8A060" strokeWidth={2} /></g>;
/** áo da đen của ông Sĩ: ve áo bẻ to, bóng da, khuy đồng */
const AoDa: React.FC = () => <g strokeLinejoin="round"><path d="M82 128 L94 176 L100 150 L106 176 L118 128 L134 140 L112 200 H88 L66 140Z" fill="#2A2426" stroke={L} strokeWidth={2.2} /><path d="M92 136 L100 150 L108 136" fill="#E8E2D6" stroke={L} strokeWidth={1.6} /><path d="M70 160 Q66 200 70 240 M130 160 Q134 200 130 240" stroke="#FFF" strokeOpacity={0.16} strokeWidth={8} fill="none" />{[206, 228].map((y) => <circle key={y} cx={108} cy={y} r={3.2} fill="#C8A040" stroke={L} strokeWidth={1} />)}</g>;
/** áo the xám đen của thầy Ẩn: cổ đứng, khuy tết dọc giữa */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V140 Q100 146 84 140Z" fill="#2E2E36" stroke={L} strokeWidth={2.4} /><path d="M100 142 V262" stroke="#1E1E24" strokeWidth={3} />{[158, 180, 202, 224].map((y) => <path key={y} d={`M93 ${y} H107`} stroke="#D8CFB8" strokeWidth={3} strokeLinecap="round" />)}<path d="M60 150 Q100 160 140 150" stroke="#FFF" strokeOpacity={0.08} strokeWidth={8} fill="none" /></g>;
/** chòm râu dê thưa của thầy Ẩn */
const RauDe: React.FC<{ back: boolean }> = ({ back }) => back ? null : <path d="M92 124 Q100 150 108 124 Q104 130 100 130 Q96 130 92 124Z" fill="#3A3436" stroke={L} strokeWidth={1.6} strokeLinejoin="round" />;
/** áo giá Ông Hoàng Bảy: áo lam, vân kiên lam sẫm viền kim tuyến, rồng thêu kim tuyến trước ngực, đai lam nhạt */
const AoLam: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M58 138 Q100 182 142 138 L146 160 Q100 204 54 160Z" fill={LAM_D} stroke={L} strokeWidth={2.4} /><path d="M60 147 Q100 188 140 147" stroke={KIM} strokeWidth={2.8} fill="none" />{[66, 82, 100, 118, 134].map((x, i) => <circle key={x} cx={x} cy={153 + Math.sin((i / 4) * Math.PI) * 19} r={2.4} fill={KIM} />)}
  {!back && <g><path d="M86 132 L100 154 L114 132" stroke={KIM} strokeWidth={3} fill="none" />
    {/* rồng uốn chữ S trước ngực: thân vảy kim tuyến, đầu nhỏ, mây */}
    <path d="M74 236 Q70 212 90 206 Q112 200 108 184 Q104 172 118 168" stroke={KIM} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M74 236 Q70 212 90 206 Q112 200 108 184 Q104 172 118 168" stroke="#B8862A" strokeWidth={2} fill="none" strokeDasharray="3 4" />
    <path d="M116 162 l10 2 l-4 8 Z" fill={KIM} stroke="#8A6A1E" strokeWidth={1} />{[[80, 220], [98, 204], [110, 186]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l-6 -6 M${x} ${y} l6 -7`} stroke={KIM} strokeWidth={2} />)}
    {[[126, 230], [64, 196]].map(([x, y], i) => <path key={i} d={`M${x - 10} ${y} q5 -8 10 0 q5 -8 10 0`} stroke="#DCE6F4" strokeWidth={2.4} fill="none" />)}</g>}
  {back && <path d="M72 230 Q100 196 128 230" stroke={KIM} strokeWidth={4} fill="none" />}
  <path d="M54 222 Q100 232 146 222 L146 232 Q100 242 54 232Z" fill={LAM_S} stroke={L} strokeWidth={2} />{!back && <path d="M110 232 l-4 30 M120 232 l4 28" stroke={LAM_S} strokeWidth={5} strokeLinecap="round" />}
</g>;
/** khăn xếp lam: vành xếp nếp ngang ôm đầu, chóp tròn; nhìn sau thấy nếp và gáy tóc bạc dưới khăn */
const KhanXepLam: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M46 74 Q42 26 100 22 Q158 26 154 74 Q100 60 46 74Z" fill={LAM} stroke={L} strokeWidth={3} />
  {[34, 46, 58].map((y, i) => <path key={y} d={`M${49 - i} ${y + 10} Q100 ${y - 8} ${151 + i} ${y + 10}`} stroke={LAM_D} strokeWidth={3.4} fill="none" />)}
  <path d="M50 70 Q100 54 150 70" stroke={LAM_S} strokeWidth={2.4} fill="none" />
  {back && <path d="M58 72 Q100 64 142 72 L140 82 Q100 74 60 82Z" fill={LAM_D} stroke={L} strokeWidth={2} />}
</g>;
/** áo cánh trắng của ông Đẩu lúc chưa khai khăn */
const AoTrang: React.FC = () => <g><path d="M86 130 L100 146 L114 130" stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" />{[158, 182, 206].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#DCD6C8" stroke={L} strokeWidth={1} />)}</g>;
/** đồng phục công an: hai túi ngực nắp, phù hiệu đỏ ở cổ, cầu vai */
const AoCongAn: React.FC = () => <g strokeLinejoin="round"><path d="M82 128 L100 146 L118 128" fill="none" stroke={L} strokeWidth={2} />{[84, 116].map((x) => <path key={x} d={`M${x - 8} 132 l8 8 l8 -8`} fill="#C8241E" stroke={L} strokeWidth={1.4} />)}{[66, 108].map((x) => <g key={x}><rect x={x} y={160} width={26} height={24} fill="#4E5E34" stroke={L} strokeWidth={1.6} /><path d={`M${x - 2} 160 H${x + 28} L${x + 26} 170 H${x}Z`} fill="#46542E" stroke={L} strokeWidth={1.4} /></g>)}<path d="M100 146 V262" stroke="#46542E" strokeWidth={2.6} />{[56, 128].map((x) => <rect key={x} x={x} y={136} width={16} height={8} fill="#C8A040" stroke={L} strokeWidth={1} />)}</g>;
/** mũ kê pi công an: chóp xanh, vành đen, dải đỏ, quốc huy tròn vàng */
const MuCongAn: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M40 52 Q40 18 100 14 Q160 18 160 52 Q100 40 40 52Z" fill={XCA} stroke={L} strokeWidth={3} /><path d="M48 52 Q100 42 152 52 L150 66 Q100 56 50 66Z" fill="#C8241E" stroke={L} strokeWidth={2.4} />{!back && <g><path d="M50 64 Q100 56 150 64 Q140 80 100 78 Q60 80 50 64Z" fill="#141414" stroke={L} strokeWidth={2.4} /><circle cx={100} cy={40} r={9} fill="#E8C24A" stroke={L} strokeWidth={1.6} /><circle cx={100} cy={40} r={4} fill="#C8241E" /></g>}</g>;
/** áo bảo hộ thợ: xanh than, dải phản quang ngang ngực */
const AoBaoHo: React.FC = () => <g><path d="M56 190 H144" stroke="#D8DCE0" strokeWidth={8} /><path d="M56 190 H144" stroke="#F2E23A" strokeWidth={3} /><path d="M100 140 V262" stroke="#1A2238" strokeWidth={3} /></g>;
/** mũ lưỡi trai: chóp tròn, lưỡi trước. c màu */
const MuLuoiTrai: React.FC<{ back: boolean; c: string }> = ({ back, c }) => <g strokeLinejoin="round"><path d="M46 66 Q44 24 100 22 Q156 24 154 66 Q100 52 46 66Z" fill={c} stroke={L} strokeWidth={3} />{!back && <path d="M54 64 Q100 54 150 64 Q170 70 168 80 Q110 70 52 78Z" fill={c} stroke={L} strokeWidth={2.6} />}<circle cx={100} cy={24} r={4} fill={c} stroke={L} strokeWidth={1.4} /></g>;
/** áo nỉ có mũ trùm của thằng Kình: mũ gập sau cổ, dây rút, túi bụng */
const AoNi: React.FC = () => <g strokeLinejoin="round"><path d="M74 132 Q100 150 126 132 Q122 146 100 152 Q78 146 74 132Z" fill="#6A6A72" stroke={L} strokeWidth={2} /><path d="M92 150 v26 M108 150 v26" stroke="#E8E8EC" strokeWidth={2.4} /><path d="M70 214 H130 L124 250 H76Z" fill="none" stroke="#4A4A52" strokeWidth={3} /></g>;
/** áo len cài khuy của vợ anh Hựu */
const AoLenCai: React.FC = () => <g><path d="M88 130 L100 170 L112 130" stroke="#5A2A2A" strokeWidth={3} fill="none" />{[180, 204, 228].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#E8D8C0" stroke={L} strokeWidth={1} />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${64 + i * 22} 170 v80`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}</g>;
/** áo the đen cung văn: khuy tết */
const AoDen: React.FC = () => <g><path d="M100 140 V262" stroke="#14121A" strokeWidth={3} />{[160, 186, 212].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8B890" strokeWidth={3} strokeLinecap="round" />)}</g>;
/** ba lô đeo vai của khách: quai trước ngực */
const QuaiBaLo: React.FC = () => <g><path d="M70 136 Q66 190 74 240 M130 136 Q134 190 126 240" stroke="#1E1E24" strokeWidth={7} fill="none" /></g>;
const BaLoSau: React.FC<{ f: number }> = () => <rect x={58} y={150} width={84} height={104} rx={16} fill="#3A4A6A" stroke={L} strokeWidth={3} />;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  xungTuoiAoKhoacCu: { than: ({ back }) => (back ? null : <AoKhoacCu />) }, xungTuoiAoPhuXe: { than: ({ back }) => (back ? null : <AoPhuXe />) },
  xungTuoiAoDa: { than: ({ back }) => (back ? null : <AoDa />) }, xungTuoiAoThe: { than: ({ back }) => (back ? null : <AoThe />) },
  xungTuoiRauDe: { dau: ({ back }) => <RauDe back={back} /> }, xungTuoiAoLam: { than: ({ back }) => <AoLam back={back} /> }, xungTuoiKhanXep: { dau: ({ back }) => <KhanXepLam back={back} /> },
  xungTuoiAoTrang: { than: ({ back }) => (back ? null : <AoTrang />) }, xungTuoiAoCA: { than: ({ back }) => (back ? null : <AoCongAn />) }, xungTuoiMuCA: { dau: ({ back }) => <MuCongAn back={back} /> },
  xungTuoiAoBaoHo: { than: ({ back }) => (back ? null : <AoBaoHo />) }, xungTuoiMuTho: { dau: ({ back }) => <MuLuoiTrai back={back} c="#2A3450" /> }, xungTuoiMuDo: { dau: ({ back }) => <MuLuoiTrai back={back} c="#A8302A" /> },
  xungTuoiAoNi: { than: ({ back }) => (back ? null : <AoNi />) }, xungTuoiAoLen: { than: ({ back }) => (back ? null : <AoLenCai />) }, xungTuoiAoDen: { than: ({ back }) => (back ? null : <AoDen />) },
  xungTuoiBaLo: { than: ({ back }) => (back ? null : <QuaiBaLo />), sau: BaLoSau },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-xung-tuoi-voi-xe.py) ----------
 * TUÂN 24 (người kể, phụ xe): tóc đen ngắn rối, áo phông xanh than, túi đeo chéo, quần bò · ANH HỰU 46 (tài xế): tóc ngắn đen lốm đốm bạc, râu lún phún, áo khoác dù rêu cũ
 * ÔNG SĨ 60+ (chủ xe): béo, tóc chải ngược muối tiêu, áo da đen, sơ mi trắng · THẦY ẨN 50+: gầy, kính, râu dê, áo the xám đen
 * ÔNG ĐẨU 70+ (thanh đồng của điện): gầy, tóc bạc, áo cánh trắng; giá Ông Hoàng Bảy: áo lam thêu rồng, khăn xếp lam
 * KÌNH 20+ (cháu chủ): áo nỉ xám · CHỊ HỰU 44: tóc búi, áo len nâu đỏ · CON GÁI 17: tóc dài, áo len hồng
 * BÁC ĐOÀI (phụ xe cũ, tóc bạc), ANH THẢN (tay bó bột) · hai thợ lạ áo bảo hộ · công an · khách k1–k6 · cung văn, hầu dâng · ông chủ nhà xe nhỏ · người đòi nợ */
const D = "#1F181E";
const TUAN: CharacterLook = { hair: "messy", hairColor: "#1E1614", skin: DA_TUAN, shirt: "#2A3450", pants: "#3E5276", tap: "xungTuoiAoPhuXe", feet: "dep" };
const HUU: CharacterLook = { hair: "short", hairColor: "#4A4446", skin: DA_HUU, shirt: "#5E6844", pants: "#2E2C30", wrinkles: true, build: "thin", stubble: "#3A3034", tap: "xungTuoiAoKhoacCu", feet: "dep" };
const SI: CharacterLook = { hair: "short", hairColor: "#8A8488", skin: DA_SI, shirt: "#2A2426", pants: "#2A2A30", wrinkles: true, build: "stout", tap: "xungTuoiAoDa", feet: "shoe" };
const AN: CharacterLook = { hair: "short", hairColor: "#3A3436", skin: DA_AN, shirt: "#3A3A44", robe: "#3A3A44", pants: "#2A2A30", build: "thin", glasses: true, tap: "xungTuoiAoThe xungTuoiRauDe", feet: "shoe" };
const DAU: CharacterLook = { hair: "short", hairColor: "#D8D4CE", skin: DA_DAU, shirt: "#EEE8DA", pants: "#EEE8DA", robe: "#EEE8DA", wrinkles: true, build: "thin", tap: "xungTuoiAoTrang", feet: "bare" };
const K_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A7A9A", pants: "#3B3540", feet: "dep", ...k });
export const TL: Record<string, CharacterLook> = {
  tuan: TUAN, huu: HUU, si: SI, an: AN, dau: DAU,
  dauLam: { ...DAU, shirt: LAM, robe: LAM, pants: LAM, trim: KIM, tap: "xungTuoiAoLam xungTuoiKhanXep" },
  kinh: { hair: "short", hairColor: D, skin: "#DCAE88", shirt: "#7A7A82", pants: "#2E3446", tap: "xungTuoiAoNi", feet: "dep" },
  vo: { hair: "bun", hairColor: "#2E2426", skin: "#DDB08C", shirt: "#8A3A3A", pants: "#2E2A30", wrinkles: true, tap: "xungTuoiAoLen", feet: "dep" },
  con: { hair: "long", hairColor: "#1E1614", skin: "#EFC8A8", shirt: "#E890A8", pants: "#3A4A6A", feet: "dep" },
  doai: { hair: "short", hairColor: "#CFCBC6", skin: "#C89470", shirt: "#7A6A54", pants: "#3A3438", wrinkles: true, build: "thin", feet: "dep" },
  than: { hair: "short", hairColor: D, skin: "#CC9A70", shirt: "#9A5A3A", pants: "#2E3446", boBot: true, feet: "dep" },
  tho1: { hair: "short", hairColor: D, skin: "#C88E64", shirt: "#26304A", pants: "#26304A", tap: "xungTuoiAoBaoHo xungTuoiMuTho", feet: "shoe" },
  tho2: { hair: "short", hairColor: D, skin: "#D8A47C", shirt: "#26304A", pants: "#26304A", build: "stout", tap: "xungTuoiAoBaoHo xungTuoiMuDo", feet: "shoe" },
  ca: { hair: "short", hairColor: D, skin: "#D4A27A", shirt: XCA, pants: XCA, tap: "xungTuoiAoCA xungTuoiMuCA", feet: "shoe" },
  chu: { hair: "short", hairColor: "#5A5458", skin: "#C8966E", shirt: "#3A5A7A", pants: "#2E2C30", wrinkles: true, feet: "dep" },
  no: { hair: "short", hairColor: D, skin: "#D8A47E", shirt: "#E8E4DA", pants: "#2A2A30", build: "stout", feet: "shoe" },
  cv: { hair: "short", hairColor: "#CFCBC6", skin: "#D2A078", shirt: "#2A2832", robe: "#2A2832", pants: "#F1ECE0", wrinkles: true, headwear: "khanDong", hatColor: "#1E1A24", tap: "xungTuoiAoDen" },
  hau1: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#3A6AA8", robe: "#3A6AA8", pants: "#F1ECE0", trim: "#E8D28A" },
  hau2: { hair: "bun", hairColor: "#3A2E2A", skin: "#DDB088", shirt: "#3A6AA8", robe: "#3A6AA8", pants: "#F1ECE0", trim: "#E8D28A" },
  k1: K_({ hair: "bun", shirt: "#9A4E6A", skin: "#E8C09C", tap: "xungTuoiBaLo" }), k2: K_({ hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", wrinkles: true }),
  k3: K_({ hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", wrinkles: true }), k4: K_({ shirt: "#B87A3A", tap: "xungTuoiBaLo" }),
  k5: K_({ hair: "long", shirt: "#5A86A8", skin: "#EFCBAC" }), k6: K_({ hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#C8963E" }),
  k7: K_({ hair: "messy", shirt: "#3A3A42", skin: "#C48E64", tap: "xungTuoiBaLo" }), k8: K_({ hair: "long", hairColor: "#3A2A22", shirt: "#C85A5A", skin: "#E6BC98" }),
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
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
