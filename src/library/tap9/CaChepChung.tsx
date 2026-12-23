import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Con cá chép thả ba lần" (22/12/2026): đồ dùng chung của các file CaChep*.tsx.
 * CON CHÉP: vàng đồng, vây đỏ, VÂY BÊN TRÁI CỤT NỬA. Nhìn ngang luôn quay đầu sang TRÁI (mới thấy sườn trái) → <Chep>, không lật gương.
 * Nhìn từ trên: đầu lên, vây cụt ở bên trái → <ChepTren cut>, chỉ xoay, không lật gương.
 * CHẬU NHÔM <Chau>, GÓI LÁ CHUỐI <Goi>, NẮM CƠM <Com>, THUYỀN NAN <Thuyen>, NƯỚC SÔNG <Nuoc>. */
export { Bui, Chu, clamp, FONT, Khoi, P, Quang, R, r01, useHas, useHien } from "./ToSoChung";
export { Tay } from "./DongXuChung";
export { H, LN, W };
export const useUid = () => `caChep-${uidGoc()}-`;
export const DA_TUAN = "#C98A62", AO_TUAN = "#C4573E", DA_NHAM = "#D2A07A", AO_NHAM = "#4E8A80", DA_CANH = "#EBC6A2", AO_CANH = "#2C3C66", TRANG = "#F4F6FA";

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-ca-chep-tha-ba-lan.py) ---------- */
const D = "#1D1820";
const TUAN: CharacterLook = { hair: "messy", hairColor: D, skin: DA_TUAN, shirt: AO_TUAN, pants: "#3A4252", build: "thin", stubble: "#2E2024", gaunt: true, feet: "bare" };
const NHAM: CharacterLook = { hair: "bun", hairColor: "#6E666A", skin: DA_NHAM, shirt: AO_NHAM, pants: "#2F2A33", wrinkles: true, collar: "canh" };
const CANH_: CharacterLook = { hair: "short", hairColor: D, skin: DA_CANH, shirt: AO_CANH, robe: AO_CANH, pants: "#F0ECE0", headwear: "khanDong", hatColor: "#1C2744", tap: "caChepRia" };
export const CANHT: CharacterLook = { ...CANH_, shirt: TRANG, robe: TRANG, pants: TRANG, belt: "#B8CCE0", hatColor: "#FFFFFF", hauDong: true, thread: "#9DB4CC" };
export const CC: Record<string, CharacterLook> = {
  tuan: TUAN, tuanUot: { ...TUAN, wet: true, tap: "caChepUot" }, tuanSach: { ...TUAN, hair: "short", stubble: undefined, gaunt: false, shirt: "#5E86A8" },
  nham: NHAM, nhamXua: { ...NHAM, tap: "caChepHoaTai" }, canh: CANH_, canhT: CANHT,
  bo: { hair: "short", hairColor: "#B8B2AC", skin: "#B98058", shirt: "#8A8468", pants: "#3A3438", wrinkles: true, build: "thin" }, chuNo: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#2E2A38", pants: "#2E2A38", build: "stout" },
  k1: { hair: "bun", hairColor: D, shirt: "#B0486E", pants: "#2F2A33", skin: "#E8C09C" }, k2: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#6E8A5A", pants: "#3B3540", wrinkles: true }, k3: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#7A5478", pants: "#2F2A33", wrinkles: true, headwear: "khanVan", hatColor: "#3A2E44" },
  k4: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#D08A3A", pants: "#3B3540" }, k5: { hair: "long", hairColor: D, shirt: "#D8C04A", pants: "#3B3540", skin: "#EFCBAC" }, k6: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#4A6EA8", pants: "#3B3540" }, k7: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#8A5A44", pants: "#3A3438" }, k8: { hair: "short", hairColor: "#BDB8B0", skin: "#C48E64", shirt: "#A8A498", pants: "#3A3438", wrinkles: true },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#6E9AC0", robe: "#6E9AC0", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#34587A" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#3A5A7A", robe: "#3A5A7A", pants: "#E8E4DA", headwear: "khanDong", hatColor: "#24404E" },
  cv: { hair: "short", hairColor: "#D8D4CC", skin: "#D6A880", shirt: "#3A2A3A", robe: "#3A2A3A", pants: "#E9E4D8", headwear: "khanDong", prop: "dan", wrinkles: true }, cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#34404A", robe: "#34404A", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
  xa1: { hair: "short", hairColor: D, skin: "#D6A680", shirt: "#EEF2F6", pants: "#2A3448", collar: "soMi", glasses: true }, xa2: { hair: "short", hairColor: D, skin: "#DBAE86", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" },
  hang: { hair: "bun", hairColor: "#3A3034", skin: "#C48E64", shirt: "#E07A5A", pants: "#2E3A4A", headwear: "nonLa" }, lai: { hair: "short", hairColor: D, skin: "#B98058", shirt: "#7E8A94", pants: "#3A4238", headwear: "muCoi" }, muaXe: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#6E8A5A", pants: "#3B3540", wrinkles: true },
  tho1: { hair: "short", hairColor: D, skin: "#A8704A", shirt: "#6A8A5A", pants: "#3A3A40", headwear: "muBaoHo" },
};
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; o?: Partial<CharacterLook>; talk?: boolean }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, o, talk }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...CC[who], ...o }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>
);

/* ---------- Cá ---------- */
const VAY = "#E0502C", CA1 = "#E9A53A", CA2 = "#A8661C", CA3 = "#FBE3A0";
/** cá nhìn ngang, đầu quay TRÁI, dài ~640, gốc = giữa thân. cut = vây trái cụt; mau: [thân, lưng, bụng]; rach = rách đuôi; chot = mắt mù; giay = quẫy */
export const Chep: React.FC<{ x: number; y: number; s?: number; r?: number; cut?: boolean; mau?: [string, string, string]; rach?: boolean; chot?: boolean; giay?: number }> = ({ x, y, s = 1, r = 0, cut, mau = [CA1, CA2, CA3], rach, chot, giay = 0 }) => {
  const f = useCurrentFrame(), id = useUid(), q = giay ? Math.sin(f / 2.2) * 16 * giay : Math.sin(f / 16) * 3, tho = Math.sin(f / 11) * 3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + (giay ? Math.sin(f / 2.6) * 5 * giay : 0)}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={mau[1]} /><stop offset="38%" stopColor={mau[0]} /><stop offset="100%" stopColor={mau[2]} /></linearGradient><clipPath id={`${id}c`}><path d="M-150 -118 Q40 -140 210 -36 L214 36 Q70 118 -120 108 Q-190 0 -150 -118Z" /></clipPath></defs>
      {/* đuôi */}
      <g transform={`translate(200 0) rotate(${q * 0.8}) translate(-200 0)`}>
        {rach ? <path d="M196 -34 Q270 -110 336 -132 L318 -82 L286 -74 L306 -46 L274 -22 L300 6 L262 22 L300 60 L322 116 Q260 104 200 34Z" fill={VAY} stroke={LN} strokeWidth={9} /> : <path d="M196 -34 Q270 -112 344 -138 Q296 -44 298 0 Q300 56 346 132 Q262 108 200 34Z" fill={VAY} stroke={LN} strokeWidth={9} />}
        <path d="M222 -30 Q270 -70 306 -98 M226 -6 H282 M222 26 Q262 62 304 92" stroke="#8E2A18" strokeWidth={5} fill="none" />
      </g>
      {/* vây lưng, vây bụng */}
      <path d="M-110 -112 Q-84 -190 -44 -186 Q40 -150 130 -80Z" fill={VAY} stroke={LN} strokeWidth={9} /><path d="M-76 -124 L-56 -172 M-34 -122 L-10 -164 M10 -112 L36 -146 M54 -98 L76 -122" stroke="#8E2A18" strokeWidth={5} />
      <path d="M40 92 Q56 150 100 156 Q112 108 96 74Z M136 62 Q160 108 196 108 Q196 66 176 42Z" fill={VAY} stroke={LN} strokeWidth={8} />
      <path d="M-312 18 Q-268 -72 -150 -118 Q40 -140 210 -36 L214 36 Q70 118 -120 108 Q-262 90 -312 18Z" fill={`url(#${id})`} stroke={LN} strokeWidth={10} />
      <g clipPath={`url(#${id}c)`} fill="none" stroke={mau[1]} strokeWidth={5} opacity={0.75}>{Array.from({ length: 9 }).map((_, i) => Array.from({ length: 6 }).map((_, k) => <path key={`${i}-${k}`} d={`M${-150 + i * 44 + (k % 2) * 22} ${-112 + k * 40} q30 20 0 40`} />))}</g>
      <path d="M-120 -78 Q30 -104 150 -44" stroke="#FFF3C8" strokeWidth={10} fill="none" opacity={0.6} />
      {/* mang, mắt, miệng, râu */}
      <path d={`M-150 -100 Q${-104 + tho} 0 -146 98`} stroke={LN} strokeWidth={8} fill="none" /><path d={`M-166 -78 Q${-130 + tho} 0 -164 76`} stroke={mau[1]} strokeWidth={6} fill="none" />
      {chot ? <g><circle cx={-222} cy={-18} r={25} fill="#C8CCD0" stroke={LN} strokeWidth={8} /><path d="M-242 -20 q20 14 40 0 M-236 -36 l28 36" stroke="#7E868E" strokeWidth={6} fill="none" /></g> : <g><circle cx={-222} cy={-18} r={25} fill="#FFF6DC" stroke={LN} strokeWidth={8} /><circle cx={-224} cy={-20} r={13} fill={LN} /><circle cx={-229} cy={-26} r={5} fill="#fff" /></g>}
      <path d={`M-312 18 Q-286 ${30 + tho} -262 24`} stroke={LN} strokeWidth={8} fill="none" /><path d={`M-288 34 q-22 20 -16 ${46 + tho} M-262 44 q-12 18 -4 38`} stroke={LN} strokeWidth={7} fill="none" />
      {/* vây bên TRÁI */}
      {cut ? <g><path d="M-122 26 Q-92 40 -74 54 L-88 64 L-70 76 L-92 82 L-84 98 Q-118 84 -132 58Z" fill={VAY} stroke={LN} strokeWidth={9} /><path d="M-116 44 L-90 58 M-118 58 L-98 76" stroke="#8E2A18" strokeWidth={5} /></g>
        : <g transform={`rotate(${tho} -120 40)`}><path d="M-122 26 Q-40 50 6 118 Q-70 132 -134 60Z" fill={VAY} stroke={LN} strokeWidth={9} /><path d="M-108 48 L-20 108 M-112 60 L-56 110" stroke="#8E2A18" strokeWidth={5} /></g>}
    </g>
  );
};
export const BAC: [string, string, string] = ["#A8B4BC", "#5E6E7A", "#EEF2F2"], XAM: [string, string, string] = ["#8E9A72", "#4E5E40", "#E4E6C8"], TRANGCA: [string, string, string] = ["#E6EAEC", "#9AA8B2", "#FFFFFF"];
/** cá nhìn từ TRÊN, đầu lên, dài ~420, gốc = giữa thân. Vây trái (bên trái hình) cụt khi cut */
export const ChepTren: React.FC<{ x: number; y: number; s?: number; r?: number; cut?: boolean; mau?: [string, string, string]; seed?: number; nhanh?: number }> = ({ x, y, s = 1, r = 0, cut, mau = [CA1, CA2, CA3], seed = 0, nhanh = 1 }) => {
  const f = useCurrentFrame(), q = Math.sin(f / (8 / nhanh) + seed) * 24;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M0 120 Q${q * 0.6} 170 ${q - 34} 236 Q${q} 214 ${q + 34} 238 Q${q * 0.8 + 12} 170 0 120Z`} fill={VAY} stroke={LN} strokeWidth={8} />
      <path d="M54 -96 Q132 -74 142 -8 Q92 -18 52 -42Z" fill={VAY} stroke={LN} strokeWidth={8} /><path d="M70 -78 L122 -24 M66 -60 L96 -32" stroke="#8E2A18" strokeWidth={4} />
      {cut ? <path d="M-54 -96 Q-82 -88 -92 -74 L-78 -66 L-92 -54 L-74 -50 L-80 -36 Q-64 -36 -52 -42Z" fill={VAY} stroke={LN} strokeWidth={8} /> : <g><path d="M-54 -96 Q-132 -74 -142 -8 Q-92 -18 -52 -42Z" fill={VAY} stroke={LN} strokeWidth={8} /><path d="M-70 -78 L-122 -24" stroke="#8E2A18" strokeWidth={4} /></g>}
      <path d={`M0 -214 Q52 -196 60 -96 Q62 40 ${20 + q * 0.3} 134 Q${q * 0.4} 152 ${-20 + q * 0.3} 134 Q-62 40 -60 -96 Q-52 -196 0 -214Z`} fill={mau[0]} stroke={LN} strokeWidth={9} /><path d={`M0 -130 Q26 -60 22 30 Q${10 + q * 0.2} 100 ${q * 0.3} 130 Q${-10 + q * 0.2} 100 -22 30 Q-26 -60 0 -130Z`} fill={mau[1]} opacity={0.8} />
      {[-60, -24, 12, 48].map((v) => <path key={v} d={`M-50 ${v} q14 18 26 0 M24 ${v} q14 18 26 0`} stroke={mau[1]} strokeWidth={5} fill="none" />)}
      <path d="M-52 -118 Q0 -92 52 -118" stroke={LN} strokeWidth={6} fill="none" />{[-1, 1].map((k) => <g key={k}><circle cx={k * 40} cy={-160} r={12} fill="#FFF6DC" stroke={LN} strokeWidth={5} /><circle cx={k * 42} cy={-161} r={5} fill={LN} /></g>)}<path d="M-12 -210 q-20 -14 -24 -30 M12 -210 q20 -14 24 -30" stroke={LN} strokeWidth={5} fill="none" />
    </g>
  );
};

/* ---------- Chậu nhôm ---------- */
export type CaTrong = [number, number, number, number, ("cut" | "bac" | "xam" | "trang")?];
/** CHẬU NHÔM nhìn chếch. Gốc = giữa đáy; miệng rx 240, tâm miệng y = -150. ca: [x, y, xoay, cỡ, loại] trong lòng chậu (x −180..180, y −180..180 trước khi dẹt) */
export const Chau: React.FC<{ x: number; y: number; s?: number; ca?: CaTrong[]; nuoc?: boolean; net?: number; tho?: boolean }> = ({ x, y, s = 1, ca = [], nuoc = true, net = 1 }) => {
  const id = useUid(), f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0%" stopColor="#7E8A94" /><stop offset="25%" stopColor="#E6ECF0" /><stop offset="55%" stopColor="#A9B5BE" /><stop offset="100%" stopColor="#68747E" /></linearGradient><clipPath id={`${id}c`}><ellipse cy={-142} rx={212} ry={88} /></clipPath></defs>
      <ellipse cy={4} rx={190} ry={24} fill="#000" opacity={0.28} /><path d="M-240 -150 L-176 -10 Q0 36 176 -10 L240 -150Z" fill={`url(#${id})`} stroke={LN} strokeWidth={9 * net} /><path d="M-206 -70 Q0 -8 206 -70" stroke="#6E7A84" strokeWidth={6} fill="none" /><path d="M-196 -116 L-150 -24" stroke="#fff" strokeWidth={12} opacity={0.6} strokeLinecap="round" />
      <ellipse cy={-150} rx={246} ry={108} fill="#D5DDE3" stroke={LN} strokeWidth={9 * net} /><ellipse cy={-144} rx={214} ry={90} fill={nuoc ? "#4E9AB8" : "#8E9AA4"} stroke={LN} strokeWidth={6 * net} />
      <g clipPath={`url(#${id}c)`}>{nuoc && <ellipse cx={-40} cy={-120} rx={170} ry={60} fill="#7CC4D8" opacity={0.55} />}<g transform="translate(0 -142) scale(1 .46)">{ca.map(([a, b, r, k, l], i) => <ChepTren key={i} x={a} y={b} r={r + Math.sin(f / 23 + i * 2) * 5} s={k} cut={l === "cut"} mau={l === "bac" ? BAC : l === "xam" ? XAM : l === "trang" ? TRANGCA : undefined} seed={i * 2} />)}</g>
        {nuoc && [0, 1].map((i) => { const u = ((f + i * 35) % 70) / 70; return <ellipse key={i} cx={60 - i * 120} cy={-150 + i * 26} rx={20 + u * 90} ry={(20 + u * 90) * 0.4} fill="none" stroke="#E8FAFF" strokeWidth={5} opacity={(1 - u) * 0.8} />; })}</g>
    </g>
  );
};
export const CA_CUT: CaTrong[] = [[-70, 120, 60, 0.42, "bac"], [110, -110, -110, 0.4, "xam"], [6, 0, 74, 0.86, "cut"]];
export const CA_THUONG: CaTrong[] = [[-90, -60, 70, 0.52, "bac"], [80, 60, -80, 0.55, "xam"], [30, -120, 110, 0.45], [-40, 110, 20, 0.42, "trang"]];

/* ---------- Gói lá chuối, nắm cơm ---------- */
/** GÓI LÁ CHUỐI còn buộc lạt. Gốc = giữa, rộng ~280 */
export const Goi: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-140 -40 Q-150 0 -136 44 Q0 100 138 44 Q152 0 140 -42 Q0 -98 -140 -40Z" fill="#3F8E3E" stroke={LN} strokeWidth={9} /><path d="M-140 -40 Q-60 20 0 -10 Q70 24 140 -42 Q0 -98 -140 -40Z" fill="#5CB04E" stroke={LN} strokeWidth={7} />{[-100, -60, -20, 24, 66, 104].map((k) => <path key={k} d={`M${k} ${26 - Math.abs(k) * 0.05} l${k * 0.05} 40`} stroke="#2A6A2C" strokeWidth={5} />)}<path d="M-10 -84 Q-26 0 -8 74 M-150 6 Q0 34 150 4" stroke={LN} strokeWidth={17} fill="none" /><path d="M-10 -84 Q-26 0 -8 74 M-150 6 Q0 34 150 4" stroke="#E8D48A" strokeWidth={9} fill="none" /><path d="M-14 16 q-40 -40 -60 -20 q0 26 58 22 q50 -40 64 -14 q-4 24 -62 12" fill="none" stroke="#E8D48A" strokeWidth={9} /></g>
);
const Hat: React.FC<{ n: number; rx: number; ry: number; c: string; q?: number; k?: number }> = ({ n, rx, ry, c, q = 6, k = 1 }) => <g fill={c}>{Array.from({ length: n }).map((_, i) => { const a = r01(i, k) * 6.28, b = Math.sqrt(r01(i, k + 4)); return <ellipse key={i} cx={Math.cos(a) * b * rx} cy={Math.sin(a) * b * ry} rx={q} ry={q * 0.5} transform={`rotate(${r01(i, k + 7) * 180} ${Math.cos(a) * b * rx} ${Math.sin(a) * b * ry})`} />; })}</g>;
/** NẮM CƠM trên lá chuối mở. Gốc = giữa nắm, lá rộng ~760. mo 0–1 = lá xòe; ca = có miếng cá kho gỡ xương; can = đã cắn; am = hơi ấm bốc lên */
export const Com: React.FC<{ x: number; y: number; s?: number; mo?: number; ca?: boolean; can?: boolean; am?: boolean; la?: boolean }> = ({ x, y, s = 1, mo = 1, ca, can, am, la = true }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {la && <g transform={`scale(${0.5 + 0.5 * mo} ${0.55 + 0.45 * mo})`}><path d="M-390 40 Q-330 -170 -150 -200 L-116 -168 L-60 -218 Q80 -250 190 -196 L214 -156 L262 -176 Q380 -90 396 50 Q300 190 120 214 L90 180 L40 226 Q-280 210 -390 40Z" fill="#4C9C44" stroke={LN} strokeWidth={10} /><path d="M-384 40 Q0 -30 390 46" stroke="#A8D878" strokeWidth={13} fill="none" />{[-300, -220, -140, -60, 40, 130, 220, 300].map((k) => <path key={k} d={`M${k} ${14 - Math.abs(k) * 0.02} l${k * 0.12 - 10} ${-130 + Math.abs(k) * 0.16} M${k} 24 l${k * 0.12 + 10} ${132 - Math.abs(k) * 0.16}`} stroke="#357A34" strokeWidth={6} />)}</g>}
      <g opacity={mo > 0.35 ? 1 : 0}><ellipse cy={100} rx={214} ry={34} fill="#000" opacity={0.22} />
        <path d={can ? "M-206 20 Q-214 -110 -60 -132 Q20 -140 70 -122 Q58 -90 86 -74 Q74 -40 112 -30 Q110 8 150 10 Q160 40 200 46 Q180 118 0 120 Q-190 116 -206 20Z" : "M-206 20 Q-214 -110 -40 -132 Q190 -146 208 10 Q206 116 0 120 Q-190 116 -206 20Z"} fill="#FBF8EC" stroke={LN} strokeWidth={10} />
        <Hat n={can ? 34 : 60} rx={can ? 100 : 180} ry={98} c="#E2DCC4" q={11} /><g transform={can ? "translate(-60 0)" : undefined}><Hat n={34} rx={can ? 120 : 176} ry={98} c="#4A2E1E" q={7} k={9} /></g>
        {can && <g><path d="M70 -122 Q58 -90 86 -74 Q74 -40 112 -30 Q110 8 150 10 Q160 40 200 46" stroke="#C8A468" strokeWidth={16} fill="none" /><Hat n={0} rx={1} ry={1} c="#000" /></g>}
        {ca && <g transform="translate(30 -34) rotate(-6)"><path d="M-120 6 Q-110 -62 -20 -66 Q84 -70 128 -18 Q134 40 40 56 Q-90 62 -120 6Z" fill="#B0622A" stroke={LN} strokeWidth={9} /><path d="M-92 -8 Q-20 -44 92 -26 M-88 18 Q0 -6 104 8 M-50 42 Q20 24 76 32" stroke="#E8A868" strokeWidth={8} fill="none" /><path d="M-60 -34 Q-10 -52 40 -48" stroke="#FBD8A8" strokeWidth={7} fill="none" /></g>}
        {am && [-70, 10, 90].map((a, i) => <path key={a} d={`M${a} -150 q${Math.sin(f / 14 + i) * 26} -50 0 -100 t0 -100`} stroke="#fff" strokeWidth={12} fill="none" opacity={0.4 + 0.15 * Math.sin(f / 10 + i)} />)}</g>
    </g>
  );
};

/* ---------- Thuyền nan ---------- */
/** THUYỀN NAN nhìn ngang. Gốc = giữa mớn nước, dài ~900. children = người, đồ trong lòng thuyền (chân đặt ở y ≈ 40, mạn thuyền che từ y ≈ -70 xuống) */
export const Thuyen: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode; lac?: number; bong?: boolean; r?: number }> = ({ x, y, s = 1, children, lac = 1, bong = true, r = 0 }) => {
  const f = useCurrentFrame(), a = (Math.sin(f / 24) * 1.3) * lac, b = Math.sin(f / 19) * 5 * lac;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s}) rotate(${a + r})`} strokeLinejoin="round">
      {bong && <ellipse cy={74} rx={440} ry={34} fill="#000" opacity={0.35} />}
      <path d="M-470 -140 Q0 -20 470 -140 L430 -96 Q0 -132 -430 -96Z" fill="#4A2E1C" stroke={LN} strokeWidth={9} />{[-250, 0, 250].map((k) => <path key={k} d={`M${k - 40} -92 L${k - 30} -70 H${k + 40} L${k + 34} -96Z`} fill="#7A5230" stroke={LN} strokeWidth={5} />)}
      {children}
      <path d="M-476 -146 Q-430 40 -260 78 H260 Q430 40 476 -146 Q0 -2 -476 -146Z" fill="#A8743E" stroke={LN} strokeWidth={10} /><g stroke="#6E4622" strokeWidth={6} opacity={0.75}>{Array.from({ length: 17 }).map((_, i) => { const k = -384 + i * 48, y0 = -56 + 0.0004 * k * k * -1 + 4; return <path key={i} d={`M${k} ${y0 - Math.abs(k) * 0.1 + 14} L${k * 0.86 + 26} ${64 - Math.abs(k) * 0.16} M${k + 30} ${y0 - Math.abs(k) * 0.1 + 14} L${k * 0.86 - 6} ${64 - Math.abs(k) * 0.16}`} />; })}</g>
      <path d="M-476 -146 Q0 -2 476 -146 L470 -118 Q0 30 -470 -118Z" fill="#D8A45C" stroke={LN} strokeWidth={8} />
    </g>
  );
};
/** lưới đánh cá: mảng mắt lưới trong khung w × h, có chì, phao. Gốc = góc trên trái */
export const MatLuoi: React.FC<{ x: number; y: number; w: number; h: number; o?: number; c?: string; k?: number }> = ({ x, y, w, h, o = 0.8, c = "#CFE0D8", k = 46 }) => { const id = useUid(); return <g opacity={o}><defs><pattern id={id} width={k} height={k} patternUnits="userSpaceOnUse"><path d={`M0 0 L${k} ${k} M${k} 0 L0 ${k}`} stroke={c} strokeWidth={4} /></pattern></defs><rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} /></g>; };

/* ---------- Trời, bờ, nước ---------- */
export type Gio = "ngay" | "chieu" | "ram" | "dem" | "suong" | "rang";
export const MAU: Record<Gio, { troi: [string, string, string]; bo: [string, string]; nuoc: [string, string, string]; song: string; co: string[]; dat: [string, string] }> = {
  ngay: { troi: ["#5FB0DC", "#B8E0EA", "#F4F2D8"], bo: ["#7FB45E", "#5E9446"], nuoc: ["#8CC8CC", "#5CA6B0", "#3A8492"], song: "#E8FAF6", co: ["#8FB83E", "#6E982E", "#B8CC52"], dat: ["#D8B070", "#A87E46"] },
  chieu: { troi: ["#4E4A86", "#E07A5E", "#FBC878"], bo: ["#6E4E5A", "#523A4A"], nuoc: ["#F2A868", "#B86A66", "#5A4470"], song: "#FFE6B0", co: ["#9A8A34", "#7A6A2A", "#C8A448"], dat: ["#C08A58", "#8A5A40"] },
  ram: { troi: ["#0E1A44", "#24407A", "#5A7EAE"], bo: ["#142444", "#0E1A34"], nuoc: ["#4E78A8", "#24477A", "#122650"], song: "#DCEBFF", co: ["#2C4A5A", "#203846", "#3E6272"], dat: ["#4A5270", "#2E3450"] },
  dem: { troi: ["#080C20", "#14203E", "#2A3A5C"], bo: ["#0E1730", "#0A1024"], nuoc: ["#2C4468", "#182C50", "#0C1730"], song: "#A8C4E8", co: ["#22343E", "#1A2830", "#30464E"], dat: ["#3A3E54", "#232638"] },
  suong: { troi: ["#1A2638", "#3A5060", "#7A949A"], bo: ["#2C3E48", "#20303A"], nuoc: ["#7A969C", "#486872", "#24404C"], song: "#E0F0F0", co: ["#3E5A54", "#2E4642", "#567068"], dat: ["#5A6468", "#3A444A"] },
  rang: { troi: ["#5A78B0", "#F0A898", "#FFE4B4"], bo: ["#6E8478", "#546A62"], nuoc: ["#FAD0B0", "#A8B0BC", "#5A86A0"], song: "#FFF6E0", co: ["#8AA05A", "#6E8648", "#B4B870"], dat: ["#CFA880", "#9A7860"] },
};
export const Troi: React.FC<{ g: Gio; y: number; trang?: [number, number, number] }> = ({ g, y, trang }) => {
  const id = useUid(), f = useCurrentFrame(), c = MAU[g].troi, dem = g === "ram" || g === "dem";
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${i * 50}%`} stopColor={k} />)}</linearGradient></defs><rect x={-120} y={-120} width={W + 240} height={y + 160} fill={`url(#${id})`} />
      {dem && Array.from({ length: 44 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * y * 0.8} r={2 + r01(i, 3) * 3} fill="#EAF2FF" opacity={0.35 + 0.4 * Math.sin(f / 14 + i)} />)}
      {trang && <g><Quang x={trang[0]} y={trang[1]} r={trang[2] * 5} k={0.9} c="#A8C8FF" /><circle cx={trang[0]} cy={trang[1]} r={trang[2]} fill="#FFF6D8" /><g fill="#E8DAB0" opacity={0.8}><circle cx={trang[0] - trang[2] * 0.3} cy={trang[1] - trang[2] * 0.2} r={trang[2] * 0.2} /><circle cx={trang[0] + trang[2] * 0.3} cy={trang[1] + trang[2] * 0.25} r={trang[2] * 0.26} /><circle cx={trang[0] + trang[2] * 0.1} cy={trang[1] - trang[2] * 0.5} r={trang[2] * 0.12} /></g></g>}
      {(g === "chieu" || g === "rang") && <g><Quang x={g === "chieu" ? 260 : 800} y={y - 90} r={480} k={1.2} c="#FFB060" /><circle cx={g === "chieu" ? 260 : 800} cy={y - 80} r={80} fill="#FFE8B0" /></g>}
      <g fill={dem ? "#34507E" : g === "suong" ? "#8AA2A8" : g === "chieu" ? "#F2A088" : g === "rang" ? "#FFD8C8" : "#FFFFFF"} opacity={dem ? 0.55 : 0.8}>{[[160, 0.2, 1], [720, 0.36, 0.8], [980, 0.12, 0.6]].map(([x, t, s], i) => <path key={i} transform={`translate(${((x + f * 0.5) % 1400) - 160} ${y * t + 60}) scale(${s})`} d="M-120 30 Q-150 -20 -90 -26 Q-70 -80 0 -62 Q50 -96 90 -40 Q150 -40 130 20 Q120 36 90 34 H-90 Q-112 38 -120 30Z" />)}</g>
    </g>
  );
};
/** rặng tre bên bờ */
export const Tre: React.FC<{ g: Gio; y: number; x0?: number; x1?: number; h?: number; im?: boolean }> = ({ g, y, x0 = -60, x1 = 1140, h = 150, im }) => { const f = useCurrentFrame(), c = MAU[g].bo, n = Math.round((x1 - x0) / 54); return <g>{Array.from({ length: n }).map((_, i) => { const x = x0 + i * 54, k = h * (0.7 + r01(i, 3) * 0.6), l = im ? 0 : Math.sin(f / 30 + i) * 6; return <g key={i}><path d={`M${x} ${y} Q${x + 6} ${y - k * 0.7} ${x + 40 + l} ${y - k * 1.25}`} stroke={c[1]} strokeWidth={8} fill="none" /><ellipse cx={x + 20 + l} cy={y - k * 0.7} rx={44} ry={k * 0.5} fill={c[i % 2]} /></g>; })}<rect x={x0} y={y - 40} width={x1 - x0} height={48} fill={c[1]} /></g>; };
/** mặt nước từ y xuống y1; trang = cột sáng phản chiếu tại x; im = phẳng lặng, không gợn */
export const Nuoc: React.FC<{ g: Gio; y: number; y1?: number; trang?: number; im?: boolean; n?: number }> = ({ g, y, y1 = H + 20, trang, im, n = 30 }) => {
  const id = useUid(), f = useCurrentFrame(), c = MAU[g], h = y1 - y;
  return (
    <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.nuoc.map((k, i) => <stop key={i} offset={`${[0, 40, 100][i]}%`} stopColor={k} />)}</linearGradient></defs><rect x={-120} y={y} width={W + 240} height={h} fill={`url(#${id})`} />
      {!im && Array.from({ length: n }).map((_, i) => { const t = r01(i, 2) ** 1.5, x = ((r01(i, 5) * 1400 + f * (0.5 + t * 1.2)) % 1400) - 160, w = 40 + t * 150; return <path key={i} d={`M${x} ${y + 14 + t * (h - 30)} q${w / 4} ${-6 - t * 8} ${w / 2} 0 t${w / 2} 0`} stroke={c.song} strokeWidth={3 + t * 5} fill="none" strokeLinecap="round" opacity={0.28 + 0.22 * Math.sin(f / 13 + i)} />; })}
      {trang != null && Array.from({ length: 22 }).map((_, i) => { const t = i / 22, w = (im ? 60 + t * 40 : 46 + t * 120 + Math.sin(f / 7 + i * 1.7) * 26); return <ellipse key={i} cx={trang + (im ? 0 : Math.sin(f / 9 + i * 2.1) * (8 + t * 26))} cy={y + 16 + t * t * h * 0.9} rx={w} ry={5 + t * 9} fill="#FFF2C8" opacity={im ? 0.6 - t * 0.3 : 0.75 - t * 0.5} />; })}
      <path d={`M-120 ${y} H${W + 120}`} stroke={LN} strokeOpacity={0.5} strokeWidth={5} /></g>
  );
};
/** sương mặt sông */
export const Suong: React.FC<{ y: number; n?: number; o?: number }> = ({ y, n = 6, o = 0.3 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => <ellipse key={i} cx={((i * 290 + f * (0.6 + i * 0.1)) % (W + 700)) - 350} cy={y + i * 70} rx={360} ry={46} fill="#EAF4F4" opacity={o * (0.7 + 0.3 * Math.sin(f / 40 + i))} />)}</g>; };
/** bụi sậy sát ống kính; gốc = chân */
export const Say: React.FC<{ x: number; y: number; s?: number; g: Gio; seed?: number; im?: boolean }> = ({ x, y, s = 1, g, seed = 0, im }) => { const f = useCurrentFrame(), c = MAU[g].co; return <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: 9 }).map((_, i) => { const a = (i - 4) * 26, h = 320 + r01(seed, i + 2) * 240, l = im ? 0 : Math.sin(f / 24 + i + seed) * 14; return <g key={i}><path d={`M${a * 0.6} 0 Q${a} ${-h * 0.6} ${a * 1.5 + l} ${-h}`} stroke={LN} strokeWidth={16} fill="none" /><path d={`M${a * 0.6} 0 Q${a} ${-h * 0.6} ${a * 1.5 + l} ${-h}`} stroke={c[i % 3]} strokeWidth={9} fill="none" />{i % 2 === 0 && <ellipse cx={a * 1.5 + l} cy={-h - 26} rx={13} ry={48} fill={g === "ngay" || g === "rang" || g === "chieu" ? "#E8D0A0" : "#8A9AA8"} stroke={LN} strokeWidth={5} />}</g>; })}</g>; };
/** đèn lồng giấy treo; gốc = chỗ treo */
export const DenLong: React.FC<{ x: number; y: number; s?: number; c?: string; tat?: boolean }> = ({ x, y, s = 1, c = "#F2643A", tat }) => { const f = useCurrentFrame(), a = Math.sin(f / 26 + x) * 4; return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0 V46" stroke={LN} strokeWidth={5} />{!tat && <Quang x={0} y={104} r={200} k={0.9} c="#FF9A40" />}<rect x={-26} y={44} width={52} height={14} rx={4} fill="#E8B84A" stroke={LN} strokeWidth={5} /><path d="M-34 58 Q-72 104 -34 152 H34 Q72 104 34 58Z" fill={tat ? "#A8503A" : c} stroke={LN} strokeWidth={6} /><path d="M-14 58 Q-34 104 -14 152 M14 58 Q34 104 14 152" stroke={tat ? "#7A3426" : "#FFD27A"} strokeWidth={5} fill="none" /><rect x={-26} y={150} width={52} height={12} rx={4} fill="#E8B84A" stroke={LN} strokeWidth={5} /><path d="M0 162 V206 M-10 162 V192 M10 162 V192" stroke="#E8B84A" strokeWidth={5} /></g>; };
/** ĐÈN KÉO QUÂN: lồng sáu cạnh, bóng cá bơi vòng quanh. Gốc = chỗ treo */
export const KeoQuan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(), id = useUid(); return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={150} r={330} k={1} c="#FFB050" /><path d="M0 -20 V50" stroke={LN} strokeWidth={6} /><path d="M-100 70 L0 34 L100 70 L84 90 H-84Z" fill="#C8382C" stroke={LN} strokeWidth={7} strokeLinejoin="round" /><defs><clipPath id={id}><rect x={-78} y={90} width={156} height={150} /></clipPath></defs><rect x={-78} y={90} width={156} height={150} fill="#FFDf9A" stroke={LN} strokeWidth={7} /><g clipPath={`url(#${id})`}>{[0, 1, 2].map((i) => <path key={i} transform={`translate(${130 - ((f * 1.6 + i * 92) % 276)} ${166 + Math.sin(f / 12 + i) * 10})`} d="M-36 0 Q-10 -26 22 -4 L42 -20 L36 0 L42 20 L22 4 Q-10 26 -36 0Z" fill="#8E4A1E" />)}</g>{[-26, 26].map((k) => <path key={k} d={`M${k} 92 V238`} stroke="#8E2A1E" strokeWidth={6} />)}<path d="M-88 240 H88 L70 264 H-70Z" fill="#C8382C" stroke={LN} strokeWidth={7} strokeLinejoin="round" />{[-60, 0, 60].map((k) => <path key={k} d={`M${k} 264 q${Math.sin(f / 15 + k) * 8} 34 0 66`} stroke="#E8B84A" strokeWidth={7} fill="none" />)}</g>; };
/** ngọn nến trên chân đế; gốc = đáy */
export const Nen: React.FC<{ x: number; y: number; h?: number; q?: number }> = ({ x, y, h = 70, q = 120 }) => { const f = useCurrentFrame(), a = Math.sin(f / 4 + x) * 4; return <g><Quang x={x} y={y - h - 20} r={q} k={0.9} /><rect x={x - 11} y={y - h} width={22} height={h} fill="#F6E6C8" stroke={LN} strokeWidth={5} /><path d={`M${x - 11} ${y - h} Q${x - 14 + a} ${y - h - 26} ${x + a} ${y - h - 48} Q${x + 15 + a} ${y - h - 24} ${x + 11} ${y - h}Z`} fill="#FFB43A" stroke="#E8641E" strokeWidth={4} /></g>; };
export const Bat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 -80 Q-66 0 -34 0 H34 Q66 0 70 -80Z" fill="#F4F6FA" stroke={LN} strokeWidth={6} /><path d="M-60 -46 q15 -14 30 0 t30 0 t30 0 t30 0" stroke="#4A78B0" strokeWidth={6} fill="none" /><ellipse cy={-80} rx={70} ry={16} fill="#C8C2BC" stroke={LN} strokeWidth={6} />{[-20, 0, 20].map((k) => <g key={k}><path d={`M${k} -84 L${k * 1.3} -190`} stroke="#B8863E" strokeWidth={6} /><circle cx={k * 1.3} cy={-192} r={6} fill="#FF5A2A" /></g>)}</g>;
