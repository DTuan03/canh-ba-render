import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Đứa bé lần đầu lên đền mà thuộc từng lối đi" (dua-be-thuoc-duong, 25/12/2026): NGƯỜI, áo mũ.
 * Khung rối Roi chép từ LeCongNguoi.tsx (đầu quay lưng có tai, gáy, nếp tóc; cong = lưng còng; gay = gậy chống). */
export const L = "#2B2233";
export const useUid = () => `thuocDuong-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const clampX = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const len = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], clampX);

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh story dùng bối cảnh + biến thể ấy ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
const tim = (bg: string, variant?: string) => (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `thuocDuong${bg}` && c.variant === variant);
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = tim(bg, variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** mốc các cụm phụ đề (khung, tính trong cảnh); chưa có giọng thì rỗng */
export const useCum = (bg: string, variant?: string) => { const n = tim(bg, variant); return n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []); };
/** độ dài cảnh (khung) của cảnh dùng bối cảnh + biến thể ấy; chưa có thì d */
export const useDai = (bg: string, variant: string | undefined, d: number) => { const n = tim(bg, variant); const t = (timings.scenes as unknown as { durationInFrames: number }[])[n]; return n < 0 || !t ? d : t.durationInFrames; };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống (không thành miệng cười) */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
/* ---------- màu ----------
 * Bảng màu tập: rừng thông, đá suối. Áo khoác CAM SAN HÔ của bé Sóc là đốm nóng duy nhất đi suốt ba đền;
 * áo giá Chầu bây giờ: xanh cổ vịt (LUC); bộ áo dưới đất của cô Bưởi: xanh lá non tươi (LA) phai dần thành BẠC. */
export const LUC = "#1E7A74", LUC_D = "#10504C", LUC_S = "#5CC0B0", LA = "#4CB848", LA_D = "#2A7E2E", LA_S = "#A6E27E", BAC = "#CFCFC6", BAC_D = "#A2A298", BAC_S = "#E8E8E0", VANG = "#EBC04A";
const hex = (c: string) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
/** pha hai màu, k 0..1 */
export const pha = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b), q = Math.max(0, Math.min(1, k)); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * q).toString(16).padStart(2, "0")).join(""); };
/** độ phai của bộ áo cô Bưởi: 0 xanh tươi, 1 bạc phếch. mau(p) trả [nền, đậm, sáng, chỉ thêu] */
export const Phai = React.createContext(0);
export const mau = (p: number) => [pha(LA, BAC, p), pha(LA_D, BAC_D, p), pha(LA_S, BAC_S, p), pha(VANG, "#B4AE9A", p)] as const;
/** áo của người mặc bộ áo cô Bưởi (đưa vào them của Roi) */
export const aoPhai = (p: number): Partial<CharacterLook> => { const [a, d, , v] = mau(p); return { shirt: a, robe: a, pants: d, trim: v }; };

/* ---------- áo, khăn vẽ đè ---------- */
/** áo khoác gió cam san hô của bé Sóc: khóa kéo trắng, mũ áo, túi in hình bông hoa */
const AoSoc: React.FC = () => <g strokeLinejoin="round"><path d="M72 132 Q100 156 128 132 L132 146 Q100 172 68 146Z" fill="#F6A07A" stroke={L} strokeWidth={2.4} /><path d="M100 160 V262" stroke="#FFF4EA" strokeWidth={5} /><path d="M100 160 V262" stroke="#C84A34" strokeWidth={1.6} strokeDasharray="4 4" /><path d="M52 226 H148" stroke="#C84A34" strokeWidth={5} /><g transform="translate(74 196)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-7} rx={4.4} ry={6.4} transform={`rotate(${a})`} fill="#FFF4EA" />)}<circle r={3.6} fill="#F2C23A" /></g></g>;
/** áo sơ mi tím nhạt của mẹ Sóc: cổ đức, hàng cúc, quai túi đeo chéo */
const AoMe: React.FC = () => <g strokeLinejoin="round"><path d="M80 130 L100 154 L120 130 L126 148 L102 160 L98 160 L74 148Z" fill="#EAE2F6" stroke={L} strokeWidth={2.2} />{[178, 202, 226].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#5A4A7A" />)}<path d="M66 138 L142 238" stroke="#7A4A2E" strokeWidth={6} /></g>;
/** áo cánh chàm bạc + gi lê len đỏ mận của cụ Chanh */
const AoChanh: React.FC = () => <g strokeLinejoin="round"><path d="M64 136 L92 176 L92 262 L52 262 L58 138Z M136 136 L108 176 L108 262 L148 262 L142 138Z" fill="#8A3A4A" stroke={L} strokeWidth={2.4} />{[196, 216, 236].map((y) => <path key={y} d={`M56 ${y} H90 M110 ${y} H146`} stroke="#6A2836" strokeWidth={2.4} strokeDasharray="5 4" />)}{[190, 214, 238].map((y) => <circle key={y} cx={96} cy={y} r={2.8} fill="#E8DCC0" stroke={L} strokeWidth={1} />)}</g>;
/** áo cánh nâu người làng xưa, vá vai */
const AoXuaNau: React.FC = () => <g><path d="M86 132 Q100 142 114 132" stroke="#000" strokeOpacity={0.3} strokeWidth={3} fill="none" /><path d="M100 140 V262" stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} /><path d="M64 142 h18 v18 h-18Z" fill="#7A6248" stroke={L} strokeWidth={1.4} /></g>;
/** cô Bưởi áo tứ thân nâu non, yếm trắng, thắt lưng xanh lá */
const AoBuoi: React.FC = () => <g strokeLinejoin="round"><path d="M80 132 Q100 126 120 132 L112 214 H88Z" fill="#F2EADA" stroke={L} strokeWidth={2} /><path d="M52 214 H148 V232 H52Z" fill={LA} stroke={L} strokeWidth={2.4} /><path d="M92 232 l-6 30 M106 232 l6 30" stroke={LA} strokeWidth={8} strokeLinecap="round" /></g>;
/** áo giá Chầu bây giờ: xanh cổ vịt, vân kiên chỉ vàng, ĐAI BẢN TO */
const AoChau: React.FC = () => <g strokeLinejoin="round"><path d="M58 140 Q100 172 142 140 Q146 174 132 182 Q100 196 68 182 Q54 174 58 140Z" fill={LUC_D} stroke={L} strokeWidth={2.4} />{[70, 86, 102, 118].map((x, i) => <circle key={i} cx={x + 6} cy={162 + (i % 3 ? 8 : 0)} r={5} fill="none" stroke={VANG} strokeWidth={2.4} />)}<path d="M84 132 L100 152 L116 132" stroke={VANG} strokeWidth={4} fill="none" /><path d="M50 206 H150 V240 H50Z" fill={LUC_S} stroke={L} strokeWidth={2.6} /><path d="M50 213 H150 M50 233 H150" stroke={VANG} strokeWidth={2.4} />{[60, 80, 100, 120, 140].map((x) => <path key={x} d={`M${x} 217 l6 6 l-6 6 l-6 -6Z`} fill={LUC_D} />)}</g>;
/** bộ áo hầu của cô Bưởi (kiểu xưa): cổ giao, cành lá thêu tay chạy dọc hai vạt, thắt lưng trơn; phai theo Phai. Phai nhiều thì lộ nếp rách */
const AoCu: React.FC = () => { const p = React.useContext(Phai), [, d, s, v] = mau(p); return <g strokeLinejoin="round" strokeLinecap="round"><path d="M80 130 L112 186 M120 130 L88 186" stroke={v} strokeWidth={6} fill="none" /><path d="M80 130 L112 186 M120 130 L88 186" stroke={d} strokeWidth={1.8} fill="none" />{[70, 130].map((x) => <g key={x}><path d={`M${x} 256 Q${x + 6} 200 ${x} 152`} stroke={v} strokeWidth={2.2} fill="none" />{[164, 182, 226, 244].map((y, i) => <ellipse key={y} cx={x + (i % 2 ? 7 : -5)} cy={y} rx={7} ry={3.6} transform={`rotate(${i % 2 ? -34 : 34} ${x} ${y})`} fill={s} stroke={d} strokeWidth={1.2} />)}</g>)}<path d="M51 198 H149 V216 H51Z" fill={d} stroke={L} strokeWidth={2.4} /><path d="M96 216 l-6 42 M106 216 l4 40" stroke={d} strokeWidth={7} />{p > 0.6 && <g stroke="#5E5C52" strokeWidth={2} fill="none" opacity={(p - 0.6) * 2.5}><path d="M60 176 l8 6 l-4 7 l9 5 M126 232 l7 -5 l3 8 l6 -4 M112 172 l5 8 l7 -2" /></g>}</g>; };
/** khăn xanh quấn nhiều nếp. cu = khăn của cô Bưởi (phai theo Phai), không thì khăn giá Chầu bây giờ */
const KhanXanh: React.FC<{ back: boolean; cu?: boolean }> = ({ back, cu }) => { const p = React.useContext(Phai), [a, d, s, v] = cu ? mau(p) : [LUC, LUC_D, LUC_S, VANG]; return <g strokeLinejoin="round">{back && <path d="M90 104 L84 150 L96 152 L100 108 L106 152 L118 150 L110 104Z" fill={a} stroke={L} strokeWidth={2.4} />}<path d="M42 80 Q100 54 158 80 L160 44 Q100 8 40 44Z" fill={a} stroke={L} strokeWidth={3} />{[0, 1, 2].map((i) => <path key={i} d={`M42 ${70 - i * 11} Q100 ${45 - i * 11} 158 ${70 - i * 11}`} stroke={d} strokeWidth={3} fill="none" />)}{!back && <g><circle cx={100} cy={42} r={8} fill={v} stroke={L} strokeWidth={2} /><path d="M152 60 q14 14 8 40 l10 2 q6 -30 -8 -48Z" fill={s} stroke={L} strokeWidth={2} /></g>}</g>; };
const KhanVanMen: React.FC = () => <g strokeLinejoin="round"><path d="M46 70 Q44 30 100 26 Q156 30 154 70 Q100 52 46 70Z" fill="#5A3A22" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 36 150 58 M48 46 Q100 26 152 46" stroke="#3E2614" strokeWidth={4} fill="none" /></g>;
/** khăn vuông đen người làng xưa */
const KhanDen: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round"><path d={back ? "M44 84 Q40 24 100 20 Q160 24 156 84 Q152 112 100 120 Q48 112 44 84Z" : "M42 84 Q40 26 100 20 Q160 26 158 84 Q100 58 42 84Z"} fill="#2A2632" stroke={L} strokeWidth={3} /><path d="M52 60 Q100 38 148 60" stroke="#443E50" strokeWidth={4} fill="none" />{back && <path d="M58 88 Q100 104 142 88 M90 114 L100 138 L110 114" stroke="#443E50" strokeWidth={4} fill="none" />}</g>;
const AoThe: React.FC = () => <g><path d="M84 128 H116 V142 Q100 148 84 142Z" fill="#2A2430" stroke={L} strokeWidth={2.4} /><path d="M100 144 V262" stroke="#0E0C10" strokeWidth={3} />{[168, 196, 224].map((y) => <path key={y} d={`M92 ${y} H108`} stroke="#C8A870" strokeWidth={4} strokeLinecap="round" />)}</g>;
const KhanXep: React.FC = () => <g strokeLinejoin="round"><path d="M44 80 Q36 26 100 14 Q164 26 156 80 Q100 62 44 80Z" fill="#26222A" stroke={L} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${47 + i * 4} ${70 - i * 12} Q100 ${52 - i * 11} ${153 - i * 4} ${70 - i * 12}`} stroke="#4A4250" strokeWidth={3} fill="none" />)}</g>;
/** ba lô, quai vai (người dẫn "tôi", chỉ thấy lưng) */
const BaLo: React.FC = () => <g strokeLinejoin="round"><rect x={62} y={142} width={76} height={100} rx={18} fill="#4A5A3A" stroke={L} strokeWidth={3} /><rect x={74} y={186} width={52} height={42} rx={8} fill="#5E7048" stroke={L} strokeWidth={2.4} /><path d="M74 164 H126" stroke="#34422A" strokeWidth={4} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
const T = (C: React.FC): Lop => ({ than: ({ back }) => (back ? null : <C />) });
export const LOP: Record<string, Lop> = {
  thuocDuongAoSoc: T(AoSoc), thuocDuongAoMe: T(AoMe), thuocDuongAoChanh: T(AoChanh), thuocDuongAoXua: T(AoXuaNau), thuocDuongAoBuoi: T(AoBuoi), thuocDuongAoChau: T(AoChau), thuocDuongAoCu: T(AoCu), thuocDuongAoThe: T(AoThe),
  thuocDuongKhanChau: { dau: ({ back }) => <KhanXanh back={back} /> }, thuocDuongKhanCu: { dau: ({ back }) => <KhanXanh back={back} cu /> },
  thuocDuongKhanVan: { dau: () => <KhanVanMen /> }, thuocDuongKhanDen: { dau: ({ back }) => <KhanDen back={back} /> }, thuocDuongKhanXep: { dau: () => <KhanXep /> },
};

/* ---------- DÀN VAI (giọng khớp K.CAST trong scripts/build-dua-be-thuoc-duong.py) ----------
 * SÓC 6: hai bím tròn, áo khoác cam san hô, quần bò, dép · MẸ SÓC 33: tóc dài buộc, áo sơ mi tím nhạt · CỤ CHANH 84: gầy, còng, tóc bạc búi, áo chàm, gi lê len mận, gậy tre
 * BƯỞI 19 (1948): áo tứ thân nâu, yếm trắng, thắt lưng xanh lá; lúc hầu mặc bộ áo xanh · CHANH bé 6 · bà đồng ngồi giá Chầu ngoài 50 · BÀ MẾN · cung văn · thủ nhang · khách k1–k8 */
const D = "#1F181E";
const SOC: CharacterLook = { hair: "haiBim", hairColor: "#2A1C1C", skin: "#F4CBA8", shirt: "#EE7850", pants: "#4A6A9A", tap: "thuocDuongAoSoc", child: true, feet: "dep" };
const CHANH: CharacterLook = { hair: "bun", hairColor: "#DAD6CE", skin: "#CE9C76", shirt: "#5E7A92", pants: "#2A2A34", wrinkles: true, gaunt: true, build: "thin", tap: "thuocDuongAoChanh", feet: "dep" };
const DONG: CharacterLook = { hair: "bun", hairColor: "#2A2022", skin: "#E4B48E", shirt: LUC, robe: LUC, pants: LUC_D, trim: VANG, tap: "thuocDuongAoChau thuocDuongKhanChau", feet: "bare" };
const BUOI: CharacterLook = { hair: "bun", hairColor: "#1E1618", skin: "#EFC6A0", shirt: "#8A6242", pants: "#2A2226", robe: "#4A3428", tap: "thuocDuongAoBuoi", feet: "bare" };
const XUA: CharacterLook = { hair: "short", hairColor: D, skin: "#C48E66", shirt: "#6A5240", pants: "#33291F", tap: "thuocDuongAoXua", feet: "bare", build: "thin" };
export const TL: Record<string, CharacterLook> = {
  soc: SOC, me: { hair: "bun", hairColor: "#2E2020", skin: "#EFC4A0", shirt: "#B49CD8", pants: "#3A3E5A", tap: "thuocDuongAoMe", feet: "shoe" },
  chanh: CHANH, chanhBe: { hair: "messy", hairColor: "#2A1E1C", skin: "#E8B890", shirt: "#9A7A54", pants: "#3A2E26", tap: "thuocDuongAoXua", child: true, feet: "bare" },
  chanhTre: { ...BUOI, shirt: "#7A8A9A", robe: undefined, tap: undefined, collar: "canh" }, chanhGiua: { hair: "greyBun", hairColor: "#6A6264", skin: "#D8A47C", shirt: "#5A5E7A", pants: "#2A2A30", wrinkles: true, collar: "canh" },
  buoi: BUOI, buoiHau: { ...BUOI, ...aoPhai(0), tap: "thuocDuongAoCu thuocDuongKhanCu" },
  chau: DONG, chauCu: { ...DONG, ...aoPhai(0), tap: "thuocDuongAoCu thuocDuongKhanCu" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, skin: "#E0B894", tap: "thuocDuongKhanVan" },
  toi: { hair: "short", hairColor: D, skin: "#DCA880", shirt: "#3E5A7A", pants: "#3A3A44", feet: "shoe" },
  cv: { hair: "short", hairColor: "#C8C4BE", skin: "#C89A74", shirt: "#2A2430", robe: "#2A2430", pants: "#EFEAE0", wrinkles: true, tap: "thuocDuongAoThe thuocDuongKhanXep" },
  hd1: { hair: "bun", hairColor: "#2A2226", skin: "#E2B890", shirt: "#A84A5A", pants: "#2A2228", collar: "canh" }, hd2: { hair: "bun", hairColor: D, skin: "#D4A07A", shirt: "#C8A05A", pants: "#2A2A30", collar: "canh" },
  thuNhang: { hair: "short", hairColor: "#A8A29A", skin: "#C48E64", shirt: "#5A3A28", pants: "#EDE6D6", wrinkles: true, collar: "canh", feet: "bare", stubble: "#8A847C" },
  dao1: { hair: "short", hairColor: D, skin: "#C48A60", shirt: "#4A5A4A", pants: "#3A3438", feet: "dep" }, dao2: { hair: "messy", hairColor: D, skin: "#CE9870", shirt: "#7A4A3A", pants: "#2E3440", feet: "dep" },
  x1: XUA, x2: { ...XUA, hair: "bun", shirt: "#5A4650", tap: "thuocDuongAoXua thuocDuongKhanDen" }, x3: { ...XUA, shirt: "#7A664A", hairColor: "#6A6460", wrinkles: true }, x4: { ...XUA, hair: "bun", shirt: "#6E5A48", build: "stout", tap: "thuocDuongAoXua thuocDuongKhanDen" },
  k1: { hair: "short", hairColor: D, skin: "#C48E64", shirt: "#3E5A7A", pants: "#3A3438" }, k2: { hair: "bun", hairColor: D, skin: "#EFC8A6", shirt: "#C88A4A", pants: "#33303A" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#5A4E6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#7A7666", pants: "#2A2A30", wrinkles: true, collar: "canh" },
  k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#2A6A8A", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#4A4A54", pants: "#33303A" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#A85A7A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#8A7E5E", pants: "#33303A", wrinkles: true, glasses: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export { BaLo };

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number; daTay: string }> = ({ vai, tay, gap, look, dai, daTay }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={daTay} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "cuoi" | "xuong" | "sang"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; chiTay?: boolean; lung?: boolean; tham?: boolean; cong?: number; tay?: string; gay?: "t" | "p" };
/** tóc nhìn từ sau: tóc bạc, muối tiêu sẫm bớt cho có khối, không thành mảng trắng trơn */
const tocSau = (c: string) => { const n = parseInt(c.replace("#", "").slice(0, 6), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; if (r + g + b < 420) return c; const k = 0.62; return `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`; };
const xoay = (q: P2, o: P2, a: number): P2 => { const r = (a * Math.PI) / 180, dx = q[0] - o[0], dy = q[1] - o[1]; return [o[0] + dx * Math.cos(r) - dy * Math.sin(r), o[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384 (đầu ở y − 300·s; quỳ y − 224·s; ngồi bệt y − 204·s). t/p = điểm bàn tay bên trái/phải KHUNG.
 *  mat "xuong" = mắt nhìn xuống · "sang" = mắt sáng (lúc Cô về) · lung = quay lưng · ngoi = ngồi bệt · chiTay = chỉ vẽ hai cánh tay · cong = độ còng (độ, dương: gập về phía PHẢI khung)
 *  tay = màu bàn tay · gay = gậy chống ở bàn tay t hoặc p, xuống tới mặt đất (y) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, chiTay, lung, tham, cong = 0, tay, gay }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, cg = cong * (flip ? -1 : 1), hong: P2 = [100, 262 + dy];
  const vT = xoay([62, 148 + dy], hong, cg), vP = xoay([138, 148 + dy], hong, cg);
  const T = khongT ? null : <Canh vai={vT} tay={t ? vao(t) : xoay([49, 253 + dy], hong, cg)} gap={gt} look={look} dai={dai} daTay={tay ?? da} />, Ph = khongP ? null : <Canh vai={vP} tay={p ? vao(p) : xoay([151, 253 + dy], hong, cg)} gap={gp} look={look} dai={dai} daTay={tay ?? da} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  const tg = gay === "t" ? t : gay === "p" ? p : undefined;
  return (
    <g>
    {tg && <g strokeLinecap="round"><path d={`M${tg[0]} ${tg[1] - 26 * s} L${tg[0] + (gay === "t" ? -8 : 8) * s} ${y}`} stroke={L} strokeWidth={13 * s} /><path d={`M${tg[0]} ${tg[1] - 26 * s} L${tg[0] + (gay === "t" ? -8 : 8) * s} ${y}`} stroke="#7A5A34" strokeWidth={7 * s} /><path d={`M${tg[0] - 14 * s} ${tg[1] - 26 * s} H${tg[0] + 12 * s}`} stroke={L} strokeWidth={13 * s} /><path d={`M${tg[0] - 14 * s} ${tg[1] - 26 * s} H${tg[0] + 12 * s}`} stroke="#8A6A40" strokeWidth={7 * s} /></g>}
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      {!chiTay && <g>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} />
      <g transform={`rotate(${cg} 100 ${262 + dy})`}><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}</g></g>{tSau && T}{pSau && Ph}
      {!lung && look.hair === "long" && <g transform={`rotate(${cg} 100 ${262 + dy})`}><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}><path d="M50 84 Q44 170 60 230 L140 230 Q156 170 150 84Z" fill={look.hairColor} stroke={L} strokeWidth={3} /></g></g>}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : look.feet === "shoe" ? "#1E1A1E" : "#5B3A29"} stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <g transform={`rotate(${cg} 100 262)`}>
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {!lung && look.collar === "canh" && <path d="M86 132 L100 150 L114 132" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />}
        {!lung && mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
        </g>
      </g>
      <g transform={`rotate(${cg} 100 ${262 + dy})`}><g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
        {lung ? <g>{[50, 150].map((ex) => <g key={ex}><ellipse cx={ex} cy={92} rx={10} ry={15} fill={da} stroke={L} strokeWidth={3} /><path d={`M${ex + (ex < 100 ? 3 : -3)} 86 q${ex < 100 ? -4 : 4} 6 0 12`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.4} fill="none" /></g>)}<path d="M52 84 Q48 30 100 30 Q152 30 148 84 Q148 120 100 126 Q52 120 52 84Z" fill={da} stroke={L} strokeWidth={3} /><path d="M78 118 Q100 126 122 118" stroke="#000" strokeOpacity={0.18} strokeWidth={3} fill="none" />{look.hair !== "bald" && <path d={look.hair === "long" ? "M50 96 Q44 26 100 26 Q156 26 150 96 Q154 130 140 140 Q100 132 60 140 Q46 130 50 96Z" : look.hair === "bun" || look.hair === "greyBun" ? "M50 90 Q44 28 100 27 Q156 28 150 90 Q150 116 128 122 Q100 128 72 122 Q50 116 50 90Z" : "M50 90 Q44 28 100 27 Q156 28 150 90 Q140 100 126 96 Q114 106 100 101 Q86 106 74 96 Q60 100 50 90Z"} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.hair !== "bald" && [[60, 50, 56, 84], [78, 40, 72, 90], [118, 34, 126, 90], [140, 46, 146, 84], [70, 44, 64, 80], [88, 36, 84, 86], [112, 36, 116, 86], [130, 44, 136, 80], [100, 32, 100, 88]].map(([a, b2, c, d2], i) => <path key={i} d={`M${a} ${b2} Q${(a + c) / 2 + (i % 2 ? 4 : -4)} ${(b2 + d2) / 2} ${c} ${d2}`} stroke="#000" strokeOpacity={0.32} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}{(look.hair === "bun" || look.hair === "greyBun") && !/Khan/.test(look.tap ?? "") ? <g><ellipse cx={100} cy={62} rx={30} ry={26} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><path d="M76 64 Q82 42 104 44 Q124 48 120 66 Q112 80 96 74 Q88 66 98 60" stroke="#000" strokeOpacity={0.35} strokeWidth={2.8} fill="none" strokeLinecap="round" /></g> : look.hair === "haiBim" ? <g>{[48, 152].map((c) => <g key={c}><circle cx={c} cy={70} r={14} fill={tocSau(look.hairColor ?? D)} stroke={L} strokeWidth={3} /><circle cx={c} cy={58} r={5} fill="#E84A6A" stroke={L} strokeWidth={1.6} /></g>)}</g> : null}{look.headwear && look.headwear !== "muBaoHo" && look.headwear !== "muCoi" && <path d="M46 74 Q100 50 154 74 L152 40 Q100 10 48 40Z" fill={look.hatColor ?? "#F2EEE4"} stroke={L} strokeWidth={3} strokeLinejoin="round" />}{look.headwear === "muCoi" && <path d="M36 78 Q40 14 100 12 Q160 14 164 78 Q100 66 36 78Z" fill={look.hatColor ?? "#4A6A3A"} stroke={L} strokeWidth={3} />}{mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back /> : null))}</g> : <g>
        <path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{(look.gaunt || tham) && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {tham && <g fill="#6A4A5A" opacity={0.28}><ellipse cx={85} cy={96} rx={11} ry={4} /><ellipse cx={115} cy={96} rx={11} ry={4} /></g>}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.hair === "long" ? <path d="M52 86 Q48 34 100 34 Q152 34 148 86 Q128 52 100 56 Q72 52 52 86Z" fill={look.hairColor} stroke={L} strokeWidth={3} /> : <Hair look={look} />}<Headwear kind={look.headwear} color={look.hatColor} />
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "cuoi" ? <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mat === "xuong" ? <path d="M78 88 Q85 93 92 88 M108 88 Q115 93 122 88" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}>{mat === "sang" && <ellipse cx={c + nhin} cy={86} rx={9} ry={9} fill="#FFFFFF" stroke={L} strokeWidth={1.6} />}<ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={mat === "sang" ? "#1E3A2A" : L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={mat === "sang" ? 2.4 : 1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 && mieng === "happy" ? <Mouth expression="happy" open={open} /> : open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
        </g>}
      </g></g>
      </g>}
      {!tSau && T}{!pSau && Ph}
    </g>
    </g>
  );
};