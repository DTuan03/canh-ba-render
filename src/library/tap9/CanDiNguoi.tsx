import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Character, Hair, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";

/* Tập "Thầy phán có căn đi xa" (can-di-xa, 23/12/2026): NGƯỜI, áo mũ, đồ cầm tay. Đồ vật, bối cảnh ở CanDiChung.tsx và các file CanDi*.tsx.
 * Học khung từ GiaMuNguoi.tsx (miệng nghiêm theo nhịp giọng, người vẽ sẵn Ng, rối Roi). */
const L = "#2B2233";
export const useUid = () => `canDi-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
/* ---------- miệng khi nói: lấy đúng nhịp giọng của cảnh số n (đếm từ 1 trong story) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy (mỗi cặp chỉ dùng một lần trong tập) */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `canDi${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
/** miệng há mà vẫn nghiêm, buồn: vòm trên cong, mép trễ xuống */
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** canDiMieng<n>: miệng nghiêm đè lên người nói ở cảnh story n, tự khớp nhịp giọng (script dựng tự gắn) */
const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`canDiMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- đồ cầm tay (gốc = bàn tay), áo mũ vẽ đè ---------- */
/** QUẠT ÔNG khép: nan tre vàng sẫm, đầu quạt viền đỏ, bó chặt (điềm 2: không xòe được) */
export const QuatKhep: React.FC<{ s?: number; r?: number; run?: number; f?: number }> = ({ s = 1, r = 0, run = 0, f = 0 }) => <g transform={`rotate(${r + Math.sin(f * 1.7) * run}) scale(${s})`} strokeLinejoin="round"><path d="M-6 0 L-16 -150 Q0 -162 16 -150 L6 0Z" fill="#F2C24A" stroke={L} strokeWidth={3} /><path d="M-16 -150 Q0 -162 16 -150 L14 -128 Q0 -138 -14 -128Z" fill="#C8281E" stroke={L} strokeWidth={2.4} />{[-9, -3, 3, 9].map((a) => <path key={a} d={`M${a * 0.3} -4 L${a} -128`} stroke="#A8761E" strokeWidth={1.6} />)}<circle cy={-6} r={5} fill="#7A4A1E" stroke={L} strokeWidth={2} /></g>;
/** QUẠT ÔNG xòe: giấy vàng, viền đỏ, nan tre; mo 0..1 độ xòe */
export const QuatMo: React.FC<{ s?: number; r?: number; mo?: number }> = ({ s = 1, r = 0, mo = 1 }) => { const a = 12 + 68 * mo; const pt = (g: number, d: number) => `${Math.sin((g * Math.PI) / 180) * d} ${-Math.cos((g * Math.PI) / 180) * d}`; return <g transform={`rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d={`M${pt(-a, 160)} A160 160 0 0 1 ${pt(a, 160)} L${pt(a, 60)} A60 60 0 0 0 ${pt(-a, 60)}Z`} fill="#F6CC52" stroke={L} strokeWidth={3} /><path d={`M${pt(-a, 150)} A150 150 0 0 1 ${pt(a, 150)}`} stroke="#C8281E" strokeWidth={9} fill="none" />{vach(9).map((_, i) => { const g = -a + (2 * a * i) / 8; return <path key={i} d={`M0 0 L${pt(g, 158)}`} stroke="#A8761E" strokeWidth={1.6} opacity={0.8} />; })}<path d={`M${pt(-a * 0.5, 100)} A100 100 0 0 1 ${pt(a * 0.5, 100)}`} stroke="#E89A2A" strokeWidth={4} fill="none" /><circle r={6} fill="#7A4A1E" stroke={L} strokeWidth={2} /></g>; };
/** bộ hồ sơ: bìa nhựa xanh trong, ảnh thẻ ghim góc */
export const HoSo: React.FC<{ s?: number; r?: number; mau?: string }> = ({ s = 1, r = 0, mau = "#6EB8E0" }) => <g transform={`rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-60} y={-80} width={120} height={160} rx={4} fill="#FBF8EE" stroke={L} strokeWidth={3} />{[-50, -36, -22, -8, 6, 20, 34].map((y) => <path key={y} d={`M-46 ${y} H${y % 28 ? 44 : 24}`} stroke="#9A9AA8" strokeWidth={3} />)}<rect x={14} y={-72} width={36} height={46} fill="#DCE8F4" stroke={L} strokeWidth={2} /><circle cx={32} cy={-56} r={9} fill="#5A4A44" /><path d="M20 -28 Q32 -44 44 -28Z" fill="#3E5A8A" /><path d="M18 -78 V-66" stroke="#B8BEC8" strokeWidth={4} /><rect x={-64} y={-84} width={128} height={168} rx={6} fill={mau} opacity={0.28} stroke={L} strokeWidth={3} /></g>;
const Giay4: React.FC = () => <g transform="translate(4 -26) rotate(-8)" strokeLinejoin="round"><rect x={-30} y={-38} width={60} height={76} fill="#F6F0DC" stroke={L} strokeWidth={2.6} /><path d="M-30 0 H30 M0 -38 V38" stroke="#C8BC9A" strokeWidth={2} /><path d="M-22 -28 H-4 M-22 -20 H-6 M6 -28 H22 M6 -20 H20 M-22 10 H-6 M6 10 H22" stroke="#7A7A8A" strokeWidth={2} /><circle cx={14} cy={26} r={8} fill="none" stroke="#C8281E" strokeWidth={2} /></g>;
const DienThoai: React.FC<{ f: number; sang?: string }> = ({ f, sang = "#BFE4FF" }) => <g transform="translate(2 -34) rotate(-6)" strokeLinejoin="round"><circle r={40} fill={sang} opacity={0.18 + 0.05 * Math.sin(f / 6)} /><rect x={-18} y={-34} width={36} height={68} rx={6} fill="#1A1C24" stroke={L} strokeWidth={2.6} /><rect x={-14} y={-28} width={28} height={54} rx={2} fill={sang} /><path d="M-10 -20 H10 M-10 -12 H10 M-10 -4 H10 M-10 4 H10 M-10 12 H4" stroke="#5A7A9A" strokeWidth={2} /><path d="M-10 20 H10" stroke="#D02A1A" strokeWidth={3} /></g>;
const ToRoi: React.FC = () => <g transform="translate(6 -30) rotate(6)" strokeLinejoin="round"><rect x={-34} y={-44} width={68} height={88} fill="#FFFDF6" stroke={L} strokeWidth={2.6} /><rect x={-34} y={-44} width={68} height={22} fill="#D8322A" /><circle cx={0} cy={2} r={14} fill="#E8483A" /><path d="M-24 24 H24 M-24 32 H14" stroke="#3A4A6A" strokeWidth={3} /></g>;
const Xeng: React.FC<{ f: number }> = ({ f }) => <g transform={`rotate(${-30 + Math.sin(f / 9) * 6})`} strokeLinejoin="round"><path d="M0 -60 L0 120" stroke={L} strokeWidth={10} strokeLinecap="round" /><path d="M0 -60 L0 120" stroke="#B88A4A" strokeWidth={5} strokeLinecap="round" /><path d="M-26 116 H26 L22 190 Q0 204 -22 190Z" fill="#8A9298" stroke={L} strokeWidth={3} /><path d="M-18 150 Q0 140 18 150" stroke="#D8B878" strokeWidth={8} /></g>;
const PhongBi: React.FC = () => <g transform="translate(4 -24) rotate(-10)"><rect x={-34} y={-22} width={68} height={44} rx={3} fill="#FFFAEE" stroke={L} strokeWidth={2.6} /><path d="M-32 -20 L0 4 L32 -20" fill="none" stroke={L} strokeWidth={2.2} /></g>;
const Thuoc: React.FC<{ f: number }> = ({ f }) => <g transform={`rotate(${-50 + Math.abs(Math.sin(f / 6)) * 18})`}><rect x={-5} y={-150} width={10} height={160} rx={2} fill="#E8C878" stroke={L} strokeWidth={2.4} />{[-130, -100, -70, -40].map((y) => <path key={y} d={`M-5 ${y} H1`} stroke={L} strokeWidth={1.6} />)}</g>;
/** áo the thầy Lý: hoa văn tròn chìm (không chữ), cổ trong trắng */
const AoThe: React.FC<{ back: boolean }> = ({ back }) => <g>{!back && <path d="M86 131 L100 152 L114 131" stroke="#F4F1EA" strokeWidth={6} fill="none" />}<g fill="none" stroke="#4A5274" strokeWidth={2.2}>{[[76, 178], [124, 178], [100, 206], [76, 236], [124, 236]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={8} /><circle cx={x} cy={y} r={3} /></g>)}</g></g>;
/** KHĂN XẾP VÀNG giá Ông Mười: hoa văn tròn thêu đỏ giữa trán (hoa văn tròn, không vẽ chữ Hán) */
const KhanTho: React.FC<{ back: boolean }> = ({ back }) => back ? <path d="M54 50 Q100 30 146 50" stroke="#C8281E" strokeWidth={3} fill="none" /> : <g strokeLinejoin="round"><path d="M50 62 Q100 40 150 62" stroke="#C8281E" strokeWidth={3} fill="none" /><circle cx={100} cy={44} r={13} fill="#FBE08A" stroke="#C8281E" strokeWidth={3} /><circle cx={100} cy={44} r={7} fill="none" stroke="#C8281E" strokeWidth={2.4} /><path d="M93 44 H107 M100 37 V51" stroke="#C8281E" strokeWidth={2} />{[70, 130].map((x) => <circle key={x} cx={x} cy={52} r={4} fill="#C8281E" />)}</g>;
/** sổ ghi nợ thò ở túi áo ngực ông Thìn */
const SoNo: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><rect x={112} y={156} width={26} height={34} rx={2} fill="#3E6AA8" stroke={L} strokeWidth={2.2} /><path d="M108 170 H142 V194 H108Z" fill="#7A5A3E" stroke={L} strokeWidth={2.2} /></g>;
/** áo hầu dâng trắng viền vàng (đứng hầu, dâng quạt mới) */
const QuatMoi: React.FC = () => <g transform="translate(0 -6)"><QuatKhep s={0.62} r={-10} /></g>;

export type Lop = DoTap & { sau?: React.FC<{ f: number }> };
export const LOP: Record<string, Lop> = {
  canDiThe: { than: ({ back }) => <AoThe back={back} /> },
  canDiTho: { dau: ({ back }) => <KhanTho back={back} /> },
  canDiSoNo: { than: ({ back }) => <SoNo back={back} /> },
  canDiQuatKhep: { tay: ({ f }) => <QuatKhep s={0.7} r={-8} f={f} /> },
  canDiQuatRun: { tay: ({ f }) => <QuatKhep s={0.7} r={-8} f={f} run={4} /> },
  canDiQuatMo: { tay: () => <g transform="translate(0 -10)"><QuatMo s={0.62} r={-20} /></g> },
  canDiQuatMoi: { tay: () => <QuatMoi /> },
  canDiHoSo: { truoc: () => <g transform="translate(100 214)"><HoSo s={0.62} r={-4} /></g> },
  canDiHoSoTay: { tay: () => <g transform="translate(0 -30)"><HoSo s={0.42} r={8} /></g> },
  canDiGiay: { tay: () => <Giay4 /> },
  canDiPhone: { tay: ({ f }) => <DienThoai f={f} /> },
  canDiToRoi: { tay: () => <ToRoi /> },
  canDiXeng: { tay: ({ f }) => <Xeng f={f} /> },
  canDiPhongBi: { tay: () => <PhongBi /> },
  canDiThuoc: { tay: ({ f }) => <Thuoc f={f} /> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-can-di-xa.py, script đọc thẳng TL) ----------
 * HÒA 23: gầy, da sạm nắng, tóc rối, áo phông lam bạc. ÔNG THÌN 61: lưng còng, tóc muối tiêu, áo nâu cánh.
 * THẦY LÝ 55: áo the lam đen hoa văn tròn, khăn xếp đen; sau khi mất nhà áo cánh ngà. GIÁ ÔNG MƯỜI: thầy Lý mặc áo vàng thêu đỏ, khăn xếp vàng.
 * CHỊ THU TRANG 30: tóc búi, sơ mi tím nhạt. */
const HOA: CharacterLook = { hair: "messy", hairColor: "#17131A", skin: "#B07A50", shirt: "#5E86A0", pants: "#3A3A40", build: "thin", feet: "dep" };
const THIN: CharacterLook = { hair: "short", hairColor: "#B4AEA6", skin: "#B8845C", shirt: "#7A5A3E", pants: "#3E3A36", collar: "canh", wrinkles: true, hunch: true, gaunt: true, stubble: "#8A847E", feet: "dep" };
const LY: CharacterLook = { hair: "short", hairColor: "#5A545A", skin: "#DDAE86", shirt: "#2A2C40", robe: "#2A2C40", pants: "#F0EBDD", collar: "the", headwear: "khanDong", wrinkles: true, stubble: "#7A747A", tap: "canDiThe" };
const LY_NHA: CharacterLook = { hair: "short", hairColor: "#5A545A", skin: "#D4A47E", shirt: "#E4DCC8", pants: "#4A4650", collar: "canh", wrinkles: true, stubble: "#7A747A", gaunt: true };
const GIA: CharacterLook = { hair: "short", hairColor: "#5A545A", skin: "#DDAE86", shirt: "#F4BE2E", robe: "#F4BE2E", belt: "#C8281E", pants: "#F4F1EA", hauDong: true, thread: "#C8281E", headwear: "khanDong", hatColor: "#F4BE2E", wrinkles: true, tap: "canDiTho" };
const TRANG: CharacterLook = { hair: "bun", hairColor: "#1E1A1E", skin: "#F0CFB2", shirt: "#B8A4D8", pants: "#33334A", collar: "soMi", feet: "shoe" };
const DT = "#1F181E";
export const TL: Record<string, CharacterLook> = {
  hoa: HOA, hoaHoSo: { ...HOA, tap: "canDiHoSo" }, hoaPhone: { ...HOA, prop: "tap:canDiPhone" }, hoaXeng: { ...HOA, prop: "tap:canDiXeng" }, hoaDi: { ...HOA, shirt: "#F4F4EE", pants: "#2E3A5A", collar: "soMi", feet: "shoe", prop: "tap:canDiHoSoTay" },
  thin: THIN, thinPhone: { ...THIN, prop: "phone" }, thinSo: { ...THIN, tap: "canDiSoNo" },
  ly: LY, lyQuat: { ...LY, prop: "tap:canDiQuatKhep" }, lyToRoi: { ...LY, prop: "tap:canDiToRoi" }, lyNha: LY_NHA, lyNhaGiay: { ...LY_NHA, prop: "tap:canDiGiay" }, lyNhaQuat: { ...LY_NHA, prop: "tap:canDiQuatRun" },
  lyNhaPhongBi: { ...LY_NHA, prop: "tap:canDiPhongBi" },
  lyPhu: { ...LY, shirt: "#F2EEE2", robe: "#F2EEE2", collar: undefined, tap: undefined, headwear: "phuDien", hatColor: "#C8281E" },
  gia: GIA, giaQuat: { ...GIA, prop: "tap:canDiQuatKhep" }, giaMo: { ...GIA, prop: "tap:canDiQuatMo" }, giaTrong: { ...GIA, headwear: undefined, hatColor: undefined, tap: undefined, prop: "tap:canDiGiay" },
  trang: TRANG, trangThuoc: { ...TRANG, prop: "tap:canDiThuoc" }, trangHoSo: { ...TRANG, prop: "tap:canDiHoSoTay" }, trangPhone: { ...TRANG, prop: "tap:canDiPhone" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "messy", hairColor: DT, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E" },
  gdv: { hair: "bun", hairColor: DT, skin: "#F2D2B4", shirt: "#F6F6F2", pants: "#2A3A5A", collar: "soMi" },
  hd1: { hair: "bun", hairColor: DT, skin: "#F0CFB2", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#F4BE2E", pants: "#F1ECE0", headwear: "khanVan", hatColor: "#C8281E" },
  hd2: { hair: "short", hairColor: DT, skin: "#E2B892", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#F4BE2E", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#C8281E", prop: "tap:canDiQuatMoi" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#3A2A4E", robe: "#3A2A4E", pants: "#F1ECE0", headwear: "khanDong", prop: "dan", wrinkles: true },
  k1: { hair: "short", hairColor: DT, skin: "#C48E64", shirt: "#C8603A", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: DT, skin: "#EFC8A6", shirt: "#E8C24A", pants: "#33303A" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#9A4E7A", pants: "#33303A", wrinkles: true }, k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#E0D2B0", pants: "#4A443C", wrinkles: true, collar: "canh" },
  k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#7AA8E0", pants: "#4A4A6A" }, k6: { hair: "messy", hairColor: DT, skin: "#C88E66", shirt: "#4A6A3E", pants: "#33303A" },
  k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#D8784A", pants: "#5A3A4A", build: "stout" }, k8: { hair: "short", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#5E62A0", pants: "#33303A", wrinkles: true },
  t1: { hair: "short", hairColor: DT, skin: "#C8936A", shirt: "#E85A4A", pants: "#2E3A5A" }, t2: { hair: "long", hairColor: DT, skin: "#EEC8A4", shirt: "#F4D04A", pants: "#2E3A5A" },
  t3: { hair: "messy", hairColor: DT, skin: "#B9845E", shirt: "#3EA87A", pants: "#2E3A5A", build: "thin" }, t4: { hair: "bun", hairColor: DT, skin: "#E8BC94", shirt: "#F28AB0", pants: "#2E3A5A" },
  t5: { hair: "short", hairColor: DT, skin: "#D6A27A", shirt: "#8A7AE0", pants: "#2E3A5A", stubble: "#4A3A34" }, t6: { hair: "braid", hairColor: DT, skin: "#E2B892", shirt: "#5AB8D8", pants: "#2E3A5A" },
  ca: { hair: "short", hairColor: DT, skin: "#E2B892", shirt: "#3A5A8E", pants: "#2A3448", collar: "soMi", headwear: "muSao", hatColor: "#3A5A3E" },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"], HV = ["t1", "t2", "t3", "t4", "t5", "t6"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; r?: number; them?: Partial<CharacterLook>; talk?: boolean; mo?: number };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, r, them, talk, mo }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/* ---------- RỐI: người vẽ sẵn, hai tay gập khuỷu đưa đúng tới điểm cho trước (học từ GiaNhapNguoi.tsx) ---------- */
export type P2 = [number, number];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai: number }> = ({ vai, tay, gap, look, dai }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, l = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(l * l - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap, ux = (tay[0] - ex) / l, uy = (tay[1] - ey) / l, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const da = look.skin ?? "#F3D7BE", q = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${tay[0] - ux * 13} ${tay[1] - uy * 13}`, ao = look.robe && look.trim;
  return <g strokeLinejoin="round" strokeLinecap="round" fill="none"><path d={q} stroke={L} strokeWidth={25} /><path d={q} stroke={look.shirt} strokeWidth={19} /><g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}><circle r={10.5} fill={da} stroke={L} strokeWidth={2.6} /><path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={L} strokeWidth={1.5} />{ao ? <g><path d="M-34 -11 L-8 -17 V17 L-34 11Z" fill={look.shirt} stroke={L} strokeWidth={2.6} /><path d="M-13 -15 V15" stroke={look.trim} strokeWidth={6} /></g> : <path d="M-16 -10 V10" stroke={L} strokeWidth={2} />}</g></g>;
};
export type RoiP = { who: string; x: number; y: number; s: number; e?: Expression; mat?: "mo" | "nham" | "khoc" | "to" | "duc"; nhin?: number; o?: number; ng?: number; dau?: number; cui?: number; t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number; quy?: boolean; ngoi?: boolean; them?: Partial<CharacterLook>; khongT?: boolean; khongP?: boolean; mieng?: Expression; flip?: boolean };
/** (x,y) = giữa hai bàn chân, s = 1 thì cao ~384. t/p = điểm bàn tay bên trái/phải KHUNG (tọa độ khung). mat "duc" = mắt đục nhìn chệch. ngoi = ngồi bệt duỗi chân */
export const Roi: React.FC<RoiP> = ({ who, x, y, s, e = "neutral", mat = "mo", nhin = 0, o, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, quy, ngoi, them, khongT, khongP, mieng, flip }) => {
  const f = useCurrentFrame(), look = { ...TL[who], ...them }, da = look.skin ?? "#F3D7BE", kx = (look.build === "stout" ? 1.14 : look.build === "thin" ? 0.9 : 1) * (flip ? -1 : 1), mon = (look.tap ?? "").split(" ").map((k) => LOP[k]).filter(Boolean);
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y; return [(dx * Math.cos(a) - dy * Math.sin(a)) / (s * kx) + 100, (dx * Math.sin(a) + dy * Math.cos(a)) / s + 384]; };
  const dy = quy ? 76 : ngoi ? 96 : 0, T = khongT ? null : <Canh vai={[62, 148 + dy]} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = khongP ? null : <Canh vai={[138, 148 + dy]} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = o ?? 0, cy = (f + 20) % 105, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ng}) scale(${s * kx} ${s}) translate(-100 -384)`}>
      <ellipse cx={100} cy={384} rx={quy || ngoi ? 70 : 54} ry={8} fill="#000" opacity={0.2} />{mon.map((m, i) => (m.sau ? <m.sau key={i} f={f} /> : null))}{tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {ngoi ? <g>{[[40, 70], [130, 160]].map(([a, c], i) => <g key={i}><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282 L${c + (i ? 14 : -14)} 290`} stroke={L} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${i ? 110 : 60} 250 Q${i ? 140 : 40} 262 ${c} 282`} stroke={look.pants} strokeWidth={22} fill="none" strokeLinecap="round" /><ellipse cx={c + (i ? 22 : -22)} cy={286} rx={16} ry={8} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>
          : quy ? <path d="M52 240 H148 L162 300 Q100 314 38 300Z" fill={look.robe ?? look.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /> : look.robe ? <g>{[70, 104].map((c) => <rect key={c} x={c} y={356} width={27} height={14} rx={7} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d="M54 240 H146 L160 362 Q100 371 40 362Z" fill={look.robe} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> : <g>{[72, 104].map((c) => <g key={c}><rect x={c} y={248} width={24} height={122} fill={look.pants} stroke={L} strokeWidth={3} /><rect x={c - 3} y={362} width={31} height={13} rx={6.5} fill="#5B3A29" stroke={L} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 H126Z" fill="#000" opacity={0.08} />
        {look.hauDong && <g><path d="M70 136 Q100 170 130 136 L126 160 Q100 186 74 160Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /><path d="M52 218 H148 V232 H52Z" fill={look.belt ?? "#F2C84A"} stroke={L} strokeWidth={2.4} /></g>}
        {mon.map((m, i) => (m.than ? <m.than key={i} f={f} back={false} /> : null))}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={L} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />{look.gaunt && <path d="M66 100 Q74 112 72 124 M134 100 Q126 112 128 124" stroke="#8A5A40" strokeWidth={3} fill="none" opacity={0.6} />}
        {look.stubble && <path d="M72 108 Q100 140 128 108 Q122 128 100 132 Q78 128 72 108Z" fill={look.stubble} opacity={0.35} />}
        <Hair look={look} />{look.headwear === "khanVanh" && <g><path d="M48 66 Q100 20 152 66 Q100 44 48 66Z" fill={look.hatColor} stroke={L} strokeWidth={3} /><path d="M52 64 Q100 30 148 64" stroke="#F2D46A" strokeWidth={3} fill="none" /></g>}{look.headwear === "moQua" && <path d="M46 84 Q40 26 100 22 Q160 26 154 84 Q150 52 100 46 Q50 52 46 84Z" fill={look.hatColor} stroke={L} strokeWidth={3} />}
        {mon.map((m, i) => (m.dau ? <m.dau key={i} f={f} back={false} /> : null))}
        {look.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M70 90 l-7 -3 M130 90 l7 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g>
        {mat === "nham" || mat === "khoc" ? <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : [85, 115].map((c) => <g key={c}><ellipse cx={c + nhin} cy={86} rx={mat === "to" ? 6.5 : 4.6} ry={(mat === "to" ? 7.5 : 5.6) * b} fill={L} />{b > 0.5 && <circle cx={c + nhin + 1.8} cy={83.6} r={1.9} fill="#FFF" />}</g>)}
        <g transform={`translate(${nhin * 0.6} 0)`}>{open > 0.05 ? <MiengNghiem o={open} da={da} /> : <Mouth expression={mieng ?? e} open={0} />}{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};
