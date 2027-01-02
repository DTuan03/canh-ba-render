import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Chu, clamp, FONT, P, Quang, R, r01, useHas } from "./ToSoChung";

/* Tập "Nước giếng Chầu năm mươi nghìn một chai" (23/12/2026): đồ dùng chung của các file NuocGieng*.tsx.
 * BẢNG MÀU: ngày nắng vàng kem, đất đỏ sẫm, tre xanh ngọc · đêm tiệc xanh cổ vịt thẫm, đèn lồng đỏ · hồi tưởng ngả nâu vàng.
 * CHAI <Chai>: chai nửa lít, nắp hồng, NHÃN HỒNG chữ trắng "NƯỚC GIẾNG CHẦU"; lô dâng: nhãn hồng VIỀN VÀNG. Một hình ở mọi cảnh.
 * BÁT <Bat>: bát sứ trắng, một chỉ lam dưới miệng, SỨT một miếng hình tam giác ở mép bên phải. Đáy có chữ son "Đền Giếng Chầu · bát dâng nước".
 * THÙNG <Thung>: thùng tôn bạc, nắp gỗ tròn; đòn gánh tre. */
export { Chu, clamp, FONT, P, Quang, R, r01, useHas };
export { H, LN, W };
export const useUid = () => `nuocGieng-${uidGoc()}-`;
export const len = (f: number, a: number, b: number, x0: number, x1: number) => interpolate(f, [a, b], [x0, x1], clamp);
export const HONG = "#F07AA6", HONG2 = "#C8487A", VANG = "#F2C230", SU = "#F6F4EE", LAM = "#3E6EB4", SON = "#C8281E";
export const DA_KHOI = "#C99A72", AO_KHOI = "#7A5236", DA_PHON = "#E2B088", AO_PHON = "#2C3346", DA_NGAT = "#EFC8A6", AO_NGAT = "#6FA8C8", DA_NHAN = "#E8BC98", AO_NHAN = "#E25C92", DA_MEN = "#F3D7BE";

/* ---------- Dàn vai (khớp K.CAST ở scripts/build-nuoc-gieng-chai.py) ---------- */
const D = "#1E1A1E";
const KHOI: CharacterLook = { hair: "short", hairColor: "#EEEAE2", skin: DA_KHOI, shirt: AO_KHOI, pants: "#3A3434", wrinkles: true, build: "thin", tap: "nuocGiengRau" };
const PHON: CharacterLook = { hair: "short", hairColor: D, skin: DA_PHON, shirt: AO_PHON, pants: AO_PHON, build: "stout", collar: "soMi", tap: "nuocGiengVest" };
const NGAT: CharacterLook = { hair: "bun", hairColor: "#2A1E1C", skin: DA_NGAT, shirt: AO_NGAT, pants: "#34405A", tap: "nuocGiengToc" };
const NHAN: CharacterLook = { hair: "bun", hairColor: "#2A2226", skin: DA_NHAN, shirt: AO_NHAN, robe: AO_NHAN, pants: AO_NHAN, belt: "#F2C230", hauDong: true, thread: "#FFE08A", headwear: "khanVan", hatColor: "#C83C76", prop: "fan" };
export const NT: Record<string, CharacterLook> = {
  khoi: KHOI, khoiBat: { ...KHOI, prop: "tap:nuocGiengBatTay" }, phon: PHON, ngat: NGAT, nhan: NHAN,
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  nguoiKe: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E" },
  ca: { hair: "bun", hairColor: "#3A2A26", skin: "#C8946A", shirt: "#4E8A6A", pants: "#2F2A33", headwear: "nonLa", build: "stout" },
  ca2: { hair: "greyBun", hairColor: "#C8C2BA", skin: "#D0A07A", shirt: "#B8584A", pants: "#2F2A33", wrinkles: true },
  d1: { hair: "bun", hairColor: D, skin: "#E4BA96", shirt: "#D86A4A", pants: "#2F2A33" }, d2: { hair: "short", hairColor: "#6A646A", skin: "#C8936A", shirt: "#4A7A9A", pants: "#3B3540", wrinkles: true },
  d3: { hair: "greyBun", hairColor: "#D8D4CE", skin: "#D8AC88", shirt: "#8A6AA0", pants: "#2F2A33", wrinkles: true }, d4: { hair: "messy", hairColor: D, skin: "#B9805A", shirt: "#E0B048", pants: "#3A3A48" },
  d5: { hair: "long", hairColor: "#2A1C1E", skin: "#EFCBAC", shirt: "#5AA08E", pants: "#3B3540" }, d6: { hair: "short", hairColor: "#9A948E", skin: "#CE9C74", shirt: "#8A8A5A", pants: "#3B3540", wrinkles: true, build: "stout" },
  d7: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#7AA0C8", pants: "#3A3438", build: "stout" }, d8: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#A05A62", pants: "#33343E" },
  be: { hair: "messy", hairColor: D, skin: "#E8C09C", shirt: "#F0C04A", pants: "#4A5A7A", child: true },
  tn: { hair: "messy", hairColor: D, skin: "#D8A47E", shirt: "#2E2E3A", pants: "#3A4A6A", prop: "phone" }, tn2: { hair: "short", hairColor: D, skin: "#C8946A", shirt: "#E0E0E8", pants: "#2E2E3A", prop: "phone" },
  tho: { hair: "short", hairColor: D, skin: "#B07A52", shirt: "#3E6A9A", pants: "#4A4440", headwear: "muBaoHo" }, tho2: { hair: "short", hairColor: D, skin: "#BE8A60", shirt: "#E07A3A", pants: "#4A4440", headwear: "nonLa" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F4E6D0", robe: "#F4E6D0", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#C83C76" }, hd2: { hair: "bun", hairColor: D, skin: "#E2B892", shirt: "#F4E6D0", robe: "#F4E6D0", pants: "#E8E4DA", headwear: "khanVan", hatColor: "#C83C76" },
  cv: { hair: "short", hairColor: "#8A868A", skin: "#D6A880", shirt: "#2E4A5A", robe: "#2E4A5A", pants: "#E9E4D8", headwear: "khanDong", prop: "dan" },
};
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; mo?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, mo, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo}><Character look={{ ...NT[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} /></svg>
);
/** bóng đổ dưới chân người vẽ sẵn */
export const Bong: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 120, o = 0.3 }) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#000" opacity={o} />;

/* ---------- Trời, đất ---------- */
export type Gio = "sang" | "ngay" | "chieu" | "dem" | "tiec" | "xua";
export const gioOf = (has: (k: string) => boolean, mac: Gio = "ngay"): Gio => (["sang", "ngay", "chieu", "dem", "tiec", "xua"] as Gio[]).find((k) => has(k)) ?? mac;
export const toiOf = (g: Gio) => g === "dem" || g === "tiec";
const TROI: Record<Gio, string[]> = { sang: ["#9CC4E4", "#F6D4BE", "#FFEAB8"], ngay: ["#78BCE0", "#CDE8EA", "#FFF4CC"], chieu: ["#E8A070", "#F6C88A", "#FFE4A8"], dem: ["#0A1E2E", "#163E52", "#3E6E7A"], tiec: ["#081822", "#15384A", "#5A3A44"], xua: ["#D8B47A", "#EED2A0", "#FAEACA"] };
export const Troi: React.FC<{ g: Gio; y: number; mx?: number; my?: number }> = ({ g, y, mx = 820, my = 280 }) => {
  const id = useUid(), f = useCurrentFrame(), toi = toiOf(g);
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{TROI[g].map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient></defs><rect x={-300} y={-300} width={W + 600} height={y + 420} fill={`url(#${id})`} />
    {toi && <g>{Array.from({ length: 36 }).map((_, i) => <circle key={i} cx={r01(i, 1) * 1240 - 80} cy={r01(i, 2) * y * 0.7} r={2 + r01(i, 3) * 3} fill="#E6F4F0" opacity={0.3 + 0.4 * Math.sin(f / 13 + i)} />)}{g === "dem" && <g><Quang x={mx} y={my} r={300} k={0.7} c="#BFE8E0" /><circle cx={mx} cy={my} r={62} fill="#F4F8E6" /><circle cx={mx - 18} cy={my - 10} r={12} fill="#DCE4CC" /><circle cx={mx + 16} cy={my + 18} r={8} fill="#DCE4CC" /></g>}</g>}
    {!toi && <g>{g === "sang" && <g><Quang x={mx} y={y - 110} r={520} k={1} c="#FFB87A" /><circle cx={mx} cy={y - 110} r={70} fill="#FFF2C8" /></g>}{g === "chieu" && <g><Quang x={mx} y={y - 200} r={600} k={1.1} c="#FF9A50" /><circle cx={mx} cy={y - 200} r={80} fill="#FFE2A0" /></g>}
      {[[180, 240, 1], [740, 170, 0.75], [520, 430, 0.5]].map(([x, v, s], i) => <path key={i} transform={`translate(${((x + f * 0.35) % 1500) - 100} ${v}) scale(${s})`} d="M-130 26 Q-140 -26 -76 -24 Q-50 -74 14 -54 Q70 -80 100 -28 Q150 -20 128 26 Q0 40 -130 26Z" fill={g === "chieu" ? "#FFE0C0" : g === "xua" ? "#FFF0D0" : "#fff"} opacity={0.8} />)}</g>}</g>;
};
export const DAT: Record<Gio, [string, string]> = { sang: ["#C88A66", "#9A5E48"], ngay: ["#C8845A", "#9A5A3A"], chieu: ["#B8704A", "#8A4A32"], dem: ["#2A4450", "#1A2E3A"], tiec: ["#4A3A3E", "#2E2228"], xua: ["#C89A6A", "#A0744A"] };
/** đất đỏ, sỏi, cỏ */
export const Dat: React.FC<{ y: number; g: Gio; co?: boolean }> = ({ y, g, co = true }) => { const f = useCurrentFrame(), toi = toiOf(g); return <g><path d={`M-300 ${y} Q200 ${y - 20} 560 ${y} T1380 ${y - 6} V2240 H-300Z`} fill={DAT[g][0]} stroke={LN} strokeWidth={9} />{Array.from({ length: 20 }).map((_, i) => <ellipse key={i} cx={r01(i, 1) * 1140 - 30} cy={y + 70 + r01(i, 2) * 640} rx={14 + r01(i, 3) * 20} ry={7 + r01(i, 4) * 6} fill={DAT[g][1]} opacity={0.6} />)}{co && Array.from({ length: 18 }).map((_, i) => { const x = r01(i, 7) * 1180 - 50, v = y + 20 + r01(i, 8) * 600, l = Math.sin(f / 18 + i) * 4; return <path key={i} d={`M${x} ${v} q${-12 + l} -22 ${-18 + l} -40 M${x} ${v} q${l} -28 ${l} -52 M${x} ${v} q${12 + l} -20 ${20 + l} -36`} stroke={toi ? "#2E6A64" : "#5E9A3E"} strokeWidth={8} fill="none" strokeLinecap="round" />; })}</g>; };
export const Oi: React.FC<{ k?: number; c?: string }> = ({ k = 0.35, c = "#06121A" }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="76%"><stop offset="50%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect x={-300} y={-300} width={W + 600} height={H + 600} fill={`url(#${id})`} /></g>; };
/** phủ màu hồi tưởng (ngả nâu vàng), đặt trên cùng */
export const Xua: React.FC = () => <g><rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#C8903A" opacity={0.16} /><Oi k={0.5} c="#5A3A1A" /></g>;
/** dải tối đỡ chữ: phủ hết bề ngang, mờ dần hai đầu, không mép */
export const DaiToi: React.FC<{ y: number; h: number; k?: number }> = ({ y, h, k = 0.78 }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{[[0, 0], [0.18, 0.25], [0.38, 1], [0.62, 1], [0.84, 0.25], [1, 0]].map(([o, q]) => <stop key={o} offset={o} stopColor="#051018" stopOpacity={q * k} />)}</linearGradient></defs><rect x={-400} y={y} width={W + 800} height={h} fill={`url(#${id})`} /></g>; };
export const Bui: React.FC<{ n?: number; c?: string; o?: number }> = ({ n = 20, c = "#FFE8B0", o = 0.5 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const u = (r01(i, 5) + f / 380) % 1; return <circle key={i} cx={r01(i, 6) * W + Math.sin(f / 30 + i) * 30} cy={H * (1 - u)} r={2 + r01(i, 7) * 4} fill={c} opacity={o * Math.sin(u * Math.PI)} />; })}</g>; };

/* ---------- Đồ vật ---------- */
/** CHAI nửa lít. Gốc = giữa đáy, cao 250, rộng 84. nhan: hong | vang (viền vàng, lô dâng) | khong (trơ, keo còn vệt). bong: nhãn bong lệch một góc (0..1). chu: in chữ nhãn (chỉ khi chai to) */
export const Chai: React.FC<{ x: number; y: number; s?: number; r?: number; nhan?: "hong" | "vang" | "khong"; bong?: number; chu?: boolean; nuoc?: number }> = ({ x, y, s = 1, r = 0, nhan = "hong", bong = 0, chu, nuoc = 0.86 }) => {
  const id = useUid();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#CFEAF2" /><stop offset="35%" stopColor="#F4FCFF" /><stop offset="100%" stopColor="#A8D4E2" /></linearGradient></defs>
    <path d="M-42 0 Q-46 -8 -42 -150 Q-40 -176 -22 -196 L-18 -222 H18 L22 -196 Q40 -176 42 -150 Q46 -8 42 0Z" fill={`url(#${id})`} stroke={LN} strokeWidth={6} />
    <path d={`M-40 ${-4} V${-150 * nuoc - 4} H40 V-4Z`} fill="#BFE6F0" opacity={0.55} /><path d="M-26 -150 Q-30 -60 -26 -14" stroke="#fff" strokeWidth={7} opacity={0.8} fill="none" strokeLinecap="round" />
    {[-40, -24].map((v) => <path key={v} d={`M-43 ${v} H43`} stroke={LN} strokeOpacity={0.25} strokeWidth={3} />)}
    <R x={-21} y={-244} w={42} h={24} f={HONG2} k={5} r={4} /><path d="M-21 -232 H21" stroke="#fff" strokeOpacity={0.4} strokeWidth={3} />
    {nhan !== "khong" ? <g transform={`rotate(${bong * 24} 42 -112)`}><R x={-44} y={-140} w={88} h={66} f={HONG} k={5} />{nhan === "vang" && <rect x={-38} y={-134} width={76} height={54} fill="none" stroke={VANG} strokeWidth={6} />}
      {chu ? <g><text x={0} y={-114} fontFamily={FONT} fontWeight={900} fontSize={15} fill="#fff" textAnchor="middle">NƯỚC GIẾNG</text><text x={0} y={-93} fontFamily={FONT} fontWeight={900} fontSize={19} fill="#fff" textAnchor="middle">CHẦU</text></g>
        : <path d="M-26 -116 H26 M-18 -96 H18" stroke="#fff" strokeWidth={6} strokeLinecap="round" />}</g>
      : <g><path d="M-40 -136 H40 M-40 -80 H40" stroke="#E8DCC0" strokeWidth={4} strokeDasharray="8 6" opacity={0.8} /></g>}
  </g>;
};
/** tháp chai xếp hình chóp. Gốc = giữa đáy */
export const ThapChai: React.FC<{ x: number; y: number; s?: number; tang?: number; nhan?: "hong" | "vang" | "khong" }> = ({ x, y, s = 1, tang = 5, nhan = "hong" }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: tang }).map((_, j) => { const n = tang - j; return Array.from({ length: n }).map((_, i) => <Chai key={`${j}-${i}`} x={(i - (n - 1) / 2) * 92} y={-j * 232} nhan={nhan} />); })}</g>;
/** BÁT SỨ TRẮNG SỨT MIỆNG (chỗ sứt ở mép phải). Gốc = giữa chân bát, rộng 240, cao 116. nuoc = thấy mặt nước trong lòng. lanh = bát còn lành (hồi tưởng). up = úp (thấy chân bát) */
export const Bat: React.FC<{ x: number; y: number; s?: number; r?: number; nuoc?: boolean; lanh?: boolean; up?: boolean; bui?: boolean }> = ({ x, y, s = 1, r = 0, nuoc, lanh, up, bui }) => {
  const f = useCurrentFrame(), song = Math.sin(f / 6) * 3;
  if (up) return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-120 0 Q-118 -84 -40 -110 H40 Q118 -84 120 0Z" fill={SU} stroke={LN} strokeWidth={7} /><path d="M-114 -22 Q0 -8 114 -22" stroke={LAM} strokeWidth={6} fill="none" /><R x={-44} y={-128} w={88} h={20} f="#E8E2D2" k={6} r={4} /><path d="M70 0 L84 -26 L98 0Z" fill="#D8CCB0" stroke={LN} strokeWidth={5} /><path d="M-80 -70 Q-60 -96 -20 -102" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-120 -116 Q-116 -26 -44 -6 L-40 0 H40 L44 -6 Q116 -26 120 -116Z" fill={SU} stroke={LN} strokeWidth={7} />
    <ellipse cy={-116} rx={120} ry={22} fill={nuoc ? "#BFE4EE" : "#E8E4DA"} stroke={LN} strokeWidth={7} />
    {nuoc && <path d={`M-96 ${-114 + song} q24 -8 48 0 t48 0 t48 0 t48 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.8} />}
    <path d="M-114 -92 Q0 -66 114 -92" stroke={LAM} strokeWidth={6} fill="none" /><path d="M-92 -70 Q-80 -40 -48 -24" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
    {!lanh && <path d="M70 -134 L88 -108 L104 -132 Z" fill={nuoc ? "#BFE4EE" : "#D8CCB0"} stroke={LN} strokeWidth={6} />}
    {!lanh && <path d="M88 -108 L86 -94" stroke={LN} strokeWidth={4} />}
    {bui && <g fill="#8A7A5A" opacity={0.5}><circle cx={-60} cy={-50} r={6} /><circle cx={30} cy={-40} r={5} /><circle cx={70} cy={-60} r={4} /></g>}
  </g>;
};
/** THÙNG TÔN nắp gỗ. Gốc = giữa đáy, rộng 200, cao 236. batUp = cái bát sứt úp trên nắp */
export const Thung: React.FC<{ x: number; y: number; s?: number; nap?: boolean; batUp?: boolean; nuoc?: boolean; r?: number }> = ({ x, y, s = 1, nap = true, batUp, nuoc, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <ellipse cy={4} rx={116} ry={18} fill="#000" opacity={0.25} /><path d="M-100 -230 L-90 -6 Q0 12 90 -6 L100 -230Z" fill="#B8C4CC" stroke={LN} strokeWidth={8} /><path d="M-60 -224 L-56 -10 M40 -226 L42 -8" stroke="#E8F0F4" strokeWidth={10} opacity={0.7} />{[-170, -70].map((v) => <path key={v} d={`M-98 ${v} Q0 ${v + 16} 98 ${v}`} stroke="#7A8A94" strokeWidth={7} fill="none" />)}
  <path d="M-100 -226 Q-130 -290 0 -310 Q130 -290 100 -226" stroke={LN} strokeWidth={6} fill="none" />
  {nap ? <g><ellipse cy={-232} rx={108} ry={20} fill="#B07A44" stroke={LN} strokeWidth={7} /><path d="M-90 -232 H90 M-60 -244 H60" stroke="#8A5A30" strokeWidth={4} />{batUp && <Bat x={0} y={-238} s={0.6} up />}</g>
    : <g><ellipse cy={-230} rx={100} ry={19} fill={nuoc ? "#9ACFDC" : "#5A666E"} stroke={LN} strokeWidth={7} />{nuoc && <path d="M-60 -230 q20 -6 40 0 t40 0" stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} />}</g>}</g>;
/** gáo dừa cán tre. Gốc = giữa gáo */
export const Gao: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-10 -10 L220 -60" stroke={LN} strokeWidth={22} strokeLinecap="round" /><path d="M-10 -10 L220 -60" stroke="#D8B45A" strokeWidth={12} strokeLinecap="round" /><path d="M-70 -20 Q-70 50 0 54 Q70 50 70 -20Z" fill="#7A4E2A" stroke={LN} strokeWidth={7} /><ellipse cy={-20} rx={70} ry={14} fill="#5A361C" stroke={LN} strokeWidth={6} /></g>;
/** ĐÒN GÁNH tre nằm hoặc đặt ngang hai thùng. Gốc = giữa */
export const Don: React.FC<{ x: number; y: number; dai?: number; r?: number }> = ({ x, y, dai = 520, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M${-dai / 2} 0 Q0 -14 ${dai / 2} 0`} stroke={LN} strokeWidth={24} fill="none" strokeLinecap="round" /><path d={`M${-dai / 2} 0 Q0 -14 ${dai / 2} 0`} stroke="#D8B45A" strokeWidth={13} fill="none" strokeLinecap="round" />{[-0.42, 0.42].map((k) => <path key={k} d={`M${k * dai} -2 V70`} stroke="#6A4A2A" strokeWidth={5} />)}</g>;
/** ĐÈN LỒNG ĐỎ. Gốc = móc treo */
export const DenLong: React.FC<{ x: number; y: number; s?: number; i?: number; quang?: boolean }> = ({ x, y, s = 1, i = 0, quang = true }) => { const f = useCurrentFrame(), l = Math.sin(f / 22 + i) * 4; return <g transform={`translate(${x} ${y}) rotate(${l}) scale(${s})`} strokeLinejoin="round">{quang && <Quang x={0} y={110} r={240} k={0.9} c="#FF5A3A" />}<path d="M0 0 V40" stroke={LN} strokeWidth={5} /><R x={-30} y={36} w={60} h={16} f="#E8B03A" k={5} /><ellipse cy={110} rx={78} ry={64} fill="#E2382A" stroke={LN} strokeWidth={7} />{[-46, -16, 16, 46].map((a) => <path key={a} d={`M${a} 50 Q${a * 1.5} 110 ${a} 170`} stroke="#A8201A" strokeWidth={4} fill="none" />)}<ellipse cy={104} rx={40} ry={36} fill="#FF9A5A" opacity={0.5} /><R x={-30} y={168} w={60} h={16} f="#E8B03A" k={5} /><path d={`M-14 184 Q${-16 + l} 230 ${-10 + l} 250 M0 184 V254 M14 184 Q${16 + l} 230 ${10 + l} 250`} stroke="#E8B03A" strokeWidth={6} fill="none" /></g>; };
/** dây đèn lồng giăng từ (x0,y0) đến (x1,y1) */
export const DayDen: React.FC<{ x0: number; y0: number; x1: number; y1: number; n?: number; s?: number }> = ({ x0, y0, x1, y1, n = 5, s = 0.7 }) => <g><path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 90} ${x1} ${y1}`} stroke={LN} strokeWidth={5} fill="none" />{Array.from({ length: n }).map((_, i) => { const t = (i + 1) / (n + 1), x = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * (x0 + x1) / 2 + t * t * x1, y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * ((y0 + y1) / 2 + 90) + t * t * y1; return <DenLong key={i} x={x} y={y} s={s} i={i} />; })}</g>;
/** BỤI TRE. Gốc = giữa gốc, rộng ~700, cao ~1300 */
export const Tre: React.FC<{ x: number; y: number; s?: number; toi?: boolean; lat?: boolean; xua?: boolean }> = ({ x, y, s = 1, toi, lat }) => {
  const f = useCurrentFrame(), c = toi ? ["#2E5A50", "#1E4038", "#3E7A62"] : ["#5E9A52", "#3E7A3E", "#8CBE5E"];
  const than = [[-200, -0.18, 1250], [-120, -0.1, 1350], [-40, -0.03, 1400], [40, 0.05, 1380], [120, 0.12, 1300], [200, 0.2, 1200], [-260, -0.26, 1050], [260, 0.28, 1000]];
  return <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinecap="round">
    {than.map(([a, k, h], i) => { const l = Math.sin(f / 30 + i) * 10, ex = a + k * h + l, ey = -h; return <g key={i}><path d={`M${a} 0 Q${a + k * h * 0.4} ${-h * 0.5} ${ex} ${ey}`} stroke={LN} strokeWidth={30} fill="none" /><path d={`M${a} 0 Q${a + k * h * 0.4} ${-h * 0.5} ${ex} ${ey}`} stroke={c[i % 2 ? 1 : 2]} strokeWidth={20} fill="none" />{[0.2, 0.38, 0.56, 0.74].map((t) => <circle key={t} cx={a + (ex - a) * t * 0.8} cy={ey * t} r={12} fill={c[1]} stroke={LN} strokeWidth={3} />)}</g>; })}
    {Array.from({ length: 46 }).map((_, i) => { const px = (r01(i, 1) - 0.5) * 900, py = -500 - r01(i, 2) * 950, l = Math.sin(f / 24 + i) * 8, rr = r01(i, 3) * 360; return <path key={i} transform={`translate(${px + l} ${py}) rotate(${rr})`} d="M0 0 Q40 -12 90 0 Q40 12 0 0Z" fill={c[i % 3]} stroke={LN} strokeWidth={3} />; })}
    <path d="M-320 10 Q-200 -50 -100 -20 Q0 -70 100 -20 Q220 -60 330 10Z" fill={toi ? "#2A3A30" : "#6A5A3A"} stroke={LN} strokeWidth={7} />
  </g>;
};
/** MIỆNG GIẾNG ĐÁ ong rêu xanh, khung tre và gàu. Gốc = giữa chân thành giếng, rộng 420 */
export const Gieng: React.FC<{ x: number; y: number; s?: number; gau?: boolean; toi?: boolean }> = ({ x, y, s = 1, gau = true, toi }) => { const f = useCurrentFrame(), l = Math.sin(f / 20) * 4; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <ellipse cy={10} rx={260} ry={34} fill="#000" opacity={0.25} /><path d="M-210 -150 V-4 Q0 30 210 -4 V-150Z" fill={toi ? "#5A5A6A" : "#B8865A"} stroke={LN} strokeWidth={9} />{Array.from({ length: 3 }).map((_, j) => Array.from({ length: 6 }).map((_, i) => <path key={`${i}${j}`} d={`M${-200 + i * 70 + (j % 2) * 35} ${-140 + j * 46} h60 v40 h-60Z`} fill="none" stroke={toi ? "#4A4A5A" : "#946A44"} strokeWidth={5} />))}
  <path d="M-210 -60 Q-180 -90 -150 -40 Q-120 -80 -90 -30 M120 -150 Q150 -100 190 -120 Q200 -80 210 -90" stroke="#5E8A3E" strokeWidth={16} fill="none" strokeLinecap="round" />
  <ellipse cy={-150} rx={210} ry={44} fill={toi ? "#6A6A7A" : "#C89A6A"} stroke={LN} strokeWidth={9} /><ellipse cy={-150} rx={170} ry={32} fill="#10202A" stroke={LN} strokeWidth={6} /><ellipse cx={0} cy={-142} rx={120} ry={16} fill="#2E5A6A" opacity={0.7} />
  {gau && <g><path d="M-190 -170 L-170 -520 M190 -170 L170 -520" stroke={LN} strokeWidth={22} /><path d="M-190 -170 L-170 -520 M190 -170 L170 -520" stroke="#D8B45A" strokeWidth={12} /><path d="M-200 -510 H200" stroke={LN} strokeWidth={26} /><path d="M-200 -510 H200" stroke="#C8A050" strokeWidth={14} /><path d={`M${30 + l} -510 V-300`} stroke="#8A6A3A" strokeWidth={6} /><path d={`M${-10 + l} -300 H${70 + l} L${60 + l} -240 H${l}Z`} fill="#6A5A4A" stroke={LN} strokeWidth={6} /></g>}</g>; };
/** QUẦY KÍNH nước giếng Chầu: khung nhôm, kính, kệ chai nhãn hồng, biển hồng trên nóc. Gốc = giữa chân, rộng 640, cao ~620. sang = đèn trong sáng */
export const QuayKinh: React.FC<{ x: number; y: number; s?: number; sang?: boolean; gia?: boolean; vang?: boolean }> = ({ x, y, s = 1, sang = true, gia = true, vang }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  {sang && <Quang x={0} y={-300} r={620} k={1} c="#FFE0F0" />}<ellipse cy={6} rx={360} ry={30} fill="#000" opacity={0.3} />
  <R x={-320} y={-520} w={640} h={520} f={sang ? "#FFF6E8" : "#7A8A94"} k={10} />{[-1, 0, 1].map((k) => <g key={k}>{[-430, -320, -210].map((v) => <path key={v} d={`M${k * 210 - 96} ${v} H${k * 210 + 96}`} stroke="#B8C4CC" strokeWidth={8} />)}{[-430, -320, -210].map((v) => Array.from({ length: 4 }).map((_, i) => <Chai key={`${v}${i}`} x={k * 210 - 70 + i * 47} y={v} s={0.36} nhan={vang && v === -430 ? "vang" : "hong"} />))}</g>)}
  <R x={-300} y={-180} w={600} h={170} f="#E8EEF2" k={8} />{gia && <g><R x={-120} y={-150} w={240} h={100} f={HONG} k={7} r={8} /><text x={0} y={-112} fontFamily={FONT} fontWeight={900} fontSize={34} fill="#fff" textAnchor="middle">50.000đ</text><text x={0} y={-72} fontFamily={FONT} fontWeight={700} fontSize={24} fill="#fff" textAnchor="middle">một chai</text></g>}
  {[-320, -110, 110, 320].map((a) => <path key={a} d={`M${a} -520 V0`} stroke="#C8D0D6" strokeWidth={14} />)}<path d="M-310 -500 L-200 -260 M-90 -500 L20 -260 M130 -500 L240 -260" stroke="#fff" strokeWidth={10} opacity={0.5} />
  <R x={-350} y={-640} w={700} h={120} f={HONG2} k={10} r={10} /><text x={0} y={-590} fontFamily={FONT} fontWeight={900} fontSize={46} fill="#fff" textAnchor="middle">NƯỚC GIẾNG CHẦU</text><text x={0} y={-544} fontFamily={FONT} fontWeight={700} fontSize={30} fill="#FFE8F0" textAnchor="middle">LỘC TRONG NHÀ</text>
  {sang && [-260, 0, 260].map((a, i) => <circle key={a} cx={a} cy={-650} r={9} fill="#FFF4C0" opacity={0.6 + 0.4 * Math.sin(f / 5 + i)} />)}</g>; };
/** MÁI ĐỀN nhỏ trên đồi (xa). Gốc = giữa chân, rộng ~360 */
export const MaiDen: React.FC<{ x: number; y: number; s?: number; toi?: boolean; sang?: boolean }> = ({ x, y, s = 1, toi, sang }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-140} y={-130} w={280} h={130} f={toi ? "#4A5A6A" : "#E0B070"} k={7} /><rect x={-50} y={-100} width={100} height={100} fill={sang ? "#FFC870" : "#5A2A22"} stroke={LN} strokeWidth={6} /><P d="M-190 -120 Q-160 -140 -140 -190 H140 Q160 -140 190 -120 Q210 -130 214 -150 Q210 -100 180 -110 H-180 Q-210 -100 -214 -150 Q-210 -130 -190 -120Z" f={toi ? "#2A3E4E" : "#6E8E5E"} w={7} /><path d="M-40 -200 Q0 -236 40 -200" stroke={LN} strokeWidth={12} fill="none" /><circle cy={-214} r={12} fill="#E8B03A" stroke={LN} strokeWidth={4} />{sang && <Quang x={0} y={-60} r={200} k={0.9} c="#FFB060" />}</g>;
/** CÂY GẠO đầu chợ: thân xù gai, tán lá xanh thưa. Gốc = giữa gốc, cao ~1400 */
export const CayGao: React.FC<{ x: number; y: number; s?: number; lat?: boolean }> = ({ x, y, s = 1, lat }) => { const f = useCurrentFrame(), l = Math.sin(f / 40) * 0.5; const canh = "M-30 -880 Q-200 -960 -420 -930 M-20 -1060 Q-160 -1180 -360 -1210 M30 -940 Q220 -1040 430 -1010 M30 -1110 Q180 -1240 340 -1310 M0 -1180 Q-20 -1360 -110 -1480 M0 -1180 Q40 -1360 110 -1450";
  return <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round"><g transform={`rotate(${l} 0 -700)`}><path d={canh} stroke={LN} strokeWidth={56} fill="none" /><path d={canh} stroke="#8A7462" strokeWidth={40} fill="none" />{[[-420, -940], [-300, -1000], [-360, -1230], [-200, -1170], [430, -1020], [300, -1060], [340, -1330], [200, -1270], [-110, -1490], [110, -1460], [0, -1330], [-60, -1100], [120, -1100]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b - 30} rx={130 + r01(i, 2) * 50} ry={80 + r01(i, 3) * 30} fill={i % 2 ? "#5E8E46" : "#78A852"} stroke={LN} strokeWidth={6} opacity={0.96} />)}</g>
    <path d="M-180 10 Q-110 -40 -94 -170 Q-80 -500 -62 -1180 H58 Q74 -500 90 -170 Q110 -40 186 10 Q110 22 66 -10 Q28 26 -20 6 Q-76 30 -180 10Z" fill="#9A846E" stroke={LN} strokeWidth={12} /><path d="M38 -1170 Q56 -500 66 -170 Q76 -60 122 0 Q86 10 62 -14 Q28 -300 14 -1170Z" fill="#7A6452" opacity={0.75} />{[[-54, -300], [42, -430], [-32, -660], [28, -780], [-48, -900], [38, -230]].map(([a, b], i) => <path key={i} d={`M${a - 13} ${b + 11} L${a} ${b - 13} L${a + 13} ${b + 11}Z`} fill="#BCA68E" stroke={LN} strokeWidth={5} />)}</g>; };
/** ĐIỆN THOẠI cầm dọc. Gốc = giữa máy, 300 × 600. children vẽ trong màn hình (0,0)-(260,520) */
export const DienThoai: React.FC<{ x: number; y: number; s?: number; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><R x={-150} y={-300} w={300} h={600} f="#1C1E26" k={9} r={38} /><svg x={-130} y={-262} width={260} height={520} overflow="hidden"><rect width={260} height={520} fill="#F4F4F6" />{children}</svg><R x={-36} y={-286} w={72} h={12} f="#0C0E14" k={0} r={6} /></g>;
export const Nhan: React.FC<{ x: number; y: number; r?: number; s?: number; vang?: boolean; chu?: boolean }> = ({ x, y, r = 0, s = 1, vang, chu = true }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><R x={-60} y={-40} w={120} h={80} f={HONG} k={4} r={3} />{vang && <rect x={-52} y={-32} width={104} height={64} fill="none" stroke={VANG} strokeWidth={6} />}{chu ? <g><text x={0} y={-6} fontFamily={FONT} fontWeight={900} fontSize={17} fill="#fff" textAnchor="middle">NƯỚC GIẾNG</text><text x={0} y={18} fontFamily={FONT} fontWeight={900} fontSize={20} fill="#fff" textAnchor="middle">CHẦU</text></g> : <path d="M-34 -6 H34 M-24 14 H24" stroke="#fff" strokeWidth={6} />}</g>;
