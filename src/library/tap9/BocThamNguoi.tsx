import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Bốc thăm lộc Cô" (23/12/2026): NGƯỜI, áo mũ. Đồ vật ở BocThamChung.tsx.
 * BÉ SẺ (9 tuổi, năm đầu 6 tuổi): tóc hai bím buộc nơ vàng, áo cánh xanh bạc hà, quần lam; KHĂN ĐỎ bịt mắt (bocThamKhanMat).
 * CHỊ MẬN (34): gầy, da sạm, búi tóc thấp, áo cánh nâu đất có miếng vá vai, khăn vuông bạc màu.
 * THẦY KHẢM (58): đậm người, khăn xếp đen, áo the đen hạt vân, khuy vàng; lúc mất chức: áo sơ mi bạc, đầu trần.
 * CẬU TÚ (30): tóc vuốt dựng, áo sơ mi hoa lam, dây chuyền vàng.
 * GIÁ CÔ CHÍN (chị đồng Huyền): áo hồng đào, vân kiên hồng thẫm viền kim tuyến, hoa đào thêu, khăn vấn hồng, hoa tai vàng, quạt lụa hồng. */
export const L = "#2B2233";
export const useUid = () => `bocTham-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const HONG = "#F49AB4", HONG_D = "#D2577E", HONG_T = "#FFD6E2", VANG = "#F2C14E", DA_SE = "#F0CDAE", DA_MAN = "#D9A57E", DA_KHAM = "#D6A27C", DA_TU = "#E2B892", DA_HUYEN = "#F3D3BE";
export const AO_SE = "#7FD1B9", AO_MAN = "#A0674A", AO_THE = "#24202C", AO_TU = "#3F74C8";

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `bocTham${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn, giận: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** bocThamMieng<n>: đè miệng nghiêm lên nhân vật trong story ở cảnh n */
export const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`bocThamMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- áo, khăn ---------- */
/** hoa đào năm cánh thêu */
export const HoaDao: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 5, c = HONG_T }) => <g transform={`translate(${x} ${y})`}>{vach(5).map((_, i) => <circle key={i} cx={Math.cos((i * 72 - 90) * Math.PI / 180) * r * 0.9} cy={Math.sin((i * 72 - 90) * Math.PI / 180) * r * 0.9} r={r * 0.62} fill={c} />)}<circle r={r * 0.38} fill={VANG} /></g>;
/** áo giá Cô Chín: cổ giao lĩnh trắng viền vàng, vân kiên hồng thẫm lượn sóng, hoa đào thêu, đai hồng thẫm tua vàng */
const AoCo: React.FC<{ back: boolean; f: number }> = ({ back, f }) => <g strokeLinejoin="round">
  <path d="M54 140 Q100 128 146 140 L150 176 Q138 190 126 180 Q114 196 100 184 Q86 196 74 180 Q62 190 50 176Z" fill={HONG_D} stroke={L} strokeWidth={2.6} />
  <path d="M54 146 Q100 134 146 146 M52 172 Q62 184 74 176 Q86 190 100 178 Q114 190 126 176 Q138 184 148 172" stroke={VANG} strokeWidth={3} fill="none" />
  {!back && <g><path d="M78 130 L100 172 L122 130" stroke={L} strokeWidth={11} fill="none" /><path d="M78 130 L100 172 L122 130" stroke="#FFF6F0" strokeWidth={7} fill="none" /><path d="M80 134 L100 168 L120 134" stroke={VANG} strokeWidth={2} fill="none" /></g>}
  {[[66, 160], [134, 160], [100, 150]].map(([x, y], i) => <HoaDao key={i} x={x} y={y} r={5} />)}
  {[[72, 204], [126, 196], [84, 244], [118, 240]].map(([x, y], i) => <HoaDao key={i} x={x} y={y} r={4.4} c="#FFC2D4" />)}
  <path d="M52 214 H148 V230 H52Z" fill={HONG_D} stroke={L} strokeWidth={2.4} /><path d="M52 222 H148" stroke={VANG} strokeWidth={2} />
  {!back && <g>{[94, 106].map((x, i) => <path key={x} d={`M${x} 230 q${Math.sin(f / 14 + i) * 3} 18 ${i ? 4 : -4} 34`} stroke={VANG} strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>}
</g>;
/** khăn vấn hồng của giá Cô: vành khăn quấn, hoa cài vàng, hoa tai vàng */
const KhanCo: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M46 70 Q42 30 100 22 Q158 30 154 70 Q128 56 100 58 Q72 56 46 70Z" fill={HONG} stroke={L} strokeWidth={3} />
  {[0, 1, 2].map((i) => <path key={i} d={`M${50 + i * 2} ${62 - i * 10} Q100 ${46 - i * 12} ${150 - i * 2} ${62 - i * 10}`} stroke={HONG_D} strokeWidth={3} fill="none" />)}
  {!back && <g><circle cx={100} cy={40} r={9} fill={VANG} stroke={L} strokeWidth={2} /><HoaDao x={100} y={40} r={5} c="#FFF0F4" />{[52, 148].map((x) => <g key={x}><circle cx={x} cy={106} r={4} fill={VANG} stroke={L} strokeWidth={1.6} /><path d={`M${x} 110 v8`} stroke={VANG} strokeWidth={3} /></g>)}</g>}
</g>;
/** khăn đỏ bịt mắt: dải vải ngang mắt, nút thắt bên phải, hai đuôi bay */
export const KhanMat: React.FC<{ f: number }> = ({ f }) => <g strokeLinejoin="round"><path d="M50 74 Q100 66 150 74 L150 98 Q100 92 50 98Z" fill="#D8262E" stroke={L} strokeWidth={3} /><path d="M54 84 Q100 78 146 84" stroke="#A8161E" strokeWidth={2.4} fill="none" /><circle cx={150} cy={86} r={8} fill="#C01E26" stroke={L} strokeWidth={2.4} /><path d={`M152 88 q16 ${10 + Math.sin(f / 9) * 4} 26 ${26 + Math.sin(f / 7) * 3} l-8 3 q-8 -14 -22 -24Z M150 92 q8 ${18 + Math.sin(f / 8 + 1) * 3} 6 ${34} l-8 0 q2 -16 -4 -30Z`} fill="#D8262E" stroke={L} strokeWidth={2.2} /></g>;
/** áo cánh chị Mận: cổ tròn, hàng khuy vải, miếng vá vai trái, túi */
const AoMan: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <g><path d="M84 130 Q100 144 116 130" stroke="#7A4A34" strokeWidth={5} fill="none" /><path d="M100 142 V262" stroke="#7A4A34" strokeWidth={2.4} />{[164, 188, 212, 236].map((y) => <circle key={y} cx={100} cy={y} r={3.2} fill="#E8D8C0" stroke={L} strokeWidth={1.2} />)}<path d="M112 216 H134 V240 H112Z" fill="none" stroke="#7A4A34" strokeWidth={2.4} /></g>}<path d="M58 140 L84 136 L82 166 L60 168Z" fill="#8A7A5A" stroke={L} strokeWidth={2} /><path d="M62 146 l16 -2 M62 156 l16 -2" stroke="#5A4A34" strokeWidth={1.6} strokeDasharray="3 3" /></g>;
/** khăn vuông bạc màu buộc dưới cằm của chị Mận (đội lúc bán xôi) */
const KhanVuong: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M42 84 Q40 24 100 22 Q160 24 158 84 Q156 40 100 40 Q44 40 42 84Z" fill="#B8A890" stroke={L} strokeWidth={3} />{!back && <path d="M44 84 Q50 118 72 128 M156 84 Q150 118 128 128" stroke="#B8A890" strokeWidth={9} fill="none" strokeLinecap="round" />}{[60, 80, 100, 120, 140].map((x) => <circle key={x} cx={x} cy={34 + Math.abs(100 - x) * 0.12} r={2} fill="#8A7A64" />)}</g>;
/** áo the thầy Khảm: lớp the đen mờ hạt vân, cổ đứng trắng lót, hàng khuy vàng lệch nách */
const AoThe: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <g><path d="M86 128 H114 V138 Q100 142 86 138Z" fill="#F4F0E6" stroke={L} strokeWidth={2.2} /><path d="M100 140 Q118 150 128 168 V262" stroke="#4A4252" strokeWidth={3} fill="none" />{[150, 166, 186, 210, 236].map((y, i) => <circle key={y} cx={i === 0 ? 110 : i === 1 ? 124 : 128} cy={y} r={3.6} fill={VANG} stroke={L} strokeWidth={1.2} />)}</g>}{vach(18).map((_, i) => <circle key={i} cx={62 + (i * 29) % 80} cy={156 + (i * 41) % 100} r={4} fill="none" stroke="#4A4252" strokeWidth={1.4} />)}</g>;
/** áo sơ mi hoa của cậu Tú: hoa trắng, cổ bẻ, dây chuyền vàng */
const SoMiHoa: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{vach(14).map((_, i) => <g key={i} transform={`translate(${64 + (i * 37) % 76} ${152 + (i * 53) % 104})`}><path d="M0 -7 Q5 0 0 7 Q-5 0 0 -7Z M-7 0 Q0 5 7 0 Q0 -5 -7 0Z" fill="#E8F0FF" opacity={0.85} /><circle r={2} fill={VANG} /></g>)}{!back && <g><path d="M80 128 L100 150 L92 160 L74 136Z M120 128 L100 150 L108 160 L126 136Z" fill={AO_TU} stroke={L} strokeWidth={2.4} /><path d="M88 140 Q100 162 112 140" stroke={VANG} strokeWidth={3} fill="none" /><path d="M100 150 V262" stroke="#2A4E8A" strokeWidth={2.4} /></g>}</g>;
/** tóc vuốt dựng của cậu Tú */
const TocVuot: React.FC<{ back: boolean }> = () => <path d="M52 66 Q48 26 84 18 Q96 2 120 10 Q150 16 152 56 Q140 36 120 34 Q132 22 118 20 Q110 32 92 30 Q70 34 52 66Z" fill="#1E1418" stroke={L} strokeWidth={3} strokeLinejoin="round" />;
/** áo hầu dâng: trắng, viền hồng, đai hồng */
const AoHauDang: React.FC = () => <g><path d="M78 130 L100 166 L122 130" stroke={HONG_D} strokeWidth={6} fill="none" /><path d="M54 206 H146 V220 H54Z" fill={HONG} stroke={L} strokeWidth={2} /></g>;
/** áo dân làng có cổ sơ mi (chỉ nét) */
const AoKhoac: React.FC = () => <g><path d="M60 138 V262 M140 138 V262" stroke="#000" strokeWidth={10} opacity={0.12} /><path d="M100 140 V262" stroke={L} strokeWidth={2.4} /><path d="M86 130 L100 146 L114 130" stroke="#F0ECE0" strokeWidth={6} fill="none" /></g>;

/** QUẠT LỤA HỒNG của giá Cô Chín (xòe, nan tre, lụa hồng vẽ cành đào); gốc = bàn tay */
export const Quat: React.FC<{ f: number; s?: number; khep?: boolean }> = ({ f, s = 1, khep }) => { const a = Math.sin(f / 11) * 6; const n = khep ? 0.12 : 1; return <g transform={`scale(${s}) rotate(${a})`} strokeLinejoin="round">
  <path d={`M0 0 L${-74 * n} -64 A98 98 0 0 1 ${74 * n} -64 Z`} fill={HONG_T} stroke={L} strokeWidth={3} /><path d={`M${-50 * n} -44 A66 66 0 0 1 ${50 * n} -44`} stroke={HONG} strokeWidth={14} fill="none" opacity={0.7} />
  {vach(9).map((_, i) => { const g = (-49 + i * 12.25) * n * Math.PI / 180; return <path key={i} d={`M0 0 L${Math.sin(g) * 96} ${-Math.cos(g) * 96}`} stroke="#C89A6A" strokeWidth={1.6} />; })}
  {!khep && <g><path d="M-40 -74 Q-10 -60 20 -82" stroke="#6A3A2A" strokeWidth={2.6} fill="none" /><HoaDao x={-22} y={-68} r={6} c={HONG_D} /><HoaDao x={8} y={-78} r={5} c={HONG_D} /><HoaDao x={30} y={-62} r={4.4} c="#F27A9E" /></g>}
  <circle r={5} fill={VANG} stroke={L} strokeWidth={2} /><path d="M0 4 q-4 14 2 26" stroke={HONG_D} strokeWidth={3} fill="none" /></g>; };

export type Lop = DoTap & { sau?: React.FC<{ f: number }>; mat?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  bocThamQuat: { tay: ({ f }) => <Quat f={f} /> },
  bocThamTo: { tay: () => <g transform="rotate(-8)"><rect x={-34} y={-60} width={68} height={46} fill="#FFFFFF" stroke={L} strokeWidth={3} /><path d="M-34 -37 H34" stroke="#E0D8CC" strokeWidth={2} /></g> },
  bocThamAoCo: { than: ({ back, f }) => <AoCo back={back} f={f} /> }, bocThamKhanCo: { dau: ({ back }) => <KhanCo back={back} /> },
  bocThamKhanMat: { truoc: ({ f }) => <KhanMat f={f} />, mat: ({ f }) => <KhanMat f={f} /> },
  bocThamAoMan: { than: ({ back }) => <AoMan back={back} /> }, bocThamKhanVuong: { dau: ({ back }) => <KhanVuong back={back} /> },
  bocThamAoThe: { than: ({ back }) => <AoThe back={back} /> },
  bocThamSoMi: { than: ({ back }) => <SoMiHoa back={back} /> }, bocThamTocVuot: { dau: ({ back }) => <TocVuot back={back} /> },
  bocThamHauDang: { than: ({ back }) => (back ? null : <AoHauDang />) }, bocThamAoKhoac: { than: ({ back }) => (back ? null : <AoKhoac />) },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-boc-tham-loc-co.py, script đọc thẳng TL) ---------- */
const D = "#1F181E";
const SE: CharacterLook = { hair: "haiBim", hairColor: D, skin: DA_SE, shirt: AO_SE, pants: "#34508A", child: true, tie: "#FFD23E" } as CharacterLook;
const MAN: CharacterLook = { hair: "bun", hairColor: "#2A2026", skin: DA_MAN, shirt: AO_MAN, pants: "#3A3440", build: "thin", gaunt: true, tap: "bocThamAoMan" };
const KHAM: CharacterLook = { hair: "short", hairColor: "#8E8884", skin: DA_KHAM, shirt: AO_THE, robe: AO_THE, trim: "#F4F0E6", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#1A1620", build: "stout", wrinkles: true, tap: "bocThamAoThe" };
const TU: CharacterLook = { hair: "short", hairColor: "#1E1418", skin: DA_TU, shirt: AO_TU, pants: "#2A2A34", tap: "bocThamSoMi bocThamTocVuot" };
const HUYEN: CharacterLook = { hair: "bun", hairColor: D, skin: DA_HUYEN, shirt: HONG, robe: HONG, trim: VANG, pants: HONG, tap: "bocThamAoCo bocThamKhanCo", prop: "tap:bocThamQuat" };
export const TL: Record<string, CharacterLook> = {
  se: SE, seKhan: { ...SE, tap: "bocThamKhanMat" },
  man: MAN, manKhan: { ...MAN, tap: "bocThamAoMan bocThamKhanVuong" }, manThung: { ...MAN, prop: "basket" },
  kham: KHAM, khamCu: { hair: "short", hairColor: "#9A9490", skin: DA_KHAM, shirt: "#9AA0A4", pants: "#4A4642", build: "stout", wrinkles: true, collar: "soMi" } as CharacterLook,
  tu: TU,
  huyen: HUYEN, huyenTay: { ...HUYEN, prop: "none" }, huyenPhu: { ...HUYEN, headwear: "phuDien", hatColor: "#C8202A", prop: "none" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: "#E0B894" },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#6E8C9A", pants: "#34343E" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F8F4EE", robe: "#F8F4EE", trim: HONG, pants: "#F1ECE0", headwear: "khanVan", hatColor: HONG_D, tap: "bocThamHauDang" },
  hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#F8F4EE", robe: "#F8F4EE", trim: HONG, pants: "#F1ECE0", headwear: "khanDong", hatColor: HONG_D, tap: "bocThamHauDang" },
  cv: { hair: "short", hairColor: "#6A646A", skin: "#D2A078", shirt: "#3A2A3A", robe: "#3A2A3A", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#2A1E2A", prop: "dan", wrinkles: true },
  xa: { hair: "short", hairColor: D, skin: "#D8AC88", shirt: "#C8C49A", pants: "#4A5040", collar: "soMi" } as CharacterLook,
  b1: { hair: "short", hairColor: D, skin: "#E0B490", shirt: "#F28A3A", pants: "#3A3A4E", child: true }, b2: { hair: "braid", hairColor: D, skin: "#F2D4B8", shirt: "#F2D45A", pants: "#4A3A5A", child: true }, b3: { hair: "messy", hairColor: D, skin: "#D4A07A", shirt: "#E85A6A", pants: "#34344A", child: true },
  k1: { hair: "short", hairColor: D, skin: "#CE9C74", shirt: "#5E8A9A", pants: "#3A3438", tap: "bocThamAoKhoac" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#C8A23A", pants: "#33303A" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#8A5A9A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#E8DCC0", pants: "#4A443C", wrinkles: true, collar: "canh" } as CharacterLook,
  k5: { hair: "long", hairColor: "#3A2A20", skin: "#F2D2B4", shirt: "#6AA0D8", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#7A8A4A", pants: "#33303A", tap: "bocThamAoKhoac" }, k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#E07A5A", pants: "#5A3A4A" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#5A6A8A", pants: "#33303A", wrinkles: true, glasses: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them } as CharacterLook} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg>
);
/** đám người đứng (hàng xa trước, hàng gần sau): [vai, x, y chân, cao] */
export const Dam: React.FC<{ ds: [string, number, number, number][]; e?: Expression; p?: Pose; back?: boolean; nhuom?: string }> = ({ ds, e = "neutral", p = "idle", back }) => <g>{[...ds].sort((a, b) => a[2] - b[2]).map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} e={e} p={p} flip={x > 540} back={back} seed={i * 7 + 1} />)}</g>;

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "bit"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; lat?: boolean; run?: number; chiTay?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~350; đầu ở (x, y − 300·s), quỳ thì (x, y − 224·s). t/p = điểm bàn tay bên trái/phải KHUNG (tọa độ khung).
 *  lat = quay mặt sang trái (lật gương; t/p vẫn là tay bên trái/phải khung). run = tay run (độ rung, px). mat "bit" = bịt khăn, không vẽ mắt. */
export const Roi: React.FC<RoiP> = (pr) => {
  const f = useCurrentFrame();
  if (pr.lat) { const m = (q?: P2): P2 | undefined => (q ? [2 * pr.x - q[0], q[1]] : undefined); return <g transform={`translate(${2 * pr.x} 0) scale(-1 1)`}><Roi {...pr} lat={false} t={m(pr.p)} p={m(pr.t)} gt={-(pr.gp ?? -1)} gp={-(pr.gt ?? 1)} tSau={pr.pSau} pSau={pr.tSau} khongT={pr.khongP} khongP={pr.khongT} /></g>; }
  const { who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, them, khongT, khongP, mieng, run = 0, chiTay } = pr;
  const rr = (q?: P2, k = 0): P2 | undefined => (q && run ? [q[0] + Math.sin(f * 1.9 + k) * run, q[1] + Math.cos(f * 2.3 + k) * run * 0.6] : q);
  const t = rr(pr.t), p = rr(pr.p, 2);
  const look = { ...TL[who], ...them } as CharacterLook, da = look.skin ?? "#F3D7BE", kx = look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1, mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const chan = look.child ? 0.72 : 1, cs = look.child && !quy && !look.robe ? 122 * (1 - chan) : 0;
  const dy = quy ? 76 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy + cs]} tay={t ? vao(t) : [49, 253 + dy + cs]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy + cs]} tay={p ? vao(p) : [151, 253 + dy + cs]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {chiTay ? <g>{T}{Ph}</g> : <g>
      <ellipse cx={100} cy={384} rx={quy ? 66 : 54} ry={8} fill="#000" opacity={0.2} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248 + 122 * (1 - chan)} width={24} height={122 * chan} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <g transform={`translate(0 ${cs})`}>
          <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
          {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
        </g>
      </g>
      <g transform={`translate(0 ${dy + cui + cs}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{[73, 127].map((c) => <circle key={c} cx={c + nhin * 0.5} cy={102} r={9} fill="#E9A3A0" opacity={0.42} />)}
        <Hair look={look} />{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.gaunt && <g stroke={L} strokeWidth={2} fill="none" opacity={0.45} strokeLinecap="round"><path d="M66 98 Q70 112 78 118 M134 98 Q130 112 122 118" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        {mat !== "bit" && <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>}
        {mat === "bit" ? null : mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        {mon.map((m, i) => (m.mat ? <m.mat key={i} f={f} /> : null))}
        {look.headwear === "khanDong" && <path d="M46 62 Q44 22 100 18 Q156 22 154 62 Q100 50 46 62Z" fill={look.hatColor ?? "#1A1620"} stroke={L} strokeWidth={3} />}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      {!tSau && T}{!pSau && Ph}</g>}
    </g>
  );
};
