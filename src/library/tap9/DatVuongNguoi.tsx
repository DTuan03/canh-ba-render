import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Thầy phán đất ấy vượng, bố tôi gom hết tiền mua lô đất trên đồi" (dat-vuong-tren-doi, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở DatVuongChung.tsx; bối cảnh ở DatVuongDien/Nha/Ngoai/Can.tsx. Khung rối Roi chép từ BangNgheNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc). */
export const L = "#2A2230";
export const useUid = () => `datVuong-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
const timCanh = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `datVuong${bg}` && c.variant === variant);
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = timCanh(bg, variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh) của cảnh story dùng đúng bối cảnh + biến thể ấy; chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = timCanh(bg, variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** khung bắt đầu cụm cuối (hoặc mặc định d khi chưa có giọng) */
export const useMocCuoi = (bg: string, variant: string | undefined, d: number) => { const c = useCum(bg, variant); return c.length ? c[c.length - 1].from : d; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
/** bảng màu tập: ĐẤT ĐỎ đồi Lương Sơn (son đất, cỏ tranh vàng úa, hồ xanh xám, núi đá vôi lam) · ĐIỆN THẦY NHẠ gỗ gụ, tường vàng kem,
 *  gạch men hoa nâu, nến đỏ · VẢI ĐIỀU đỏ tươi bọc gạch, sơn trắng tên · NHÀ ÔNG TIỀM xi măng xám, tôn xanh, bạt xanh dương */
export const DAT = "#B4502E", DAT_D = "#7E3420", DAT_S = "#D8784A", CO = "#C8B068", CO_D = "#8E7A3E", HO = "#6E8E96", DIEU = "#D8281E", DIEU_D = "#8E1812", GACH = "#B85A3A", GACH_D = "#7A3422", GU = "#5A2A1C", GU_D = "#3A1A10", KEM = "#E8D8B0", NGA = "#DCD2BE", NGA_D = "#A89878";
export const DA_THUYEN = "#EEC6A2", DA_BO = "#B98058", DA_NHA = "#D4A47E", DA_MAC = "#E2B48E", DA_TRUC = "#D6A880", DA_CB = "#E8BE9A";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo đồng phục giáo viên mầm non: cổ bẻ trắng, bảng tên nhỏ */
const AoGV: React.FC = () => <g strokeLinejoin="round"><path d="M80 130 L100 150 L92 160 Z M120 130 L100 150 L108 160Z" fill="#FFF" stroke={L} strokeWidth={2} /><rect x={110} y={170} width={22} height={10} rx={2} fill="#FFF" stroke={L} strokeWidth={1.4} />{[176, 204, 232].map((y) => <circle key={y} cx={100} cy={y} r={2.6} fill="#FFF" stroke={L} strokeWidth={1} />)}</g>;
/** áo khoác gió kéo khóa */
const AoKhoac: React.FC = () => <g><path d="M100 132 V262" stroke="#1E2430" strokeWidth={3} /><path d="M82 130 Q100 140 118 130 L116 120 Q100 128 84 120Z" fill="#2E3A50" stroke={L} strokeWidth={2} /><path d="M62 200 H82 M118 200 H138" stroke="#000" strokeOpacity={0.25} strokeWidth={3} /></g>;
/** sơ mi bộ đội cũ ông Tiềm: hai túi nắp ngực */
const SoMiBo: React.FC = () => <g strokeLinejoin="round"><path d="M84 130 L100 146 L116 130" stroke="#3E4630" strokeWidth={3} fill="none" />{[76, 124].map((x) => <g key={x}><rect x={x - 14} y={162} width={28} height={26} fill="#56603E" stroke={L} strokeWidth={1.6} /><path d={`M${x - 15} 162 h30 v8 h-30z`} fill="#4A5434" stroke={L} strokeWidth={1.4} /></g>)}<path d="M100 146 V262" stroke="#3E4630" strokeWidth={2} />{[196, 222, 248].map((y) => <circle key={y} cx={100} cy={y} r={2.4} fill="#3A3A2A" />)}</g>;
/** áo cánh hoa nhỏ của mẹ Thuyên */
const AoHoa: React.FC = () => <g><path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.22} strokeWidth={3} fill="none" />{vach(14).map((_, i) => <circle key={i} cx={64 + ((i * 37) % 76)} cy={160 + ((i * 23) % 96)} r={3} fill="#F4E4E8" opacity={0.8} />)}</g>;
/** áo dài the nâu gụ thầy Nhạ ngày thường: cổ đứng, khuy cài chéo */
const AoThe: React.FC<{ c?: string }> = ({ c = "#2A1A14" }) => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill={c} stroke={L} strokeWidth={2.4} /><path d="M100 144 Q118 152 132 164" stroke="#C8A060" strokeWidth={2.4} fill="none" />{[0, 1, 2].map((i) => <circle key={i} cx={108 + i * 10} cy={148 + i * 6} r={2.4} fill="#C8A060" />)}</g>;
/** áo giá Ông Hoàng Tư (chưa có nguồn màu áo: màu NGÀ trung tính), vân kiên nhạt ở vai, đai ngà; không thêu rồng, không màu phủ */
const AoGia: React.FC = () => <g strokeLinejoin="round"><path d="M60 140 Q100 166 140 140 Q144 168 132 176 Q100 190 68 176 Q56 168 60 140Z" fill="#E6DECC" stroke={L} strokeWidth={2.4} />{[74, 90, 110, 126].map((x, i) => <path key={i} d={`M${x} ${158 + (i % 2) * 5} q6 -7 12 0`} stroke={NGA_D} strokeWidth={2.2} fill="none" />)}<path d="M84 132 L100 150 L116 132" stroke={NGA_D} strokeWidth={3.4} fill="none" /><path d="M54 214 H146 V228 H54Z" fill="#EAE2D0" stroke={L} strokeWidth={2.4} /><path d="M118 228 l-3 30 M128 228 l2 26" stroke="#EAE2D0" strokeWidth={6} strokeLinecap="round" /></g>;
/** khăn xếp: nhiều nếp quấn, màu tùy vai (giá Ông: ngà; cung văn: đen). back = nhìn từ sau */
const KhanXep: React.FC<{ c: string; v: string; tram?: boolean }> = ({ c, v, tram }) => <g strokeLinejoin="round"><path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill={c} stroke={L} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke={v} strokeWidth={3} fill="none" />)}{tram && <circle cx={100} cy={44} r={6} fill="#C8923A" stroke={L} strokeWidth={2} />}</g>;
/** túi đeo chéo của Mạc */
const TuiCheo: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d="M62 136 L140 232" stroke={L} strokeWidth={8} /><path d="M62 136 L140 232" stroke="#3A3430" strokeWidth={5} />{!back && <g><path d="M114 220 H156 V256 Q135 262 114 256Z" fill="#2E2A28" stroke={L} strokeWidth={2.6} /><path d="M114 230 H156" stroke="#4A4440" strokeWidth={2} /></g>}</g>;
/** áo len tím than bà Trúc, cổ lọ */
const AoLen: React.FC = () => <g><path d="M84 126 H116 V140 Q100 146 84 140Z" fill="#3E3456" stroke={L} strokeWidth={2.4} />{vach(5).map((_, i) => <path key={i} d={`M58 ${170 + i * 20} H142`} stroke="#000" strokeOpacity={0.12} strokeWidth={2} />)}</g>;
/** sơ mi công an: cầu vai, phù hiệu (không logo, không chữ) */
const AoCA: React.FC = () => <g><path d="M62 140 H84 M116 140 H138" stroke="#C8B060" strokeWidth={5} /><path d="M84 130 L100 146 L116 130" stroke="#3E4A2A" strokeWidth={3} fill="none" /><rect x={116} y={166} width={18} height={10} fill="#C8302A" stroke={L} strokeWidth={1.2} /></g>;
/** vest nhân viên ngân hàng: ve áo, sơ mi trắng */
const Vest: React.FC = () => <g strokeLinejoin="round"><path d="M84 132 L100 176 L116 132Z" fill="#F4F2EE" stroke={L} strokeWidth={2} /><path d="M80 132 L100 192 L86 200 L70 150Z M120 132 L100 192 L114 200 L130 150Z" fill="#2E3E5A" stroke={L} strokeWidth={2.4} /></g>;
/** khăn quàng cổ len (đêm tháng Mười, bố) */
const AoKaki: React.FC = () => <g><path d="M100 136 V262" stroke="#4A3E2A" strokeWidth={3} /><path d="M82 130 L100 150 L118 130" stroke="#4A3E2A" strokeWidth={4} fill="none" />{[60, 140].map((x) => <rect key={x} x={x - 12} y={200} width={24} height={30} fill="#6A5A3A" stroke={L} strokeWidth={1.6} />)}</g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  datVuongAoGV: { than: ({ back }) => (back ? null : <AoGV />) },
  datVuongAoKhoac: { than: ({ back }) => (back ? null : <AoKhoac />) },
  datVuongSoMiBo: { than: ({ back }) => (back ? null : <SoMiBo />) },
  datVuongAoKaki: { than: ({ back }) => (back ? null : <AoKaki />) },
  datVuongAoHoa: { than: ({ back }) => (back ? null : <AoHoa />) },
  datVuongAoThe: { than: ({ back }) => (back ? null : <AoThe />) },
  datVuongAoTheDen: { than: ({ back }) => (back ? null : <AoThe c="#120E10" />) },
  datVuongAoGia: { than: ({ back }) => (back ? null : <AoGia />) },
  datVuongKhanGia: { dau: () => <KhanXep c={NGA} v={NGA_D} tram /> },
  datVuongKhanDen: { dau: () => <KhanXep c="#26222A" v="#4A4250" /> },
  datVuongTui: { than: ({ back }) => <TuiCheo back={back} /> },
  datVuongAoLen: { than: ({ back }) => (back ? null : <AoLen />) },
  datVuongAoCA: { than: ({ back }) => (back ? null : <AoCA />) },
  datVuongVest: { than: ({ back }) => (back ? null : <Vest />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-dat-vuong-tren-doi.py) ----------
 * THUYÊN 27: tóc tết, áo giáo viên mầm non hồng cổ bẻ trắng; đi xe: áo khoác gió xanh than
 * BỐ (ông Tiềm) 58: tóc muối tiêu cắt ngắn, da sạm, chắc người, sơ mi bộ đội cũ; đêm canh hầu: áo khoác kaki
 * THẦY NHẠ 62: tóc bạc chải ngược, kính, áo dài the nâu gụ; giá Ông Tư: áo ngà, khăn xếp ngà, quạt ngà (không kính)
 * MẠC 33: tóc vuốt đen, sơ mi trắng, túi đeo chéo · CÁN BỘ XÃ ~40: búi tóc, kính trễ, sơ mi xanh nhạt
 * MẸ THUYÊN ~55: búi tóc, áo cánh hoa nhỏ · BÀ TRÚC ngoài 60: tóc bạc búi, áo len tím than · CUNG VĂN: áo the đen, khăn xếp đen
 * HẦU DÂNG hai bà áo dài hồng ruốc · k1–k8: mười hai nhà mua đất */
const D = "#1E1820";
const THUYEN: CharacterLook = { hair: "braid", hairColor: D, skin: DA_THUYEN, shirt: "#E890AC", pants: "#3A3450", tap: "datVuongAoGV", feet: "dep" };
const BO: CharacterLook = { hair: "short", hairColor: "#7E7A74", skin: DA_BO, shirt: "#5E6A48", pants: "#34342E", build: "stout", wrinkles: true, tap: "datVuongSoMiBo", feet: "dep" };
const NHA: CharacterLook = { hair: "short", hairColor: "#E4E0D8", skin: DA_NHA, shirt: "#5A3424", robe: "#5A3424", trim: "#C8A060", pants: "#E8E2D6", wrinkles: true, glasses: true, tap: "datVuongAoThe" };
export const TL: Record<string, CharacterLook> = {
  thuyen: THUYEN, thuyenAo: { ...THUYEN, shirt: "#2E3E5A", tap: "datVuongAoKhoac" }, thuyenTham: { ...THUYEN, shirt: "#2E3E5A", tap: "datVuongAoKhoac", gaunt: true },
  bo: BO, boAo: { ...BO, shirt: "#7A6A46", tap: "datVuongAoKaki" }, boLai: { ...BO, shirt: "#6A7A8A", tap: undefined, hairColor: "#9A968E" },
  me: { hair: "bun", hairColor: "#4A4446", skin: "#D8A680", shirt: "#B87A8A", pants: "#2E2A30", wrinkles: true, tap: "datVuongAoHoa", feet: "dep" },
  nha: NHA, nhaGia: { ...NHA, glasses: false, shirt: "#E6DECC", robe: "#E6DECC", pants: "#E6DECC", trim: NGA_D, tap: "datVuongAoGia datVuongKhanGia", feet: "bare" },
  nhaTrum: { ...NHA, glasses: false, shirt: "#E6DECC", robe: "#E6DECC", pants: "#E6DECC", trim: NGA_D, tap: "datVuongAoGia", feet: "bare" },
  nhaLech: { ...NHA, glasses: false, shirt: "#E6DECC", robe: "#E6DECC", pants: "#E6DECC", trim: NGA_D, tap: "datVuongAoGia", feet: "bare" },
  mac: { hair: "short", hairColor: "#141014", skin: DA_MAC, shirt: "#F2F2EE", pants: "#2E3440", tap: "datVuongTui", feet: "shoe" },
  canBo: { hair: "bun", hairColor: "#2A2226", skin: DA_CB, shirt: "#9EC4DE", pants: "#2E3440", glasses: true, collar: "soMi" },
  truc: { hair: "greyBun", hairColor: "#CFC9C2", skin: DA_TRUC, shirt: "#4A3E62", pants: "#2A2630", wrinkles: true, tap: "datVuongAoLen" },
  cv: { hair: "short", hairColor: "#C8C4BE", skin: "#C89A74", shirt: "#2A2430", robe: "#2A2430", pants: "#EFEAE0", wrinkles: true, tap: "datVuongAoTheDen datVuongKhanDen" },
  hau1: { hair: "bun", hairColor: "#2A2026", skin: "#ECC4A2", shirt: "#D88A7A", robe: "#D88A7A", pants: "#F2EAE0", trim: "#F2D8A0" },
  hau2: { hair: "bun", hairColor: "#3A2A26", skin: "#E2B690", shirt: "#D88A7A", robe: "#D88A7A", pants: "#F2EAE0", trim: "#F2D8A0", wrinkles: true },
  ca: { hair: "short", hairColor: D, skin: "#D2A47E", shirt: "#6E7E46", pants: "#3A4430", tap: "datVuongAoCA", feet: "shoe" },
  nv: { hair: "bun", hairColor: "#2A2026", skin: "#F0CCAA", shirt: "#2E3E5A", pants: "#2E3E5A", tap: "datVuongVest" },
  hx: { hair: "short", hairColor: "#5A5458", skin: "#C89066", shirt: "#C8C2B0", pants: "#3A3438", wrinkles: true, build: "stout", collar: "soMi" },
  k1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#3E6A8A", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#C88A4A", pants: "#33303A" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#8A4E6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#D8CCB0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#7A9A6A", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#4A6A8E", pants: "#33303A" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#3E8A8A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#9A948E", skin: "#D0A07A", shirt: "#6A5E8E", pants: "#33303A", wrinkles: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; trum?: boolean };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái (thức trắng) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, trum }) => {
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
        {trum ? <Headwear kind="phuDien" color="#B03028" /> : lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M78 118 Q100 126 122 118" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 96 Q44 28 100 27 Q156 28 150 96 Q152 120 132 124 Q100 130 68 124 Q48 120 50 96Z" : "M50 104 Q44 28 100 27 Q156 28 150 104 Q150 122 134 125 Q120 130 112 123 Q100 130 88 123 Q80 130 66 125 Q50 122 50 104Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke="#000" strokeOpacity={0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={70} rx={26} ry={21} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M78 72 Q84 52 104 52 Q124 56 122 72 Q118 86 102 86 Q90 84 92 72 Q96 62 106 66" stroke="#000" strokeOpacity={0.3} strokeWidth={2.4} fill="none" strokeLinecap="round" /><path d="M76 78 Q86 90 100 91 M110 50 Q124 54 126 66" stroke="#000" strokeOpacity={0.22} strokeWidth={2} fill="none" strokeLinecap="round" /></g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{(look.gaunt || tham) && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {tham && <g fill="#6A4A5A" opacity={0.28}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? ((mieng ?? e) === "happy" ? <path d={`M86 106 Q100 103 114 106 Q${111 - open} ${113 + open * 9} 100 ${114 + open * 10} Q${89 + open} ${113 + open * 9} 86 106Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /> : <MiengNghiem o={open} da={da} />) : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
