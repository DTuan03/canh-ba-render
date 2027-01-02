import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Làm ăn lụi bại, thầy bảo tại mộ ông nội, cả họ góp hai trăm triệu xây lại" (xay-lai-mo-ong, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở XayMoChung.tsx; bối cảnh ở XayMoDong/Nha/Pho/Den/Can.tsx. Khung rối Roi chép từ NhaMaNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc). */
export const L = "#2B2233";
export const useUid = () => `xayMo-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `xayMo${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `xayMo${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DA_VUNG = "#DDB08A", DA_BO = "#C4946C", DA_AT = "#B98258", DA_CHIEU = "#D2A47E", DA_NOI = "#D6AE8C", DA_THIM = "#E4BC98", DA_MEN = "#E0B894";
/** giá Ông Hoàng Ba Thoải phủ: áo trắng, khăn trắng (docs/DINH-HUONG-KENH.md mục 4); viền bạc lam nhạt cho khỏi trắng phẳng */
export const TRANG = "#F6F4EE", TRANG_D = "#C8CCD6", BAC = "#9AB0C8";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo khoác gió xám xanh của Vững: khóa kéo giữa, cổ đứng, hai túi xéo */
const AoGio: React.FC = () => <g><path d="M82 128 L100 140 L118 128 L118 146 L100 152 L82 146Z" fill="#46586A" stroke={L} strokeWidth={2.2} /><path d="M100 150 V262" stroke="#D8DCE0" strokeWidth={2.6} /><path d="M66 206 l16 22 M134 206 l-16 22" stroke="#2E3A48" strokeWidth={3} /></g>;
/** áo phông bạc màu dính vữa của chú Ất (thợ xây): cổ tròn, vệt xi măng xám */
const AoTho: React.FC = () => <g><path d="M84 132 Q100 144 116 132" stroke="#5A5A4A" strokeWidth={3.4} fill="none" />{[[74, 190, 12, 7], [120, 222, 15, 8], [92, 242, 10, 6], [130, 170, 8, 5]].map(([x, y, a, b], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} fill="#B8B6AE" opacity={0.75} />)}</g>;
/** áo cánh nâu cổ đứng của thầy Chiểu, cúc vải, dây túi vải đeo chéo vai trái sang hông phải */
const AoChieu: React.FC = () => <g><path d="M86 128 H114 V140 Q100 146 86 140Z" fill="#5A3A22" stroke={L} strokeWidth={2.2} /><path d="M100 142 V262" stroke="#4A2E1A" strokeWidth={2.4} />{[166, 192, 218, 244].map((y) => <circle key={y} cx={100} cy={y} r={3.2} fill="#3A2412" />)}<path d="M66 138 L140 250" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M66 138 L140 250" stroke="#B8A27A" strokeWidth={5} strokeLinecap="round" /><path d="M126 236 H162 V276 Q144 284 126 276Z" fill="#B8A27A" stroke={L} strokeWidth={2.6} /><path d="M126 248 H162" stroke="#8A7652" strokeWidth={2.2} /></g>;
/** áo sơ mi kẻ ô xám của bố */
const AoKe: React.FC = () => <g><path d="M84 130 L100 148 L116 130 L110 152 L100 148 L90 152Z" fill="#7A8290" stroke={L} strokeWidth={2} />{[64, 82, 118, 136].map((x) => <path key={x} d={`M${x} 140 V260`} stroke="#4A5260" strokeWidth={2} opacity={0.5} />)}{[170, 200, 230].map((y) => <path key={y} d={`M56 ${y} H144`} stroke="#4A5260" strokeWidth={2} opacity={0.5} />)}<path d="M100 150 V262" stroke="#4A5260" strokeWidth={2} /></g>;
/** áo cánh nâu nhạt của bà nội, khuy vải, túi dưới */
const AoBa: React.FC = () => <g><path d="M86 132 L100 150 L114 132" stroke="#6A5440" strokeWidth={3} fill="none" />{[160, 186, 212, 238].map((y) => <circle key={y} cx={104} cy={y} r={3.2} fill="#EDE6D6" stroke={L} strokeWidth={1} />)}<path d="M64 216 H88 V240 H64Z" fill="none" stroke="#6A5440" strokeWidth={2.4} /></g>;
/** áo khoác len hồng cũ của thím, xù lông, cúc */
const AoThim: React.FC = () => <g><path d="M100 140 V262" stroke="#8A4A5A" strokeWidth={3} />{[166, 196, 226].map((y) => <circle key={y} cx={106} cy={y} r={3.4} fill="#F4E4E8" stroke={L} strokeWidth={1} />)}{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${62 + i * 14} 150 v104`} stroke="#000" strokeOpacity={0.07} strokeWidth={4} />)}</g>;
/** áo khoác phao (họ hàng mùa đông) */
const AoPhao: React.FC = () => <g>{[160, 188, 216, 244].map((y) => <path key={y} d={`M56 ${y} Q100 ${y + 6} 144 ${y}`} stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" />)}<path d="M100 140 V262" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} /></g>;
/** áo giá Ông Hoàng Ba: trắng, cổ giao lĩnh viền bạc lam, đai trắng ngà thả, sóng nước thêu chỉ bạc ở gấu (back: lưng áo, đai) */
const AoOng: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  {!back && <g><path d="M74 130 L100 174 L126 130" stroke={L} strokeWidth={12} fill="none" /><path d="M74 130 L100 174 L126 130" stroke={BAC} strokeWidth={7} fill="none" /></g>}
  <path d="M52 208 H148 V226 H52Z" fill="#E8E2D0" stroke={L} strokeWidth={2.2} />{!back && <path d="M108 226 l-4 34 M120 226 l4 30" stroke="#E8E2D0" strokeWidth={6} strokeLinecap="round" />}
  <path d="M56 246 q10 -9 20 0 t20 0 t20 0 t20 0 t20 0" stroke={BAC} strokeWidth={3} fill="none" opacity={0.85} />
  {!back && [[76, 180], [124, 180]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.7}><path d="M-10 0 q5 -8 10 0 t10 0" stroke={BAC} strokeWidth={2.4} fill="none" /><path d="M-10 8 q5 -8 10 0 t10 0" stroke={BAC} strokeWidth={2.4} fill="none" /></g>)}
</g>;
/** khăn xếp trắng (giá Ông): vành cuộn, nếp chéo bạc lam; back: nút sau gáy, dải khăn thả */
const KhanTrang: React.FC<{ back: boolean }> = ({ back }) => back ? <g strokeLinejoin="round">
  {/* nhìn từ sau: khăn quấn kín cả đỉnh và sau đầu xuống tới chân tóc gáy, các vòng khăn chéo, nút thắt và dải khăn thả */}
  <path d="M42 84 Q30 20 100 12 Q170 20 158 84 Q150 96 128 98 Q100 102 72 98 Q50 96 42 84Z" fill={TRANG} stroke={L} strokeWidth={3} />
  {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${46 + i * 3} ${80 - i * 13} Q100 ${92 - i * 16} ${154 - i * 3} ${80 - i * 13}`} stroke={TRANG_D} strokeWidth={3.4} fill="none" />)}
  <path d="M60 100 Q100 60 140 30" stroke={TRANG_D} strokeWidth={3} fill="none" opacity={0.8} />
  <path d="M88 92 Q100 84 112 92 Q100 104 88 92Z" fill="#E8EAEE" stroke={L} strokeWidth={2.4} />
  <path d="M94 98 Q88 130 92 160 L104 160 Q102 130 106 98Z" fill={TRANG} stroke={L} strokeWidth={2.4} />
</g> : <g strokeLinejoin="round">
  <path d="M44 78 Q36 26 100 16 Q164 26 156 78 Q100 60 44 78Z" fill={TRANG} stroke={L} strokeWidth={3} />
  {[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${69 - i * 12} Q100 ${51 - i * 11} ${153 - i * 4} ${69 - i * 12}`} stroke={TRANG_D} strokeWidth={3} fill="none" />)}
  <path d="M72 72 L100 30 L128 72" stroke={BAC} strokeWidth={3.4} fill="none" />
</g>;
/** khăn vấn nhìn từ sau: vòng khăn quấn quanh búi, phủ đỉnh, chân tóc gáy lộ dưới */
const KhanSau: React.FC<{ c: string; d: string }> = ({ c, d }) => <g strokeLinejoin="round"><path d="M44 88 Q36 24 100 20 Q164 24 156 88 Q100 70 44 88Z" fill={c} stroke={L} strokeWidth={3} />{[0, 1, 2].map((i) => <path key={i} d={`M${48 + i * 4} ${78 - i * 16} Q100 ${60 - i * 15} ${152 - i * 4} ${78 - i * 16}`} stroke={d} strokeWidth={4} fill="none" />)}<path d="M84 86 Q100 104 116 86" stroke={L} strokeWidth={2.4} fill="none" opacity={0.5} /></g>;
/** khăn phủ diện đỏ trùm kín đầu (bà Mến lúc chờ giá): phủ cả mặt, rủ xuống vai, viền kim tuyến */
const PhuDien: React.FC<{ f: number }> = ({ f }) => { const a = Math.sin(f / 20) * 2; return <g strokeLinejoin="round"><path d={`M44 92 Q34 18 100 14 Q166 18 156 92 L${170 + a} 160 Q100 176 ${30 - a} 160Z`} fill="#B8181E" stroke={L} strokeWidth={3} /><path d={`M${34 - a} 150 Q100 166 ${166 + a} 150`} stroke="#F2C84A" strokeWidth={4} fill="none" /><path d="M64 40 Q100 26 136 40" stroke="#D83A3A" strokeWidth={4} fill="none" opacity={0.7} /><path d="M70 60 Q60 110 66 150 M130 60 Q140 110 134 150" stroke="#8A0E14" strokeWidth={3} fill="none" opacity={0.6} /></g>; };
/** áo the đen cung văn: cổ đứng, khuy tết */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#1E1A24" stroke={L} strokeWidth={2.4} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8B07A" strokeWidth={4} strokeLinecap="round" />)}</g>;
/** khăn xếp đen cung văn */
const KhanDen: React.FC = () => <g strokeLinejoin="round"><path d="M46 76 Q40 28 100 20 Q160 28 154 76 Q100 60 46 76Z" fill="#26222A" stroke={L} strokeWidth={3} />{[0, 1, 2].map((i) => <path key={i} d={`M${50 + i * 4} ${66 - i * 13} Q100 ${50 - i * 12} ${150 - i * 4} ${66 - i * 13}`} stroke="#3E3844" strokeWidth={3} fill="none" />)}</g>;
/** khăn vấn nâu của bà Mến */
const KhanVan: React.FC = () => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill="#5A3A22" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke="#3E2614" strokeWidth={4} fill="none" /></g>;
/** khăn vấn đen của bà nội (bà cụ quê) */
const KhanBa: React.FC = () => <g strokeLinejoin="round"><path d="M46 72 Q42 28 100 24 Q158 28 154 72 Q100 54 46 72Z" fill="#2A2228" stroke={L} strokeWidth={3} /><path d="M50 60 Q100 38 150 60 M48 48 Q100 28 152 48" stroke="#4A3E48" strokeWidth={4} fill="none" /></g>;
/** mũ vải tai bèo bạc màu của thợ */
const MuVai: React.FC = () => <g strokeLinejoin="round"><path d="M50 62 Q50 22 100 20 Q150 22 150 62Z" fill="#8A8A6A" stroke={L} strokeWidth={3} /><path d="M34 66 Q100 50 166 66 Q170 76 160 78 Q100 64 40 78 Q30 76 34 66Z" fill="#7A7A5A" stroke={L} strokeWidth={3} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  xayMoAoGio: { than: ({ back }) => (back ? null : <AoGio />) }, xayMoAoTho: { than: ({ back }) => (back ? null : <AoTho />) },
  xayMoAoChieu: { than: ({ back }) => (back ? null : <AoChieu />) }, xayMoAoKe: { than: ({ back }) => (back ? null : <AoKe />) },
  xayMoAoBa: { than: ({ back }) => (back ? null : <AoBa />) }, xayMoAoThim: { than: ({ back }) => (back ? null : <AoThim />) },
  xayMoAoPhao: { than: ({ back }) => (back ? null : <AoPhao />) }, xayMoAoOng: { than: ({ back }) => <AoOng back={back} /> },
  xayMoKhanTrang: { dau: ({ back }) => <KhanTrang back={back} /> }, xayMoPhuDien: { dau: ({ f }) => <PhuDien f={f} /> },
  xayMoAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, xayMoKhanDen: { dau: ({ back }) => (back ? <KhanSau c="#26222A" d="#3E3844" /> : <KhanDen />) },
  xayMoKhanVan: { dau: ({ back }) => (back ? <KhanSau c="#5A3A22" d="#3E2614" /> : <KhanVan />) }, xayMoKhanBa: { dau: ({ back }) => (back ? <KhanSau c="#2A2228" d="#4A3E48" /> : <KhanBa />) }, xayMoMuVai: { dau: () => <MuVai /> },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-xay-lai-mo-ong.py) ----------
 * VỮNG 32 (người kể, cháu đích tôn): tóc ngắn, áo khoác gió xám xanh, quần bò, dép tổ ong
 * BỐ ~58 (xưởng mộc): gầy, tóc muối tiêu, da sạm, sơ mi kẻ ô xám · CHÚ HAI ~52 (chạy xe tải): đậm, áo khoác phao xanh than
 * CHÚ ẤT 45 (thợ xây): da ngăm, râu lún phún, áo phông bạc dính vữa, quần bộ đội, mũ vải tai bèo
 * THẦY CHIỂU ngoài 50: gầy, má hóp, tóc hoa râm cắt ngắn, áo cánh nâu cổ đứng, túi vải đeo chéo
 * BÀ NỘI ngoài 80: tóc bạc, khăn vấn đen, áo cánh nâu nhạt, chống gậy · THÍM (vợ chú Ất) ~42: tóc buộc, áo len hồng cũ
 * BÀ MẾN: chuẩn của kênh; giá Ông Hoàng Ba: áo trắng, khăn xếp trắng, quạt giấy · cung văn áo the đen; hầu dâng áo dài; họ hàng h1–h8 */
const D = "#1F181E";
const VUNG: CharacterLook = { hair: "short", hairColor: D, skin: DA_VUNG, shirt: "#5A6E80", pants: "#34465E", tap: "xayMoAoGio", feet: "dep" };
const BO: CharacterLook = { hair: "short", hairColor: "#6A6466", skin: DA_BO, shirt: "#9AA2AE", pants: "#3A3634", wrinkles: true, build: "thin", stubble: "#6A6060", tap: "xayMoAoKe", feet: "dep" };
const AT: CharacterLook = { hair: "short", hairColor: D, skin: DA_AT, shirt: "#8C8A7A", pants: "#55603E", stubble: "#3A3030", tap: "xayMoAoTho", feet: "dep" };
const CHIEU: CharacterLook = { hair: "short", hairColor: "#8A8488", skin: DA_CHIEU, shirt: "#7A5232", pants: "#3E2E22", gaunt: true, wrinkles: true, build: "thin", tap: "xayMoAoChieu", feet: "dep" };
const NOI: CharacterLook = { hair: "greyBun", hairColor: "#E6E2DC", skin: DA_NOI, shirt: "#A88E70", pants: "#2E2A2C", wrinkles: true, build: "thin", collar: "canh", tap: "xayMoAoBa xayMoKhanBa", feet: "dep" };
const THIM: CharacterLook = { hair: "bun", hairColor: "#2A1E22", skin: DA_THIM, shirt: "#C27A8A", pants: "#34303A", tap: "xayMoAoThim", feet: "dep" };
const MEN: CharacterLook = { hair: "bun", hairColor: "#E8E4DC", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN, tap: "xayMoKhanVan" };
export const TL: Record<string, CharacterLook> = {
  ongNoi: { hair: "short", hairColor: "#D8D4CC", skin: "#D4AC8A", shirt: "#6A5A48", pants: "#3A3430", wrinkles: true, build: "thin", tap: "xayMoKhanDen" },
  vung: VUNG, bo: BO, at: AT, atMu: { ...AT, tap: "xayMoAoTho xayMoMuVai" }, chieu: CHIEU, noi: NOI, thim: THIM,
  hai: { hair: "short", hairColor: "#3A3436", skin: "#C8946A", shirt: "#2E3A52", pants: "#2A2A30", build: "stout", tap: "xayMoAoPhao", feet: "dep" },
  baMen: MEN, menPhu: { ...MEN, tap: "xayMoPhuDien" },
  ong: { ...MEN, hair: "bun", shirt: TRANG, robe: TRANG, trim: BAC, pants: TRANG, tap: "xayMoAoOng xayMoKhanTrang", feet: "bare" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#26222E", robe: "#26222E", pants: "#F1ECE0", wrinkles: true, tap: "xayMoAoThe xayMoKhanDen" },
  hd: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#E8EEF4", robe: "#E8EEF4", trim: "#7A9AC0", pants: "#F1ECE0" },
  hd2: { hair: "bun", hairColor: "#3A2A24", skin: "#E4BC98", shirt: "#DCE6EE", robe: "#DCE6EE", trim: "#7A9AC0", pants: "#F1ECE0" },
  cuaHang: { hair: "short", hairColor: D, skin: "#D8A47C", shirt: "#E86A2A", pants: "#2E2C34" },
  nganHang: { hair: "bun", hairColor: D, skin: "#F0CCAA", shirt: "#F4F6F8", pants: "#2E3446", collar: "soMi" },
  h1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#3A4A6A", pants: "#2E2C34", tap: "xayMoAoPhao" }, h2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#8A3A4A", pants: "#33303A" },
  h3: { hair: "greyBun", hairColor: "#C6C2BC", skin: "#D8AC88", shirt: "#5A6A4A", pants: "#33303A", wrinkles: true }, h4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#6A4A3A", pants: "#4A443C", wrinkles: true },
  h5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#4A6A8A", pants: "#4A4A5A" }, h6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#2E3440", pants: "#33303A", tap: "xayMoAoPhao" },
  h7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#7A6A9A", pants: "#5A3A4A", build: "stout" }, h8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#8A7A5A", pants: "#33303A", wrinkles: true, glasses: true },
};
export const KH = ["h1", "h2", "h3", "h4", "h5", "h6", "h7", "h8"];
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
