import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Thầy xem phong thủy bảo cầu thang đâm ban thờ" (cau-thang-dam-ban-tho, 24/12/2026): NGƯỜI, áo mũ.
 * Đồ vật ở ThangDamChung.tsx; bối cảnh ở ThangDamNha/Tho/Cho/Ngoai/Can.tsx. Khung rối Roi chép từ NhaMaNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc),
 * thêm: be (trẻ con: đầu to, chân ngắn), trum (khăn phủ diện đỏ trùm kín đầu). */
export const L = "#2A2230";
export const useUid = () => `thangDam-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh story dùng bối cảnh + biến thể ấy ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
const tim = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `thangDam${bg}` && c.variant === variant);
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = tim(bg, variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh); chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = tim(bg, variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** độ dài cảnh (khung) của cảnh dùng bối cảnh + biến thể ấy; chưa có thì d */
export const useDai = (bg: string, variant: string | undefined, d: number) => { const n = tim(bg, variant); const t = (timings.scenes as unknown as { durationInFrames: number }[])[n]; return n < 0 || !t ? d : t.durationInFrames; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;

/* ---------- màu ---------- */
/** bảng màu tập: NHÀ MỚI vàng kem tường sơn mới, gạch men trắng sữa, gỗ lim tay vịn, ĐÁ XÁM MUỐI TIÊU bóng (cầu thang lần hai);
 *  đêm: đèn tuýp lạnh tầng một đối ĐÈN THỜ ĐỎ tầng hai · CHỢ HUYỆN mái tôn, bạt xanh dương, hàng khô nâu vàng · ÁO ĐỎ thêu rồng giá Ông là chấm đỏ chói duy nhất ở cao trào */
export const DO_ONG = "#C21E24", DO_ONG_D = "#7A0E14", KIM = "#F2C84A", KIM_D = "#B88A22";
export const DA_SOI = "#C99068", DA_ME = "#D8A880", DA_DIEN = "#DCAA84", DA_KIEM = "#B8805A", DA_TET = "#F2CDB0", DA_MEN = "#E0B894";

/* ---------- áo, khăn vẽ đè ---------- */
/** áo khoác bomber xanh than của Sởi (tài xế container): cổ bo, khóa kéo, túi chéo */
const AoBomber: React.FC = () => <g strokeLinejoin="round"><path d="M80 130 Q100 140 120 130 L118 142 Q100 150 82 142Z" fill="#1E2838" stroke={L} strokeWidth={2.2} /><path d="M100 146 V262" stroke="#B8BCC4" strokeWidth={2.6} /><path d="M66 196 L82 220 M134 196 L118 220" stroke="#1A2230" strokeWidth={3} /><path d="M54 250 H146" stroke="#1A2230" strokeWidth={8} /></g>;
/** áo khoác chần bông màu mận của mẹ (bà Khuyến): đường chần ngang, cổ đứng, khuy bấm */
const AoChan: React.FC = () => <g><path d="M84 130 H116 V140 Q100 146 84 140Z" fill="#6A2A3E" stroke={L} strokeWidth={2} />{[164, 190, 216, 242].map((y) => <path key={y} d={`M56 ${y} Q100 ${y + 4} 144 ${y}`} stroke="#4E1A2C" strokeWidth={2.4} fill="none" />)}<path d="M100 142 V262" stroke="#4E1A2C" strokeWidth={2.6} />{[170, 204, 238].map((y) => <circle key={y} cx={104} cy={y} r={2.6} fill="#D8C8B8" />)}</g>;
/** áo khoác da nâu bóng của thầy Điển: ve lật, khóa, túi nắp; sơ mi trắng trong */
const AoDa: React.FC = () => <g strokeLinejoin="round"><path d="M86 130 L100 160 L114 130Z" fill="#F0EEE8" stroke={L} strokeWidth={2} /><path d="M80 130 L100 170 L88 184 L68 146Z M120 130 L100 170 L112 184 L132 146Z" fill="#4A2E1E" stroke={L} strokeWidth={2.4} /><path d="M100 170 V262" stroke="#2A1810" strokeWidth={2.6} />{[[64, 206], [112, 206]].map(([x, y]) => <path key={x} d={`M${x} ${y} H${x + 24} V${y + 8} H${x}Z`} fill="#3A2216" stroke={L} strokeWidth={1.6} />)}<path d="M60 150 Q66 200 62 250" stroke="#8A5A3A" strokeWidth={3} fill="none" opacity={0.6} /></g>;
/** áo sơ mi bộ đội bạc màu xám xanh của ông Kiệm, ống tay xắn, vệt vữa trắng; túi áo ngực cắm CÁI BAY (cán gỗ) */
const AoKiem: React.FC<{ bay?: boolean }> = ({ bay = true }) => <g strokeLinejoin="round"><path d="M84 130 L100 150 L116 130 L112 146 L100 156 L88 146Z" fill="#7E8A80" stroke={L} strokeWidth={2} />{bay && <g><path d="M120 150 L124 118" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M120 150 L124 118" stroke="#8A5A32" strokeWidth={5} strokeLinecap="round" /></g>}<rect x={110} y={150} width={24} height={26} fill="#7E8A80" stroke={L} strokeWidth={1.8} /><path d="M110 158 H134" stroke={L} strokeWidth={1.4} />{[[70, 214, 8], [128, 240, 6], [90, 248, 5]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#E8E4DA" opacity={0.7} />)}</g>;
/** áo phao hồng của cái Tẹt (4 tuổi): đường chần, mũ trùm sau gáy */
const AoPhao: React.FC = () => <g><path d="M58 176 Q100 182 142 176 M56 214 Q100 220 144 214" stroke="#D86A8A" strokeWidth={4} fill="none" /><path d="M100 140 V262" stroke="#D86A8A" strokeWidth={3} /></g>;
/** rồng thêu kim tuyến (đầu, thân uốn, vảy chấm): gốc = giữa; flip lật gương */
export const RongThangDam: React.FC<{ s?: number; flip?: boolean }> = ({ s = 1, flip }) => (
  <g transform={`scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round" fill="none">
    <path d="M-40 40 Q-60 0 -30 -20 Q0 -40 20 -10 Q40 20 10 40 Q-10 56 -30 34" stroke={L} strokeWidth={13} /><path d="M-40 40 Q-60 0 -30 -20 Q0 -40 20 -10 Q40 20 10 40 Q-10 56 -30 34" stroke={KIM} strokeWidth={8} />
    {[[-44, 10], [-30, -16], [0, -26], [22, -2], [16, 32], [-12, 44]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#FFF0B0" stroke="none" />)}
    <path d="M-30 34 L-46 52 M-30 34 L-20 54" stroke={KIM} strokeWidth={5} />
    <g transform="translate(30 -26)"><path d="M-8 6 Q0 -14 18 -10 Q26 0 16 8 Q4 14 -8 6Z" fill={KIM} stroke={L} strokeWidth={3} /><circle cx={8} cy={-3} r={2.6} fill={L} stroke="none" /><path d="M14 -10 L22 -24 M6 -12 L8 -26" stroke={KIM} strokeWidth={3} /></g>
  </g>
);
/** áo giá Ông Hoàng Cả (trên mẹ): ĐỎ SON, cổ giao lĩnh viền vàng, hai rồng thêu kim tuyến, đai đỏ thẫm khóa vàng, vân sóng vàng ở gấu (docs/DINH-HUONG-KENH.md mục 4) */
const AoOng: React.FC<{ quy?: boolean }> = ({ quy }) => { const h = quy ? 300 : 360; return <g strokeLinejoin="round">
  <path d="M74 130 L100 176 L126 130" stroke={L} strokeWidth={13} fill="none" /><path d="M74 130 L100 176 L126 130" stroke={KIM} strokeWidth={8} fill="none" /><path d="M84 130 L100 158 L116 130Z" fill="#F4EEE0" stroke={L} strokeWidth={2} />
  <path d="M52 212 H148 V230 H52Z" fill={DO_ONG_D} stroke={L} strokeWidth={2.4} /><rect x={90} y={208} width={20} height={26} rx={4} fill={KIM} stroke={L} strokeWidth={2} />
  <g transform={`translate(72 ${quy ? 262 : 292})`}><RongThangDam s={0.42} /></g><g transform={`translate(128 ${quy ? 262 : 300})`}><RongThangDam s={0.42} flip /></g>
  <path d={`M44 ${h - 12} Q100 ${h} 156 ${h - 12}`} stroke={KIM} strokeWidth={5} fill="none" /><path d={`M48 ${h - 24} q8 -9 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`} stroke="#F6D88A" strokeWidth={3} fill="none" /></g>; };
/** khăn xếp ĐỎ có thắt lét đỏ thẫm, viền kim tuyến, chữ nhân trước trán (giá Ông Hoàng Cả). back: vành cuộn sau gáy */
export const KhanXepDo: React.FC<{ back?: boolean }> = ({ back }) => (
  <g strokeLinejoin="round">
    <path d="M42 82 Q34 24 100 12 Q166 24 158 82 Q100 62 42 82Z" fill={DO_ONG} stroke={L} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${46 + i * 4} ${72 - i * 12} Q100 ${53 - i * 11} ${154 - i * 4} ${72 - i * 12}`} stroke={DO_ONG_D} strokeWidth={4} fill="none" />)}
    {back ? <g>{/* nhìn từ sau: khăn phủ kín cả búi tóc, nếp ngang, mép kim tuyến; dưới là gáy */}<path d="M44 80 Q36 22 100 12 Q164 22 156 80 Q150 110 100 114 Q50 110 44 80Z" fill={DO_ONG} stroke={L} strokeWidth={3} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${48 + i * 2} ${100 - i * 15} Q100 ${108 - i * 15} ${152 - i * 2} ${100 - i * 15}`} stroke={DO_ONG_D} strokeWidth={4} fill="none" />)}<path d="M52 104 Q100 118 148 104" stroke={KIM} strokeWidth={4.5} fill="none" /></g>
      : <g><path d="M43 80 Q100 60 157 80" stroke={KIM} strokeWidth={4.5} fill="none" /><circle cx={100} cy={46} r={8} fill={KIM} stroke={L} strokeWidth={2.4} /><circle cx={100} cy={46} r={3} fill={DO_ONG_D} /></g>}
  </g>
);
/** khăn vấn nâu của bà Mến */
const KhanVan: React.FC = () => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill="#5A3A22" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke="#3E2614" strokeWidth={4} fill="none" /></g>;
/** áo the cung văn, khăn xếp đen */
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#2A2430" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#0E0C10" strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8A870" strokeWidth={4} strokeLinecap="round" />)}</g>;
const KhanDen: React.FC = () => <g strokeLinejoin="round"><path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill="#26222A" stroke={L} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke="#4A4250" strokeWidth={3} fill="none" />)}</g>;
/** áo phông công trường cam (thợ trẻ huyện bên) */
const AoCam: React.FC = () => <g><path d="M84 132 Q100 144 116 132" stroke="#A84A1A" strokeWidth={3} fill="none" /><path d="M56 206 H144" stroke="#E8E4D0" strokeWidth={7} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  thangDamBomber: { than: ({ back }) => (back ? null : <AoBomber />) },
  thangDamAoChan: { than: ({ back }) => (back ? null : <AoChan />) },
  thangDamAoDa: { than: ({ back }) => (back ? null : <AoDa />) },
  thangDamAoKiem: { than: ({ back }) => (back ? null : <AoKiem />) }, thangDamAoKiemTrong: { than: ({ back }) => (back ? null : <AoKiem bay={false} />) },
  thangDamAoPhao: { than: ({ back }) => (back ? null : <AoPhao />) },
  thangDamAoOng: { than: ({ back }) => (back ? null : <AoOng />) }, thangDamAoOngQuy: { than: ({ back }) => (back ? null : <AoOng quy />) },
  thangDamKhanOng: { dau: ({ back }) => <KhanXepDo back={back} /> },
  thangDamKhanVan: { dau: () => <KhanVan /> },
  thangDamAoThe: { than: ({ back }) => (back ? null : <AoThe />) }, thangDamKhanDen: { dau: () => <KhanDen /> },
  thangDamAoCam: { than: ({ back }) => (back ? null : <AoCam />) },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-cau-thang-dam-ban-tho.py) ----------
 * SỞI 34 (người kể): da ngăm, tóc ngắn, áo bomber xanh than, quần jean · MẸ (bà Khuyến) 62: tóc muối tiêu búi, áo chần bông mận, dép tổ ong;
 *   giá Ông Hoàng Cả: áo đỏ thêu rồng, khăn xếp đỏ, chân trần · THẦY ĐIỂN 60: tóc chải ngược bạc, áo khoác da nâu, sơ mi trắng, giày da
 * ÔNG KIỆM 58: gầy, da sạm, MŨ CỐI xanh, sơ mi bạc màu dính vữa, cái bay cắm túi ngực · cái TẸT 4: hai bím, áo phao hồng
 * BÀ MẾN: áo dài nâu sồng, khăn vấn nâu · cung văn áo the · họ hàng h1–h8 · người mua sạp · thợ trẻ áo cam */
const D = "#1F181E";
const SOI: CharacterLook = { hair: "short", hairColor: D, skin: DA_SOI, shirt: "#2A3648", pants: "#3E4E6A", tap: "thangDamBomber", feet: "shoe", stubble: "#4A3A34" };
const ME: CharacterLook = { hair: "greyBun", hairColor: "#8E8884", skin: DA_ME, shirt: "#7E3450", pants: "#2A2630", wrinkles: true, tap: "thangDamAoChan", feet: "dep" };
const DIEN: CharacterLook = { hair: "short", hairColor: "#C8C4C0", skin: DA_DIEN, shirt: "#5A3824", pants: "#2E2A2E", wrinkles: true, build: "stout", glasses: true, tap: "thangDamAoDa", feet: "shoe" };
const KIEM: CharacterLook = { hair: "short", hairColor: "#5A5458", skin: DA_KIEM, shirt: "#8E9A8E", pants: "#4A4A40", wrinkles: true, build: "thin", gaunt: true, headwear: "muCoi", hatColor: "#4E6A3E", tap: "thangDamAoKiem", feet: "dep", stubble: "#6A6060" };
const ONG: CharacterLook = { ...ME, shirt: DO_ONG, robe: DO_ONG, trim: KIM, pants: DO_ONG_D, tap: "thangDamAoOng thangDamKhanOng", feet: "bare" };
export const TL: Record<string, CharacterLook> = {
  soi: SOI, soiAo: { ...SOI, shirt: "#5A5048", tap: undefined },
  me: ME, meTrum: { ...ME, shirt: DO_ONG, robe: DO_ONG, trim: KIM, pants: DO_ONG_D, tap: "" },
  ong: ONG, ongQuy: { ...ONG, tap: "thangDamAoOngQuy thangDamKhanOng" },
  dien: DIEN, kiem: KIEM, kiemTran: { ...KIEM, headwear: undefined, tap: "thangDamAoKiem" }, kiemTrong: { ...KIEM, tap: "thangDamAoKiemTrong" },
  tet: { hair: "haiBim", hairColor: "#2A1E1C", skin: DA_TET, shirt: "#F29AB4", pants: "#5A6A9A", child: true, tap: "thangDamAoPhao", feet: "shoe" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: DA_MEN },
  cv: { hair: "short", hairColor: "#C8C4BE", skin: "#C89A74", shirt: "#2A2430", robe: "#2A2430", pants: "#EFEAE0", wrinkles: true, tap: "thangDamAoThe thangDamKhanDen" },
  mua: { hair: "bun", hairColor: D, skin: "#ECC4A2", shirt: "#3E7A8A", pants: "#2A2A34", feet: "dep" },
  thoTre: { hair: "short", hairColor: D, skin: "#C8946C", shirt: "#E07A3A", pants: "#3A3A44", headwear: "muCoi", hatColor: "#E8E4DA", tap: "thangDamAoCam", feet: "dep" },
  h1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#3E6A8A", pants: "#3A3438", collar: "soMi" }, h2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#C88A4A", pants: "#33303A" },
  h3: { hair: "greyBun", hairColor: "#A8A29C", skin: "#D8AC88", shirt: "#5A4E6A", pants: "#33303A", wrinkles: true }, h4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#6A5A3A", pants: "#4A443C", wrinkles: true },
  h5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#8A3A3A", pants: "#4A4A6A" }, h6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#4A6A5E", pants: "#33303A" },
  h7: { hair: "bun", hairColor: "#4A4044", skin: "#DDB088", shirt: "#2E5A7A", pants: "#5A3A4A", build: "stout" }, h8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#5A5E3A", pants: "#33303A", wrinkles: true },
};
export const HH = ["h1", "h2", "h3", "h4", "h5", "h6", "h7", "h8"];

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
const toiMau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 300; };
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · lung = quay lưng (tai, gáy, tóc có nếp) · ngoi = ngồi bệt duỗi chân · chiTay = chỉ vẽ hai cánh tay (đè lên đồ cầm) · tham = mặt tái (thức trắng) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, trum }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const be = !!look.child, dy = quy ? 76 : ngoi ? 96 : be ? 50 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} /><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g>{tSau && T}{pSau && Ph}
      {!lung && look.hair === "long" && <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g>}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={be ? 72 : 122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={be ? 312 : 362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {!lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)${be ? " translate(100 136) scale(1.24) translate(-100 -136)" : ""}`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {trum ? <Headwear kind="phuDien" color="#B03028" /> : lung ? <g>{/* đầu nhìn từ sau: tai hai bên, gáy da, tóc phủ trên có nếp, chân tóc lượn để đọc ra là đầu người */}{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M74 104 L72 156 H128 L126 104Z" fill={da} /><path d="M74 112 L72 156 M126 112 L128 156" stroke={L} strokeWidth={3} fill="none" /><path d="M90 112 Q92 128 88 146 M110 112 Q108 128 112 146" stroke="#000" strokeOpacity={0.22} strokeWidth={2.6} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q152 104 142 108 L134 101 L126 110 L117 102 L108 111 L100 103 L92 111 L83 102 L74 110 L66 101 L58 108 Q48 104 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke={toiMau(look.hairColor ?? D) ? "#FFF" : "#000"} strokeOpacity={toiMau(look.hairColor ?? D) ? 0.2 : 0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !look.headwear ? <g><ellipse cx={100} cy={70} rx={21} ry={15} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} />{[-12, -4, 4, 12].map((k) => <path key={k} d={`M${100 + k * 0.6} 57 Q${100 + k * 1.3} 70 ${100 + k * 0.6} 83`} stroke="#000" strokeOpacity={0.25} strokeWidth={2} fill="none" />)}</g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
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
