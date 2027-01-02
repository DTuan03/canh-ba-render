import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Quang, r01 } from "./DongXuChung";

/* Tập "Chiếu trên hai triệu, chiếu dưới hai trăm" (Thanh Liêm, Hà Nam, dựng): đồ dùng chung của các file ChieuTren*.tsx.
 * MANH CHIẾU CỦA THẦY: cói vàng cũ, hai đường viền đỏ nâu bạc, mép tưa, MỘT VẾT CHÁY TRÒN bằng đồng xu ở góc dưới bên phải. Mọi cảnh dùng <Manh thay> (trải) hoặc <Cuon> (cuộn, buộc dây chuối).
 * KHĂN PHỦ DIỆN: moi = đỏ chói, thêu phượng, kim tuyến · cu = đỏ bạc, một miếng vá nâu · tron = vải đỏ trơn (một năm sau).
 * ĐIỆN: vách chàm, cột gỗ nâu, mái ngói lộ kèo. */
export { Bui, Chu, clamp, Khoi, LoHoa, MamQua, Nen, Quang, r01, Tay, useHien } from "./DongXuChung";
export { H, LINE, W };
export const useUid = () => `chieuTren-${uidGoc()}-`;
export const useHas = (v?: string) => { const s = (v ?? "").split(/\s+/); return (k: string) => s.includes(k); };
export const C = { cham: "#31457E", chamDam: "#1E2A56", chamSang: "#4A62A4", go: "#7A4A2A", goDam: "#4E2E1A", goSang: "#A06A3C", vang: "#E9B949", do: "#C4261D", doDam: "#8A1814", coi: "#E0C47C", ngoi: "#A4482E", gach: "#B4563A", rem: "#D8922A" };

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-chieu-tren-chieu-duoi.py) ---------- */
const D = "#1C1820";
const DIEP: CharacterLook = { hair: "bun", hairColor: D, skin: "#F2D0B0", shirt: "#5B7FC4", pants: "#2C3350", trim: "#F0D890" };
const HAU: CharacterLook = { hair: "short", hairColor: D, skin: "#DDAE84", shirt: "#1F8A72", pants: "#2A2C38", tap: "chieuTrenTui" };
const VI: CharacterLook = { hair: "greyBun", hairColor: "#F4F1EA", skin: "#DDB08A", shirt: "#9C8468", pants: "#3E3634", wrinkles: true, gaunt: true, build: "thin", feet: "bare", tap: "chieuTrenAoVi" };
export const CT: Record<string, CharacterLook> = {
  diep: DIEP, diepTre: { ...DIEP, hair: "braid", tie: "#C84A4A", shirt: "#A8B49A", trim: undefined, pants: "#4A4440", build: "thin", feet: "bare", tap: "chieuTrenAoVa" },
  diepHau: { ...DIEP, shirt: C.do, robe: C.do, pants: C.do, trim: undefined, belt: C.vang, hauDong: true }, diepXanh: { ...DIEP, shirt: "#2E8A4E", robe: "#2E8A4E", pants: "#2E8A4E", trim: undefined, belt: C.vang, hauDong: true, headwear: "khanChau", hatColor: "#3EA05E", prop: "chongQuat" },
  hau: HAU, hauThe: { ...HAU, shirt: "#17695A", robe: "#17695A", pants: "#F0ECE0", trim: C.vang, headwear: "khanDong" },
  vi: VI, viTre: { ...VI, hairColor: "#CFCAC4", shirt: "#7E6248", gaunt: false, tap: undefined },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E", collar: "soMi" },
  chi: { hair: "long", hairColor: "#2A2024", skin: "#E2B48E", shirt: "#4E9AC8", pants: "#2E3448", tap: "chieuTrenCongNhan" }, con: { hair: "short", hairColor: D, skin: "#EFC6A0", shirt: "#F0B43C", pants: "#3E5A8A", child: true, boBot: true },
  rau: { hair: "bun", hairColor: "#4A4246", skin: "#C48E64", shirt: "#8A5A9A", pants: "#2F2A33", collar: "baBa", wrinkles: true },
  ongA: { hair: "short", hairColor: "#4A444A", skin: "#E8C09A", shirt: "#F2EFE6", pants: "#34343E", build: "stout", collar: "soMi", glasses: true },
  ongB: { hair: "short", hairColor: "#8A8684", skin: "#D8A47C", shirt: "#4A2E3E", pants: "#2A2A30", build: "stout", collar: "soMi" },
  baC: { hair: "bun", hairColor: "#6A2E22", skin: "#F0CDB0", shirt: "#E0A030", pants: "#2F2A33", tap: "chieuTrenNgoc" }, baD: { hair: "bun", hairColor: "#3A2A2E", skin: "#EBC4A2", shirt: "#B83A6E", pants: "#2F2A33", tap: "chieuTrenNgoc" },
  k1: { hair: "short", hairColor: "#2A2428", skin: "#D0986C", shirt: "#5E7A4E", pants: "#2F2A33" }, k2: { hair: "greyBun", hairColor: "#C9C6C2", skin: "#D8AC88", shirt: "#6E5A7E", pants: "#2F2A33", wrinkles: true },
  k3: { hair: "long", hairColor: D, skin: "#EBC09A", shirt: "#E88A6A", pants: "#33303A" }, k4: { hair: "short", hairColor: "#8A8480", skin: "#C48E64", shirt: "#7A6A4A", pants: "#33303A", wrinkles: true },
  k5: { hair: "bun", hairColor: D, skin: "#E6BE98", shirt: "#3E8A9A", pants: "#33303A" }, k6: { hair: "messy", hairColor: D, skin: "#C8936A", shirt: "#8E98A4", pants: "#33303A" }, k7: { hair: "greyBun", hairColor: "#DAD6CE", skin: "#CE9A70", shirt: "#4E5A4A", pants: "#33303A", wrinkles: true, headwear: "khanVan", hatColor: "#3A3436" },
  b1: { hair: "short", hairColor: D, shirt: "#F06A5A", pants: "#3E5A8A", child: true, skin: "#EFC6A0" }, b2: { hair: "haiBim", hairColor: D, shirt: "#F6D45A", pants: "#6A4A7A", child: true, skin: "#F3D7BE", tie: "#E8506A" },
  cv1: { hair: "short", hairColor: D, skin: "#DBAE86", shirt: "#3A2E4A", robe: "#3A2E4A", pants: "#E9E4D8", headwear: "khanDong", prop: "dan" }, cv2: { hair: "short", hairColor: "#5A545A", skin: "#C8936A", shirt: "#4A3A2E", robe: "#4A3A2E", pants: "#E9E4D8", headwear: "khanDong" },
  hd: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#8A5A9A", robe: "#8A5A9A", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#5E3A6E", trim: C.vang },
};
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; them?: Partial<CharacterLook>; r?: number };
/** người trong nền: (x, y) = chân, size = chiều cao như trường size của cảnh */
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, them, r }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo} style={loc ? { filter: loc } : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...CT[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg></g>
);

/* ---------- Chiếu ---------- */
/** chiếu trải trên sàn: hình thang, (x, y) = giữa mép xa. thay = manh chiếu của bà cụ Vi */
export const Manh: React.FC<{ x: number; y: number; wt: number; wb: number; h: number; c?: string; vien?: string; thay?: boolean; hoa?: string; n?: number }> = ({ x, y, wt, wb, h, c = C.coi, vien = "#B8322A", thay, hoa, n = 16 }) => {
  const id = useUid(), P = (u: number, v: number): [number, number] => { const w = wt + (wb - wt) * v; return [x + (u - 0.5) * w, y + h * v]; }, p = (u: number, v: number) => P(u, v).map((k) => k.toFixed(1)).join(" ");
  const mau = thay ? "#D9BC78" : c, k = (wt + wb) / 2 / 700, vi = thay ? "#A2543C" : vien;
  const [cx, cy] = P(0.86, 0.72), dep = Math.min(1, (h / ((wt + wb) / 2)) * 1.6);
  return (
    <g strokeLinejoin="round"><defs><clipPath id={id}><path d={`M${p(0, 0)} L${p(1, 0)} L${p(1, 1)} L${p(0, 1)}Z`} /></clipPath></defs>
      <path d={`M${p(0, 0)} L${p(1, 0)} L${p(1.01, 1.02)} L${p(-0.01, 1.02)}Z`} transform="translate(6 9)" fill="#000" opacity={0.22} />
      {thay && Array.from({ length: 26 }).map((_, i) => { const u = (i + 0.5) / 26; return <path key={i} d={`M${p(u, 0.98)} l${(r01(i, 3) - 0.5) * 16 * k} ${(10 + r01(i, 4) * 22) * k}`} stroke="#C0A060" strokeWidth={5 * k} strokeLinecap="round" />; })}
      <path d={`M${p(0, 0)} L${p(1, 0)} L${p(1, 1)} L${p(0, 1)}Z`} fill={mau} stroke={LINE} strokeWidth={Math.max(3, 6 * k)} />
      <g clipPath={`url(#${id})`}>{Array.from({ length: n }).map((_, i) => <path key={i} d={`M${p((i + 0.5) / n, 0)} L${p((i + 0.5) / n, 1)}`} stroke="#000" strokeOpacity={0.1} strokeWidth={4 * k} />)}{thay && Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${p(0, (i + 0.6) / 9)} L${p(1, (i + 0.6) / 9)}`} stroke="#8A6A34" strokeOpacity={0.22} strokeWidth={3 * k} />)}
        {[0.05, 0.1, 0.9, 0.95].map((u, i) => <path key={u} d={`M${p(u, 0)} L${p(u, 1)}`} stroke={vi} strokeWidth={(i === 0 || i === 3 ? 15 : 6) * k} opacity={thay ? 0.72 : 1} strokeDasharray={thay ? `${60 * k} ${7 * k}` : undefined} />)}
        {hoa && [0.3, 0.5, 0.7].map((u) => { const [a, b] = P(u, 0.5); return <g key={u} transform={`translate(${a} ${b}) scale(${k} ${k * dep})`}>{[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} transform={`rotate(${r})`} cy={-34} rx={13} ry={26} fill={hoa} opacity={0.85} />)}<circle r={13} fill="#F6D060" /></g>; })}
        {thay && <g><path d={`M${p(0.2, 0.3)} l${30 * k} ${8 * k} M${p(0.45, 0.8)} l${44 * k} ${4 * k} M${p(0.6, 0.2)} l${36 * k} ${-4 * k}`} stroke="#7E5E2C" strokeWidth={5 * k} opacity={0.6} /></g>}
      </g>
      {thay && <g transform={`translate(${cx} ${cy}) scale(${k} ${k * dep})`}><circle r={30} fill="#A87C3E" opacity={0.7} /><circle r={23} fill="#3A2416" /><circle r={13} fill="#171018" /></g>}
    </g>
  );
};
/** chiếu cuộn, buộc hai lạt dây chuối. Gốc = giữa cuộn, dai = nửa chiều dài; boc = được bọc áo khoác */
export const Cuon: React.FC<{ x: number; y: number; r?: number; s?: number; dai?: number; boc?: boolean; mot?: boolean }> = ({ x, y, r = 0, s = 1, dai = 260, boc, mot }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-dai + 6} ${-50 + i * 12} l${-10 - r01(i, 1) * 22} ${(r01(i, 2) - 0.5) * 14}`} stroke="#B89650" strokeWidth={6} />)}
    <path d={`M${-dai} -58 H${dai} V58 H${-dai}Z`} fill="#D9BC78" stroke={LINE} strokeWidth={8} />{[-34, -10, 14, 38].map((k) => <path key={k} d={`M${-dai + 8} ${k} H${dai - 8}`} stroke="#A8854A" strokeWidth={5} opacity={0.8} />)}
    <path d={`M${-dai + 44} -58 V58 M${dai - 60} -58 V58`} stroke="#A2543C" strokeWidth={15} opacity={0.8} />
    <ellipse cx={dai} rx={27} ry={58} fill="#C8A862" stroke={LINE} strokeWidth={8} /><path d={`M${dai} 44 Q${dai - 20} 0 ${dai} -40 Q${dai + 17} 0 ${dai} 26 Q${dai - 9} 0 ${dai} -14`} stroke="#7E5E2C" strokeWidth={6} fill="none" />
    {boc && <g><path d={`M${-dai * 0.72} -72 Q0 -92 ${dai * 0.6} -70 L${dai * 0.66} 68 Q0 92 ${-dai * 0.76} 72Z`} fill="#6E7A86" stroke={LINE} strokeWidth={8} /><path d={`M${-dai * 0.4} -78 Q${-dai * 0.3} 0 ${-dai * 0.44} 78 M${dai * 0.2} -80 Q${dai * 0.32} 0 ${dai * 0.16} 78`} stroke="#4E5A66" strokeWidth={8} fill="none" /></g>}
    {!boc && (mot ? [0] : [-0.45, 0.4]).map((u) => <g key={u} transform={`translate(${u * dai} 0)`}><path d="M-10 -62 Q8 0 -6 62 M10 -62 Q24 0 10 62" stroke={LINE} strokeWidth={16} fill="none" /><path d="M-10 -62 Q8 0 -6 62 M10 -62 Q24 0 10 62" stroke="#8A9A4A" strokeWidth={9} fill="none" /><path d="M0 -60 q-30 -36 -50 -14 M4 -60 q30 -40 52 -10" stroke="#8A9A4A" strokeWidth={9} fill="none" /></g>)}
  </g>
);

/* ---------- Thanh đồng trùm khăn phủ diện ---------- */
export type Khan = "moi" | "cu" | "tron";
export type TayK = "yen" | "ngon" | "ha" | "mot" | "giat" | "run";
const MK = { moi: ["#E8281A", "#FF6A4A", "#A81410"], cu: ["#A84C3C", "#C8705C", "#7A3228"], tron: ["#CC3A2C", "#E8685A", "#962218"] } as const;
/** chim phượng thêu chỉ vàng */
export const Phuong: React.FC<{ x: number; y: number; s?: number; lat?: boolean; c?: string }> = ({ x, y, s = 1, lat, c = "#FFD45A" }) => (
  <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"><path d="M-10 0 Q-50 -26 -36 -66 Q-28 -90 -52 -92 M-36 -66 Q-10 -60 6 -30 Q30 6 70 -4" /><path d="M-44 -92 l-22 6 M-44 -98 q4 -18 18 -22 M-36 -98 q10 -12 24 -12" /><path d="M-6 -34 Q30 -84 84 -78 Q60 -58 66 -44 Q44 -40 44 -22" fill={c} fillOpacity={0.3} /><path d="M70 -4 Q120 6 132 54 M66 0 Q104 26 96 78 M56 2 Q78 40 54 88" /><circle cx={132} cy={60} r={9} fill={c} /><circle cx={95} cy={84} r={9} fill={c} /><circle cx={52} cy={94} r={9} fill={c} /></g>
);
const Tayao: React.FC<{ d: string; c: string }> = ({ d, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={LINE} strokeWidth={90} /><path d={d} stroke={c} strokeWidth={74} /></g>;
const Nam: React.FC<{ x: number; y: number; r?: number; k?: number }> = ({ x, y, r = 0, k = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k} 1)`} strokeLinecap="round"><path d="M-30 34 L30 34 L36 74 L-36 74Z" fill={C.vang} stroke={LINE} strokeWidth={7} /><circle r={38} fill="#F2D0B0" stroke={LINE} strokeWidth={7} />{[-20, 0, 20].map((v) => <path key={v} d={`M-26 ${v * 0.8} Q0 ${v * 0.8 - 7} 16 ${v * 0.8}`} stroke={LINE} strokeWidth={5} fill="none" />)}</g>;
/** thanh đồng quỳ trùm khăn. Gốc = giữa mép dưới, cao ~760. tay: yen (đặt gối) · ngon (giơ một ngón) · ha (giơ rồi buông) · mot (một tay hất, khăn không ra) · giat (hai tay túm giật) · run (nắm vạt khăn) */
export const Trum: React.FC<{ x: number; y: number; s?: number; tay?: TayK; khan?: Khan; ao?: string }> = ({ x, y, s = 1, tay = "yen", khan = "moi", ao = C.do }) => {
  const f = useCurrentFrame(), [c1, c2, c3] = MK[khan], id = useUid();
  const nhip = f % 74, g = tay === "giat" ? interpolate(nhip, [0, 8, 20, 30, 40, 74], [0, 1, 0.8, 1, 0, 0]) : tay === "mot" ? interpolate(nhip, [0, 16, 30, 44, 74], [0, 1, 0.95, 0, 0]) : 0;
  const rung = tay === "giat" ? Math.sin(f * 2.1) * 5 * g : tay === "run" ? Math.sin(f * 1.5) * 3 : 0, tho = Math.sin(f / 13) * 4;
  const gx = 176 + g * 60, gy = -520 - g * 96; // chỗ tay túm
  const len = tay === "mot" ? g * 130 : 0;
  const ha = tay === "ha" ? interpolate(f, [40, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <g transform={`translate(${x + rung} ${y}) scale(${s})`} strokeLinejoin="round"><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor={c2} /><stop offset="0.45" stopColor={c1} /><stop offset="1" stopColor={c3} /></linearGradient></defs>
      <ellipse cy={6} rx={345} ry={40} fill="#000" opacity={0.3} />
      <path d="M-120 -340 Q-300 -130 -340 -20 Q0 42 340 -20 Q300 -130 120 -340Z" fill={ao} stroke={LINE} strokeWidth={8} /><path d="M-312 -62 Q0 -4 312 -62" stroke={C.vang} strokeWidth={15} fill="none" />{[-230, -130, 130, 230].map((k) => <path key={k} d={`M${k - 34} -96 q17 -30 34 0 q17 30 34 0`} stroke={C.vang} strokeWidth={8} fill="none" />)}<Phuong x={-30} y={-120} s={0.8} />
      {(tay === "yen" || tay === "mot" || tay === "ngon" || tay === "ha") && <g><Tayao c={ao} d="M-132 -330 Q-240 -230 -176 -130" /><Nam x={-150} y={-96} r={150} /></g>}
      {tay === "yen" && <g><Tayao c={ao} d="M132 -330 Q240 -230 176 -130" /><Nam x={150} y={-96} r={-150} k={-1} /></g>}
      {(tay === "ngon" || tay === "ha") && <g transform={`rotate(${ha * 128} 150 -310)`}><Tayao c={ao} d="M134 -330 Q262 -290 268 -430" /><path d="M264 -540 V-622" stroke={LINE} strokeWidth={34} strokeLinecap="round" /><path d="M264 -540 V-622" stroke="#F2D0B0" strokeWidth={21} strokeLinecap="round" /><Nam x={266} y={-512} /></g>}
      {/* khăn */}
      <path d={tay === "giat" ? `M-${gx} ${gy} Q-150 -760 0 ${-752 - g * 26} Q150 -760 ${gx} ${gy} Q${196 - g * 30} -400 186 -262 Q0 -214 -186 -262 Q-${196 - g * 30} -400 -${gx} ${gy}Z` : `M-152 -520 Q-160 -744 0 -756 Q160 -744 152 -520 Q200 -390 ${186 + tho + len * 0.5} ${-262 - len} Q${30 + len * 0.4} ${-216 - len * 0.35} ${-186 - tho} -262 Q-200 -390 -152 -520Z`} fill={`url(#${id})`} stroke={LINE} strokeWidth={9} />
      <path d="M-116 -570 Q-116 -694 -20 -720" stroke="#fff" strokeOpacity={khan === "cu" ? 0.18 : 0.5} strokeWidth={13} fill="none" strokeLinecap="round" />
      <g stroke={c3} strokeWidth={10} fill="none" strokeLinecap="round">{tay === "giat" ? <path d={`M-${gx - 14} ${gy + 10} Q-60 -590 -10 -470 M${gx - 14} ${gy + 10} Q60 -590 10 -470 M-${gx - 10} ${gy + 26} Q-90 -470 -70 -330 M${gx - 10} ${gy + 26} Q90 -470 70 -330 M-${gx - 20} ${gy - 6} Q-80 -660 0 -650 M${gx - 20} ${gy - 6} Q80 -660 0 -650`} /> : <path d={`M-70 -500 Q-100 -390 -94 -286 M66 -500 Q104 -390 ${100 + len * 0.3} ${-290 - len * 0.6} M-6 -470 Q-14 -370 0 -276`} />}</g>
      {khan === "moi" && <g><Phuong x={-52} y={-420} s={0.72} /><Phuong x={52} y={-420} s={0.72} lat /><circle cy={-600} r={30} fill="none" stroke="#FFD45A" strokeWidth={8} /><circle cy={-600} r={12} fill="#FFD45A" />{Array.from({ length: 22 }).map((_, i) => <path key={i} transform={`translate(${-150 + r01(i, 11) * 300} ${-690 + r01(i, 12) * 390})`} d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" fill="#FFF3B8" opacity={0.35 + 0.65 * Math.abs(Math.sin(f / 9 + i * 1.7))} />)}</g>}
      {khan === "cu" && <g transform="translate(24 -480) rotate(-6)"><rect x={-58} y={-46} width={116} height={92} fill="#7A5230" stroke={LINE} strokeWidth={6} /><path d="M-66 -40 h14 M-66 -10 h14 M-66 20 h14 M52 -40 h14 M52 -10 h14 M52 20 h14 M-40 -54 v14 M-6 -54 v14 M30 -54 v14 M-40 40 v14 M-6 40 v14 M30 40 v14" stroke="#F0E0C0" strokeWidth={5} /></g>}
      {khan !== "tron" && tay !== "giat" && <g><path d={`M${-182 - tho} -300 Q${len * 0.4} ${-250 - len * 0.35} ${182 + tho + len * 0.5} ${-300 - len}`} stroke={C.vang} strokeWidth={15} fill="none" opacity={khan === "cu" ? 0.5 : 1} />{khan === "moi" && len < 8 && Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-172 + i * 28.6 + tho * 0.5} ${-254 + Math.sin((i / 12) * Math.PI) * 22} v36`} stroke="#FFD45A" strokeWidth={7} />)}</g>}
      {tay === "giat" && <path d="M-184 -290 Q0 -242 184 -290" stroke={C.vang} strokeWidth={15} fill="none" />}
      {/* tay trên khăn */}
      {tay === "giat" && [-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><Tayao c={ao} d={`M136 -326 Q330 -380 ${gx + 24} ${gy + 66}`} /><Nam x={gx + 4} y={gy + 6} r={-24} k={-1} /></g>)}
      {tay === "mot" && <g><Tayao c={ao} d={`M136 -326 Q312 -250 ${206 + len * 0.5} ${-226 - len}`} /><Nam x={190 + len * 0.5} y={-272 - len} r={-20} k={-1} /></g>}
      {tay === "run" && [-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><Tayao c={ao} d="M136 -326 Q270 -190 96 -236" /><Nam x={56} y={-282} r={-50} k={-1} /></g>)}
    </g>
  );
};

/* ---------- Mưa, cây, xe, mặt người lớn ---------- */
export const Mua: React.FC<{ n?: number; o?: number; x0?: number; x1?: number; y0?: number; y1?: number; xien?: number; seed?: number }> = ({ n = 60, o = 0.5, x0 = -60, x1 = W + 100, y0 = -40, y1 = H, xien = -0.16, seed = 0 }) => {
  const f = useCurrentFrame();
  return <g stroke="#CFE2F6" strokeLinecap="round" opacity={o}>{Array.from({ length: n }).map((_, i) => { const v = 34 + r01(i, 21 + seed) * 26, L = y1 - y0, l = 50 + r01(i, 22) * 70, y = y0 + ((r01(i, 23 + seed) * L + f * v) % L), x = x0 + r01(i, 24 + seed) * (x1 - x0) + (y - y0) * xien; return <path key={i} d={`M${x} ${y} l${l * xien} ${Math.min(l, y1 - y)}`} strokeWidth={2.4 + r01(i, 25) * 2.6} />; })}</g>;
};
/** giọt bắn trên nền gạch */
export const Ban: React.FC<{ x0: number; x1: number; y0: number; y1: number; n?: number }> = ({ x0, x1, y0, y1, n = 16 }) => { const f = useCurrentFrame(); return <g fill="none" stroke="#DCEBFA" strokeWidth={4}>{Array.from({ length: n }).map((_, i) => { const u = ((f + r01(i, 31) * 30) % 22) / 22, x = x0 + r01(i, 32) * (x1 - x0), y = y0 + r01(i, 33) * (y1 - y0); return <g key={i} opacity={1 - u}><ellipse cx={x} cy={y} rx={6 + u * 32} ry={3 + u * 10} /><path d={`M${x - 8} ${y - 6 - u * 16} l-6 -9 M${x + 8} ${y - 6 - u * 16} l6 -9`} /></g>; })}</g>; };
export const Chuoi: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => { const f = useCurrentFrame(), a = toi ? "#1F4A44" : "#5EA04E", b = toi ? "#16383A" : "#448238"; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-26 0 Q-14 -200 -20 -400 H20 Q18 -200 30 0Z" fill={toi ? "#3A4A3E" : "#A8B860"} stroke={LINE} strokeWidth={7} />{[[-64, 300, a], [-28, 340, b], [8, 360, a], [42, 330, b], [74, 290, a]].map(([r, l, c], i) => <g key={i} transform={`translate(0 -396) rotate(${(r as number) + Math.sin(f / 22 + i) * 3})`}><path d={`M0 0 Q-62 -${(l as number) * 0.5} 0 -${l} Q62 -${(l as number) * 0.5} 0 0Z`} fill={c as string} stroke={LINE} strokeWidth={6} /><path d={`M0 0 V-${(l as number) - 20}`} stroke={toi ? "#4E7A6A" : "#C8E09A"} strokeWidth={6} /></g>)}</g>; };
/** ô tô con đỗ, nhìn ngang. Gốc = giữa mặt đường */
export const Oto: React.FC<{ x: number; y: number; s?: number; c?: string; lat?: boolean; den?: boolean }> = ({ x, y, s = 1, c = "#26303E", lat, den }) => (
  <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round"><ellipse cy={4} rx={250} ry={18} fill="#000" opacity={0.35} />{den && <path d="M236 -96 L620 -150 V30 L236 -70Z" fill="#FFF2B0" opacity={0.3} />}<path d="M-240 -40 V-96 Q-236 -120 -190 -126 L-130 -190 Q-118 -204 -90 -204 H60 Q88 -204 104 -186 L150 -130 L216 -118 Q244 -108 244 -76 V-40Z" fill={c} stroke={LINE} strokeWidth={8} /><path d="M-158 -128 L-114 -178 H-22 V-128Z M-6 -128 V-178 H58 Q72 -178 84 -164 L114 -128Z" fill="#BFD8E8" stroke={LINE} strokeWidth={6} /><path d="M-14 -122 V-44 M-70 -100 h26 M26 -100 h26" stroke={LINE} strokeWidth={6} />{[-140, 146].map((k) => <g key={k}><circle cx={k} cy={-36} r={42} fill="#1E1C24" stroke={LINE} strokeWidth={7} /><circle cx={k} cy={-36} r={20} fill="#C8CCD2" stroke={LINE} strokeWidth={5} /></g>)}<path d="M214 -108 h26 v24 h-22Z" fill="#FFF2B0" stroke={LINE} strokeWidth={5} /><path d="M-240 -100 h18 v26 h-18Z" fill="#E8452E" stroke={LINE} strokeWidth={5} /></g>
);
/** ô (dù): gốc = tay cầm; tán ở trên cao 300 */
export const O: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string; r?: number }> = ({ x, y, s = 1, c = "#3E6EA8", c2 = "#5E8EC8", r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 20 V-330" stroke={LINE} strokeWidth={15} strokeLinecap="round" /><path d="M0 20 V-330" stroke="#C8CCD2" strokeWidth={6} /><path d="M-250 -250 Q-220 -440 0 -452 Q220 -440 250 -250 Q208 -284 166 -250 Q124 -284 83 -250 Q42 -284 0 -250 Q-42 -284 -83 -250 Q-124 -284 -166 -250 Q-208 -284 -250 -250Z" fill={c} stroke={LINE} strokeWidth={8} /><path d="M-83 -250 Q-70 -400 0 -452 Q70 -400 83 -250 Q42 -284 0 -250 Q-42 -284 -83 -250Z" fill={c2} stroke={LINE} strokeWidth={6} /><path d="M0 -452 v-24" stroke={LINE} strokeWidth={10} strokeLinecap="round" /></g>
);
/** thẻ giá cắm ở hàng chiếu */
export const The: React.FC<{ x: number; y: number; s?: number; t: string; c?: string; w?: number; o?: number }> = ({ x, y, s = 1, t, c = C.do, w = 260, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-w / 2} y={-44} width={w} height={84} rx={14} fill={c} stroke="#FFF6DC" strokeWidth={7} /><text y={17} textAnchor="middle" fontFamily="Be Vietnam Pro, sans-serif" fontWeight={900} fontSize={50} fill="#FFF6DC">{t}</text></g>
);
export const Phu: React.FC<{ c?: string; o: number }> = ({ c = "#0A0E24", o }) => <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={c} opacity={o} />;
void Quang;
