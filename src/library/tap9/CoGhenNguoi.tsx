import React from "react";
import { useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Character, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";
import { MiengNghiem, Roi, type RoiP } from "./GiaMuNguoi";

/* Tập "Tôi đi lễ đền khác một lần, thầy bảo Cô ghen" (co-ghen, 23/12/2026): NGƯỜI, áo mũ, đồ cầm tay. Bối cảnh ở CoGhen*.tsx.
 * THẦY KHẮC 58: tóc muối tiêu chải ngược, gầy, áo the XANH LAM ĐẬM (khác áo giá Cô xanh búp), nốt ruồi bên má.
 * GIÁ CÔ TÁM (qua thầy Khắc): áo xanh búp chè, QUẦY ĐEN, khăn vành xanh, đai vàng non.
 * CHỊ THẮM 34: tóc dài buộc thấp, áo khoác len nâu đỏ (ngày thường), đồng phục xưởng may xanh nhạt (cảnh đi lễ). BÉ BON 5 tuổi rưỡi: áo vàng kẻ, má hồng.
 * CỤ BƯỞI: chỉ có trong ảnh và hồi ức: bà cụ áo nâu, khăn vấn đen, tóc bạc. */
const L = "#2B2233";
export const useUid = () => `coGhen-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });

/* ---------- miệng nghiêm khi nói: khớp đúng nhịp giọng cảnh story n ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
export const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
/** variant có "noi": người vẽ sẵn nói theo giọng của cảnh story dùng đúng bối cảnh + biến thể ấy */
export const useNoi = (bg: string, variant?: string) => { const f = useCurrentFrame(); if (!/\bnoi\b/.test(variant ?? "")) return 0; const n = (story.scenes as { bg?: string; variant?: string }[]).findIndex((c) => c.bg === `coGhen${bg}` && c.variant === variant); return n < 0 ? 0 : moMieng(f, n + 1); };
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
const MIENG: Record<string, DoTap> = Object.fromEntries(vach(140).map((_, i) => [`coGhenMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- đồ vẽ đè ---------- */
/** nốt ruồi má trái thầy Khắc */
const NotRuoi: React.FC = () => <circle cx={124} cy={104} r={3.2} fill="#4A2A22" />;
/** áo the lam: nẹp chéo, hàng khuy tết */
const AoThe: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M86 134 Q112 170 132 150" stroke="#16324A" strokeWidth={3} fill="none" />{[160, 186, 212, 238].map((y) => <path key={y} d={`M${124 + (y - 160) * 0.04} ${y} h10`} stroke="#E8DCC0" strokeWidth={3} strokeLinecap="round" />)}<path d="M60 230 Q100 242 140 230" stroke="#1A3C58" strokeWidth={2.4} fill="none" opacity={0.7} /></g>;
/** áo len nâu đỏ của Thắm (cổ lọ, tay bo) */
const AoLen: React.FC<{ back: boolean }> = ({ back }) => <g>{!back && <path d="M84 130 Q100 142 116 130" stroke="#7A2E28" strokeWidth={6} fill="none" />}{[166, 190, 214].map((y) => <path key={y} d={`M62 ${y} Q100 ${y + 6} 138 ${y}`} stroke="#8E3A30" strokeWidth={2} fill="none" opacity={0.5} />)}</g>;
/** đồng phục xưởng may: cổ bẻ, bảng tên nhỏ */
const DongPhuc: React.FC<{ back: boolean }> = ({ back }) => back ? null : <g><path d="M80 132 L100 156 L120 132" stroke="#4A7AA0" strokeWidth={3} fill="#C8E0F0" /><rect x={110} y={168} width={22} height={12} rx={2} fill="#FFF" stroke={L} strokeWidth={1.6} /><path d="M113 174 h16" stroke="#4A7AA0" strokeWidth={2} /></g>;
/** áo vàng kẻ ngang của Bon */
const AoBon: React.FC<{ back: boolean }> = () => <g>{[176, 204, 232].map((y) => <path key={y} d={`M58 ${y} H142`} stroke="#E07A3A" strokeWidth={5} opacity={0.75} />)}</g>;
/** má hồng Bon (đã khỏi) */
const MaHong: React.FC = () => <g opacity={0.55}><ellipse cx={74} cy={104} rx={10} ry={6} fill="#F08A8A" /><ellipse cx={126} cy={104} rx={10} ry={6} fill="#F08A8A" /></g>;
/** KHUNG ẢNH CỤ BƯỞI ôm trước ngực (truoc) */
export const AnhBuoi: React.FC<{ w?: number; h?: number; nho?: boolean }> = ({ w = 120, h = 150, nho }) => <g strokeLinejoin="round">
  <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill="#8A5A2E" stroke={L} strokeWidth={nho ? 2.4 : 4} /><rect x={-w / 2 + w * 0.1} y={-h / 2 + h * 0.08} width={w * 0.8} height={h * 0.84} fill="#D8C8A0" stroke="#5A3A1E" strokeWidth={1.6} />
  <g transform={`translate(0 ${h * 0.02}) scale(${w / 120})`}>{/* đồi chè, đền nhỏ sau lưng */}<path d="M-48 16 Q-20 -6 10 6 Q30 -4 48 10 V62 H-48Z" fill="#9AA870" /><path d="M14 4 l16 -12 l16 12 v14 h-32Z" fill="#B07A54" stroke="#5A3A1E" strokeWidth={1.2} /><path d="M10 6 l20 -16 l20 16" stroke="#5A4A3A" strokeWidth={2.4} fill="none" />
    {/* bà cụ áo nâu, khăn vấn đen, tóc bạc */}<path d="M-30 62 Q-30 24 0 20 Q30 24 30 62Z" fill="#7A5234" stroke={L} strokeWidth={1.6} /><circle cx={0} cy={4} r={15} fill="#E2B48C" stroke={L} strokeWidth={1.6} /><path d="M-15 -2 Q0 -22 15 -2 Q0 -10 -15 -2Z" fill="#2A2026" stroke={L} strokeWidth={1.2} /><path d="M-14 0 Q-16 6 -14 10 M14 0 Q16 6 14 10" stroke="#E8E4DC" strokeWidth={3} /><path d="M-6 2 h3 M3 2 h3" stroke={L} strokeWidth={1.6} /><path d="M-4 11 Q0 13 4 11" stroke={L} strokeWidth={1.4} fill="none" /><path d="M-8 6 l-3 1 M8 6 l3 1" stroke={L} strokeWidth={1} opacity={0.5} /></g>
  <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill="none" stroke="#C89A5A" strokeWidth={2} opacity={0.5} /></g>;
/** đèn pin cầm tay, chùm sáng hướng phải */
const DenPin: React.FC<{ f: number }> = ({ f }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF6D8" stopOpacity={0.7} /><stop offset="100%" stopColor="#FFF6D8" stopOpacity={0} /></linearGradient></defs><path d={`M14 4 L240 ${-50 + Math.sin(f / 20) * 6} L240 ${50 + Math.sin(f / 20) * 6} L14 16Z`} fill={`url(#${id})`} /><rect x={-14} y={2} width={30} height={14} rx={4} fill="#C83A2A" stroke={L} strokeWidth={2.4} /><rect x={14} y={0} width={6} height={18} rx={2} fill="#D8DCE4" stroke={L} strokeWidth={2} /></g>; };
/** ô tô nhựa đỏ (đồ chơi của Bon) */
const OTo: React.FC = () => <g transform="translate(-4 -18)" strokeLinejoin="round"><rect x={-30} y={-14} width={60} height={22} rx={6} fill="#E23A2A" stroke={L} strokeWidth={2.6} /><path d="M-16 -14 L-10 -28 H12 L18 -14" fill="#7EC6E0" stroke={L} strokeWidth={2.4} />{[-18, 18].map((a) => <circle key={a} cx={a} cy={10} r={8} fill="#2A2A30" stroke={L} strokeWidth={2} />)}</g>;
/** phong bì lễ đỏ dày */
const PhongBi: React.FC = () => <g transform="translate(0 -22) rotate(-8)" strokeLinejoin="round"><rect x={-38} y={-24} width={76} height={46} rx={3} fill="#C8281E" stroke={L} strokeWidth={2.8} /><path d="M-38 -24 L0 4 L38 -24" stroke="#8A1810" strokeWidth={2.4} fill="none" /><path d="M-30 16 h30" stroke="#F2C84A" strokeWidth={3} /></g>;

export type Lop = DoTap;
export const LOP: Record<string, Lop> = {
  coGhenRuoi: { truoc: () => <NotRuoi /> },
  coGhenThe: { than: ({ back }) => <AoThe back={back} /> },
  coGhenLen: { than: ({ back }) => <AoLen back={back} /> },
  coGhenDP: { than: ({ back }) => <DongPhuc back={back} /> },
  coGhenAoBon: { than: ({ back }) => <AoBon back={back} /> },
  coGhenMa: { truoc: () => <MaHong /> },
  coGhenKhung: { truoc: () => <g transform="translate(100 214)"><AnhBuoi w={84} h={104} nho /></g> },
  coGhenDen: { tay: ({ f }) => <DenPin f={f} /> },
  coGhenOTo: { tay: () => <OTo /> },
  coGhenPB: { tay: () => <PhongBi /> },
  ...MIENG,
};

/* ---------- DÀN VAI (khớp K.CAST trong scripts/build-co-ghen.py, script đọc thẳng TL) ---------- */
const DT = "#1F181E";
const KHAC: CharacterLook = { hair: "short", hairColor: "#A8A39C", skin: "#D6A47C", shirt: "#24506E", pants: "#22252E", collar: "the", build: "thin", wrinkles: true, stubble: "#6A625C", tap: "coGhenThe coGhenRuoi" };
const GIA: CharacterLook = { hair: "short", hairColor: "#A8A39C", skin: "#D6A47C", shirt: "#5AAA48", robe: "#1C1C24", pants: "#1C1C24", belt: "#E8D25A", trim: "#E8D25A", hauDong: true, thread: "#F2E28A", headwear: "khanVanh", hatColor: "#3E8A34", wrinkles: true, build: "thin", tap: "coGhenRuoi" };
const THAM: CharacterLook = { hair: "bun", hairColor: "#241A1E", skin: "#E8BE98", shirt: "#9A3E34", pants: "#33354A", build: "thin", tap: "coGhenLen" };
const BON: CharacterLook = { hair: "short", hairColor: DT, skin: "#F0CCA8", shirt: "#F2C84A", pants: "#3E5E8E", child: true, tap: "coGhenAoBon" };
export const TL: Record<string, CharacterLook> = {
  khac: KHAC, khacDt: { ...KHAC, prop: "phone" }, khacPB: { ...KHAC, prop: "tap:coGhenPB" }, khacTre: { ...KHAC, hairColor: "#3A3236", wrinkles: false, stubble: undefined },
  khacGia: GIA, khacGiaKhung: { ...GIA, tap: "coGhenRuoi coGhenKhung" },
  tham: THAM, thamDt: { ...THAM, prop: "phone" }, thamPB: { ...THAM, prop: "tap:coGhenPB" }, thamDP: { ...THAM, shirt: "#9CC8E8", pants: "#3A4A6A", tap: "coGhenDP", prop: "phone" }, thamDen: { ...THAM, prop: "tap:coGhenDen" },
  bon: BON, bonOTo: { ...BON, prop: "tap:coGhenOTo" }, bonKhoe: { ...BON, tap: "coGhenAoBon coGhenMa" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  baMenKhung: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, tap: "coGhenKhung" },
  toi: { hair: "messy", hairColor: DT, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E" }, toiDen: { hair: "messy", hairColor: DT, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E", prop: "tap:coGhenDen" },
  buoi: { hair: "greyBun", hairColor: "#E8E4DC", skin: "#E2B48C", shirt: "#7A5234", pants: "#3B3030", headwear: "khanVan", hatColor: "#2A2026", wrinkles: true, hunch: true },
  chong: { hair: "short", hairColor: DT, skin: "#D8A47A", shirt: "#E86A2A", pants: "#34343E" },
  hd1: { hair: "bun", hairColor: DT, skin: "#F0CFB2", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#5AAA48", pants: "#F1ECE0", headwear: "khanVan", hatColor: "#3E8A34" },
  hd2: { hair: "bun", hairColor: DT, skin: "#E2B892", shirt: "#F2F0E4", robe: "#F2F0E4", trim: "#5AAA48", pants: "#F1ECE0", headwear: "khanVan", hatColor: "#3E8A34" },
  cv: { hair: "short", hairColor: "#8A848A", skin: "#D2A078", shirt: "#3A2A4A", robe: "#3A2A4A", pants: "#F1ECE0", headwear: "khanDong", hatColor: "#2A1A22", prop: "dan" },
  k1: { hair: "short", hairColor: DT, skin: "#CE9C74", shirt: "#3E6A8A", pants: "#3A3438", collar: "soMi" }, k2: { hair: "bun", hairColor: DT, skin: "#EFC8A6", shirt: "#E8A24A", pants: "#33303A" },
  k3: { hair: "greyBun", hairColor: "#D6D2CC", skin: "#D8AC88", shirt: "#8A4E6A", pants: "#33303A", wrinkles: true, headwear: "moQua", hatColor: "#3A3040" },
  k4: { hair: "short", hairColor: "#8A848A", skin: "#C48E64", shirt: "#E8DCC0", pants: "#4A443C", wrinkles: true, collar: "canh" }, k5: { hair: "long", hairColor: "#3A2420", skin: "#F2D2B4", shirt: "#C86A8A", pants: "#4A4A6A" },
  k6: { hair: "messy", hairColor: DT, skin: "#C88E66", shirt: "#5A7A3E", pants: "#33303A", stubble: "#4A3A34" }, k7: { hair: "bun", hairColor: "#5A5054", skin: "#DDB088", shirt: "#6A7AC0", pants: "#5A3A4A", build: "stout" },
  k8: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D0A07A", shirt: "#4E7A6E", pants: "#33303A", wrinkles: true, glasses: true },
};
export const KH = ["k1", "k2", "k3", "k4", "k5", "k6", "k7", "k8"];
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; r?: number; them?: Partial<CharacterLook>; talk?: boolean; mo?: number };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, r, them, talk, mo }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...TL[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);
/** người vẽ sẵn tay gập theo điểm (dùng Roi của GiaMuNguoi, nạp đủ áo của vai tập này) */
export const Rn: React.FC<Omit<RoiP, "who"> & { ai: string }> = ({ ai, them, ...p }) => <Roi who="toi" them={{ ...TL[ai], ...them, tap: "" } as Partial<CharacterLook>} {...p} />;
