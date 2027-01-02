import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Đồng tỉnh" (dong-tinh, loạt Có căn, 25/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở DongTinhChung.tsx; bối cảnh ở DongTinhDen/Mat/Buong/Ngoai/Nha/Can.tsx. Khung rối Roi chép từ XungTuoiNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc).
 * DÀN VAI: DỊU 24 (kế toán, lần đầu hầu): da sáng, tóc dài đen; trước hầu áo cánh trắng; giá Quan Đệ Tam áo trắng khăn xếp trắng; giá Chầu Lục áo XANH LÁ khăn chàm củ ấu;
 *   giá Cô Chín áo hồng đào khăn vấn hồng; sáng hôm sau sơ mi trắng công sở, thẻ nhân viên.
 * ÔNG VỊNH 68 (cung văn): gầy, tóc bạc, áo the đen khuy tết, khăn xếp đen, đàn nguyệt · BÀ SA 60 (đồng thầy): đậm người, áo dài MẬN CHÍN, khăn vấn nhung đen, chuỗi hạt
 * ÔNG TOẢN 55 (bố, thợ cơ khí): to ngang, tóc muối tiêu, râu lún phún, sơ mi kẻ xanh tay xắn · MẸ DỊU 52: tóc búi, áo cánh tím hoa nhí, nón lá trên đùi
 * HAI HẦU DÂNG: áo dài xanh ngọc nhạt, khăn vấn · BÀ THỊNH ngoài 70: lưng còng, áo nâu, khăn vấn · khách k1–k8 */
export const L = "#2B2233";
export const useUid = () => `dongTinh-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập, thêm n<số> cho khác nhau) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `dongTinh${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `dongTinh${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DA_DIU = "#F0CDB2", DA_VINH = "#C9966E", DA_SA = "#E2B892", DA_TOAN = "#C48A62", DA_ME = "#E6C0A0", DA_HD1 = "#EFC8A8", DA_HD2 = "#E2B898", DA_THINH = "#D8AC88";
/** áo các giá: trắng Quan Đệ Tam (Thoải phủ), xanh lá Chầu Lục (Nhạc phủ), hồng đào Cô Chín */
export const TRANG = "#F4F2EC", TRANG_D = "#C8C4B4", BAC = "#C8D0DC", LUC = "#2F8A5C", LUC_D = "#1C5A3A", LUC_S = "#7AC89A", VANG = "#F2C23C", HONG = "#F08AA6", HONG_D = "#C8486E", HONG_S = "#FBD0DC";
export const MAN = "#6E2A4A", MAN_D = "#4A1A32", NGOC = "#8CB8B0", NGOC_D = "#5A8A82", THE = "#1E1A22";

/* ---------- áo, khăn vẽ đè (hệ tọa độ đầu tâm 100,84; thân x 54–146, y 140–260) ---------- */
/** vân kiên (cổ áo hầu) màu c viền kim k, đai màu d */
const VanKien: React.FC<{ c: string; k: string; d: string; back: boolean; hoa?: React.ReactNode }> = ({ c, k, d, back, hoa }) => <g strokeLinejoin="round">
  <path d="M58 138 Q100 182 142 138 L146 160 Q100 204 54 160Z" fill={c} stroke={L} strokeWidth={2.4} /><path d="M60 147 Q100 188 140 147" stroke={k} strokeWidth={2.8} fill="none" />{[66, 82, 100, 118, 134].map((x, i) => <circle key={x} cx={x} cy={153 + Math.sin((i / 4) * Math.PI) * 19} r={2.4} fill={k} />)}
  {!back && <g><path d="M86 132 L100 154 L114 132" stroke={k} strokeWidth={3} fill="none" />{hoa}</g>}
  <path d="M54 222 Q100 232 146 222 L146 234 Q100 244 54 234Z" fill={d} stroke={L} strokeWidth={2} />{!back && <path d="M108 234 l-4 28 M118 234 l4 26" stroke={d} strokeWidth={5} strokeLinecap="round" />}
</g>;
/** áo giá Quan Đệ Tam: trắng, vân kiên trắng viền bạc, rồng bạc nhỏ trước ngực, đai lam nhạt */
const AoTrang: React.FC<{ back: boolean }> = ({ back }) => <VanKien c="#E8E8E4" k={BAC} d="#9AB4CC" back={back} hoa={<g><path d="M76 232 Q72 210 90 204 Q110 198 106 184 Q102 174 116 168" stroke={BAC} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M114 162 l9 2 l-4 7Z" fill={BAC} stroke="#8A96A4" strokeWidth={1} />{[[82, 218], [98, 203]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l-5 -5 M${x} ${y} l5 -6`} stroke={BAC} strokeWidth={2} />)}</g>} />;
/** khăn xếp trắng (giá Quan Đệ Tam): vành nếp ngang, chóp tròn; nhìn sau thấy nếp và gáy */
const KhanXepTrang: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M46 74 Q42 26 100 22 Q158 26 154 74 Q100 60 46 74Z" fill={TRANG} stroke={L} strokeWidth={3} />{[34, 46, 58].map((y, i) => <path key={y} d={`M${49 - i} ${y + 10} Q100 ${y - 8} ${151 + i} ${y + 10}`} stroke={TRANG_D} strokeWidth={3.2} fill="none" />)}<path d="M50 70 Q100 54 150 70" stroke={BAC} strokeWidth={2.4} fill="none" />{back && <path d="M58 72 Q100 64 142 72 L140 82 Q100 74 60 82Z" fill={TRANG_D} stroke={L} strokeWidth={2} />}</g>;
/** áo giá Chầu Lục: xanh lá, vân kiên xanh sẫm viền vàng, hoa văn lá, đai vàng; vòng bạc cổ */
const AoXanh: React.FC<{ back: boolean }> = ({ back }) => <g><VanKien c={LUC_D} k={VANG} d={VANG} back={back} hoa={<g>{[[72, 196], [100, 214], [128, 196], [86, 240], [116, 240]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q-8 -10 0 -18 q8 8 0 18Z`} fill={LUC_S} stroke={LUC_D} strokeWidth={1.2} />)}<path d="M66 232 q10 -6 20 0 t20 0 t20 0" stroke={VANG} strokeWidth={2} fill="none" /></g>} />{!back && <path d="M78 138 Q100 162 122 138" stroke="#E8EEF2" strokeWidth={4} fill="none" />}</g>;
/** khăn chàm xanh gài hình củ ấu (hai đầu nhọn cong lên), lệch: nghiêng, tóc xổ một bên */
const KhanXanh: React.FC<{ back: boolean; lech?: boolean }> = ({ back, lech }) => <g transform={lech ? "rotate(-16 100 60)" : undefined} strokeLinejoin="round">
  <path d="M44 78 Q40 30 100 26 Q160 30 156 78 Q100 60 44 78Z" fill={LUC_D} stroke={L} strokeWidth={3} /><path d="M48 66 Q100 44 152 66" stroke={LUC_S} strokeWidth={2.6} fill="none" />
  <path d="M50 44 Q36 28 44 10 Q58 24 62 40Z M150 44 Q164 28 156 10 Q142 24 138 40Z" fill={LUC_D} stroke={L} strokeWidth={3} />
  {!back && <circle cx={100} cy={48} r={6} fill="#E8EEF2" stroke={L} strokeWidth={1.6} />}{back && <path d="M60 76 Q100 68 140 76 L138 86 Q100 78 62 86Z" fill="#163C2A" stroke={L} strokeWidth={2} />}
  {lech && !back && <path d="M140 70 Q160 100 150 136 M148 76 Q170 106 164 132" stroke="#1E1614" strokeWidth={9} fill="none" strokeLinecap="round" />}
</g>;
/** áo giá Cô Chín: hồng đào, hoa đào thêu, đai hồng thẫm, viền trắng */
const AoHong: React.FC<{ back: boolean }> = ({ back }) => <VanKien c={HONG_D} k="#F8F0F2" d={HONG_D} back={back} hoa={<g>{[[74, 200], [100, 220], [126, 198], [88, 246], [118, 244]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-5} rx={2.6} ry={4.6} fill={HONG_S} transform={`rotate(${q})`} />)}<circle r={1.8} fill={VANG} /></g>)}</g>} />;
/** khăn vấn hồng, hoa cài, hoa tai vàng */
const KhanHong: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M46 76 Q42 28 100 24 Q158 28 154 76 Q100 60 46 76Z" fill={HONG_D} stroke={L} strokeWidth={3} /><path d="M50 66 Q100 46 150 66" stroke={HONG_S} strokeWidth={2.6} fill="none" />{!back && <g><g transform="translate(140 44)">{[0, 72, 144, 216, 288].map((q) => <ellipse key={q} cy={-7} rx={4} ry={7} fill={HONG_S} stroke={L} strokeWidth={1.2} transform={`rotate(${q})`} />)}<circle r={3} fill={VANG} /></g>{[52, 148].map((x) => <path key={x} d={`M${x} 102 v12`} stroke={VANG} strokeWidth={3} strokeLinecap="round" />)}</g>}{back && <path d="M60 74 Q100 66 140 74 L138 84 Q100 76 62 84Z" fill="#A83858" stroke={L} strokeWidth={2} />}</g>;
/** khăn vấn nhung đen (Dịu trước lúc trùm khăn, hầu dâng, bà Sa): vòng khăn quấn, đuôi khăn ở gáy */
const KhanVan: React.FC<{ back: boolean; c: string; d: string }> = ({ back, c, d }) => <g strokeLinejoin="round"><path d="M46 78 Q42 30 100 26 Q158 30 154 78 Q100 62 46 78Z" fill={c} stroke={L} strokeWidth={3} /><path d="M50 66 Q100 46 150 66" stroke={d} strokeWidth={2.6} fill="none" />{back && <path d="M60 76 Q100 68 140 76 L136 90 Q100 82 64 90Z" fill={d} stroke={L} strokeWidth={2} />}</g>;
/** áo the đen ông Vịnh: cổ đứng, khuy tết dọc, cổ trong trắng */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#F2EEE2" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#0E0C12" strokeWidth={3} />{[164, 190, 216, 242].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#B8A878" strokeWidth={3.2} strokeLinecap="round" />)}<path d="M60 150 Q100 160 140 150" stroke="#FFF" strokeOpacity={0.07} strokeWidth={8} fill="none" /></g>;
/** áo dài mận chín bà Sa: cổ cao, khuy chéo vai phải, chuỗi hạt gỗ */
const AoSa: React.FC = () => <g strokeLinejoin="round"><path d="M86 128 H114 V140 Q100 146 86 140Z" fill={MAN_D} stroke={L} strokeWidth={2.2} /><path d="M100 142 Q122 150 132 174 V258" stroke={MAN_D} strokeWidth={3} fill="none" />{[160, 176].map((y) => <circle key={y} cx={118 + (y - 150) * 0.5} cy={y} r={2.8} fill="#D8C090" stroke={L} strokeWidth={1} />)}<path d="M76 140 Q100 196 124 140" stroke={L} strokeWidth={6} fill="none" /><path d="M76 140 Q100 196 124 140" stroke="#8A5A3A" strokeWidth={3.4} fill="none" strokeDasharray="4 2.5" /></g>;
/** sơ mi kẻ ca rô xanh của ông Toản: kẻ, túi ngực, tay áo xắn (đường gấp ở bắp tay) */
const SoMiKe: React.FC = () => <g><path d="M84 130 L100 150 L116 130 L124 136 L100 160 L76 136Z" fill="#3E6A90" stroke={L} strokeWidth={2.2} /><g stroke="#2E5070" strokeWidth={2} opacity={0.7}>{[70, 86, 102, 118, 134].map((x) => <path key={x} d={`M${x} 150 V260`} />)}{[170, 190, 210, 230, 250].map((y) => <path key={y} d={`M56 ${y} H144`} />)}</g><path d="M100 160 V262" stroke="#2E5070" strokeWidth={2.6} />{[180, 206, 232].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#E8E4DA" stroke={L} strokeWidth={1} />)}<rect x={110} y={170} width={24} height={22} fill="none" stroke="#2E5070" strokeWidth={2.2} /></g>;
/** áo cánh tím hoa nhí của mẹ Dịu */
const HoaTim: React.FC<{ back: boolean }> = ({ back }) => <g>{[[70, 170], [94, 186], [126, 176], [76, 212], [112, 214], [136, 206], [90, 242], [128, 244]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`} fill="#F4ECFA">{[0, 90, 180, 270].map((q) => <circle key={q} cx={Math.cos(q / 57.3) * 3.6} cy={Math.sin(q / 57.3) * 3.6} r={2.6} />)}<circle r={1.8} fill="#F0C040" /></g>)}{!back && <path d="M88 134 L100 152 L112 134 M100 152 V258" stroke="#6E5080" strokeWidth={3} fill="none" />}</g>;
/** áo dài xanh ngọc hầu dâng: viền trắng cổ, đai cùng màu */
const AoHau: React.FC<{ back: boolean }> = ({ back }) => <g>{!back && <path d="M84 130 L100 160 L116 130" stroke="#F4F2EA" strokeWidth={5} fill="none" />}<path d="M54 210 H146 V222 H54Z" fill={NGOC_D} stroke={L} strokeWidth={2} /></g>;
/** sơ mi trắng công sở của Dịu: cổ bẻ, hàng khuy, thẻ nhân viên dây xanh */
const SoMi: React.FC = () => <g><path d="M84 130 L100 148 L116 130 L122 138 L100 158 L78 138Z" fill="#E8E8E4" stroke={L} strokeWidth={2.2} /><path d="M100 158 V262" stroke="#C8C8C4" strokeWidth={2.4} />{[176, 202, 228].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#B8B8B4" />)}<path d="M84 136 Q100 190 116 136" stroke="#2A6AB8" strokeWidth={3} fill="none" /><rect x={88} y={186} width={24} height={30} rx={2} fill="#F4F6F8" stroke={L} strokeWidth={2} /><rect x={92} y={190} width={16} height={12} fill="#9AB4CC" /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  dongTinhAoTrang: { than: ({ back }) => <AoTrang back={back} /> }, dongTinhKhanTrang: { dau: ({ back }) => <KhanXepTrang back={back} /> },
  dongTinhAoXanh: { than: ({ back }) => <AoXanh back={back} /> }, dongTinhKhanXanh: { dau: ({ back }) => <KhanXanh back={back} /> }, dongTinhKhanLech: { dau: ({ back }) => <KhanXanh back={back} lech /> },
  dongTinhAoHong: { than: ({ back }) => <AoHong back={back} /> }, dongTinhKhanHong: { dau: ({ back }) => <KhanHong back={back} /> },
  dongTinhKhanVanDen: { dau: ({ back }) => <KhanVan back={back} c="#1A1418" d="#3A3038" /> }, dongTinhKhanVanNgoc: { dau: ({ back }) => <KhanVan back={back} c={NGOC_D} d="#3E6A62" /> },
  dongTinhKhanVanNau: { dau: ({ back }) => <KhanVan back={back} c="#2A2420" d="#4A3E38" /> },
  dongTinhAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, dongTinhAoSa: { than: ({ back }) => (back ? null : <AoSa />) },
  dongTinhSoMiKe: { than: ({ back }) => (back ? null : <SoMiKe />) }, dongTinhHoaTim: { than: ({ back }) => <HoaTim back={back} /> },
  dongTinhAoHau: { than: ({ back }) => <AoHau back={back} /> }, dongTinhSoMi: { than: ({ back }) => (back ? null : <SoMi />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-dong-tinh.py) ---------- */
const D = "#1E1614";
const DIU: CharacterLook = { hair: "long", hairColor: D, skin: DA_DIU, shirt: "#F4F0E8", pants: "#2E2A34", build: "thin", feet: "dep" };
const GIA = { hair: "bun" as const, hairColor: D, skin: DA_DIU, build: "thin" as const, feet: "bare" as const };
const VINH: CharacterLook = { hair: "short", hairColor: "#D6D2CA", skin: DA_VINH, shirt: THE, robe: THE, pants: "#F1ECE0", wrinkles: true, build: "thin", headwear: "khanDong", hatColor: "#1E1A24", tap: "dongTinhAoThe", feet: "bare" };
const SA: CharacterLook = { hair: "greyBun", hairColor: "#8A8480", skin: DA_SA, shirt: MAN, robe: MAN, pants: "#2A2024", wrinkles: true, build: "stout", tap: "dongTinhAoSa dongTinhKhanVanDen", feet: "bare" };
const TOAN: CharacterLook = { hair: "short", hairColor: "#5A5450", skin: DA_TOAN, shirt: "#4E7AA0", pants: "#3A3A42", wrinkles: true, build: "stout", stubble: "#4A4040", tap: "dongTinhSoMiKe", feet: "dep" };
const ME: CharacterLook = { hair: "bun", hairColor: "#3A3034", skin: DA_ME, shirt: "#9A7AA8", pants: "#2E2A30", wrinkles: true, tap: "dongTinhHoaTim", feet: "dep" };
const HD = { hair: "bun" as const, shirt: NGOC, robe: NGOC, pants: "#F1ECE0", trim: "#F4F2EA", tap: "dongTinhAoHau dongTinhKhanVanNgoc", feet: "bare" as const };
const K_ = (k: Partial<CharacterLook>): CharacterLook => ({ hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5A7A9A", pants: "#3B3540", feet: "bare", ...k });
export const TL: Record<string, CharacterLook> = {
  diu: DIU,
  diuVan: { ...GIA, shirt: TRANG, robe: TRANG, pants: TRANG, trim: BAC, tap: "dongTinhKhanVanDen" },
  diuTrang: { ...GIA, shirt: TRANG, robe: TRANG, pants: TRANG, trim: BAC, tap: "dongTinhAoTrang dongTinhKhanTrang" },
  diuXanh: { ...GIA, shirt: LUC, robe: LUC, pants: LUC_D, trim: VANG, tap: "dongTinhAoXanh dongTinhKhanXanh" },
  diuLech: { ...GIA, shirt: LUC, robe: LUC, pants: LUC_D, trim: VANG, tap: "dongTinhAoXanh dongTinhKhanLech" },
  diuHong: { ...GIA, shirt: HONG, robe: HONG, pants: "#F4E6EA", trim: "#F8F0F2", tap: "dongTinhAoHong dongTinhKhanHong" },
  diuSoMi: { ...DIU, shirt: "#F6F6F2", pants: "#2A2A34", tap: "dongTinhSoMi", feet: "shoe" },
  vinh: VINH, sa: SA, toan: TOAN, me: ME,
  hd1: { ...HD, hairColor: D, skin: DA_HD1 }, hd2: { ...HD, hairColor: "#3A2E2A", skin: DA_HD2 },
  thinh: { hair: "greyBun", hairColor: "#D6D2CC", skin: DA_THINH, shirt: "#6A5040", pants: "#2E2A2A", wrinkles: true, build: "thin", tap: "dongTinhKhanVanNau", feet: "bare" },
  bacSi: { hair: "bun", hairColor: D, skin: "#E8C4A4", shirt: "#F4F6F8", pants: "#E4E6EA", glasses: true, feet: "shoe" },
  k1: K_({ hair: "bun", shirt: "#9A4E6A", skin: "#E8C09C" }), k2: K_({ hairColor: "#6A646A", skin: "#CE9C74", shirt: "#5E7A62", wrinkles: true }),
  k3: K_({ hair: "greyBun", hairColor: "#BFBAB4", skin: "#D8AC88", shirt: "#6A5478", wrinkles: true }), k4: K_({ shirt: "#B87A3A" }),
  k5: K_({ hair: "long", shirt: "#5A86A8", skin: "#EFCBAC" }), k6: K_({ hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#C8963E" }),
  k7: K_({ hair: "messy", shirt: "#3A3A42", skin: "#C48E64" }), k8: K_({ hair: "long", hairColor: "#3A2A22", shirt: "#C85A5A", skin: "#E6BC98" }),
  k9: K_({ hair: "greyBun", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#4A6A6A", wrinkles: true }), k10: K_({ hair: "bun", shirt: "#E0A050", skin: "#E8C4A0" }),
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8", "k9", "k10"];
/** khăn phủ diện đỏ trùm kín đầu, rủ tới vai: vẽ ĐÈ lên đầu Roi (x, y = điểm vẽ Roi; quy: đang quỳ; ha: 0→1 khăn đang hạ xuống (0 còn lơ lửng trên đầu)) */
export const KhanPhu: React.FC<{ x: number; y: number; s: number; quy?: boolean; ha?: number }> = ({ x, y, s, quy, ha = 1 }) => { const f = useCurrentFrame(), cy = y + ((quy ? 76 : 0) + 84 - 384) * s - (1 - ha) * 260 * s, k = 0.55 + 0.45 * ha; return <g transform={`translate(${x} ${cy}) scale(${s})`} strokeLinejoin="round"><path d={`M-62 -10 Q-60 -64 0 -66 Q60 -64 62 -10 Q70 ${50 * k} ${84 + Math.sin(f / 30) * 2} ${100 * k} Q0 ${116 * k} ${-84 - Math.sin(f / 30) * 2} ${100 * k} Q-70 ${50 * k} -62 -10Z`} fill="#C8241E" stroke={L} strokeWidth={3} /><path d={`M-40 -40 Q0 -56 40 -40 M-56 ${30 * k} Q0 ${50 * k} 56 ${30 * k}`} stroke="#8A1612" strokeWidth={3} fill="none" /><path d={`M-80 ${96 * k} Q0 ${110 * k} 80 ${96 * k}`} stroke="#E8C24A" strokeWidth={4} fill="none" />{[-60, -30, 0, 30, 60].map((c) => <path key={c} d={`M${c} ${104 * k} v12`} stroke="#E8C24A" strokeWidth={3} />)}</g>; };
/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; run?: number };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái · run = vai run (biên độ px) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, run = 0 }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const rr = run ? Math.sin(f / 1.7) * run * (0.6 + 0.4 * Math.sin(f / 9)) : 0;
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy + rr]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy - rr]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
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
        {lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M76 104 L74 156 H126 L124 104Z" fill={da} /><path d="M76 112 L74 156 M124 112 L126 156" stroke={L} strokeWidth={3} fill="none" /><path d="M84 136 Q100 142 116 136" stroke="#000" strokeOpacity={0.12} strokeWidth={2.4} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 108 136 114 Q118 110 100 116 Q82 110 64 114 Q48 108 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[78, 40, 70, 86], [122, 40, 130, 86]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 3 : -3)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.14 : 0.2} strokeWidth={2.4} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <ellipse cx={100} cy={92} rx={22} ry={16} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /> : null}{look.headwear && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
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
