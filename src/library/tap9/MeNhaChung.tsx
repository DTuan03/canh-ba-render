import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Chu, clamp, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Mẹ để lại nhà cho cô đồng" (23/12/2026): đồ dùng chung của các file MeNha*.tsx.
 * NHÀ BÀ MÙI: tường vôi XANH LƠ, chân tường xanh đậm. GIƯỜNG gỗ, chiếu cói sọc đỏ, gối hoa hồng; CHUÔNG đồng con buộc chỉ đỏ ở cọc đầu giường (có ở mọi cảnh buồng mẹ).
 * CHỖ LÕM: vệt xi măng nhẵn bóng hình người nằm, ngay cạnh giường. TÚI ĐỎ: vải đỏ khâu kín chỉ trắng, không quai (khác mọi phong bì).
 * PHONG BÌ mẹ dúi: giấy nâu dày buộc chun. PHONG BÌ của thầy Kha: trắng viền đỏ xanh. */
export { Bui, Chu, clamp, FONT, Khoi, P, Quang, R, r01, useHas } from "./ToSoChung";
export { LN };
export const useUid = () => `meNha-${uidGoc()}-`;
export const len = (f: number, a: number, b: number, x0: number, x1: number) => interpolate(f, [a, b], [x0, x1], clamp);
export const DA_NGOAN = "#DDA57C", AO_NGOAN = "#3F8A5E", DA_THIET = "#C48A60", AO_THIET = "#8A3A2C", DA_LUYEN = "#F3D2B4", AO_LUYEN = "#C2418C", DA_DUONG = "#E3B48E", AO_DUONG = "#E5803A", DA_MUI = "#DDB594", AO_MUI = "#CDBBE2", VANG = "#F4C22E", DA_KHA = "#D8A67E", AO_KHA = "#5A3FA0";

const D = "#1D1820";
const NGOAN: CharacterLook = { hair: "bun", hairColor: "#2A2226", skin: DA_NGOAN, shirt: AO_NGOAN, pants: "#2F2A3A", build: "stout", tap: "meNhaHoa" };
const THIET: CharacterLook = { hair: "short", hairColor: D, skin: DA_THIET, shirt: AO_THIET, pants: "#33303C", build: "stout", stubble: "#4A3A34", tap: "meNhaKhoac" };
const LUYEN: CharacterLook = { hair: "long", hairColor: "#5A2E22", skin: DA_LUYEN, shirt: AO_LUYEN, pants: "#2E2636", tap: "meNhaNgoc" };
const DUONG: CharacterLook = { hair: "messy", hairColor: D, skin: DA_DUONG, shirt: AO_DUONG, pants: "#34507A", build: "thin", tap: "meNhaMu" };
export const DV: Record<string, CharacterLook> = {
  ngoan: NGOAN, thiet: THIET, luyen: LUYEN, duong: DUONG,
  ngoanVang: { ...NGOAN, shirt: VANG, robe: VANG, pants: "#F4F1EA", belt: "#D8452E", hauDong: true, thread: "#B8461E", tap: "meNhaKhanVang" },
  mui: { hair: "greyBun", hairColor: "#EDEAE4", skin: DA_MUI, shirt: AO_MUI, pants: "#5A5064", wrinkles: true, build: "thin", tap: "meNhaMeo" },
  muiKhoe: { hair: "bun", hairColor: "#8A8488", skin: DA_MUI, shirt: "#A98AC8", pants: "#3A3444", wrinkles: true },
  ngoanTre: { ...NGOAN, build: undefined, shirt: "#58A878" },
  kha: { hair: "short", hairColor: D, skin: DA_KHA, shirt: AO_KHA, robe: AO_KHA, pants: "#E9E4D8", headwear: "khanDong", beard: "#2A2226", glasses: true, tap: "meNhaChuoi" },
  canBo: { hair: "short", hairColor: "#4A444A", skin: "#D9AA82", shirt: "#E8EEF4", pants: "#2E3A54", collar: "soMi", glasses: true },
  cu1: { hair: "greyBun", hairColor: "#F0EDE6", skin: "#D2A27C", shirt: "#8A6A9A", pants: "#3A3444", wrinkles: true, hunch: true }, cu2: { hair: "short", hairColor: "#DAD6D0", skin: "#C8946C", shirt: "#5E8AA0", pants: "#3A3444", wrinkles: true, build: "thin" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#F2E6C8", robe: "#F2E6C8", pants: "#F4F1EA", headwear: "khanVan" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#F2E6C8", robe: "#F2E6C8", pants: "#E8E4DA", headwear: "khanDong" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D6A880", shirt: "#35506A", robe: "#35506A", pants: "#E9E4D8", headwear: "khanDong", prop: "dan" },
  k1: { hair: "bun", hairColor: D, skin: "#E6BC98", shirt: "#A8547A", pants: "#2F2A33" }, k2: { hair: "short", hairColor: "#5A5458", skin: "#CE9C74", shirt: "#4E6E8E", pants: "#3B3540" }, k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#7A6A54", pants: "#2F2A33", wrinkles: true },
  k4: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#6A7A4A", pants: "#3A3438" }, k5: { hair: "long", hairColor: "#3A2420", skin: "#EFCBAC", shirt: "#D8963A", pants: "#3B3540" }, k6: { hair: "short", hairColor: "#CFCBC6", skin: "#C48E64", shirt: "#8A5A4A", pants: "#3A3438", wrinkles: true },
};
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; r?: number; talk?: boolean; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, r, talk, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...DV[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6"];
export const Oi: React.FC<{ k?: number; c?: string }> = ({ k = 0.35, c = "#0C1030" }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="75%"><stop offset="52%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect x={-200} y={-200} width={1480} height={2320} fill={`url(#${id})`} /></g>; };
/** phủ đêm: nhân màu lam lên cả cảnh */
export const Dem: React.FC<{ k?: number }> = ({ k = 0.62 }) => <rect x={-200} y={-200} width={1480} height={2320} fill="#2A3A86" opacity={k} style={{ mixBlendMode: "multiply" }} />;

/* ---------- Chuông, đồng hồ ---------- */
/** CHUÔNG con. Gốc = chỗ buộc chỉ. rung = đang lắc */
export const Chuong: React.FC<{ x: number; y: number; s?: number; rung?: boolean; tu?: number }> = ({ x, y, s = 1, rung, tu = 0 }) => {
  const f = useCurrentFrame() - tu, u = f < 0 ? 0 : Math.exp(-((f % 76) / 26)), g = rung ? Math.sin(f / 1.9) * 26 * u : Math.sin(f / 40) * 1.2;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${g})`}><path d="M0 0 V46" stroke={LN} strokeWidth={11} /><path d="M0 0 V46" stroke="#D8322A" strokeWidth={6} /><path d="M-9 14 L-26 2 L-22 24Z M9 14 L26 2 L22 24Z" fill="#D8322A" stroke={LN} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={0} cy={48} r={8} fill="none" stroke={LN} strokeWidth={6} /><path d="M-12 56 Q-36 66 -38 104 Q-40 124 -54 136 H54 Q40 124 38 104 Q36 66 12 56Z" fill="#E9B23A" stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d="M-22 74 Q-28 96 -28 118" stroke="#FFF0B4" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-46 126 H46" stroke="#A8741C" strokeWidth={6} /><circle cx={rung ? -g * 0.5 : 0} cy={148} r={11} fill="#8A5A1C" stroke={LN} strokeWidth={5} /></g>
    {rung && u > 0.12 && [-1, 1].map((k) => [0, 1].map((i) => <path key={`${k}${i}`} d={`M${k * (74 + i * 34)} ${72 - i * 12} q${k * (18 + i * 6)} ${34 + i * 12} 0 ${68 + i * 24}`} stroke="#FFE28A" strokeWidth={10 - i * 2} fill="none" strokeLinecap="round" opacity={u} />))}
  </g>;
};
/** đồng hồ treo tường, mặc định hai giờ */
export const DongHo: React.FC<{ x: number; y: number; r?: number; gio?: number; phut?: number; sang?: boolean }> = ({ x, y, r = 80, gio = 2, phut = 0, sang }) => { const f = useCurrentFrame(), k = r / 80; return <g transform={`translate(${x} ${y}) scale(${k})`}>{sang && <Quang x={0} y={0} r={260} k={1.2} c="#BFD0FF" />}<circle r={84} fill="#B8482E" stroke={LN} strokeWidth={7} /><circle r={68} fill="#FFFDF2" stroke={LN} strokeWidth={5} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 -62 V-52" stroke={LN} strokeWidth={i % 3 ? 4 : 8} transform={`rotate(${i * 30})`} />)}
  <path d="M0 6 V-34" stroke={LN} strokeWidth={10} strokeLinecap="round" transform={`rotate(${gio * 30 + phut / 2})`} /><path d="M0 8 V-50" stroke={LN} strokeWidth={6} strokeLinecap="round" transform={`rotate(${phut * 6})`} /><path d="M0 12 V-54" stroke="#D8322A" strokeWidth={3} transform={`rotate(${Math.floor(f / 30) * 6 + 30})`} /><circle r={7} fill="#D8322A" stroke={LN} strokeWidth={3} /></g>; };

/* ---------- Túi, phong bì, gói răng ---------- */
/** TÚI ĐỎ khâu kín. Gốc = giữa; rộng 300 cao 230. */
export const Tui: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-140 -96 Q0 -120 140 -96 Q162 0 142 104 Q0 128 -142 104 Q-162 0 -140 -96Z" fill="#000" opacity={0.25} transform="translate(8 16)" /><path d="M-140 -96 Q0 -120 140 -96 Q162 0 142 104 Q0 128 -142 104 Q-162 0 -140 -96Z" fill="#D22B2B" stroke={LN} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-60 -40 Q-20 -64 20 -30 M10 40 Q50 14 86 46 M-90 50 Q-60 34 -36 58" stroke="#8E1518" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-96 -56 Q-60 -78 -20 -72" stroke="#FF7A6A" strokeWidth={9} fill="none" strokeLinecap="round" />
  <path d="M-122 -80 Q0 -102 122 -80 Q142 0 124 86 Q0 108 -124 86 Q-142 0 -122 -80Z" fill="none" stroke="#FFF1DC" strokeWidth={6} strokeDasharray="17 12" strokeLinecap="round" /></g>;
/** PHONG BÌ mẹ dúi: giấy nâu, buộc chun, cộm tiền. Gốc = giữa, rộng 260 cao 160 */
export const PhongBi: React.FC<{ x: number; y: number; s?: number; r?: number; trang?: boolean; chu?: string }> = ({ x, y, s = 1, r = 0, trang, chu }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-124} y={-70} width={264} height={164} rx={8} fill="#000" opacity={0.22} /><path d="M-130 -80 H130 V80 Q0 92 -130 80Z" fill={trang ? "#FBF8F0" : "#D9A566"} stroke={LN} strokeWidth={8} strokeLinejoin="round" /><path d="M-130 -80 L0 18 L130 -80" fill={trang ? "#EFEAE0" : "#C88E4C"} stroke={LN} strokeWidth={6} strokeLinejoin="round" />
  {trang ? <g>{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-122 + i * 20} 72 l10 -12`} stroke={i % 2 ? "#D8322A" : "#3A6EC8"} strokeWidth={9} />)}</g> : <path d="M-46 -78 V84 M44 -78 V84" stroke="#C8362A" strokeWidth={8} />}{chu && <g><rect x={-104} y={0} width={208} height={52} fill="#fff" opacity={0.85} /><Chu x={0} y={40} s={40} b={800} a="middle" c="#1E3FA8" n w={190}>{chu}</Chu></g>}</g>;
/** GÓI GIẤY bé đề tên. Gốc = giữa, rộng 220. mo = đã mở, thấy răng sữa */
export const Goi: React.FC<{ x: number; y: number; s?: number; r?: number; ten: string; mo?: boolean }> = ({ x, y, s = 1, r = 0, ten, mo }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{mo ? <g><path d="M-140 -80 L-30 -118 L120 -96 L146 40 L60 110 L-110 96 L-150 20Z" fill="#000" opacity={0.2} transform="translate(8 14)" /><path d="M-140 -80 L-30 -118 L120 -96 L146 40 L60 110 L-110 96 L-150 20Z" fill="#FFF8E4" stroke={LN} strokeWidth={8} strokeLinejoin="round" /><path d="M-140 -80 L-20 -10 L120 -96 M-20 -10 L60 110 M-20 -10 L-150 20" stroke="#D8C8A0" strokeWidth={6} fill="none" /><Rang x={0} y={-14} s={1} /><Chu x={0} y={86} s={46} b={800} a="middle" c="#1E3FA8" n>{ten}</Chu></g>
  : <g><rect x={-100} y={-56} width={220} height={136} rx={10} fill="#000" opacity={0.22} /><path d="M-110 -70 Q0 -80 110 -70 Q118 0 110 66 Q0 76 -110 66 Q-118 0 -110 -70Z" fill="#FFF8E4" stroke={LN} strokeWidth={8} strokeLinejoin="round" /><path d="M-110 -40 L-70 -70 M110 -40 L74 -70 M-110 36 L-74 66 M110 36 L72 66" stroke="#CDBB90" strokeWidth={6} /><Chu x={0} y={20} s={60} b={800} a="middle" c="#1E3FA8" n>{ten}</Chu></g>}</g>;
/** răng sữa bé xíu, sạch */
export const Rang: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-30 -28 Q-16 -42 0 -32 Q16 -42 30 -28 Q38 -6 24 14 Q20 38 10 38 Q4 36 0 16 Q-4 36 -10 38 Q-20 38 -24 14 Q-38 -6 -30 -28Z" fill="#FFFFFF" stroke={LN} strokeWidth={7} strokeLinejoin="round" /><path d="M-18 -20 Q-22 -8 -16 4" stroke="#CFE4F4" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M20 -36 l5 -13 M34 -30 l12 -7" stroke="#FFD25A" strokeWidth={6} strokeLinecap="round" /></g>;
/** chùm chìa khóa móc thẻ xanh. Gốc = vòng khóa */
export const Chia: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{[[-34, "#D8B04A"], [4, "#B8C2CC"], [38, "#E2C878"]].map(([a, c]) => <g key={a as number} transform={`rotate(${a})`}><path d="M-9 36 H9 V150 H-9Z M9 96 H28 V112 H9 M9 124 H24 V140 H9" fill={c as string} stroke={LN} strokeWidth={6} /><circle cy={46} r={25} fill={c as string} stroke={LN} strokeWidth={6} /><circle cy={40} r={8} fill={LN} /></g>)}<g transform="rotate(-78)"><path d="M-24 34 H24 V112 Q0 128 -24 112Z" fill="#3FA06A" stroke={LN} strokeWidth={6} /><circle cy={48} r={6} fill={LN} /></g><circle r={34} fill="none" stroke={LN} strokeWidth={17} /><circle r={34} fill="none" stroke="#D0D8E0" strokeWidth={8} /></g>;

/* ---------- Giường, chỗ lõm, người nằm ---------- */
/** người nằm ngửa, đầu bên TRÁI. (x, y) = giữa đầu; chăn phủ từ ngực. */
export const Nam: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; chan?: string; hoa?: string; ngu?: boolean; dai?: number; seed?: number; cao?: number }> = ({ who, x, y, size, e = "neutral", chan = "#E88AA0", hoa = "#FFF0D8", ngu = true, dai = 0.86, seed = 0, cao = 1 }) => {
  const f = useCurrentFrame(), t = Math.sin(f / 22 + seed) * 4, a = x + size * 0.2, b = x + size * dai, h = size * 0.155 * cao, id = useUid();
  return <g><Ng who={who} x={x + size * 0.79} y={y} size={size} r={-90} e={e} seed={seed} them={ngu ? { ngu: true } : undefined} />
    <defs><clipPath id={id}><path d={`M${a} ${y - h * 0.9} Q${(a + b) / 2} ${y - h * 1.35 - t} ${b} ${y - h * 0.85} Q${b + 24} ${y} ${b} ${y + h * 0.95} Q${(a + b) / 2} ${y + h * 1.2} ${a} ${y + h * 0.98} Q${a - 22} ${y} ${a} ${y - h * 0.9}Z`} /></clipPath></defs>
    <path d={`M${a} ${y - h * 0.9} Q${(a + b) / 2} ${y - h * 1.35 - t} ${b} ${y - h * 0.85} Q${b + 24} ${y} ${b} ${y + h * 0.95} Q${(a + b) / 2} ${y + h * 1.2} ${a} ${y + h * 0.98} Q${a - 22} ${y} ${a} ${y - h * 0.9}Z`} fill={chan} stroke={LN} strokeWidth={8} strokeLinejoin="round" />
    <g clipPath={`url(#${id})`}>{Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={a + 40 + (i % 8) * ((b - a) / 7.6)} cy={y - h * 0.5 + (i >= 8 ? h * 0.95 : 0) + (i % 2) * 18} r={size * 0.017} fill={hoa} />)}<path d={`M${a} ${y - h * 1.3} Q${a + 26} ${y} ${a} ${y + h * 1.2}`} stroke={hoa} strokeWidth={26} fill="none" opacity={0.9} /><path d={`M${a + (b - a) * 0.4} ${y + h * 1.2} q30 -${h * 0.8} 90 -${h} M${a + (b - a) * 0.72} ${y + h * 1.2} q20 -${h * 0.6} 80 -${h * 0.8}`} stroke="#000" strokeOpacity={0.16} strokeWidth={9} fill="none" /></g></g>;
};
/** GIƯỜNG. Gốc = góc dưới trái (chân giường đầu nằm), rộng 860, cao đầu giường 520. me = bà Mùi nằm; trong = giường trống chiếu phẳng; lat = gối lật thấy túi đỏ */
export const Giuong: React.FC<{ x: number; y: number; s?: number; me?: boolean; thuc?: boolean; e?: Expression; rung?: boolean; lat?: boolean; keo?: boolean; goiLech?: boolean; day?: boolean; khongGoi?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, me, thuc, e, rung, lat, day, goiLech, children }) => {
  const id = useUid();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-20 10 H870 L900 40 H-50Z" fill="#000" opacity={0.25} />
    {/* đầu giường */}<R x={-34} y={-520} w={44} h={520} f="#8A5230" k={9} r={8} /><circle cx={-12} cy={-532} r={26} fill="#A9683C" stroke={LN} strokeWidth={8} /><path d="M10 -450 H70 V-300 H10" fill="#A9683C" stroke={LN} strokeWidth={8} /><path d="M28 -436 V-310 M50 -436 V-310" stroke="#6A3C20" strokeWidth={7} />
    <defs><pattern id={id} width={70} height={40} patternUnits="userSpaceOnUse"><rect width={70} height={40} fill="#EBD79C" /><path d="M0 8 H70 M0 28 H70" stroke="#D2B66C" strokeWidth={4} /><path d="M54 0 V40" stroke="#D0503C" strokeWidth={8} /><path d="M64 0 V40" stroke="#4A9A6A" strokeWidth={4} /></pattern></defs>
    <path d="M44 -340 H812 L846 -190 H6Z" fill={`url(#${id})`} stroke={LN} strokeWidth={8} />
    {/* gối */}{lat ? <g><path d="M96 -330 H270 L286 -214 H84Z" fill="#D8C084" stroke={LN} strokeWidth={6} /><Tui x={184} y={-262} s={0.42} r={-5} /><g transform="translate(150 -372) rotate(-24)"><Goi_ /></g></g> : <g transform={goiLech ? "translate(196 -262) rotate(13)" : "translate(170 -268)"}><Goi_ /></g>}
    {me && <Nam who="mui" x={176} y={-272} size={640} e={e ?? "neutral"} ngu={!thuc} chan="#7AA8D8" hoa="#FFF6DC" dai={0.93} cao={0.92} />}{children}
    <P d="M0 -194 H850 V-138 H0Z" f="#A9683C" w={9} /><path d="M20 -166 H830" stroke="#C98A56" strokeWidth={8} /><R x={-6} y={-140} w={42} h={140} f="#8A5230" k={8} /><R x={816} y={-330} w={44} h={330} f="#8A5230" k={9} r={8} /><circle cx={838} cy={-340} r={22} fill="#A9683C" stroke={LN} strokeWidth={8} />
    {/* cần treo chuông */}<path d="M-12 -556 Q-6 -640 66 -640 Q112 -640 112 -604" stroke={LN} strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-12 -556 Q-6 -640 66 -640 Q112 -640 112 -604" stroke="#C9A25A" strokeWidth={10} fill="none" strokeLinecap="round" /><Chuong x={112} y={-606} s={0.78} rung={rung} />{day && <path d="M112 -500 Q150 -420 226 -330" stroke="#D8322A" strokeWidth={6} fill="none" />}
  </g>;
};
const Goi_: React.FC = () => <g><path d="M-104 -56 Q0 -78 104 -56 Q124 0 104 58 Q0 76 -104 58 Q-124 0 -104 -56Z" fill="#F6B8C6" stroke={LN} strokeWidth={8} />{[[-62, -20], [-10, 20], [48, -24], [70, 26], [-70, 32]].map(([a, b]) => <g key={a} transform={`translate(${a} ${b})`}><circle r={12} fill="#E0607E" /><circle r={5} fill="#FFE9A8" /></g>)}</g>;
export const GoiHoa = Goi_;
/** CHỖ LÕM hình người trên nền xi măng. Gốc = giữa; rộng ~760·s. */
export const Lom: React.FC<{ x: number; y: number; s?: number; ro?: boolean }> = ({ x, y, s = 1, ro }) => { const id = useUid(), f = useCurrentFrame(), d = "M-370 0 Q-376 -58 -306 -64 Q-262 -66 -240 -44 Q-206 -84 -120 -86 Q60 -94 220 -66 Q356 -50 366 -4 Q360 44 226 62 Q40 92 -120 82 Q-208 78 -240 42 Q-262 66 -308 62 Q-372 56 -370 0Z"; return <g transform={`translate(${x} ${y}) scale(${s})`}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#56666E" /><stop offset="42%" stopColor="#8FA4AC" /><stop offset="100%" stopColor="#D2E2E6" /></linearGradient><clipPath id={`${id}c`}><path d={d} /></clipPath></defs>
  <path d={d} fill={`url(#${id})`} stroke="#4A5860" strokeWidth={ro ? 9 : 7} /><path d={d} fill="none" stroke="#E8F4F6" strokeWidth={5} transform="translate(0 9)" opacity={0.75} /><g clipPath={`url(#${id}c)`} opacity={0.7}><path d={`M${-300 + Math.sin(f / 40) * 30} 90 L${-180 + Math.sin(f / 40) * 30} -90 h60 L${-240 + Math.sin(f / 40) * 30} 90Z M${60 + Math.sin(f / 40) * 30} 90 L${180 + Math.sin(f / 40) * 30} -90 h100 L${160 + Math.sin(f / 40) * 30} 90Z`} fill="#fff" opacity={0.5} /></g></g>; };
/** chiếu trải đất. Gốc = giữa */
export const ChieuDat: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string }> = ({ x, y, w = 800, h = 190, c = "#E2C98A" }) => <g><P d={`M${x - w / 2 + 30} ${y - h / 2} H${x + w / 2 - 30} L${x + w / 2} ${y + h / 2} H${x - w / 2}Z`} f={c} w={8} /><path d={`M${x - w / 2 + 40} ${y - h / 4} H${x + w / 2 - 40} M${x - w / 2 + 26} ${y} H${x + w / 2 - 26} M${x - w / 2 + 14} ${y + h / 4} H${x + w / 2 - 14}`} stroke="#B8954E" strokeWidth={5} /><path d={`M${x - w / 2 + 74} ${y - h / 2} L${x - w / 2 + 48} ${y + h / 2} M${x + w / 2 - 74} ${y - h / 2} L${x + w / 2 - 48} ${y + h / 2}`} stroke="#C8503A" strokeWidth={12} /></g>;
/** ảnh treo: ba đứa trẻ ngày bé */
export const AnhBaCon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><R x={-130} y={-90} w={260} h={180} f="#8A5230" k={8} /><rect x={-112} y={-72} width={224} height={144} fill="#F4E6C0" stroke={LN} strokeWidth={5} />{[[-66, 52, "#8A3A2C", 1.12], [2, 58, "#C2418C", 0.98], [66, 64, "#E5803A", 0.8]].map(([a, b, c, k], i) => <g key={i} transform={`translate(${a} ${b}) scale(${k})`}><path d="M-28 14 Q-26 -32 0 -34 Q26 -32 28 14Z" fill={c as string} stroke={LN} strokeWidth={5} /><circle cy={-56} r={27} fill="#EEC49E" stroke={LN} strokeWidth={5} /><path d={i === 1 ? "M-29 -44 Q-30 -88 0 -86 Q30 -88 29 -44 Q18 -70 0 -70 Q-18 -70 -29 -44Z" : "M-27 -60 Q-26 -86 0 -86 Q26 -86 27 -60 Q8 -72 -27 -60Z"} fill="#2A2226" /><circle cx={-9} cy={-54} r={3} fill={LN} /><circle cx={9} cy={-54} r={3} fill={LN} /><path d="M-8 -42 Q0 -34 8 -42" stroke={LN} strokeWidth={4} fill="none" /></g>)}</g>;

/* ---------- Mướp, cây ---------- */
/** dây mướp thả từ giàn xuống. Gốc = trên; kho = mùa đông dây khô */
export const Muop: React.FC<{ x: number; y: number; h?: number; s?: number; kho?: boolean; qua?: boolean; seed?: number }> = ({ x, y, h = 300, s = 1, kho, qua, seed = 0 }) => { const f = useCurrentFrame(), l = Math.sin(f / 26 + seed) * 8; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 0 Q${20 + l} ${h * 0.5} ${l} ${h}`} stroke={kho ? "#8A7244" : "#4A8A3A"} strokeWidth={9} fill="none" />{Array.from({ length: Math.round(h / 62) }).map((_, i) => { const yy = 24 + i * 60, k = i % 2 ? 1 : -1; if (kho && (i + seed) % 3) return null; return <g key={i} transform={`translate(${k * 24 + l * (yy / h)} ${yy}) rotate(${k * 20 + l}) scale(${0.8 + r01(i, seed + 2) * 0.4})`}><path d="M0 -10 Q30 -46 56 -22 Q80 6 46 18 Q50 46 14 42 Q-20 54 -24 22 Q-54 6 -28 -16 Q-14 -40 0 -10Z" fill={kho ? "#B8985A" : i % 3 ? "#5CA84A" : "#79C25A"} stroke={LN} strokeWidth={6} strokeLinejoin="round" /><path d="M8 34 Q12 4 0 -8" stroke={kho ? "#8A6A34" : "#357A2C"} strokeWidth={4} fill="none" /></g>; })}
  {!kho && qua !== false && <g transform={`translate(${l} ${h}) rotate(${l * 0.5})`}><path d="M-22 0 Q-34 90 -22 170 Q0 196 22 170 Q34 90 22 0 Q0 -16 -22 0Z" fill="#8CC85A" stroke={LN} strokeWidth={7} /><path d="M-8 10 Q-14 90 -8 168 M9 10 Q15 90 9 168" stroke="#4A8A3A" strokeWidth={5} fill="none" /></g>}
  {!kho && <g transform={`translate(${-34 + l * 0.4} ${h * 0.44})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-22} rx={15} ry={22} fill="#FFD633" stroke={LN} strokeWidth={5} transform={`rotate(${a})`} />)}<circle r={10} fill="#F09A1E" stroke={LN} strokeWidth={4} /></g>}</g>; };
