import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Chu, clamp, Khoi, MayTroi, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Quan chấm con anh vào biên chế" (23/12/2026): đồ dùng chung của các file QuanCham*.tsx.
 * TỜ QUYẾT ĐỊNH: <QuyetDinh dau> dấu là vòng tròn đỏ trơn (không chữ, không biểu trưng), nhạt dần theo tháng: 1 đỏ son, 0,45 hồng, 0,12 gần mất.
 * BÀN TAY: <BanTay> (lòng tay thợ nứt nẻ) và <InTay> (vết bụi trắng trên án) dùng CHUNG một dáng năm ngón, để người xem nhận ra. Dấu tay màu trắng, không đỏ.
 * ÁO SƠ MI TRẮNG: <AoTrang>. BAO XI: <BaoXi>. Vùng Hậu Lộc: đồng bằng ven biển, lúa, hàng phi lao xa. */
export { Bui, Chu, clamp, FONT, Khoi, Lua, MayTroi, P, Quang, R, r01, useHas, useHien } from "./ToSoChung";
export { H, LN, W };
export const useUid = () => `quanCham-${uidGoc()}-`;
export const DA_DAU = "#B07A50", DA_VIET = "#D9A67C", DA_CHUYEN = "#F0CDAE", DA_BM = "#E2BE9C", TRANG = "#FBFBF6", DODAU = "#B9C08A", BUI = "#ECE8E0", DO_ = "#B8281E", KIM = "#F2C040";
export const len = (f: number, a: number, b: number, x0: number, x1: number) => interpolate(f, [a, b], [x0, x1], clamp);

/* ---------- Dàn vai vẽ trong nền (khớp K.CAST ở scripts/build-quan-cham-bien-che.py) ---------- */
const D = "#1D1820";
const DAU: CharacterLook = { hair: "short", hairColor: "#8E8A88", skin: "#B07A50", shirt: "#6F7D4A", pants: "#4A4238", collar: "canh", wrinkles: true, build: "thin" };
const VIET: CharacterLook = { hair: "messy", hairColor: D, skin: "#D9A67C", shirt: "#FBFBF6", pants: "#2C3856", tap: "quanChamSoMi" };
const CHUYEN: CharacterLook = { hair: "short", hairColor: "#2A2430", skin: "#F0CDAE", shirt: "#4A3F78", robe: "#4A3F78", pants: "#F4F1EA", trim: "#F2C040", build: "stout", tap: "quanChamGam quanChamKinh" };
const VANG: CharacterLook = { ...CHUYEN, shirt: "#F0B62C", robe: "#F0B62C", pants: "#F0B62C", trim: undefined, belt: "#A8281E", hauDong: true, thread: "#FFF4C0", headwear: "khanDong", hatColor: "#F6C234", tap: "quanChamKinh" };
export const QC: Record<string, CharacterLook> = {
  dau: DAU, dauThe: { ...DAU, shirt: "#22202C", robe: "#22202C", pants: "#E9E4D8", headwear: "khanDong", hatColor: "#22202C", collar: undefined, tap: "quanChamThe" }, dauLa: { ...DAU, prop: "tap:quanChamBanLa" },
  viet: VIET, vietBui: { ...VIET, tay: "#ECE8E0", trim: "#CFCAC0" }, vietTho: { ...VIET, shirt: "#D9A67C", tap: "quanChamBaLo", tay: "#ECE8E0" }, vietBH: { ...VIET, shirt: "#4E7FA8", tap: "quanChamBaoHo" },
  chuyen: CHUYEN, vang: VANG, vangTran: { ...VANG, headwear: undefined, tham: true },
  h1: { hair: "short", hairColor: "#6A646A", skin: "#C08A62", shirt: "#7C8CA4", pants: "#3B3540", wrinkles: true, collar: "soMi" }, h2: { hair: "bun", hairColor: "#5A5054", skin: "#D8A880", shirt: "#A84E78", pants: "#2F2A33", wrinkles: true }, h3: { hair: "short", hairColor: D, skin: "#D29A70", shirt: "#D8783A", pants: "#34343E", build: "stout" },
  h4: { hair: "long", hairColor: D, skin: "#EBC09A", shirt: "#3E8A72", pants: "#3B3540" }, h5: { hair: "short", hairColor: "#CFCBC6", skin: "#BC8660", shirt: "#C8B48E", pants: "#4A4448", wrinkles: true, build: "thin" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#2F6E68", robe: "#2F6E68", pants: "#F4F1EA", headwear: "khanVan", hatColor: "#1E4A46" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#8E2A3E", robe: "#8E2A3E", pants: "#E8E4DA", headwear: "khanDong", hatColor: "#5E1A28" },
  cv: { hair: "short", hairColor: "#D8D4CC", skin: "#D6A880", shirt: "#2A2A34", robe: "#2A2A34", pants: "#E9E4D8", headwear: "khanDong", prop: "dan", wrinkles: true },
  cb: { hair: "bun", hairColor: D, skin: "#EBC09A", shirt: "#BFD6E8", pants: "#2A3448", collar: "soMi", glasses: true }, ca: { hair: "short", hairColor: D, skin: "#DBAE86", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" }, ca2: { hair: "bun", hairColor: D, skin: "#EBC09A", shirt: "#6E8A4E", pants: "#5A7440", collar: "quanPhuc" },
  vest: { hair: "short", hairColor: "#3A3438", skin: "#E8C09C", shirt: "#2A3450", pants: "#2A3450", tap: "quanChamVest" }, vest2: { hair: "bun", hairColor: "#3A2A2A", skin: "#F0CDAE", shirt: "#7A2A3A", pants: "#2A2430", tap: "quanChamVest" },
  tho1: { hair: "short", hairColor: D, skin: "#A8704A", shirt: "#D8B04A", pants: "#4A5260", headwear: "muBaoHo", tap: "quanChamBao" }, tho2: { hair: "messy", hairColor: D, skin: "#B07850", shirt: "#8A6A8E", pants: "#3A3A40", headwear: "nonLa" },
  x1: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#6A5478", pants: "#2F2A33", wrinkles: true }, x2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#4E7A9A", pants: "#3B3540" }, x3: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#D8A03A", pants: "#2F2A33" },
};
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; talk?: boolean; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, talk, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...QC[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>
);

/* ---------- Bàn tay ---------- */
const NGON: [string, number][] = [["M-74 -70 L-104 -276", 62], ["M-24 -90 L-30 -328", 64], ["M28 -86 L48 -300", 60], ["M76 -60 L118 -226", 50], ["M-84 70 Q-160 30 -200 -66", 66]];
const LONG = "M-108 -84 Q-128 60 -86 176 Q0 204 86 176 Q124 60 104 -84 Q0 -128 -108 -84Z";
/** BÀN TAY xòe, ngón hướng lên. Gốc = giữa lòng tay; rộng ~330, cao ~560 (từ -360 tới 200). tho = chai, nứt, bụi trắng trong kẽ; mu = nhìn mu bàn tay; ao = màu tay áo (cánh tay đi xuống) */
export const BanTay: React.FC<{ x: number; y: number; s?: number; r?: number; lat?: boolean; da?: string; tho?: boolean; mu?: boolean; ao?: string; co?: string; sx?: number; nhan?: boolean; dai?: number }> = ({ x, y, s = 1, r = 0, lat, da = DA_VIET, tho, mu, ao, co, sx = 1, nhan, dai = 900 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${(lat ? -s : s) * sx} ${s})`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-76 150 L-90 480 H90 L76 150Z" fill={da} stroke={LN} strokeWidth={15} />
    {ao && <g><path d={`M-118 400 L-190 ${400 + dai} H190 L118 400Z`} fill={ao} stroke={LN} strokeWidth={12} /><path d="M-118 400 L-128 474 H128 L118 400Z" fill={co ?? ao} stroke={LN} strokeWidth={10} /><circle cx={84} cy={438} r={10} fill="#fff" stroke={LN} strokeWidth={4} /><path d={`M-60 520 L-90 ${400 + dai} M50 540 L70 ${400 + dai}`} stroke="#000" strokeOpacity={0.14} strokeWidth={12} fill="none" /></g>}
    <g fill="none" stroke={LN}>{NGON.map(([d, w], i) => <path key={i} d={d} strokeWidth={w + 15} />)}<path d={LONG} strokeWidth={15} /></g>
    <g fill="none" stroke={da}>{NGON.map(([d, w], i) => <path key={i} d={d} strokeWidth={w} />)}</g><path d={LONG} fill={da} />
    <g fill="none" stroke={LN} strokeWidth={6}><path d="M-50 -92 L-54 -130 M2 -98 V-136 M54 -88 L62 -126" /></g>
    {mu ? <g fill="none"><path d="M-70 -30 L-78 -80 M-22 -40 L-24 -96 M28 -36 L32 -90 M70 -20 L82 -66" stroke="#000" strokeOpacity={0.2} strokeWidth={9} />{[[-106, -286, -8], [-30, -338, 0], [50, -310, 8], [120, -234, 14], [-202, -72, -26]].map(([a, b, q], i) => <rect key={i} x={a - 17} y={b - 18} width={34} height={42} rx={14} fill={tho ? "#D8C8B0" : "#FBE6D4"} stroke={LN} strokeWidth={5} transform={`rotate(${q} ${a} ${b})`} />)}{tho && <g stroke="#7A4630" strokeWidth={5}><path d="M-92 -180 l18 10 M-40 -210 l24 6 M36 -190 l22 -4 M96 -150 l16 -4 M-60 40 q30 -16 60 0 M-10 90 q30 -14 58 2" /></g>}</g>
      : <g fill="none"><path d="M-104 -20 Q-10 -56 60 -96 M-96 40 Q0 0 96 -34 M-52 -76 Q-10 60 -56 168" stroke="#8E5A3C" strokeWidth={7} opacity={0.75} /><path d="M-110 -160 l40 -6 M-118 -216 l38 -6 M-56 -190 h54 M-58 -258 h54 M10 -180 l52 5 M16 -240 l52 5 M72 -128 l36 10 M84 -174 l36 10" stroke="#8E5A3C" strokeWidth={5} opacity={0.7} /></g>}
    {tho && !mu && <g><g fill="#E9C48E" stroke="#A8743E" strokeWidth={5}>{[[-74, -66, 24], [-22, -86, 25], [30, -80, 23], [74, -54, 20], [66, 110, 26]].map(([a, b, q], i) => <ellipse key={i} cx={a} cy={b} rx={q} ry={q * 0.72} />)}</g>
      {/* vết nứt: khe sẫm, bụi trắng bám mép */}
      {["M-96 -8 l22 14 l10 -8 l26 20 l18 -4", "M-40 62 l26 8 l8 16 l30 2 l20 18", "M34 24 l24 -10 l14 10 l20 -14", "M-112 -196 l22 8 l12 -6", "M-52 -230 l18 8 l18 -10 l10 8", "M18 -214 l20 10 l22 -8", "M82 -152 l18 8 l12 -4", "M-170 -14 l24 -4 l10 14", "M-66 130 l28 -10 l18 10"].map((d, i) => <g key={i} fill="none"><path d={d} stroke={BUI} strokeWidth={19} opacity={0.85} /><path d={d} stroke="#6E2E20" strokeWidth={7} /></g>)}
      {Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={(r01(i, 3) - 0.5) * 210} cy={-120 + (r01(i, 4) - 0.42) * 400} r={3 + r01(i, 5) * 6} fill={BUI} opacity={0.75} />)}<g fill="none" stroke={BUI} strokeWidth={15} opacity={0.6}><path d="M-122 -290 q16 -14 34 0 M-48 -344 q18 -14 36 0 M32 -316 q18 -12 34 2 M108 -240 q14 -8 26 4" /></g></g>}
    {nhan && <g><path d="M12 -150 l66 7" stroke={LN} strokeWidth={34} strokeLinecap="butt" /><path d="M13 -150 l64 7" stroke="#F2C040" strokeWidth={22} strokeLinecap="butt" /><path d="M46 -190 l24 26 l-28 24 l-24 -28Z" fill="#D8322A" stroke={LN} strokeWidth={6} /></g>}
  </g>
);
/** VẾT BÀN TAY BỤI TRẮNG: cùng dáng với BanTay (kiểu tay chống xuống). det = nét dẹt theo phối cảnh mặt án. mo = độ rõ */
export const InTay: React.FC<{ x: number; y: number; s?: number; r?: number; det?: number; mo?: number; xoa?: number }> = ({ x, y, s = 1, r = 0, det = 1, mo = 1 }) => {
  const id = useUid();
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * det}) rotate(${r})`} opacity={mo} strokeLinecap="round">
      <defs><mask id={id} maskUnits="userSpaceOnUse" x={-300} y={-420} width={640} height={700}><g fill="none" stroke="#fff">{NGON.map(([d, w], i) => <path key={i} d={d} strokeWidth={w - 4} />)}</g><path d={LONG} fill="#fff" />
        {/* chỗ không chạm mặt án: khớp ngón, hõm lòng tay */}
        <g fill="none" stroke="#000" strokeWidth={12}><path d="M-128 -150 l60 -10 M-134 -212 l60 -10 M-62 -176 h70 M-64 -246 h70 M4 -166 l68 6 M10 -228 l68 6 M58 -118 l58 14 M70 -164 l58 14 M-176 34 l34 -58" strokeWidth={13} /><path d="M-116 -92 Q0 -140 112 -92" strokeWidth={15} /></g></mask></defs>
      {Array.from({ length: 70 }).map((_, i) => { const a = r01(i, 1) * 6.28, q = 150 + r01(i, 2) * 170; return <circle key={i} cx={Math.cos(a) * q * 0.9 - 20} cy={-70 + Math.sin(a) * q * 1.3} r={2 + r01(i, 3) * 5} fill={BUI} opacity={0.5} />; })}
      <g mask={`url(#${id})`}><rect x={-300} y={-420} width={640} height={700} fill="#F8F6F0" />{/* hạt bụi xám nhạt: không để lộ nền đỏ trong lòng bàn tay */}{Array.from({ length: 170 }).map((_, i) => <circle key={i} cx={(r01(i, 1) - 0.5) * 400} cy={-360 + r01(i, 2) * 560} r={3 + r01(i, 7) * 9} fill={i % 3 ? "#DAD5CB" : "#C6C0B6"} opacity={0.75} />)}</g>
    </g>
  );
};

/* ---------- Giấy tờ ---------- */
/** TỜ QUYẾT ĐỊNH. Gốc = giữa tờ, 640 × 880. dau = độ đậm con dấu 0–1; bac = giấy ngả màu */
export const QuyetDinh: React.FC<{ x: number; y: number; s?: number; r?: number; dau?: number; bac?: boolean; bong?: boolean }> = ({ x, y, s = 1, r = 0, dau = 1, bac, bong = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{bong && <rect x={-304} y={-420} width={640} height={880} fill="#000" opacity={0.25} />}
    <R x={-320} y={-440} w={640} h={880} f={bac ? "#EFE8D4" : "#FFFEF8"} k={9} />{bac && <path d="M-316 0 H316 M0 -436 V436" stroke="#C8BC9C" strokeWidth={5} opacity={0.7} />}
    <path d="M-280 -388 h190 M-262 -360 h150 M70 -388 h210 M96 -360 h160" stroke="#8A94A0" strokeWidth={8} strokeLinecap="round" /><Chu x={0} y={-262} s={76} b={900} a="middle">QUYẾT ĐỊNH</Chu><Chu x={0} y={-214} s={32} b={600} a="middle" c="#4A4650">về việc nhận người vào làm</Chu>
    <Chu x={-270} y={-120} s={36} b={600} c="#4A4650">Nhận ông:</Chu><Chu x={-76} y={-120} s={42} b={900}>ĐẶNG VĂN VIỆT</Chu>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-270 ${-66 + i * 46} h${[540, 510, 540, 460, 300][i]}`} stroke="#A8B0BA" strokeWidth={8} strokeLinecap="round" />)}
    <Chu x={150} y={206} s={32} b={800} a="middle">NGƯỜI KÝ</Chu><path d="M70 330 q30 -90 60 -20 q10 40 34 -30 q16 -40 26 10 q8 34 56 -26 M60 352 q90 -20 190 -10" stroke="#2A3E8E" strokeWidth={8} fill="none" strokeLinecap="round" />
    {/* con dấu: vòng tròn trơn */}
    <g opacity={dau} transform="rotate(-9 96 300)"><circle cx={96} cy={300} r={104} fill="#D8201A" fillOpacity={0.2} stroke="#D8201A" strokeWidth={17} /><circle cx={96} cy={300} r={78} fill="none" stroke="#D8201A" strokeWidth={8} /><circle cx={96} cy={300} r={30} fill="#D8201A" fillOpacity={0.55} /></g>
  </g>
);
/** ÁO SƠ MI TRẮNG treo móc hoặc trải phẳng, nhìn thẳng. Gốc = giữa cổ áo; rộng ~520, cao ~620. mau đổi được thành áo bảo hộ, va = miếng vá vai */
export const AoTrang: React.FC<{ x: number; y: number; s?: number; r?: number; mau?: string; moc?: boolean; va?: boolean; toi?: boolean; ban?: boolean }> = ({ x, y, s = 1, r = 0, mau = TRANG, moc, va, toi, ban }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {moc && <path d="M0 -10 V-56 Q0 -92 26 -92 Q50 -88 42 -62" stroke={LN} strokeWidth={11} fill="none" />}
    <path d="M-150 26 L-262 380 L-186 410 L-128 210Z M150 26 L262 380 L186 410 L128 210Z" fill={mau} stroke={LN} strokeWidth={9} /><path d="M-256 356 L-182 386 M256 356 L182 386" stroke={LN} strokeWidth={6} />
    <path d="M-66 -8 L-152 26 L-136 600 Q0 624 136 600 L152 26 L66 -8 Q0 34 -66 -8Z" fill={mau} stroke={LN} strokeWidth={9} /><path d="M-96 180 Q-84 380 -100 580 M92 200 Q80 400 98 580" stroke="#000" strokeOpacity={0.13} strokeWidth={13} fill="none" />
    {va && <g><path d="M-150 30 L-62 -4 L-52 96 L-150 116Z M150 30 L62 -4 L52 96 L150 116Z" fill="#C8783A" stroke={LN} strokeWidth={6} /><path d="M-138 42 L-72 16 L-64 84 L-138 102Z M138 42 L72 16 L64 84 L138 102Z" fill="none" stroke="#FFF0C8" strokeWidth={5} strokeDasharray="13 10" /></g>}
    <path d="M-66 -10 L0 60 L-34 104 L-88 14Z M66 -10 L0 60 L34 104 L88 14Z" fill={mau} stroke={LN} strokeWidth={8} /><path d="M0 60 V608" stroke={LN} strokeWidth={6} />{[130, 220, 310, 400, 490].map((b) => <circle key={b} cx={13} cy={b} r={8} fill="#E4E8EC" stroke={LN} strokeWidth={4} />)}
    <path d="M44 170 H118 V250 L81 270 L44 250Z" fill={mau} stroke={LN} strokeWidth={6} />{va && <path d="M-118 170 H-44 V262 H-118Z" fill={mau} stroke={LN} strokeWidth={6} />}{ban && <g fill="#B8B2A8" opacity={0.7}>{Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={(r01(i, 1) - 0.5) * 250} cy={120 + r01(i, 2) * 460} r={4 + r01(i, 3) * 10} />)}</g>}
    {toi && <path d="M-66 -8 L-152 26 L-262 380 L-186 410 L-140 290 L-136 600 Q0 624 136 600 L140 290 L186 410 L262 380 L152 26 L66 -8 Q0 34 -66 -8Z" fill="#1E2A5A" opacity={0.42} />}
  </g>
);
/** bao xi măng nằm: gốc = giữa đáy, rộng 260 cao 110 */
export const BaoXi: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><P d="M-128 -4 Q-140 -50 -124 -100 Q0 -118 124 -100 Q140 -50 128 -4 Q0 10 -128 -4Z" f="#C9BFA8" w={7} /><path d="M-122 -92 Q-100 -50 -120 -10 M122 -92 Q100 -50 120 -10" stroke="#8A7E66" strokeWidth={5} fill="none" /><rect x={-76} y={-80} width={152} height={52} fill="#3E6EA0" stroke={LN} strokeWidth={5} /><Chu x={0} y={-43} s={31} b={900} a="middle" c="#fff">XI MĂNG</Chu></g>;
export const DongXi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[[-140, 0, 0], [130, 0, 1], [-10, -104, -2], [250, -104, 3], [110, -208, 0]].map(([a, b, r], i) => <BaoXi key={i} x={a} y={b} r={r} />)}<ellipse cx={0} cy={8} rx={330} ry={18} fill={BUI} opacity={0.5} /></g>;
/** xe đạp nhìn ngang, đầu quay phải; gốc = mặt đất giữa hai bánh, dài ~560 */
export const XeDap: React.FC<{ x: number; y: number; s?: number; lat?: boolean; lan?: boolean }> = ({ x, y, s = 1, lat, lan }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
  {[-170, 170].map((a) => <g key={a} transform={`translate(${a} -112)`}><circle r={108} stroke={LN} strokeWidth={17} /><circle r={94} stroke="#C8CED4" strokeWidth={5} /><g transform={`rotate(${lan ? f * 7 : 12})`}>{[0, 30, 60, 90, 120, 150].map((q) => <path key={q} d="M0 -92 V92" stroke="#9AA4AC" strokeWidth={3} transform={`rotate(${q})`} />)}</g><circle r={12} fill="#6A7076" stroke={LN} strokeWidth={5} /></g>)}
  {["#17131A", "#C8402E"].map((c, i) => <path key={c} d="M-170 -112 L-60 -256 L110 -262 L-10 -112 H-170 M-60 -256 L-10 -112 M110 -262 L170 -112 M110 -262 L96 -330 M-60 -256 L-74 -300" stroke={c} strokeWidth={i ? 11 : 23} />)}
  <P d="M-122 -304 Q-74 -326 -30 -302 L-46 -286 H-108Z" f="#3A2A24" w={6} /><path d="M96 -330 Q120 -360 158 -340 M96 -330 L60 -338" stroke={LN} strokeWidth={14} /><circle cx={-10} cy={-112} r={30} stroke={LN} strokeWidth={9} fill="#8A9298" /><path d="M-10 -112 L18 -62 M2 -60 H36" stroke={LN} strokeWidth={10} /><path d="M-270 -238 H-110" stroke={LN} strokeWidth={13} /></g>; };

/* ---------- Trời, đồng ---------- */
export type Gio = "ngay" | "som" | "chieu" | "dem";
export const gioOf = (has: (k: string) => boolean): Gio => (["dem", "chieu", "som"] as Gio[]).find((k) => has(k)) ?? "ngay";
export const TROI: Record<Gio, string[]> = { ngay: ["#5EB4E0", "#BFE6F0", "#F4F6DC"], som: ["#7CB8D8", "#F8D8B0", "#FFF0C0"], chieu: ["#5A5490", "#E88A6A", "#FFD08A"], dem: ["#0A1030", "#18224A", "#2E3A66"] };
export const Troi: React.FC<{ g: Gio; y: number; mx?: number }> = ({ g, y, mx = 800 }) => { const id = useUid(), f = useCurrentFrame(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{TROI[g].map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient></defs><rect x={-140} y={-140} width={W + 280} height={y + 170} fill={`url(#${id})`} />
  {g === "dem" ? <g>{Array.from({ length: 44 }).map((_, i) => <circle key={i} cx={r01(i, 1) * W} cy={r01(i, 2) * y * 0.8} r={2 + r01(i, 3) * 3} fill="#DCE6FF" opacity={0.4 + 0.4 * Math.sin(f / 14 + i)} />)}<Quang x={mx} y={230} r={260} k={0.6} c="#C8D8FF" /><circle cx={mx} cy={230} r={56} fill="#FBF4D8" /></g> : <MayTroi y={g === "ngay" ? 260 : 330} c={g === "chieu" ? "#FFD0B0" : "#fff"} o={0.8} />}
  {(g === "som" || g === "chieu") && <g><Quang x={mx} y={y - 150} r={480} k={1.2} c="#FFC060" /><circle cx={mx} cy={y - 150} r={74} fill="#FFF0B8" /></g>}</g>; };
/** hàng phi lao xa ven biển, đáy ở y */
export const PhiLao: React.FC<{ y: number; g: Gio; h?: number }> = ({ y, g, h = 150 }) => { const f = useCurrentFrame(), c = { ngay: "#4E8A6A", som: "#7A9E80", chieu: "#6A4A5E", dem: "#121A30" }[g]; return <g fill={c}>{Array.from({ length: 24 }).map((_, i) => { const x = -60 + i * 52, k = h * (0.6 + r01(i, 5) * 0.6); return <path key={i} d={`M${x - 26} ${y} Q${x - 20} ${y - k * 0.6} ${x + Math.sin(f / 30 + i) * 5} ${y - k} Q${x + 24} ${y - k * 0.5} ${x + 30} ${y}Z`} />; })}<rect x={-140} y={y - 16} width={W + 280} height={22} /></g>; };
/** khóm lúa; gốc = chân. c = màu lá, bong = màu bông (không có = lúa non) */
export const Lua1: React.FC<{ x: number; y: number; s: number; c: string; bong?: string; i: number }> = ({ x, y, s, c, bong, i }) => { const f = useCurrentFrame(), g = Math.sin(f / 24 + i * 0.7) * 6; return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">{[-24, -8, 8, 24].map((a, k) => <path key={k} d={`M${a * 0.3} 0 Q${a} -50 ${a * 1.7 + g} -${bong ? 96 : 74}`} stroke={c} strokeWidth={9} />)}{bong && [-24, 6, 26].map((a, k) => <path key={k} d={`M${a * 1.5 + g} -92 q${a < 0 ? -20 : 20} -22 ${a < 0 ? -34 : 34} 14`} stroke={bong} strokeWidth={13} strokeDasharray="3 10" />)}</g>; };
export const VI = (i: number, n: number, y0: number, y1: number): [number, number, number] => { const t = i / n, q = t * t; return [((i * 0.618) % 1) * 1240 - 80, y0 + q * (y1 - y0), 0.45 + q * 1.5]; };
/** cửa sổ, đèn tuýp, viền tối bốn góc */
export const Oi: React.FC<{ k?: number }> = ({ k = 0.35 }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="75%"><stop offset="55%" stopColor="#140A1E" stopOpacity={0} /><stop offset="100%" stopColor="#140A1E" stopOpacity={k} /></radialGradient></defs><rect x={-140} y={-140} width={W + 280} height={H + 280} fill={`url(#${id})`} /></g>; };
export const Nen1: React.FC<{ x: number; y: number; i?: number; s?: number }> = ({ x, y, i = 0, s = 1 }) => { const f = useCurrentFrame() + i * 11; return <g transform={`translate(${x} ${y}) scale(${s})`}><Quang x={0} y={-84} r={120} k={0.9} c="#FFC050" /><rect x={-9} y={-62} width={18} height={62} fill="#D8322A" stroke={LN} strokeWidth={4} /><path d={`M0 -62 Q-13 -80 ${Math.sin(f / 4) * 3} -106 Q13 -80 0 -62Z`} fill="#FFD860" stroke="#F08A2E" strokeWidth={3} /></g>; };
export const LuHuong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-40 0 Q-54 -50 -44 -62 H44 Q54 -50 40 0Z" f="#E8ECF4" w={6} /><path d="M-40 -34 q20 -14 40 0 t40 0" stroke="#3E6EB0" strokeWidth={5} fill="none" />{[-16, 0, 16].map((a) => <g key={a}><path d={`M${a * 0.6} -62 L${a} -140`} stroke="#C83A2A" strokeWidth={5} /><circle cx={a} cy={-142} r={5} fill="#FFB84A" /></g>)}<Khoi x={0} y={-148} h={300} o={0.32} /></g>;
