import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Mười người, một cái ghế" (muoi-nguoi-mot-cai-ghe, loạt Có căn, 25/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở MuoiNguoiChung.tsx; bối cảnh ở MuoiNguoiCung/San/Can.tsx. Khung rối Roi chép từ XungTuoiNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc),
 * thêm dáng NGỒI XẾP BẰNG (xep) cho cụ Lẫm và anh Sâm. */
export const L = "#2B2233";
export const useUid = () => `muoiNguoi-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `muoiNguoi${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `muoiNguoi${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DA_LAM = "#C9A07A", DA_SAM = "#CFA078", DA_QUYNH = "#DDB08C", DA_GAI = "#F0CBAE", DA_THAU = "#D6A882", DA_BENH = "#C8A890", DA_DIEU = "#D2A882";
/** đồng phục xe ôm công nghệ của anh Sâm: tím than, dải trắng phản quang (màu tự chọn, không logo hãng) */
export const XEOM = "#24386A", XEOM_D = "#162448", XEOM_S = "#4A62A0";
/** áo the nâu của cụ Lẫm, áo cánh nâu cô Quỳnh */
export const NAU = "#6A4A32", NAU_D = "#4A3222", NAU_Q = "#8A6A48";
export const DO_KHAN = "#C8241E";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo đồng phục xe ôm: khóa kéo giữa, hai dải phản quang trắng ở ngực và tay, cổ đứng; ướt vai (uot): vệt sẫm loang trên vai */
const AoXeOm: React.FC<{ uot?: boolean }> = ({ uot }) => <g strokeLinejoin="round"><path d="M84 128 H116 V142 Q100 148 84 142Z" fill={XEOM_D} stroke={L} strokeWidth={2.4} /><path d="M100 142 V262" stroke="#D8DCE8" strokeWidth={2.4} /><path d="M100 142 V262" stroke={XEOM_D} strokeWidth={1} strokeDasharray="3 3" /><path d="M56 178 H144" stroke="#E8ECF4" strokeWidth={7} /><path d="M56 178 H144" stroke="#B8C4E0" strokeWidth={2} strokeDasharray="6 4" />{[64, 110].map((x) => <rect key={x} x={x} y={200} width={26} height={22} rx={3} fill={XEOM_D} stroke={L} strokeWidth={1.6} />)}{uot && <g fill="#000" opacity={0.28}><path d="M58 136 Q70 150 86 142 Q80 166 62 170Z" /><path d="M142 136 Q130 150 114 142 Q120 166 138 170Z" /></g>}</g>;
/** áo the nâu dài của cụ Lẫm: cổ đứng, khuy tết dọc, vạt chéo, nếp vải */
const AoThe: React.FC = () => <g strokeLinejoin="round"><path d="M84 128 H116 V140 Q100 146 84 140Z" fill={NAU_D} stroke={L} strokeWidth={2.4} /><path d="M100 142 Q112 150 118 180 V262" stroke={NAU_D} strokeWidth={3} fill="none" />{[156, 176, 196].map((y, i) => <path key={y} d={`M${104 + i * 3} ${y} h12`} stroke="#C8B088" strokeWidth={3} strokeLinecap="round" />)}<path d="M60 160 Q70 220 66 258 M136 160 Q130 220 134 258" stroke="#000" strokeOpacity={0.12} strokeWidth={6} fill="none" /></g>;
/** áo cánh nâu cô Quỳnh: cổ tròn, hàng khuy, túi */
const AoCanh: React.FC = () => <g><path d="M86 130 Q100 142 114 130" stroke="#000" strokeOpacity={0.28} strokeWidth={3} fill="none" /><path d="M100 142 V262" stroke="#5A4230" strokeWidth={2.4} />{[160, 184, 208, 232].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#D8C8A8" stroke={L} strokeWidth={1} />)}<rect x={112} y={212} width={22} height={22} fill="none" stroke="#5A4230" strokeWidth={2} /></g>;
/** áo khoác dạ đắt tiền của ông chủ thầu: ve áo to, cúc đồng, sơ mi trắng cà vạt sẫm */
const AoDa: React.FC = () => <g strokeLinejoin="round"><path d="M80 128 L96 184 L100 150 L104 184 L120 128 L136 142 L112 210 H88 L64 142Z" fill="#2A2E3C" stroke={L} strokeWidth={2.2} /><path d="M92 136 L100 150 L108 136" fill="#F2F0EA" stroke={L} strokeWidth={1.6} /><path d="M100 150 L96 180 L100 196 L104 180Z" fill="#6A1E2A" stroke={L} strokeWidth={1.2} />{[214, 236].map((y) => <circle key={y} cx={108} cy={y} r={3.4} fill="#C8A040" stroke={L} strokeWidth={1} />)}<path d="M66 160 Q62 210 68 250 M134 160 Q138 210 132 250" stroke="#FFF" strokeOpacity={0.08} strokeWidth={8} fill="none" /></g>;
/** áo nỉ có mũ của cô gái thất tình: dây rút, túi bụng */
const AoNi: React.FC = () => <g strokeLinejoin="round"><path d="M74 132 Q100 150 126 132 Q122 146 100 152 Q78 146 74 132Z" fill="#B86A8A" stroke={L} strokeWidth={2} /><path d="M92 150 v24 M108 150 v24" stroke="#F2E4EC" strokeWidth={2.4} /><path d="M70 212 H130 L124 250 H76Z" fill="none" stroke="#8A4A6A" strokeWidth={3} /></g>;
/** áo phông xám cậu trai hai mươi: cổ tròn, hình in mờ */
const AoPhong: React.FC = () => <g><path d="M86 130 Q100 142 114 130" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" /><circle cx={100} cy={190} r={18} fill="none" stroke="#000" strokeOpacity={0.12} strokeWidth={4} /></g>;
/** áo hoa tím của bà mẹ: hoa nhỏ rải, cổ sen */
const AoHoa: React.FC = () => <g><path d="M82 130 Q100 146 118 130" stroke="#F2EAF4" strokeWidth={4} fill="none" />{vach(9).map((_, i) => <circle key={i} cx={66 + (i % 3) * 32 + (Math.floor(i / 3) % 2) * 10} cy={160 + Math.floor(i / 3) * 34} r={4} fill="#F2D8F4" opacity={0.8} />)}</g>;
/** áo vest đỏ chị bán hàng online: cổ vest, áo trong trắng */
const AoVest: React.FC = () => <g strokeLinejoin="round"><path d="M82 128 L100 176 L118 128 L130 138 L112 204 H88 L70 138Z" fill="#A8262E" stroke={L} strokeWidth={2.2} /><path d="M90 134 L100 160 L110 134Z" fill="#F4F0EA" stroke={L} strokeWidth={1.4} /></g>;
/** áo len xám người bệnh, cổ cao; mũ len trùm (dau) */
const AoLen: React.FC = () => <g><path d="M78 130 Q100 118 122 130 L120 142 Q100 134 80 142Z" fill="#6A6A72" stroke={L} strokeWidth={2.2} />{vach(5).map((_, i) => <path key={i} d={`M${62 + i * 19} 150 v106`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}</g>;
const MuLen: React.FC<{ back: boolean; c?: string }> = ({ c = "#4A5A6A" }) => <g strokeLinejoin="round"><path d="M46 78 Q44 22 100 20 Q156 22 154 78 Q100 64 46 78Z" fill={c} stroke={L} strokeWidth={3} /><path d="M48 70 Q100 56 152 70 L152 84 Q100 70 48 84Z" fill={c} stroke={L} strokeWidth={2.4} />{[60, 80, 100, 120, 140].map((x) => <path key={x} d={`M${x} 26 Q${x + 2} 46 ${x} 64`} stroke="#000" strokeOpacity={0.18} strokeWidth={2.4} fill="none" />)}</g>;
/** khăn len quàng của vợ người bệnh */
const KhanLen: React.FC = () => <g strokeLinejoin="round"><path d="M70 128 Q100 150 130 128 Q134 148 112 156 L108 240 H96 L90 156 Q66 148 70 128Z" fill="#8A6A4A" stroke={L} strokeWidth={2.2} /><path d="M96 170 H108 M96 200 H108" stroke="#000" strokeOpacity={0.15} strokeWidth={3} /></g>;
/** áo bông bà cụ bảy mươi: chần ô */
const AoBong: React.FC = () => <g>{vach(6).map((_, i) => <path key={i} d={`M58 ${150 + i * 20} H142`} stroke="#000" strokeOpacity={0.1} strokeWidth={3} />)}{vach(4).map((_, i) => <path key={i} d={`M${70 + i * 20} 140 V258`} stroke="#000" strokeOpacity={0.08} strokeWidth={3} />)}</g>;
/** sơ mi trắng cà vạt anh công chức */
const SoMi: React.FC = () => <g><path d="M84 132 L100 150 L116 132" stroke="#C8C4BC" strokeWidth={4} fill="none" /><path d="M100 150 L95 190 L100 212 L105 190Z" fill="#2A4A8A" stroke={L} strokeWidth={1.4} /><rect x={112} y={166} width={24} height={22} fill="none" stroke="#C8C4BC" strokeWidth={2} /></g>;
/** áo mưa mỏng khoác ngoài (ngồi đợi dưới hiên): vạt trong suốt, mũ trùm sau gáy */
const AoMua: React.FC<{ c: string }> = ({ c }) => <g strokeLinejoin="round"><path d="M50 150 Q100 170 150 150 L158 262 H42Z" fill={c} opacity={0.55} stroke={L} strokeWidth={2.4} /><path d="M70 148 Q100 140 130 148 Q126 160 100 164 Q74 160 70 148Z" fill={c} opacity={0.8} stroke={L} strokeWidth={2} /><path d="M60 200 Q100 216 140 200" stroke="#FFF" strokeOpacity={0.35} strokeWidth={4} fill="none" /></g>;
/** áo dài trắng trình đồng của anh Sâm hôm lễ: cổ đứng, khuy, vạt dài (robe trắng) */
const AoTrang: React.FC = () => <g><path d="M84 128 H116 V140 Q100 146 84 140Z" fill="#E8E4D8" stroke={L} strokeWidth={2.2} /><path d="M100 142 Q114 150 118 182 V262" stroke="#C8C4B8" strokeWidth={3} fill="none" />{[158, 180].map((y, i) => <path key={y} d={`M${104 + i * 4} ${y} h10`} stroke="#B8B4A8" strokeWidth={3} strokeLinecap="round" />)}</g>;
/** áo vải xám cũ của người chồng làm mộc (hồi tưởng): vá vai, bụi gỗ */
const AoMoc: React.FC = () => <g><path d="M86 130 Q100 140 114 130" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" /><rect x={120} y={146} width={18} height={16} fill="#7A7060" stroke={L} strokeWidth={1.4} transform="rotate(6 129 154)" />{vach(6).map((_, i) => <circle key={i} cx={64 + i * 14} cy={240 + (i % 2) * 8} r={2} fill="#D8C8A0" opacity={0.7} />)}</g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  muoiNguoiAoXeOm: { than: ({ back }) => (back ? null : <AoXeOm />) }, muoiNguoiAoXeOmUot: { than: ({ back }) => (back ? null : <AoXeOm uot />) },
  muoiNguoiAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, muoiNguoiAoCanh: { than: ({ back }) => (back ? null : <AoCanh />) },
  muoiNguoiAoDa: { than: ({ back }) => (back ? null : <AoDa />) }, muoiNguoiAoNi: { than: ({ back }) => (back ? null : <AoNi />) },
  muoiNguoiAoPhong: { than: ({ back }) => (back ? null : <AoPhong />) }, muoiNguoiAoHoa: { than: ({ back }) => (back ? null : <AoHoa />) },
  muoiNguoiAoVest: { than: ({ back }) => (back ? null : <AoVest />) }, muoiNguoiAoLen: { than: ({ back }) => (back ? null : <AoLen />) }, muoiNguoiMuLen: { dau: ({ back }) => <MuLen back={back} /> },
  muoiNguoiKhanLen: { than: ({ back }) => (back ? null : <KhanLen />) }, muoiNguoiAoBong: { than: ({ back }) => (back ? null : <AoBong />) }, muoiNguoiSoMi: { than: ({ back }) => (back ? null : <SoMi />) },
  muoiNguoiAoMuaXanh: { than: ({ back }) => (back ? null : <AoMua c="#3A7A8A" />) }, muoiNguoiAoMuaVang: { than: ({ back }) => (back ? null : <AoMua c="#C8A030" />) }, muoiNguoiAoMuaTrong: { than: ({ back }) => (back ? null : <AoMua c="#A8B8C8" />) },
  muoiNguoiAoTrang: { than: ({ back }) => (back ? null : <AoTrang />) }, muoiNguoiAoMoc: { than: ({ back }) => (back ? null : <AoMoc />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-muoi-nguoi-mot-cai-ghe.py) ----------
 * CỤ LẪM 78 (người kể, đồng thầy): gầy, tóc bạc cắt ngắn, mặt nhăn, áo the nâu dài, quần nâu sẫm, chân trần · lamTre: 48 tuổi (hồi tưởng), tóc đen, áo the nâu
 * CÔ QUỲNH 50 (trông đền, hầu dâng): tóc búi, khăn vấn nâu, áo cánh nâu · ANH SÂM 34 (xe ôm công nghệ): tóc ngắn đen, áo đồng phục tím than; samLe: áo dài trắng hôm lễ
 * CÔ GÁI 24: tóc dài nhuộm nâu vàng, áo nỉ hồng tím · ÔNG CHỦ THẦU 55: béo, tóc chải muối tiêu, áo dạ sẫm · CẬU TRAI 20: gầy, tóc rối, áo phông xám · MẸ 50: tóc búi, áo hoa tím
 * CHỊ ONLINE 30: tóc dài đen, vest đỏ · NGƯỜI BỆNH 48: gầy hốc, mũ len, áo len xám · VỢ 45: tóc búi, khăn len · VỢ CHỒNG TRẺ · BÀ CỤ 70 · CÔNG CHỨC · CHỊ TỜ GIẤY
 * BÀ DIỆU (hồi tưởng, 30 năm trước): gầy, áo nâu, trùm khăn đỏ · ÔNG MỘC (chồng): vai u, áo vải xám cũ */
const D = "#1F181E";
const LAM: CharacterLook = { hair: "short", hairColor: "#DAD6CE", skin: DA_LAM, shirt: NAU, robe: NAU, pants: NAU_D, wrinkles: true, build: "thin", gaunt: true, tap: "muoiNguoiAoThe", feet: "bare" };
const SAM: CharacterLook = { hair: "short", hairColor: "#1E1614", skin: DA_SAM, shirt: XEOM, pants: "#2A2C34", tap: "muoiNguoiAoXeOm", feet: "shoe" };
const QUYNH: CharacterLook = { hair: "bun", hairColor: "#3A2E2A", skin: DA_QUYNH, shirt: NAU_Q, pants: "#3A3030", headwear: "khanVan", hatColor: "#5A3A26", wrinkles: true, tap: "muoiNguoiAoCanh", feet: "dep" };
const K_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A6A7A", pants: "#3B3540", feet: "dep", ...k });
export const TL: Record<string, CharacterLook> = {
  lam: LAM, lamTre: { ...LAM, hairColor: "#2A2226", wrinkles: false, gaunt: false },
  sam: SAM, samUot: { ...SAM, tap: "muoiNguoiAoXeOmUot" }, samLe: { ...SAM, shirt: "#F2EEE4", robe: "#F2EEE4", pants: "#F2EEE4", tap: "muoiNguoiAoTrang", feet: "bare" },
  quynh: QUYNH,
  gai: K_({ hair: "long", hairColor: "#B8783A", skin: DA_GAI, shirt: "#C47A9A", pants: "#2E3446", tap: "muoiNguoiAoNi" }),
  thau: K_({ hairColor: "#6E6A6E", skin: DA_THAU, shirt: "#2A2E3C", pants: "#26262E", build: "stout", wrinkles: true, tap: "muoiNguoiAoDa", feet: "shoe" }),
  cau: K_({ hair: "messy", skin: "#E0B890", shirt: "#8A8A8E", pants: "#2E3446", build: "thin", tap: "muoiNguoiAoPhong" }),
  me: K_({ hair: "bun", hairColor: "#3A2E2A", skin: "#DDB08C", shirt: "#7A4A8A", pants: "#2E2A30", wrinkles: true, tap: "muoiNguoiAoHoa" }),
  chi: K_({ hair: "long", hairColor: "#1E1614", skin: "#EFC8A8", shirt: "#A8262E", pants: "#2A2A30", tap: "muoiNguoiAoVest", feet: "shoe" }),
  benh: K_({ hairColor: "#4A4446", skin: DA_BENH, shirt: "#6A6A72", pants: "#3A3A42", build: "thin", gaunt: true, wrinkles: true, tap: "muoiNguoiAoLen muoiNguoiMuLen" }),
  vo: K_({ hair: "bun", hairColor: "#2E2426", skin: "#DDB08C", shirt: "#6A5A4A", pants: "#2E2A30", wrinkles: true, tap: "muoiNguoiKhanLen" }),
  chong: K_({ skin: "#D8A47E", shirt: "#3A5A7A", pants: "#2A2A30" }), voTre: K_({ hair: "long", hairColor: "#2A1E1A", skin: "#EFCBAC", shirt: "#E0A070", pants: "#3A3A4A" }),
  baCu: K_({ hair: "greyBun", hairColor: "#C8C4BE", skin: "#D0A078", shirt: "#5A4A5A", pants: "#2E2A2A", headwear: "khanVan", hatColor: "#2A2420", wrinkles: true, build: "thin", tap: "muoiNguoiAoBong" }),
  cong: K_({ skin: "#D8A880", shirt: "#F4F2EC", pants: "#2A2E3A", glasses: true, tap: "muoiNguoiSoMi", feet: "shoe" }),
  giay: K_({ hair: "bun", hairColor: "#3A2A22", skin: "#E4BC98", shirt: "#4A7A6A", pants: "#2E2A30" }),
  dieu: { hair: "bun", hairColor: "#2A2226", skin: DA_DIEU, shirt: "#6E5240", robe: "#6E5240", pants: "#3A3030", build: "thin", gaunt: true, feet: "bare" },
  moc: K_({ skin: "#B8845A", shirt: "#7A7060", pants: "#3A3A38", build: "stout", tap: "muoiNguoiAoMoc", feet: "bare" }),
  /* chín người lúc đợi ở hiên: cùng người, khoác áo mưa */
  gaiMua: K_({ hair: "long", hairColor: "#B8783A", skin: DA_GAI, shirt: "#C47A9A", pants: "#2E3446", tap: "muoiNguoiAoMuaTrong" }),
  thauMua: K_({ hairColor: "#6E6A6E", skin: DA_THAU, shirt: "#2A2E3C", pants: "#26262E", build: "stout", wrinkles: true, tap: "muoiNguoiAoDa", feet: "shoe" }),
  cauMua: K_({ hair: "messy", skin: "#E0B890", shirt: "#8A8A8E", pants: "#2E3446", build: "thin", tap: "muoiNguoiAoMuaXanh" }),
  meMua: K_({ hair: "bun", hairColor: "#3A2E2A", skin: "#DDB08C", shirt: "#7A4A8A", pants: "#2E2A30", wrinkles: true, tap: "muoiNguoiAoMuaVang" }),
  benhMua: K_({ hairColor: "#4A4446", skin: DA_BENH, shirt: "#6A6A72", pants: "#3A3A42", build: "thin", gaunt: true, wrinkles: true, tap: "muoiNguoiAoLen muoiNguoiMuLen" }),
  voMua: K_({ hair: "bun", hairColor: "#2E2426", skin: "#DDB08C", shirt: "#6A5A4A", pants: "#2E2A30", wrinkles: true, tap: "muoiNguoiAoMuaTrong" }),
  baCuMua: K_({ hair: "greyBun", hairColor: "#C8C4BE", skin: "#D0A078", shirt: "#5A4A5A", pants: "#2E2A2A", headwear: "khanVan", hatColor: "#2A2420", wrinkles: true, build: "thin", tap: "muoiNguoiAoMuaXanh" }),
};
/** khăn phủ diện đỏ trùm kín đầu, rủ tới vai: vẽ ĐÈ lên đầu Roi (x, y = điểm vẽ Roi; quy/xep: đang quỳ, xếp bằng) */
export const KhanPhu: React.FC<{ x: number; y: number; s: number; quy?: boolean; xep?: boolean }> = ({ x, y, s, quy, xep }) => { const f = useCurrentFrame(), cy = y + ((quy ? 76 : xep ? 96 : 0) + 84 - 384) * s; return <g transform={`translate(${x} ${cy}) scale(${s})`} strokeLinejoin="round"><path d={`M-62 -10 Q-60 -64 0 -66 Q60 -64 62 -10 Q70 50 ${84 + Math.sin(f / 30) * 2} 100 Q0 116 ${-84 - Math.sin(f / 30) * 2} 100 Q-70 50 -62 -10Z`} fill={DO_KHAN} stroke={L} strokeWidth={3} /><path d="M-40 -40 Q0 -56 40 -40 M-56 30 Q0 50 56 30" stroke="#8A1612" strokeWidth={3} fill="none" /><path d="M-80 96 Q0 110 80 96" stroke="#E8C24A" strokeWidth={4} fill="none" />{[-60, -30, 0, 30, 60].map((c) => <path key={c} d={`M${c} 104 v12`} stroke="#E8C24A" strokeWidth={3} />)}</g>; };
/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; xep?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; mo?: number };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt, xếp bằng y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · xep = ngồi xếp bằng · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái · mo = độ mờ */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, xep, them, khongT, khongP, mieng, flip, chiTay, lung, tham, mo }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi || xep ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`} opacity={mo}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi || xep ? 72 : 54} ry={8} fill="#000" opacity={0.2} /><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g>{tSau && T}{pSau && Ph}
      {!lung && look.hair === "long" && <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
      <g transform={`translate(0 ${dy})`}>
        {xep ? <g>{/* xếp bằng: hai đùi gập ngang, đầu gối hai bên, bàn chân gác chéo trước bụng */}<path d="M26 250 Q10 288 40 292 L160 292 Q190 288 174 250 Q140 238 100 252 Q60 238 26 250Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M40 268 Q70 280 100 272 Q130 280 160 268" stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" /><ellipse cx={86} cy={288} rx={16} ry={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.4} /><ellipse cx={30} cy={272} rx={10} ry={12} fill={look.robe ?? look.pants} stroke={L} strokeWidth={2.4} /><ellipse cx={170} cy={272} rx={10} ry={12} fill={look.robe ?? look.pants} stroke={L} strokeWidth={2.4} /></g>
          : ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {!lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy một mảng da liền (một nếp mờ), tóc phủ trên chỉ hai nếp mờ (sửa 25/12: nhiều nếp trông như bàn tay úp lên đầu) */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M76 100 Q72 130 74 158 H126 Q128 130 124 100Z" fill={da} stroke={L} strokeWidth={3} /><path d="M86 138 Q100 144 114 138" stroke="#000" strokeOpacity={0.16} strokeWidth={2.4} fill="none" /><path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 104 142 108 L134 101 L126 110 L117 102 L108 111 L100 103 L92 111 L83 102 L74 110 L66 101 L58 108 Q48 104 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[80, 42, 76, 88], [120, 38, 124, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.14 : 0.2} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={88} rx={24} ry={18} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M82 84 Q100 96 118 84" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" /></g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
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
