import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import type { DoTap } from "./kieu";
import { clamp, Chu, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Hầu đồng bán vé cho khách du lịch" (23/12/2026): đồ dùng chung của các file HauDong*.tsx.
 * BẢNG MÀU: đêm Hoa Lư TÍM THAN, núi đá vôi đen tím, trăng rằm vàng sữa; sân khấu nổi gỗ nâu đỏ, giàn đèn bạc,
 *   đèn diễn XANH NGỌC (Cô chèo đò) và ĐỎ (giờ "nhập"); quầy vé phông ĐỎ SON chữ vàng. Ngày: nắng vàng, sông xanh ngọc, đá vôi xám lục.
 * ĐÒ của bà Sen: thân gỗ sơn xanh rêu viền đỏ nâu, đèn bão treo cọc mũi (một hình ở mọi cảnh). Đò gỗ dán trên sân khấu: trắng bạc, viền sóng vẽ. */
export { Chu, clamp, LN, P, Quang, R, r01 };
export { useHas } from "./ToSoChung";
export const useUid = () => `hauDong-${uidGoc()}-`;
export const len = (f: number, a: number, b: number, x0: number, x1: number) => interpolate(f, [a, b], [x0, x1], clamp);
export const vach = (n: number) => Array.from({ length: n });
export const F = "Be Vietnam Pro, sans-serif";
export const KIM = "#FFD25A", SON = "#A8202A", TRANG_AO = "#F6F8FA", XANH_DO = "#2E5A48", NAU_DO = "#7A3A26";

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-hau-dong-ban-ve.py) ---------- */
const D = "#1A1418";
const MAI: CharacterLook = { hair: "long", hairColor: D, skin: "#F0CFB2", shirt: TRANG_AO, robe: TRANG_AO, pants: TRANG_AO, trim: "#C8D8E4", belt: "#BFD8E8", headwear: "khanVanh", hatColor: "#FFFFFF", hauDong: true, thread: "#BFD8E8" };
const SEN: CharacterLook = { hair: "greyBun", hairColor: "#D8D4CE", skin: "#C48E64", shirt: "#4E5E7E", pants: "#26242C", headwear: "khanVan", hatColor: "#1E1A1E", wrinkles: true, gaunt: true, build: "thin", feet: "bare" };
const TUNG: CharacterLook = { hair: "short", hairColor: D, skin: "#E0B08C", shirt: "#6E1E3A", robe: "#6E1E3A", pants: "#ECE6DA", headwear: "khanDong", hatColor: "#1A1418", collar: "the", build: "stout" };
const NU: CharacterLook = { hair: "bun", hairColor: "#2A1C1E", skin: "#E2B48E", shirt: "#E07A4A", pants: "#2E2A30", build: "stout" };
export const NT: Record<string, CharacterLook> = {
  mai: MAI, maiCheo: { ...MAI, prop: "cheo" }, maiPhu: { ...MAI, headwear: "phuDien", hatColor: "#C8202A" }, maiKhongKhan: { ...MAI, headwear: undefined },
  maiTap: { hair: "long", hairColor: D, skin: "#F0CFB2", shirt: "#F2F2F0", pants: "#1E1E26", feet: "bare" },
  maiNho: { hair: "haiBim", hairColor: D, skin: "#E8C0A0", shirt: "#E86A5A", pants: "#3A4A7A", child: true, feet: "bare" },
  maiOm: { hair: "long", hairColor: D, skin: "#E2C2A8", shirt: "#D8C8A0", pants: "#5A5048", child: true, tham: true },
  sen: SEN, senNon: { ...SEN, prop: "non" }, senTre: { ...SEN, hairColor: "#6A6460", gaunt: false },
  tung: TUNG, tungMic: { ...TUNG, prop: "tap:hauDongMic" }, tungNgay: { hair: "short", hairColor: D, skin: "#E0B08C", shirt: "#3E7A6A", pants: "#2A2A34", collar: "soMi", build: "stout" },
  nu: NU, nuSo: { ...NU, prop: "tap:hauDongSo" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "messy", hairColor: D, skin: "#E2B892", shirt: "#7E9A8A", pants: "#34343E", collar: "soMi" },
  dich: { hair: "short", hairColor: D, skin: "#E8C0A0", shirt: "#F4F4F0", pants: "#2A2E3A", collar: "soMi", glasses: true },
  t1: { hair: "short", hairColor: "#D8B868", skin: "#F2D6C4", shirt: "#4A7AA8", pants: "#3A4A5A" }, t2: { hair: "long", hairColor: "#8A5A3A", skin: "#F4DCCC", shirt: "#E8A84A", pants: "#3A3A48" },
  t3: { hair: "bun", hairColor: "#C87A4A", skin: "#F2D2BE", shirt: "#5A9A7A", pants: "#2E3440" }, t4: { hair: "short", hairColor: "#6A4A34", skin: "#EAC8B0", shirt: "#C8C2B4", pants: "#3A3A48", glasses: true },
  k1: { hair: "bun", hairColor: D, skin: "#E4BA96", shirt: "#C8587A", pants: "#2F2A33" }, k2: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#5E62A0", pants: "#33343E" },
  k3: { hair: "long", hairColor: "#2A1C1E", skin: "#EFCBAC", shirt: "#5AA08E", pants: "#3B3540" }, k4: { hair: "short", hairColor: "#9A948E", skin: "#CE9C74", shirt: "#8A8A5A", pants: "#3B3540", wrinkles: true },
  be1: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#E8C850", pants: "#4A6A9A", child: true }, be2: { hair: "haiBim", hairColor: D, skin: "#E8C0A0", shirt: "#8AC0E0", pants: "#5A4A6A", child: true },
};
export type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; mo?: number; talk?: boolean; r?: number; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, mo, talk, r, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo}><Character look={{ ...NT[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/* ---------- miệng nghiêm khi nói (mẫu cungVanMieng): lấy nhịp giọng của cảnh số n ---------- */
const L2 = "#2B2233";
type Nhip = { chunks?: { from: number; to: number }[] };
const moMieng = (f: number, n: number) => { const c = (timings.scenes as unknown as Nhip[])[n - 1]?.chunks?.some((k) => f >= k.from && f < k.to - 3); return c ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; };
export const MiengNghiem: React.FC<{ o: number; da: string }> = ({ o, da }) => <g><path d="M87 101 H113 V113 Q100 122 87 113Z" fill={da} /><path d={`M88 ${111 + o} Q100 ${106 - o * 17} 112 ${111 + o} Q100 ${110 + o * 6} 88 ${111 + o}Z`} fill="#4A1E24" stroke={L2} strokeWidth={2.6} strokeLinejoin="round" /></g>;
type CanhS = { speaker?: string };
const daNoi = (n: number) => { const s = (story.scenes as CanhS[])[n - 1]?.speaker; return (s && (story.cast as unknown as Record<string, { skin?: string }>)[s]?.skin) || "#F3D7BE"; };
/** hauDongMieng<n>: đè miệng nghiêm lên nhân vật trong story ở cảnh n */
export const MIENG: Record<string, DoTap> = Object.fromEntries(vach(160).map((_, i) => [`hauDongMieng${i + 1}`, { truoc: ({ f }: { f: number }) => { const o = moMieng(f, i + 1); return o < 0.05 ? null : <MiengNghiem o={o} da={daNoi(i + 1)} />; } } as DoTap]));

/* ---------- Trời, núi đá vôi, sông ---------- */
export type Gio = "ngay" | "chieu" | "dem" | "som";
export const gioOf = (has: (k: string) => boolean): Gio => (["chieu", "dem", "som"] as Gio[]).find((k) => has(k)) ?? "ngay";
const TROI: Record<Gio, string[]> = { ngay: ["#7EC0E4", "#BFE0EA", "#F2EED8"], chieu: ["#6A7EB0", "#E8A88A", "#FFD8A0"], dem: ["#090C22", "#1A2250", "#3A3A72"], som: ["#7A86B4", "#D8B4C8", "#FFE4C4"] };
export const Troi: React.FC<{ g: Gio; y: number }> = ({ g, y }) => { const id = useUid(), f = useCurrentFrame(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{TROI[g].map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient></defs><rect x={-300} y={-300} width={1680} height={y + 420} fill={`url(#${id})`} />
  {g === "dem" && vach(36).map((_, i) => <circle key={i} cx={r01(i, 1) * 1240 - 80} cy={r01(i, 2) * y * 0.75} r={2 + r01(i, 3) * 3} fill="#E8ECFF" opacity={0.3 + 0.35 * Math.sin(f / 13 + i)} />)}
  {(g === "ngay" || g === "chieu") && [[220, 260, 1], [800, 170, 0.7], [560, 420, 0.55]].map(([x, v, s], i) => <path key={i} transform={`translate(${x + f * 0.25} ${v}) scale(${s})`} d="M-130 26 Q-140 -26 -76 -24 Q-50 -74 14 -54 Q70 -80 100 -28 Q150 -20 128 26 Q0 40 -130 26Z" fill={g === "chieu" ? "#FFE8D0" : "#fff"} opacity={0.8} />)}</g>; };
/** trăng rằm */
export const Trang: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 70 }) => <g><Quang x={x} y={y} r={r * 5} k={0.8} c="#C8C8FF" /><circle cx={x} cy={y} r={r} fill="#FFF6D8" /><circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#EEE2BE" /><circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.12} fill="#EEE2BE" /></g>;
const NUI: Record<Gio, string[]> = { ngay: ["#A8C0B8", "#7E9E90", "#5E8270"], chieu: ["#B49AA8", "#8A7488", "#5E5068"], dem: ["#2A2E5A", "#1E2246", "#141834"], som: ["#B4AEC8", "#948CB0", "#76709A"] };
/** núi đá vôi Hoa Lư: ba lớp chóp tròn dựng đứng, có búi cây. y = chân núi */
export const NuiDa: React.FC<{ g: Gio; y: number; s?: number; dx?: number }> = ({ g, y, s = 1, dx = 0 }) => { const c = NUI[g]; return <g strokeLinejoin="round">{[0, 1, 2].map((k) => { const b = y + k * 40, n = 5 - k; let d = `M-300 ${b + 40}`; for (let i = 0; i <= n; i++) { const x = -200 + dx + i * (1500 / n) + r01(i + k * 7, 3) * 120, h = (300 + r01(i + k * 5, 4) * 340 - k * 80) * s, w = 120 + r01(i, k + 2) * 80; d += ` L${x - w} ${b} Q${x - w - 10} ${b - h * 0.7} ${x - w * 0.4} ${b - h} Q${x} ${b - h - 30} ${x + w * 0.4} ${b - h * 0.95} Q${x + w + 10} ${b - h * 0.6} ${x + w} ${b}`; } d += ` L1380 ${b + 40} V${b + 400} H-300Z`; return <g key={k}><path d={d} fill={c[k]} stroke={LN} strokeWidth={8} />{vach(n + 2).map((_, i) => <ellipse key={i} cx={-160 + dx + i * (1400 / (n + 1)) + r01(i, k + 9) * 90} cy={b - 80 - r01(i, k + 3) * 220 * s} rx={46} ry={20} fill={g === "dem" ? "#1A2A3A" : g === "ngay" ? "#5E8E5A" : "#6A6A5A"} opacity={0.7} />)}</g>; })}</g>; };
const SONG: Record<Gio, [string, string, string]> = { ngay: ["#6AA8A0", "#3E7E7A", "#B8E0D8"], chieu: ["#B08A90", "#5E5A7A", "#FFD8A8"], dem: ["#1A2450", "#070A1E", "#7A84C8"], som: ["#B8B0C8", "#8A86A8", "#FFE8D0"] };
/** mặt sông từ y tới y1; tx = chỗ vệt trăng/nắng soi */
export const Song: React.FC<{ g: Gio; y: number; y1?: number; tx?: number; n?: number }> = ({ g, y, y1 = 2200, tx, n = 22 }) => { const id = useUid(), f = useCurrentFrame(), [a, b, v] = SONG[g]; return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></linearGradient></defs><rect x={-300} y={y} width={1680} height={y1 - y} fill={`url(#${id})`} stroke={LN} strokeWidth={6} />
  {tx !== undefined && vach(9).map((_, i) => <path key={i} d={`M${tx - 70 + Math.sin(f / 9 + i) * 18 - i * 4} ${y + 20 + i * ((y1 - y) / 12)} h${140 + i * 8}`} stroke={v} strokeWidth={10 - i * 0.6} strokeLinecap="round" opacity={0.7 - i * 0.05} />)}
  {vach(n).map((_, i) => { const yy = y + 30 + r01(i, 1) * (y1 - y - 60), x = r01(i, 2) * 1200 - 60 + Math.sin(f / 22 + i) * 20; return <path key={i} d={`M${x} ${yy} q30 -8 60 0`} stroke={v} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.35} />; })}</g>; };
/** sương sớm trôi */
export const Suong: React.FC<{ y: number; o?: number }> = ({ y, o = 0.5 }) => { const f = useCurrentFrame(); return <g opacity={o}>{[0, 1, 2].map((i) => <ellipse key={i} cx={(i * 420 + f * (0.6 + i * 0.2)) % 1700 - 300} cy={y + i * 70} rx={520} ry={70} fill="#FFFFFF" opacity={0.5} />)}</g>; };
export const Oi: React.FC<{ k?: number; c?: string }> = ({ k = 0.4, c = "#050818" }) => { const id = useUid(); return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="76%"><stop offset="50%" stopColor={c} stopOpacity={0} /><stop offset="100%" stopColor={c} stopOpacity={k} /></radialGradient></defs><rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id})`} /></g>; };
/** dải tối đỡ chữ (bìa, gà gáy): gradient nhiều mốc, phủ hết bề ngang, không mép */
export const DaiToi: React.FC<{ y: number; h: number; k?: number }> = ({ y, h, k = 0.8 }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{[[0, 0], [0.16, 0.25], [0.36, 1], [0.64, 1], [0.84, 0.25], [1, 0]].map(([o, q]) => <stop key={o} offset={o} stopColor="#060A1A" stopOpacity={q * k} />)}</linearGradient></defs><rect x={-400} y={y} width={1880} height={h} fill={`url(#${id})`} /></g>; };

/* ---------- Đò, chèo, đèn bão ---------- */
/** ĐÈN BÃO: gốc = móc treo */
export const DenBao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 18) * 4})`}><Quang x={0} y={50} r={320} k={1.3} c="#FFC060" /><path d="M0 -10 V8" stroke={LN} strokeWidth={4} /><path d="M-18 8 H18 L24 22 H-24Z" fill="#3E5A6E" stroke={LN} strokeWidth={4} /><path d="M-20 22 Q-32 50 -20 78 H20 Q32 50 20 22Z" fill="#FFF0C0" stroke={LN} strokeWidth={4} /><path d={`M0 70 Q-10 ${54 + Math.sin(f / 3) * 3} 0 36 Q10 54 0 70Z`} fill="#F47A1E" /><path d="M-24 78 H24 V90 H-24Z" fill="#3E5A6E" stroke={LN} strokeWidth={4} /></g>; };
/** MÁI CHÈO gỗ: gốc = cán trên, dài ~420 theo trục y, r = xoay */
export const MaiCheo: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = "#B88A50" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 V300" stroke={LN} strokeWidth={18} strokeLinecap="round" /><path d="M0 0 V300" stroke={c} strokeWidth={9} strokeLinecap="round" /><path d="M-26 290 Q-30 380 0 430 Q30 380 26 290Z" fill={c} stroke={LN} strokeWidth={6} /></g>;
/** ĐÒ của bà Sen (thân gỗ sơn xanh rêu, viền nâu đỏ): gốc = giữa mép nước, dài ~900. children vẽ trong lòng đò (giữa mạn sau và mạn trước). den = đèn bão cọc mũi (mũi bên trái; lat thì mũi bên phải) */
export const Do: React.FC<{ x: number; y: number; s?: number; lat?: boolean; den?: boolean; children?: React.ReactNode; lac?: number }> = ({ x, y, s = 1, lat, den, children, lac = 1 }) => { const f = useCurrentFrame(), b = Math.sin(f / 16) * 5 * lac, rr = Math.sin(f / 21) * 0.8 * lac; return <g transform={`translate(${x} ${y + b}) rotate(${rr}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round">
  <ellipse cy={14} rx={470} ry={26} fill="#000" opacity={0.25} /><path d="M-470 -80 Q-420 -40 -360 -30 H380 Q440 -40 470 -90 L450 -110 Q420 -70 360 -64 H-360 Q-420 -70 -450 -104Z" fill="#3A2A20" stroke={LN} strokeWidth={8} />
  {den && <g><path d="M-400 -70 V-330" stroke={LN} strokeWidth={14} /><path d="M-400 -70 V-330" stroke="#8A6A40" strokeWidth={7} /><path d="M-400 -320 Q-370 -330 -350 -310" stroke={LN} strokeWidth={6} fill="none" /><g transform={lat ? "translate(-350 -312) scale(-1 1)" : "translate(-350 -312)"}><DenBao x={0} y={0} s={0.9} /></g></g>}
  {/* cọc chèo đuôi */}<path d="M380 -70 V-150" stroke={LN} strokeWidth={14} /><path d="M380 -70 V-150" stroke="#8A6A40" strokeWidth={7} />
  <g transform={lat ? "scale(-1 1)" : undefined}>{children}</g>
  <path d="M-480 -96 Q-430 -20 -340 0 H360 Q450 -10 490 -100 Q460 -60 380 -50 H-360 Q-440 -56 -480 -96Z" fill={XANH_DO} stroke={LN} strokeWidth={9} /><path d="M-450 -70 Q-400 -30 -340 -24 H360 Q430 -30 466 -76" stroke={NAU_DO} strokeWidth={9} fill="none" />{[-240, -80, 80, 240].map((a) => <path key={a} d={`M${a} -40 v30`} stroke="#22463A" strokeWidth={5} />)}</g>; };

/* ---------- Sân khấu, đèn, loa ---------- */
const DEN_MAU: Record<string, string> = { xanh: "#3AD0E8", do: "#FF2A3A", trang: "#E8F0FF", tim: "#B85AF0", vang: "#FFC860" };
/** đèn par treo giàn, chiếu chùm xuống tới yDen; mau: xanh | do | trang | tim | vang | tat */
export const DenPar: React.FC<{ x: number; y: number; x2: number; y2: number; mau: string; s?: number; i?: number }> = ({ x, y, x2, y2, mau, s = 1, i = 0 }) => { const id = useUid(), f = useCurrentFrame(), c = DEN_MAU[mau], k = mau === "tat" ? 0 : 0.42 + 0.08 * Math.sin(f / 11 + i); return <g>{c && <g style={{ mixBlendMode: "screen" }}><defs><linearGradient id={id} x1={x} y1={y} x2={x2} y2={y2} gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={c} stopOpacity={k} /><stop offset="100%" stopColor={c} stopOpacity={0.05} /></linearGradient></defs><path d={`M${x - 14 * s} ${y} L${x2 - 150 * s} ${y2} L${x2 + 150 * s} ${y2} L${x + 14 * s} ${y}Z`} fill={`url(#${id})`} /><ellipse cx={x2} cy={y2} rx={170 * s} ry={34 * s} fill={c} opacity={k * 0.55} /></g>}
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.atan2(x2 - x, y2 - y) * -57.3})`}><R x={-22} y={-40} w={44} h={50} f="#2A2A30" k={5} r={6} /><ellipse cy={12} rx={22} ry={8} fill={c ?? "#3A3A44"} stroke={LN} strokeWidth={4} /></g></g>; };
/** giàn đèn (truss) bạc: hai cột x0,x1 từ chân y tới đỉnh yt, thanh ngang */
export const Gian: React.FC<{ x0: number; x1: number; y: number; yt: number; w?: number; mau?: string }> = ({ x0, x1, y, yt, w = 46, mau = "#A8B0BC" }) => { const Thanh = ({ a, b, c, d }: { a: number; b: number; c: number; d: number }) => { const dai = Math.hypot(c - a, d - b), n = Math.max(2, Math.floor(dai / w)), ng = Math.abs(c - a) > Math.abs(d - b); return <g><path d={ng ? `M${a} ${b - w / 2} L${c} ${d - w / 2} M${a} ${b + w / 2} L${c} ${d + w / 2}` : `M${a - w / 2} ${b} L${c - w / 2} ${d} M${a + w / 2} ${b} L${c + w / 2} ${d}`} stroke={LN} strokeWidth={11} /><path d={ng ? `M${a} ${b - w / 2} L${c} ${d - w / 2} M${a} ${b + w / 2} L${c} ${d + w / 2}` : `M${a - w / 2} ${b} L${c - w / 2} ${d} M${a + w / 2} ${b} L${c + w / 2} ${d}`} stroke={mau} strokeWidth={5} />{vach(n).map((_, i) => { const t0 = i / n, t1 = (i + 1) / n, X = (t: number) => a + (c - a) * t, Y = (t: number) => b + (d - b) * t; return <path key={i} d={ng ? `M${X(t0)} ${Y(t0) - w / 2} L${X(t1)} ${Y(t1) + w / 2}` : `M${X(t0) - w / 2} ${Y(t0)} L${X(t1) + w / 2} ${Y(t1)}`} stroke={mau} strokeWidth={4} opacity={0.85} />; })}</g>; };
  return <g><Thanh a={x0} b={y} c={x0} d={yt} /><Thanh a={x1} b={y} c={x1} d={yt} /><Thanh a={x0} b={yt} c={x1} d={yt} /></g>; };
/** loa thùng đứng trên sàn: gốc = giữa đáy, cao ~360 */
export const LoaDung: React.FC<{ x: number; y: number; s?: number; tat?: boolean }> = ({ x, y, s = 1, tat }) => { const f = useCurrentFrame(), b = tat ? 0 : Math.sin(f * 1.7) * 2.5; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-110} y={-360} w={220} h={360} f="#1C1C22" k={9} r={10} /><circle cy={-120} r={74 + b} fill="#2A2A32" stroke={LN} strokeWidth={7} /><circle cy={-120} r={30} fill="#3A3A44" /><circle cy={-280} r={40} fill="#2A2A32" stroke={LN} strokeWidth={6} /><circle cx={-80} cy={-340} r={6} fill={tat ? "#3A2A2A" : "#3AF06A"} /></g>; };
/** khói lạnh sát sàn */
export const KhoiLanh: React.FC<{ y: number; o?: number; c?: string }> = ({ y, o = 0.55, c = "#DDE8FF" }) => { const f = useCurrentFrame(); return <g opacity={o}>{vach(7).map((_, i) => <ellipse key={i} cx={((i * 260 + f * (0.8 + r01(i, 3) * 0.6)) % 1700) - 300} cy={y + Math.sin(f / 20 + i) * 10 - (i % 3) * 26} rx={260} ry={50} fill={c} opacity={0.45} />)}</g>; };
/** THUYỀN GIẤY lộc ở mép sân khấu (đỏ viền vàng): gốc = giữa đáy. tien = có tiền giắt */
export const ThuyenGiay: React.FC<{ x: number; y: number; s?: number; tien?: boolean; r?: number }> = ({ x, y, s = 1, tien, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">{tien && [[-40, -70, -12], [10, -80, 8], [50, -66, 20]].map(([a, b, q], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${q})`}><R x={-34} y={-20} w={68} h={40} f={i % 2 ? "#7AC8A8" : "#E8A0C0"} k={4} r={4} /></g>)}<path d="M-120 -60 L-80 0 H80 L120 -60 L60 -44 L0 -110 L-60 -44Z" fill="#C8202A" stroke={LN} strokeWidth={6} /><path d="M-100 -50 L-70 -8 H70 L100 -50" stroke={KIM} strokeWidth={5} fill="none" /></g>;
/** ĐÒ GỖ DÁN trên sân khấu: trắng bạc, vẽ sóng, có dây nối bánh xe: gốc = giữa đáy, dài ~560 */
export const DoGoDan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={6} rx={290} ry={18} fill="#000" opacity={0.3} /><path d="M-300 -110 Q-250 -20 -180 0 H180 Q250 -20 300 -120 Q240 -80 170 -76 H-170 Q-240 -80 -300 -110Z" fill="#E4E8EE" stroke={LN} strokeWidth={8} /><path d="M-230 -46 q30 -20 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#6AA8C8" strokeWidth={7} fill="none" />{[-150, 150].map((a) => <circle key={a} cx={a} cy={0} r={16} fill="#3A3A44" stroke={LN} strokeWidth={5} />)}</g>;
/** máy quay livestream trên chân ba càng, đèn đỏ: gốc = chân giữa, cao ~520 */
export const MayLive: React.FC<{ x: number; y: number; s?: number; lat?: boolean }> = ({ x, y, s = 1, lat }) => { const f = useCurrentFrame(), sang = Math.floor(f / 15) % 2 === 0; return <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round"><path d="M0 -300 L-120 0 M0 -300 L120 0 M0 -300 V0" stroke={LN} strokeWidth={14} /><path d="M0 -300 L-120 0 M0 -300 L120 0" stroke="#5A5A66" strokeWidth={6} /><R x={-100} y={-440} w={200} h={130} f="#22222A" k={8} r={14} /><P d="M100 -420 L170 -440 V-310 L100 -330Z" f="#2E2E38" w={7} /><circle cx={140} cy={-376} r={40} fill="#3A4A6A" stroke={LN} strokeWidth={6} /><circle cx={140} cy={-376} r={18} fill="#8AB0E8" opacity={0.7} /><R x={-90} y={-500} w={120} h={56} f="#1A1A20" k={6} r={6} />{sang && <Quang x={-60} y={-472} r={60} k={1.2} c="#FF2A2A" />}<circle cx={-60} cy={-472} r={11} fill={sang ? "#FF3A3A" : "#7A2A2A"} /><Chu x={-38} y={-462} s={24} c="#FF8A8A" b={800}>LIVE</Chu></g>; };
/** điện thoại giơ lên, màn sáng */
export const DtGio: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Quang x={0} y={0} r={70} k={0.6} c="#BFD8FF" /><R x={-24} y={-42} w={48} h={84} f="#14161C" k={4} r={8} /><rect x={-18} y={-34} width={36} height={66} rx={4} fill="#9ABCF0" /><circle cx={0} cy={0} r={8} fill="#FF4A6A" opacity={0.7} /></g>;
/** đầu, vai khách ngồi quay lưng (hàng ghế): mau tóc, mau áo */
export const Khach: React.FC<{ x: number; y: number; s?: number; toc?: string; ao?: string; dt?: boolean; dung?: boolean; i?: number }> = ({ x, y, s = 1, toc = "#1A1418", ao = "#4A4A5A", dt, dung, i = 0 }) => { const f = useCurrentFrame(), l = Math.sin(f / 30 + i) * 2; return <g transform={`translate(${x + l} ${y}) scale(${s})`} strokeLinejoin="round"><path d={`M-70 ${dung ? 120 : 60} Q-70 -10 -30 -20 H30 Q70 -10 70 ${dung ? 120 : 60}Z`} fill={ao} stroke={LN} strokeWidth={6} /><ellipse cx={0} cy={-56} rx={36} ry={42} fill={toc} stroke={LN} strokeWidth={6} />{dt && <g><path d="M40 0 L58 -100" stroke={ao} strokeWidth={22} strokeLinecap="round" /><DtGio x={60} y={-130} s={0.8} /></g>}</g>; };
/** ghế nhựa đỏ thấp (ghế khách): gốc = giữa chân */
export const GheDo: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#C8303A" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-50 0 L-44 -80 M50 0 L44 -80" stroke={LN} strokeWidth={12} /><P d="M-56 -80 H56 L50 -96 H-50Z" f={c} w={5} /><P d="M-46 -96 L-40 -190 H40 L46 -96" f={c} w={5} /></g>;

/* ---------- Đồ nhỏ ---------- */
/** ĐỒNG HỒ ĐEO TAY mặt số điện tử: gốc = tâm mặt */
export const DongHoTay: React.FC<{ x: number; y: number; s?: number; gio: string }> = ({ x, y, s = 1, gio }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><R x={-80} y={-260} w={160} h={520} f="#6A4A34" k={8} r={30} />{[-200, -150, 150, 200].map((v) => <path key={v} d={`M-60 ${v} H60`} stroke="#4A3224" strokeWidth={6} />)}<R x={-170} y={-140} w={340} h={280} f="#B8BCC4" k={10} r={50} /><R x={-140} y={-110} w={280} h={220} f="#1A2A22" k={6} r={30} /><Chu x={0} y={44} s={118} c="#9AF0C0" a="middle" b={800}>{gio}</Chu></g>;
/** micro cầm tay, vòng đèn đỏ khi đang mở: gốc = cán dưới */
export const Mic: React.FC<{ x: number; y: number; s?: number; r?: number; mo?: boolean }> = ({ x, y, s = 1, r = 0, mo = true }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><P d="M-14 0 L-20 -150 H20 L14 0Z" f="#2A2A32" w={6} /><R x={-24} y={-160} w={48} h={16} f={mo ? "#FF3A3A" : "#4A4A52"} k={4} r={4} />{mo && <Quang x={0} y={-152} r={40} k={1} c="#FF3A3A" />}<ellipse cx={0} cy={-196} rx={34} ry={40} fill="#8A8E98" stroke={LN} strokeWidth={6} />{[-14, 0, 14].map((a) => <path key={a} d={`M${a} -230 V-162`} stroke="#5A5E68" strokeWidth={3} />)}</g>;
/** túi lộc nhỏ buộc nơ đỏ (túi ni lông kẹo lạc): gốc = giữa đáy */
export const TuiLoc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><P d="M-40 0 Q-48 -60 -20 -84 H20 Q48 -60 40 0Z" f="#F4ECD8" w={5} />{vach(6).map((_, i) => <rect key={i} x={-30 + (i % 3) * 20} y={-50 + Math.floor(i / 3) * 22} width={16} height={12} rx={3} fill="#D8A860" stroke={LN} strokeWidth={2} />)}<path d="M-14 -88 q-24 -16 -6 -26 q10 0 20 18 q10 -18 20 -18 q18 10 -6 26" fill="#E8202A" stroke={LN} strokeWidth={4} /></g>;
/** khóa biến thể "a/b/c" tách thành ba khóa cùng nhãn (để npm run check nhận) */
export const tach = (v: Record<string, string>) => Object.fromEntries(Object.entries(v).flatMap(([k, n]) => k.split("/").map((x) => [x, n])));
