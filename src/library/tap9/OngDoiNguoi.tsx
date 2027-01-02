import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Thầy bảo Ông đòi mảnh vườn nhà bà tôi" (23/12/2026): NGƯỜI, áo mũ, đồ cầm tay. Đồ vật, bối cảnh ở OngDoiChung.tsx.
 * BÀ NGƯ: 84 tuổi, còng, tóc bạc búi, khăn mỏ quạ đen, áo cánh nâu đất. PHONG: 29, thợ sửa xe, áo xanh công nhân dính dầu.
 * ÔNG ĐƯỜNG: thủ nhang 58, áo the nâu đỏ, tóc chải mượt bạc hai mai; lúc tự hầu giá Ông thì áo trắng, khăn trắng, quạt.
 * GIÁ ÔNG HOÀNG BƠ (qua cậu đệ tử Hiếu): áo trắng, đai vàng, khăn trắng, quạt giấy trắng. ÔNG TẢO 86: áo the đen, khăn xếp đen, kính. */
const L = "#2B2233";
export const useUid = () => `ongDoi-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `ongDoi${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
const MIENG: Record<string, DoTap> = Object.fromEntries(vach(120).map((_, i) => [`ongDoiMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- áo, đồ ---------- */
/** áo thợ xanh của Phong: túi ngực, vết dầu loang */
const AoTho: React.FC<{ back: boolean }> = ({ back }) => <g strokeLinejoin="round">{!back && <g><path d="M110 160 H134 V184 H110Z" fill="none" stroke="#24465E" strokeWidth={2.4} /><path d="M100 146 V258" stroke="#24465E" strokeWidth={2.2} />{[170, 200, 230].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#C8D2DA" stroke={L} strokeWidth={1.2} />)}</g>}<path d="M70 214 q10 -8 18 2 q-2 10 -12 8 q-10 0 -6 -10Z M118 236 q8 -4 14 2 q-4 8 -10 6Z M128 170 q6 -2 8 4 q-4 4 -8 0Z" fill="#1E2A30" opacity={0.5} /></g>;
/** bụng bầu của vợ Phong (vẽ trước thân, dưới tay) */
const Bung: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M64 196 Q60 262 100 266 Q146 262 140 196 Q100 214 64 196Z" fill="#E89AA0" stroke={L} strokeWidth={3} /><path d="M84 226 q6 -6 12 0 M110 240 q6 -6 12 0 M90 252 q6 -6 12 0" stroke="#FFF2F0" strokeWidth={3} fill="none" /></g>;
/** áo the nâu đỏ của ông Đường: hàng khuy chéo, túi cài bút */
const AoThe: React.FC<{ back: boolean; mau?: string }> = ({ back, mau = "#4A1E1A" }) => back ? null : <g strokeLinejoin="round"><path d="M100 140 Q112 170 132 178" stroke={mau} strokeWidth={3} fill="none" />{[160, 172, 184].map((y, i) => <circle key={y} cx={112 + i * 8} cy={y + i * 2} r={2.6} fill="#E8C870" stroke={L} strokeWidth={1.2} />)}<path d="M70 200 H92" stroke={mau} strokeWidth={2.4} /></g>;
/** cầm tay: tờ giấy hiến đất ố vàng (mở) */
export const GiayTay: React.FC<{ s?: number; r?: number }> = ({ s = 1, r = -6 }) => <g transform={`rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-38} y={-92} width={76} height={96} rx={2} fill="#EAD9A6" stroke={L} strokeWidth={2.6} /><path d="M-38 -44 H38 M0 -92 V4" stroke="#C8B07A" strokeWidth={1.6} />{[-80, -72, -62, -54, -30, -22].map((y) => <path key={y} d={`M-30 ${y} H${y % 3 ? 26 : 18}`} stroke="#5A4A8A" strokeWidth={2} />)}<circle cx={-18} cy={-8} r={6} fill="#B83A3A" opacity={0.8} /><circle cx={20} cy={-12} r={9} fill="none" stroke="#D02A1A" strokeWidth={2.4} /></g>;
const DenPin: React.FC<{ f: number }> = ({ f }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF6C8" stopOpacity={0.75} /><stop offset="100%" stopColor="#FFF6C8" stopOpacity={0} /></linearGradient></defs><path d={`M14 6 L300 ${90 + Math.sin(f / 20) * 6} L300 ${190 + Math.sin(f / 20) * 6} L14 18Z`} fill={`url(#${id})`} /><rect x={-14} y={2} width={30} height={14} rx={4} fill="#3A4A6A" stroke={L} strokeWidth={2.4} /><rect x={14} y={0} width={6} height={18} rx={2} fill="#C8D0DC" stroke={L} strokeWidth={2} /></g>; };
const BanVe: React.FC = () => <g transform="rotate(-8)" strokeLinejoin="round"><rect x={-46} y={-64} width={92} height={62} rx={2} fill="#EEF2F6" stroke={L} strokeWidth={2.6} /><path d="M-34 -12 V-40 L-20 -52 L-6 -40 V-12 M-6 -12 V-44 L8 -58 L22 -44 V-12 M22 -12 V-40 L36 -52" stroke="#2A5AA8" strokeWidth={2.2} fill="none" /><path d="M-40 -8 H40" stroke="#2A5AA8" strokeWidth={1.6} /></g>;
const CocTay: React.FC = () => <g transform="rotate(-70)"><rect x={-9} y={-120} width={18} height={150} fill="#C8C4BC" stroke={L} strokeWidth={3} /><rect x={-9} y={-120} width={18} height={40} fill="#D02A22" stroke={L} strokeWidth={3} /></g>;
const QuatKhep: React.FC = () => <g transform="rotate(-20)"><path d="M-4 6 L-10 -86 L10 -86 L4 6Z" fill="#F8F6EE" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><path d="M-8 -80 H8" stroke="#C8A040" strokeWidth={3} /><circle cx={0} cy={2} r={3} fill="#C8A040" /></g>;

const QuatMo: React.FC = () => <g transform="translate(6 10) rotate(150) scale(0.62)" strokeLinejoin="round"><path d="M0 0 L-62 -96 A116 116 0 0 1 62 -96Z" fill="#F8F6EE" stroke={L} strokeWidth={3} />{[-44, -22, 0, 22, 44].map((a) => <path key={a} d={`M0 0 L${a} -104`} stroke="#D8D0BC" strokeWidth={2} />)}<path d="M-62 -96 A116 116 0 0 1 62 -96" stroke="#C8A040" strokeWidth={5} fill="none" /></g>;
export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  ongDoiAoTho: { than: ({ back }) => <AoTho back={back} /> },
  ongDoiBung: { than: ({ back }) => <Bung back={back} /> },
  ongDoiThe: { than: ({ back }) => <AoThe back={back} /> },
  ongDoiTheDen: { than: ({ back }) => <AoThe back={back} mau="#0E0A10" /> },
  ongDoiGiay: { tay: () => <GiayTay /> }, ongDoiDenPin: { tay: ({ f }) => <DenPin f={f} /> }, ongDoiBanVe: { tay: () => <BanVe /> }, ongDoiCoc: { tay: () => <CocTay /> }, ongDoiQuat: { tay: () => <QuatKhep /> }, ongDoiQuatMo: { tay: () => <QuatMo /> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-ong-doi-manh-vuon.py, script đọc thẳng TL) ---------- */
const DT = "#1F181E";
const NGU: CharacterLook = { hair: "greyBun", hairColor: "#E6E2DA", skin: "#D8A884", shirt: "#8A6446", pants: "#2A2228", build: "thin", hunch: true, wrinkles: true, headwear: "moQua", hatColor: "#2A2230", collar: "canh" };
const PHONG: CharacterLook = { hair: "short", hairColor: DT, skin: "#C89468", shirt: "#3E6A8A", pants: "#2E3440", stubble: "#4A3A34", tap: "ongDoiAoTho" };
const DUONG: CharacterLook = { hair: "short", hairColor: "#2A2226", skin: "#E0B088", shirt: "#7A2E28", pants: "#2A2430", collar: "the", wrinkles: true, tap: "ongDoiThe", feet: "shoe" };
const OHB = { shirt: "#F6F4EC", robe: "#F6F4EC", belt: "#E3B23C", trim: "#E3B23C", headwear: "khanDong" as const, hatColor: "#FAFAF4", hauDong: true, thread: "#D8A63C", pants: "#F1ECE0" };
const HIEU: CharacterLook = { hair: "short", hairColor: DT, skin: "#F0C8A2", shirt: "#F6F4EC", pants: "#F1ECE0" };
const TAO: CharacterLook = { hair: "short", hairColor: "#EDEAE4", skin: "#D4A07E", shirt: "#1E1A22", robe: "#1E1A22", pants: "#F1ECE0", wrinkles: true, glasses: true, headwear: "khanDong", hatColor: "#141018", tap: "ongDoiTheDen" };
const SEP = { skin: "#D8B28A", pants: "#4A3A2E" };
export const TL: Record<string, CharacterLook> = {
  baNgu: NGU, baNguHuong: { ...NGU, prop: "incense" }, baNguGiay: { ...NGU, prop: "tap:ongDoiGiay" }, baNguChoi: { ...NGU, prop: "choiDot" }, baNguQuat: { ...NGU, prop: "tap:ongDoiQuatMo" },
  phong: PHONG, phongGiay: { ...PHONG, prop: "tap:ongDoiGiay" }, phongDen: { ...PHONG, prop: "tap:ongDoiDenPin" }, phongBe: { ...PHONG, om: "be" },
  vo: { hair: "bun", hairColor: DT, skin: "#EEC6A2", shirt: "#E89AA0", pants: "#3A3A4A", pattern: "hoa", patternColor: "#FFF2F0", tap: "ongDoiBung" },
  duong: DUONG, duongBanVe: { ...DUONG, prop: "tap:ongDoiBanVe" }, duongPhongBi: { ...DUONG, prop: "phongBi" }, duongPhone: { ...DUONG, prop: "phone" }, duongCoc: { ...DUONG, prop: "tap:ongDoiCoc" },
  duongHau: { ...DUONG, ...OHB, tap: undefined, collar: undefined, prop: "tap:ongDoiQuat" },
  hieu: { ...HIEU, ...OHB, hauDong: false, belt: undefined, robe: "#F6F4EC" }, giaOng: { ...HIEU, ...OHB, prop: "tap:ongDoiQuat" },
  tao: TAO, taoGiay: { ...TAO, prop: "tap:ongDoiGiay" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "messy", hairColor: DT, skin: "#E2B892", shirt: "#7E8A6A", pants: "#34343E" },
  /* năm 1986 (hồi ức, màu ngả nâu): ông bà nội Phong, người làng khiêng tượng */
  ongNoi: { hair: "short", hairColor: "#3A3030", skin: SEP.skin, shirt: "#B8A27E", pants: SEP.pants, build: "thin", collar: "canh", stubble: "#6A5A4A" },
  baXua: { hair: "bun", hairColor: "#3A3030", skin: SEP.skin, shirt: "#9A7A5A", pants: SEP.pants, headwear: "moQua", hatColor: "#3A2E2A", collar: "canh" },
  x1: { hair: "short", hairColor: "#3A3030", skin: SEP.skin, shirt: "#C8B48E", pants: SEP.pants, feet: "bare" }, x2: { hair: "messy", hairColor: "#3A3030", skin: "#CCA27A", shirt: "#A89070", pants: SEP.pants, feet: "bare" },
  /* hầu dâng, cung văn, thợ, người làng */
  hd1: { hair: "bun", hairColor: DT, skin: "#F0CFB2", shirt: "#F4F2EA", robe: "#F4F2EA", trim: "#E3B23C", pants: "#F1ECE0", headwear: "khanVan", hatColor: "#D8C8A0" }, hd2: { hair: "short", hairColor: DT, skin: "#E2B892", shirt: "#F4F2EA", robe: "#F4F2EA", trim: "#E3B23C", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#E8E0C8" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#3A2A4A", robe: "#3A2A4A", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#1A1422", prop: "dan" },
  tho1: { hair: "short", hairColor: DT, skin: "#B98058", shirt: "#E89A3A", pants: "#3A3A44", headwear: "muBaoHo", hatColor: "#F2C232" }, tho2: { hair: "messy", hairColor: DT, skin: "#C8936A", shirt: "#5A7A5A", pants: "#3A3A44", headwear: "muBaoHo", hatColor: "#F2F2EE" },
  k1: { hair: "short", hairColor: DT, skin: "#CE9C74", shirt: "#B8603A", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: DT, skin: "#EFC8A6", shirt: "#D8B84A", pants: "#33303A", headwear: "moQua", hatColor: "#3A2A30" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#7A4E8A", pants: "#33303A", wrinkles: true },
  k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#E8DCC0", pants: "#4A443C", wrinkles: true, collar: "canh" }, k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#6A9AD0", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: DT, skin: "#C88E66", shirt: "#4A6A3E", pants: "#33303A", stubble: "#4A3A34" },
  k7: { hair: "greyBun", hairColor: "#E0DCD4", skin: "#D0A07A", shirt: "#4E5A8A", pants: "#2A2630", wrinkles: true, headwear: "khanVan", hatColor: "#2A2026" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#5E4A3A", pants: "#33303A", wrinkles: true, glasses: true },
};
export const tron = (who: string, them?: Partial<CharacterLook>) => ({ ...TL[who], ...them });
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; r?: number; them?: Partial<CharacterLook>; talk?: boolean; mo?: number };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, r, them, talk, mo }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={tron(who, them)} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước (học từ GiaMuNguoi.tsx) ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
/** khăn xếp (khăn đóng) vẽ cho Rối: vành quấn nhiều lớp */
const KhanDong: React.FC<{ c: string }> = ({ c }) => <g strokeLinejoin="round"><path d="M48 70 Q46 30 100 26 Q154 30 152 70 Q100 56 48 70Z" fill={c} stroke={L} strokeWidth={3} />{[40, 50, 60].map((y) => <path key={y} d={`M52 ${y + 8} Q100 ${y - 8} 148 ${y + 8}`} stroke={L} strokeWidth={1.6} fill="none" opacity={0.35} />)}</g>;
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; trongTay?: React.ReactNode };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384. t/p = điểm bàn tay bên trái/phải KHUNG (tọa độ khung). ngoi = ngồi bệt; quy = quỳ */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip }) => {
  const f = useCurrentFrame(), look = tron(who, them), da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} />{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{look.robe ? <path d="M48 236 H152 L176 292 Q100 306 24 292Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : [[40, 70], [130, 160]].map(([, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d={look.hunch ? "M56 146 Q100 120 144 140 L148 262 L52 262Z" : "M58 136 Q100 124 142 136 L148 262 L52 262Z"} fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {look.hauDong && <g><path d="M70 136 Q100 170 130 136 L126 160 Q100 186 74 160Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /><path d="M52 218 H148 V232 H52Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /><path d="M80 232 V250 M120 232 V250" stroke={look.belt ?? "#F2C84A"} strokeWidth={5} /></g>}
        {look.pattern === "hoa" && [[76, 170], [118, 190], [90, 236], [130, 226], [70, 214]].map(([a, c], i) => <circle key={i} cx={a} cy={c} r={4} fill={look.patternColor ?? "#FFF"} opacity={0.8} />)}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui + (look.hunch ? 12 : 0)}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        {look.headwear === "khanDong" ? <KhanDong c={look.hatColor ?? "#1A1418"} /> : <Hair look={look} />}{look.headwear === "moQua" && <path d="M46 84 Q40 26 100 22 Q160 26 154 84 Q150 52 100 46 Q50 52 46 84Z" fill={look.hatColor} stroke={L} strokeWidth={3} />}{look.headwear === "muBaoHo" && <g><path d="M44 74 Q44 22 100 20 Q156 22 156 74Z" fill={look.hatColor} stroke={L} strokeWidth={3} /><path d="M36 74 H164" stroke={L} strokeWidth={8} strokeLinecap="round" /><path d="M36 74 H164" stroke={look.hatColor} strokeWidth={4} strokeLinecap="round" /><path d="M100 22 V70" stroke={L} strokeWidth={2} opacity={0.4} /></g>}{look.headwear === "khanVan" && <path d="M50 62 Q100 22 150 62 Q100 46 50 62Z" fill={look.hatColor} stroke={L} strokeWidth={3} />}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        {look.glasses && <g stroke={L} strokeWidth={2.5} fill="rgba(255,255,255,0.25)"><circle cx={85} cy={87} r={11} /><circle cx={115} cy={87} r={11} /><path d="M96 87 H104" /></g>}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
