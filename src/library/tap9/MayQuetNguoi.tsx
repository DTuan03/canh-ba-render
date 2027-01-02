import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Thầy xem căn bằng máy quét vân tay" (23/12/2026): NGƯỜI, áo mũ, đồ cầm tay. Đồ vật, bối cảnh ở MayQuetChung.tsx.
 * THẦY TRÁC: 58 tuổi, đậm người, áo the đen ánh xanh than (khác áo lam của thầy Cường), khăn đóng đen, tóc muối tiêu, ria muối tiêu.
 * BÀ NHÀI: 54 tuổi, gầy, áo cánh nâu, tóc búi đen điểm bạc; scene 30 mặc áo hầu TÍM (giá Cô Bảy).
 * THÔNG: 27 tuổi, gầy, kính cận, áo phông xám in hai dấu ngoặc nhọn (không thương hiệu).
 * CHỊ LÀNH: 36 tuổi, đồng phục công nhân xanh dương, thẻ đeo cổ. */
const L = "#2B2233";
export const useUid = () => `mayQuet-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const DA_TRAC = "#D9A97E", DA_NHAI = "#D8A882", DA_THONG = "#E4BC96", DA_LANH = "#D8A47C", AO_TIM = "#6A3A8A", AO_TIM_SANG = "#8A5AB0";

/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `mayQuet${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** mayQuetMieng<n>: miệng nghiêm đè lên người nói ở cảnh story n (script dựng tự gắn) */
const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`mayQuetMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- áo ---------- */
/** áo the thầy Trác: chữ thọ tròn chìm, hàng khuy bên */
const AoThe: React.FC<{ back: boolean }> = ({ back }) => <g opacity={0.5}>{[[78, 176], [122, 176], [100, 214], [74, 244], [126, 244]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={9} fill="none" stroke="#5A6A8A" strokeWidth={2} /><path d={`M${x - 5} ${y} H${x + 5} M${x} ${y - 5} V${y + 5}`} stroke="#5A6A8A" strokeWidth={1.6} /></g>)}{!back && <path d="M100 140 Q118 170 132 180" stroke="#6A7A9A" strokeWidth={2.4} fill="none" />}</g>;
/** áo phông Thông: hai dấu ngoặc nhọn in mờ */
const AoThong: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><path d="M84 132 Q100 146 116 132" stroke="#3E4650" strokeWidth={4} fill="none" /><path d="M88 178 L78 190 L88 202 M112 178 L122 190 L112 202 M104 174 L96 206" stroke="#C8D2DC" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} /></g>;
/** đồng phục công nhân chị Lành: cổ bẻ, túi ngực, thẻ đeo cổ */
const AoLanh: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M86 132 L100 152 L114 132" stroke="#E8F0F8" strokeWidth={3} fill="none" /><path d="M112 168 H134 V188 H112Z" fill="none" stroke="#2A5A8A" strokeWidth={2.4} /><path d="M88 136 Q90 184 96 200 M112 136 Q110 184 104 200" stroke="#C83A2A" strokeWidth={2.4} fill="none" /><rect x={88} y={198} width={24} height={30} rx={3} fill="#FFFFFF" stroke={L} strokeWidth={2} /><rect x={92} y={203} width={16} height={10} fill="#9AB8D8" /><path d="M92 218 H108 M92 223 H104" stroke="#5A6A7A" strokeWidth={1.6} /></g>;
/** áo hầu tím giá Cô Bảy: vân vai kim tuyến, hoa văn */
const AoTimThan: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g>{[[80, 196], [120, 196], [100, 238]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={8} fill="#B88AD8" opacity={0.7} /><circle cx={x} cy={y} r={3} fill="#F2D46A" /></g>)}</g>;

/* ---------- đồ cầm tay (gốc = bàn tay) ---------- */
/** BÓ MỒI: bó cói buộc lạt đỏ; chay = đầu bó cháy lửa */
export const BoMoi: React.FC<{ f: number; chay?: boolean; i?: number }> = ({ f, chay, i = 0 }) => { const id = useUid(), l = Math.sin(f / 3 + i * 2); return <g strokeLinejoin="round">
  <path d="M-9 40 L-12 -70 H12 L9 40Z" fill="#C8A060" stroke={L} strokeWidth={2.6} />{[-6, 0, 6].map((x) => <path key={x} d={`M${x} 36 L${x * 1.3} -66`} stroke="#9A7A3A" strokeWidth={1.4} />)}{[-40, 0, 26].map((y) => <rect key={y} x={-12} y={y} width={24} height={6} fill="#C82A22" stroke={L} strokeWidth={1.4} />)}
  {chay ? <g><defs><radialGradient id={id}><stop offset="0%" stopColor="#FFF4B8" /><stop offset="50%" stopColor="#FFB030" stopOpacity={0.6} /><stop offset="100%" stopColor="#FF6A20" stopOpacity={0} /></radialGradient></defs><circle cx={0} cy={-90} r={90} fill={`url(#${id})`} opacity={0.75} /><path d={`M-16 -68 Q${-22 + l * 4} -110 ${l * 6} ${-150 - l * 8} Q${18 - l * 3} -110 16 -68Z`} fill="#FF8A2A" stroke="#C83A1A" strokeWidth={2} /><path d={`M-8 -70 Q${-8 + l * 3} -96 ${l * 3} ${-120 - l * 6} Q8 -96 8 -70Z`} fill="#FFE27A" /></g> : <path d="M-12 -70 Q0 -82 12 -70" stroke="#7A5A2A" strokeWidth={2} fill="none" />}
</g>; };
/** tờ phiếu đọc căn cầm tay */
const PhieuTay: React.FC = () => <g transform="rotate(-8)"><rect x={-30} y={-74} width={60} height={84} rx={3} fill="#FFFDF4" stroke={L} strokeWidth={2.4} /><rect x={-30} y={-74} width={60} height={14} fill="#2A6AC8" /><path d="M-22 -48 H22 M-22 -38 H16" stroke="#C83A2A" strokeWidth={3} /><path d="M-22 -24 H22 M-22 -16 H18 M-22 -8 H20" stroke="#8A8A9A" strokeWidth={1.8} /></g>;
/** phong bì dày */
const PhongBi: React.FC = () => <g transform="rotate(-10)"><rect x={-44} y={-40} width={88} height={52} rx={3} fill="#F4ECD8" stroke={L} strokeWidth={2.6} /><path d="M-44 -40 L0 -8 L44 -40" stroke={L} strokeWidth={2.2} fill="none" /><rect x={-40} y={-46} width={80} height={8} fill="#E8DCC0" stroke={L} strokeWidth={1.6} /></g>;
/** túi đồ vải ôm trước bụng */
const TuiDo: React.FC = () => <g strokeLinejoin="round"><path d="M56 200 Q52 262 70 270 H130 Q148 262 144 200Z" fill="#8A6A4A" stroke={L} strokeWidth={3} /><path d="M70 204 Q100 170 130 204" stroke={L} strokeWidth={4} fill="none" /><path d="M64 226 H136" stroke="#6A4A2E" strokeWidth={2.4} /><path d="M90 206 q10 -12 22 -4" stroke={AO_TIM} strokeWidth={6} fill="none" /></g>;
/** áo tím gấp vuông ôm trước người */
const AoGap: React.FC = () => <g strokeLinejoin="round"><rect x={60} y={196} width={80} height={44} rx={4} fill={AO_TIM} stroke={L} strokeWidth={3} /><path d="M60 208 H140 M66 228 Q100 236 134 228" stroke="#E8C24A" strokeWidth={3} fill="none" /><circle cx={100} cy={218} r={6} fill="#F2D46A" /></g>;
const LaptopTay: React.FC = () => <g transform="translate(-6 -10)" strokeLinejoin="round"><rect x={-46} y={-66} width={92} height={62} rx={5} fill="#3A3E48" stroke={L} strokeWidth={2.6} /><rect x={-40} y={-60} width={80} height={50} fill="#101820" /><path d="M-32 -50 H8 M-32 -40 H20 M-32 -30 H0" stroke="#5AE08A" strokeWidth={3} /><path d="M-52 -4 H52 L44 6 H-44Z" fill="#8A8E98" stroke={L} strokeWidth={2.4} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  mayQuetThe: { than: ({ back }) => <AoThe back={back} /> },
  mayQuetThong: { than: ({ back }) => <AoThong back={back} /> },
  mayQuetLanh: { than: ({ back }) => <AoLanh back={back} /> },
  mayQuetAoTim: { than: ({ back }) => <AoTimThan back={back} /> },
  mayQuetMoi: { tay: ({ f }) => <BoMoi f={f} chay /> }, mayQuetMoi2: { tay: ({ f }) => <BoMoi f={f} chay i={1} /> }, mayQuetMoiTat: { tay: ({ f }) => <BoMoi f={f} /> },
  mayQuetPhieu: { tay: () => <PhieuTay /> }, mayQuetPhongBi: { tay: () => <PhongBi /> }, mayQuetLaptop: { tay: () => <LaptopTay /> },
  mayQuetTui: { truoc: () => <TuiDo /> }, mayQuetAoGap: { truoc: () => <AoGap /> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-may-quet-can.py, script đọc thẳng TL) ---------- */
const TRAC: CharacterLook = { hair: "short", hairColor: "#6E6A6C", skin: "#D9A97E", shirt: "#232A3C", robe: "#232A3C", trim: "#3E4A66", pants: "#E8E2D4", build: "stout", wrinkles: true, stubble: "#6A6466", collar: "the", headwear: "khanDong", hatColor: "#16161E", feet: "shoe", tap: "mayQuetThe" };
const NHAI: CharacterLook = { hair: "bun", hairColor: "#3A3236", skin: "#D8A882", shirt: "#7A4E34", pants: "#3A2E2A", build: "thin", wrinkles: true, collar: "canh" };
const NHAI_TIM: CharacterLook = { ...NHAI, shirt: AO_TIM, robe: AO_TIM, belt: "#E8C24A", pants: "#F1ECE0", hauDong: true, thread: "#F2D46A", headwear: "khanVanh", hatColor: "#4A2A6A", collar: undefined, tap: "mayQuetAoTim" };
const THONG: CharacterLook = { hair: "messy", hairColor: "#1A161A", skin: "#E4BC96", shirt: "#5E6874", pants: "#2E3440", build: "thin", glasses: true, tap: "mayQuetThong" };
const LANH: CharacterLook = { hair: "bun", hairColor: "#2A2024", skin: "#D8A47C", shirt: "#3E7AB8", pants: "#2E3440", collar: "soMi", tap: "mayQuetLanh" };
const DT = "#1F181E";
export const TL: Record<string, CharacterLook> = {
  trac: TRAC, tracPhongBi: { ...TRAC, prop: "tap:mayQuetPhongBi" }, tracAo: { ...TRAC, tap: "mayQuetThe mayQuetAoGap" }, tracAoTre: { ...TRAC, hairColor: "#1E1A1E", wrinkles: false, stubble: "#2A2224", tap: "mayQuetThe mayQuetAoGap" }, nhaiTre: { ...NHAI, hairColor: "#141014", wrinkles: false }, tracTui: { ...TRAC, tap: "mayQuetThe mayQuetTui" },
  nhai: NHAI, nhaiMoi: { ...NHAI, prop: "tap:mayQuetMoi", propL: "tap:mayQuetMoi2" }, nhaiMoiTat: { ...NHAI, prop: "tap:mayQuetMoiTat" }, nhaiAo: { ...NHAI, tap: "mayQuetAoGap" },
  nhaiTim: NHAI_TIM, nhaiPhu: { ...NHAI_TIM, headwear: "phuDien", hatColor: "#B8281E" },
  thong: THONG, thongLaptop: { ...THONG, prop: "tap:mayQuetLaptop" }, thongMoi: { ...THONG, prop: "tap:mayQuetMoi" }, thongPhongBi: { ...THONG, prop: "tap:mayQuetPhongBi" },
  lanh: LANH, lanhPhieu: { ...LANH, prop: "tap:mayQuetPhieu" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "messy", hairColor: DT, skin: "#E2B892", shirt: "#6E8A9A", pants: "#34343E" },
  cu: { hair: "greyBun", hairColor: "#DAD6D0", skin: "#D2A684", shirt: "#5A6A4A", pants: "#2F2A33", wrinkles: true, hunch: true, headwear: "khanVan", hatColor: "#3A2E2A", collar: "canh" },
  dongGia: { hair: "greyBun", hairColor: "#E6E2DC", skin: "#D4A884", shirt: "#2E4A6A", robe: "#2E4A6A", trim: "#C9A25A", pants: "#2F2A33", wrinkles: true, headwear: "khanVan", hatColor: "#1E2E44" },
  hd1: { hair: "bun", hairColor: DT, skin: "#F0CFB2", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#B8282A", pants: "#F1ECE0", headwear: "khanVan", hatColor: "#B8282A" },
  hd2: { hair: "short", hairColor: DT, skin: "#E2B892", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#B8282A", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#8A1E1E" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#3E4A3A", robe: "#3E4A3A", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#1E2A1E", prop: "dan" },
  k1: { hair: "short", hairColor: DT, skin: "#CE9C74", shirt: "#C8603A", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: DT, skin: "#EFC8A6", shirt: "#E8C24A", pants: "#33303A" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#4A7A6A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#F0E2C0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#E07A9A", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: DT, skin: "#C88E66", shirt: "#4A6A3E", pants: "#33303A", stubble: "#4A3A34" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#D8784A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#5E62A0", pants: "#33303A", wrinkles: true, glasses: true },
  anh: { hair: "short", hairColor: DT, skin: "#C89468", shirt: "#2E8A6A", pants: "#2E3440", collar: "soMi", stubble: "#4A3A34" },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; r?: number; them?: Partial<CharacterLook>; talk?: boolean; mo?: number };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, r, them, talk, mo }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước (cách của GiaMuNguoi.tsx) ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number; cam?: React.ReactNode }> = ({ vai, tay, gap, look, dai, cam }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} />{cam && <g transform={`translate(${tay[0]} ${tay[1]})`}>{cam}</g>}<g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} /><path d="M-16 -10 V10" stroke={L} strokeWidth={2} /></g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean; camT?: React.ReactNode; camP?: React.ReactNode; run?: number };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384. t/p = điểm bàn tay bên trái/phải KHUNG (tọa độ khung). ngoi = ngồi bệt duỗi chân. camT/camP: vật vẽ ở bàn tay (thẳng đứng). run: rung vai (px) */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip, camT, camP, run = 0 }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const rx = run ? Math.sin(f * 1.7) * run : 0;
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62 + rx, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} cam={camT} />, Ph = khongP ? null : <Canh vai={[138 + rx, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} cam={camP} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <g transform={`translate(${rx} 0)`}><path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {look.hauDong && <g><path d="M70 136 Q100 170 130 136 L126 160 Q100 186 74 160Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /><path d="M52 218 H148 V232 H52Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /></g>}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}</g>
      </g>
      <g transform={`translate(${rx} ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        <Hair look={look} />{look.headwear === "khanVanh" && <g><path d="M48 66 Q100 20 152 66 Q100 44 48 66Z" fill={look.hatColor} stroke={L} strokeWidth={3} /><path d="M52 64 Q100 30 148 64" stroke="#F2D46A" strokeWidth={3} fill="none" /></g>}{look.headwear === "khanDong" && <path d="M48 70 Q46 30 100 26 Q154 30 152 70 Q140 52 100 50 Q60 52 48 70Z" fill={look.hatColor} stroke={L} strokeWidth={3} />}{look.headwear === "khanVan" && <path d="M50 66 Q52 34 100 30 Q148 34 150 66 Q100 50 50 66Z" fill={look.hatColor} stroke={L} strokeWidth={3} />}
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        {look.glasses && <g fill="none" stroke={L} strokeWidth={2.6}><rect x={73} y={77} width={24} height={18} rx={6} /><rect x={103} y={77} width={24} height={18} rx={6} /><path d="M97 84 H103" /></g>}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
