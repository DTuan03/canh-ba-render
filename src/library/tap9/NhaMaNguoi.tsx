import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Nhà mã ba tầng đốt cho mẹ, tháng sau tôi gặp lại nó ở đám khác" (nha-ma-ba-tang, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở NhaMaChung.tsx; bối cảnh ở NhaMaLo/Dien/Nha/Dam/Kho/Can.tsx. Khung rối Roi chép từ TranVuNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc). */
export const L = "#2B2233";
export const useUid = () => `nhaMa-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `nhaMa${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `nhaMa${bg}` && c.variant === variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
export const DA_LUOM = "#C89068", DA_NGHIEM = "#D8A882", DA_NHON = "#E2B490", DA_TONG = "#C08A62", DA_DAM = "#DCAE88", DA_THIEM = "#F0CCAA", DA_MEN = "#E0B894";
/** áo vàng nhạt giá Cô Tư (màu Địa phủ, nhạt) */
export const VANG_CO = "#F2DE96", VANG_CO_D = "#C8AC58", VANG_CO_S = "#FFF4C8";

/* ---------- áo, khăn, tóc vẽ đè ---------- */
/** khăn tang trắng quấn trán. back: nút buộc sau gáy, hai dải thả */
const KhanTang: React.FC<{ back: boolean }> = ({ back }) => back
  ? <g strokeLinejoin="round"><path d="M48 62 Q100 50 152 62 L152 80 Q100 70 48 80Z" fill="#F6F4EE" stroke={L} strokeWidth={2.6} /><path d="M124 70 Q132 62 140 70 Q132 80 124 70Z" fill="#E8E4DA" stroke={L} strokeWidth={2.2} /><path d="M130 76 Q140 110 152 136 L162 130 Q148 104 136 76Z M136 74 Q156 96 170 112 L176 104 Q160 88 140 72Z" fill="#F6F4EE" stroke={L} strokeWidth={2.2} /></g>
  : <g strokeLinejoin="round"><path d="M47 60 Q100 44 153 60 L153 76 Q100 62 47 76Z" fill="#F6F4EE" stroke={L} strokeWidth={2.6} /><path d="M60 64 Q100 54 140 64" stroke="#D8D4CA" strokeWidth={2} fill="none" /></g>;
/** khăn sô (vải gai thô màu ngà, rộng) của con trai người mất */
const KhanSo: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M46 52 Q100 34 154 52 L154 78 Q100 62 46 78Z" fill="#E6DCC2" stroke={L} strokeWidth={2.8} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${54 + i * 13} ${50 - (i > 3 ? 7 - i : i)} v22`} stroke="#B8AC8E" strokeWidth={1.6} />)}{back && <path d="M94 72 Q86 130 82 170 L96 172 Q100 130 104 74Z M106 72 Q114 128 120 166 L108 170 Q104 128 100 74Z" fill="#E6DCC2" stroke={L} strokeWidth={2.2} />}</g>;
/** áo sô: vải gai ngà, sợi thô ngang dọc, dây gai thắt lưng */
const AoSo: React.FC = () => <g><path d="M84 132 L100 158 L116 132" stroke="#9A8E70" strokeWidth={3} fill="none" />{[160, 184, 208, 232].map((y) => <path key={y} d={`M58 ${y} Q100 ${y - 3} 142 ${y}`} stroke="#C8BC9C" strokeWidth={1.4} fill="none" />)}<path d="M54 222 Q100 230 146 222" stroke="#8A7A5A" strokeWidth={6} fill="none" /><path d="M118 226 l-4 28 M126 226 l4 24" stroke="#8A7A5A" strokeWidth={3.6} strokeLinecap="round" /></g>;
/** áo the mận chín của thầy Nghiêm: cổ đứng, khuy tết, chuỗi hạt gỗ to trước ngực */
const AoNghiem: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#4A2030" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#2A1018" strokeWidth={3} />{[170, 198, 226].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#E0B870" strokeWidth={4} strokeLinecap="round" />)}<path d="M70 140 Q100 214 130 140" stroke="#5A3218" strokeWidth={2} fill="none" />{Array.from({ length: 13 }).map((_, i) => { const t = i / 12, x = 70 + 60 * t, y = 140 + Math.sin(t * Math.PI) * 74; return <circle key={i} cx={x} cy={y} r={i === 6 ? 7 : 5} fill={i === 6 ? "#C8962E" : "#7A4A26"} stroke={L} strokeWidth={1.4} />; })}</g>;
/** tóc vuốt ngược muối tiêu bóng của thầy Nghiêm (đè lên tóc ngắn) */
const TocVuot: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><path d="M52 70 Q50 30 100 26 Q150 30 148 70 Q140 44 100 40 Q60 44 52 70Z" fill="#6A6468" stroke={L} strokeWidth={3} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${66 + i * 17} 64 Q${70 + i * 15} 40 ${84 + i * 10} 30`} stroke="#B8B4B8" strokeWidth={2.2} fill="none" />)}</g>;
/** áo khoác gió xanh rêu của Lượm: khóa kéo giữa, túi, cổ bẻ */
const AoKhoac: React.FC = () => <g><path d="M80 130 L100 146 L120 130 L116 150 L100 156 L84 150Z" fill="#4A5A3A" stroke={L} strokeWidth={2.2} /><path d="M100 150 V262" stroke="#C8C0A0" strokeWidth={2.6} /><path d="M64 214 H88 M112 214 H136" stroke="#3A4A2C" strokeWidth={3} /></g>;
/** áo bộ đội cũ bạc màu của Tòng: hai túi ngực nắp, cúc */
const AoBoDoi: React.FC = () => <g><path d="M84 130 L100 150 L116 130" stroke="#3A4A2A" strokeWidth={3} fill="none" />{[[66, 164], [110, 164]].map(([x, y]) => <g key={x}><rect x={x} y={y} width={24} height={26} fill="#6A7A4A" stroke={L} strokeWidth={1.8} /><path d={`M${x} ${y + 9} H${x + 24}`} stroke={L} strokeWidth={1.4} /></g>)}{[160, 194, 228].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#3A4A2A" />)}</g>;
/** mũ lưỡi trai cũ của Tòng (đỏ sẫm bạc màu). back: chỏm mũ, quai cài */
const MuLuoiTrai: React.FC<{ back: boolean }> = ({ back }) => back
  ? <g strokeLinejoin="round"><path d="M48 72 Q46 24 100 22 Q154 24 152 72 Q100 60 48 72Z" fill="#8A3A34" stroke={L} strokeWidth={3} /><path d="M84 70 Q100 62 116 70 L114 84 Q100 78 86 84Z" fill="#5A2420" stroke={L} strokeWidth={2.4} /></g>
  : <g strokeLinejoin="round"><path d="M48 66 Q46 20 100 18 Q154 20 152 66 Q100 54 48 66Z" fill="#8A3A34" stroke={L} strokeWidth={3} /><path d="M46 64 Q100 52 154 64 Q172 72 176 80 Q120 70 46 74Z" fill="#6A2824" stroke={L} strokeWidth={3} /><path d="M100 20 V58" stroke="#5A2420" strokeWidth={2} /></g>;
/** áo cánh hoa tím nhỏ của bà Đậm, khuy vải */
const AoHoa: React.FC = () => <g>{Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={62 + ((i * 37) % 80)} cy={150 + ((i * 53) % 104)} r={3.4} fill="#F2E2F2" opacity={0.8} />)}<path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" /></g>;
/** áo len nâu đan, cài khuy của chị Nhỡn */
const AoLen: React.FC = () => <g><path d="M100 140 V262" stroke="#5A3A2A" strokeWidth={3} />{[166, 196, 226].map((y) => <circle key={y} cx={106} cy={y} r={3.4} fill="#E8D8B8" stroke={L} strokeWidth={1} />)}{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${62 + i * 14} 150 v104`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}</g>;
/** áo giá Cô Tư: áo vàng nhạt, vân kiên đỏ cam viền kim tuyến trên vai, hoa thêu, đai vàng thả */
const AoHau: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M60 138 Q100 176 140 138 L144 156 Q100 196 56 156Z" fill="#D8743A" stroke={L} strokeWidth={2.4} /><path d="M62 146 Q100 182 138 146" stroke="#F6D86A" strokeWidth={2.6} fill="none" />
  {!back && <path d="M86 132 L100 154 L114 132" stroke="#B8902E" strokeWidth={3} fill="none" />}
  {[[74, 200], [126, 200], [88, 236], [114, 236]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-5} rx={3} ry={5.4} fill="#F4F0E0" transform={`rotate(${a})`} />)}<circle r={2.4} fill="#D8743A" /></g>)}
  <path d="M54 218 Q100 228 146 218 L146 228 Q100 238 54 228Z" fill={VANG_CO_D} stroke={L} strokeWidth={2} />{!back && <path d="M110 228 l-4 34 M120 228 l4 30" stroke={VANG_CO_D} strokeWidth={5} strokeLinecap="round" />}
</g>;
/** khăn vấn vàng nhạt có trâm hoa (giá Cô Tư); back: khăn quấn tròn sau đầu, trâm vẫn thấy */
const KhanCo: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">
  <path d="M44 72 Q40 24 100 20 Q160 24 156 72 Q100 50 44 72Z" fill={VANG_CO} stroke={L} strokeWidth={3} /><path d="M48 58 Q100 34 152 58 M46 44 Q100 22 154 44" stroke={VANG_CO_D} strokeWidth={4} fill="none" />
  <g transform={`translate(${back ? 70 : 132} 30)`}><path d="M0 0 L-22 -26" stroke="#C8A040" strokeWidth={3} />{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx={0} cy={-8} rx={5} ry={8} fill="#F4B8C8" stroke={L} strokeWidth={1.2} transform={`rotate(${a})`} />)}<circle r={4} fill="#F2D23A" stroke={L} strokeWidth={1} /></g>
</g>;
/** khăn vấn nâu của bà Mến */
const KhanVan: React.FC = () => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill="#5A3A22" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke="#3E2614" strokeWidth={4} fill="none" /></g>;
/** áo nâu thợ khiêng mã */
const AoNau: React.FC = () => <g><path d="M86 132 L100 148 L114 132" stroke="#3A2A1A" strokeWidth={3} fill="none" /><path d="M54 220 H146" stroke="#4A3422" strokeWidth={5} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  nhaMaKhanTang: { dau: ({ back }) => <KhanTang back={back} /> }, nhaMaKhanSo: { dau: ({ back }) => <KhanSo back={back} /> },
  nhaMaAoSo: { than: ({ back }) => (back ? null : <AoSo />) }, nhaMaAoNghiem: { than: ({ back }) => (back ? null : <AoNghiem />) },
  nhaMaTocVuot: { dau: ({ back }) => <TocVuot back={back} /> }, nhaMaAoKhoac: { than: ({ back }) => (back ? null : <AoKhoac />) },
  nhaMaAoBoDoi: { than: ({ back }) => (back ? null : <AoBoDoi />) }, nhaMaMu: { dau: ({ back }) => <MuLuoiTrai back={back} /> },
  nhaMaAoHoa: { than: ({ back }) => (back ? null : <AoHoa />) }, nhaMaAoLen: { than: ({ back }) => (back ? null : <AoLen />) },
  nhaMaAoHau: { than: ({ back }) => <AoHau back={back} /> }, nhaMaKhanCo: { dau: ({ back }) => <KhanCo back={back} /> },
  nhaMaKhanVan: { dau: () => <KhanVan /> }, nhaMaAoNau: { than: ({ back }) => (back ? null : <AoNau />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-nha-ma-ba-tang.py) ----------
 * LƯỢM 34: da ngăm (chạy ba gác), tóc ngắn rối, áo khoác gió xanh rêu, quần kaki; khăn tang trắng mấy tháng sau đám mẹ
 * THẦY NGHIÊM 58: béo, tóc vuốt ngược muối tiêu, kính gọng vàng, áo the mận chín, chuỗi hạt gỗ · CHỊ NHỠN 40: gầy, tóc búi thấp, áo len nâu
 * TÒNG 30: gầy, mũ lưỡi trai đỏ sẫm, áo bộ đội cũ · BÀ ĐẬM (mẹ, hồi ức) ngoài 60: kính lão, tóc muối tiêu búi, áo cánh hoa tím
 * CÔ ĐỒNG THIỀM ~35 hầu giá Cô Tư: áo vàng nhạt vân kiên cam, khăn vấn vàng trâm hoa · CON TRAI ÔNG CHIÊM ~35: áo sô, khăn sô
 * BÀ MẾN: áo dài nâu sồng, khăn vấn nâu, tóc bạc · thợ áo nâu; nhà đám a1–a8 (khăn tang) */
const D = "#1F181E";
const LUOM: CharacterLook = { hair: "messy", hairColor: "#1E1A1E", skin: DA_LUOM, shirt: "#56683E", pants: "#8A7A5A", tap: "nhaMaAoKhoac", feet: "dep" };
const NGHIEM: CharacterLook = { hair: "short", hairColor: "#5A5458", skin: DA_NGHIEM, shirt: "#6A2A3E", robe: "#6A2A3E", pants: "#2A2026", wrinkles: true, glasses: true, build: "stout", tap: "nhaMaAoNghiem nhaMaTocVuot", feet: "shoe" };
const NHON: CharacterLook = { hair: "bun", hairColor: "#2A2024", skin: DA_NHON, shirt: "#8A5E44", pants: "#2E2A30", build: "thin", tap: "nhaMaAoLen", feet: "dep" };
const TONG: CharacterLook = { hair: "short", hairColor: D, skin: DA_TONG, shirt: "#7A8A56", pants: "#3A3A34", build: "thin", gaunt: true, tap: "nhaMaAoBoDoi nhaMaMu", feet: "dep" };
const DAM: CharacterLook = { hair: "greyBun", hairColor: "#9A9490", skin: DA_DAM, shirt: "#7A5A8E", pants: "#2A2630", wrinkles: true, glasses: true, collar: "canh", tap: "nhaMaAoHoa", feet: "dep" };
const THIEM: CharacterLook = { hair: "bun", hairColor: D, skin: DA_THIEM, shirt: VANG_CO, robe: VANG_CO, pants: VANG_CO, trim: "#D8743A", tap: "nhaMaAoHau nhaMaKhanCo", feet: "bare" };
const CHIEM: CharacterLook = { hair: "short", hairColor: D, skin: "#D4A07A", shirt: "#E6DCC2", robe: "#E6DCC2", pants: "#E6DCC2", tap: "nhaMaAoSo nhaMaKhanSo", feet: "dep" };
const AO_TANG = ["#F2EFE6", "#3A3A44", "#E8E4D8", "#4A4038", "#F0ECE2", "#2E3440", "#5A4A3A", "#ECE8DC"];
export const TL: Record<string, CharacterLook> = {
  luom: LUOM, luomTang: { ...LUOM, tap: "nhaMaAoKhoac nhaMaKhanTang" }, luomAo: { ...LUOM, shirt: "#5A5A62", tap: "" },
  nghiem: NGHIEM, nhon: NHON, nhonTang: { ...NHON, tap: "nhaMaAoLen nhaMaKhanTang" }, tong: TONG, dam: DAM, thiem: THIEM, chiem: CHIEM,
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN },
  tho1: { hair: "short", hairColor: D, skin: "#B88460", shirt: "#6A4A2E", pants: "#3A3028", tap: "nhaMaAoNau", build: "stout" }, tho2: { hair: "messy", hairColor: D, skin: "#C08A62", shirt: "#7A5634", pants: "#3A3028", tap: "nhaMaAoNau" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#2E2A3A", robe: "#2E2A3A", pants: "#F1ECE0", wrinkles: true },
  hd: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#C84A5A", robe: "#C84A5A", pants: "#F1ECE0" },
  cuBa: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D0A07A", shirt: "#F0ECE2", pants: "#3A3438", wrinkles: true, build: "thin", tap: "nhaMaKhanTang" },
  a1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: AO_TANG[0], pants: "#3A3438", tap: "nhaMaKhanTang" }, a2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: AO_TANG[1], pants: "#33303A", tap: "nhaMaKhanTang" },
  a3: { hair: "greyBun", hairColor: "#C6C2BC", skin: "#D8AC88", shirt: AO_TANG[2], pants: "#33303A", wrinkles: true, tap: "nhaMaKhanTang" }, a4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: AO_TANG[3], pants: "#4A443C", wrinkles: true, tap: "nhaMaKhanTang" },
  a5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: AO_TANG[4], pants: "#4A4A5A", tap: "nhaMaKhanTang" }, a6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: AO_TANG[5], pants: "#33303A", tap: "nhaMaKhanTang" },
  a7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: AO_TANG[6], pants: "#5A3A4A", build: "stout", tap: "nhaMaKhanTang" }, a8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: AO_TANG[7], pants: "#33303A", wrinkles: true, glasses: true, tap: "nhaMaKhanTang" },
};
export const KH = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"];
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
