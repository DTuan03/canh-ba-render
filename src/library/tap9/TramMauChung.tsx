import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Character, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Bui, Chu, clamp, FONT, H, Khoi, LN, P, Quang, R, r01, useHas, W } from "./ToSoChung";
import { DaiToi, Oi } from "./KieuDungChung";

/* Tập "Khúc trầm Mẫu trôi về, ba trăm triệu một mảnh" (24/12/2026): đồ dùng chung của các file TramMau*.tsx.
 * HUẾ, SÔNG HƯƠNG: nước xanh ngọc ban ngày, tím cam lúc hoàng hôn, lam đậm ban đêm; núi Ngọc Trản xanh thẫm, điện Hòn Chén CHỈ nhìn từ sông (cổng, mái, bậc đá xuống bến).
 * ÁN (thuyền rồng đơn) sơn son viền vàng, đầu rồng ở mũi, mui hai tầng mái, cờ ngũ sắc; án nhà thầy Thân có LÁ CỜ ĐỎ trên mũi (cờ ra hiệu).
 * KHÚC GỖ DÓ GIẢ: vàng nâu, loang dầu, xơ gỗ bạc · KHÚC TRẦM THẬT: đen bóng ánh tím, vân như nước chảy, một HÀNG CHỮ KHẮC dọc thân
 *   ("VẠN ĐÒ BÃI DÂU KÍNH DÂNG THÁNH MẪU", đọc được ở ảnh cận). Không vẽ Mẫu: ban thờ trên án chỉ có khám phủ vải đỏ, nến, bát hương. */
export { Bui, Chu, clamp, DaiToi, FONT, H, Khoi, LN, Oi, P, Quang, R, r01, useHas, W };
export const useUid = () => `tramMau-${uidGoc()}-`;
export const vach = (n: number) => Array.from({ length: n });
export const len = (f: number, a: number, b: number, u = 0, v = 1) => interpolate(f, [a, b], [u, v], clamp);

/* ---------- bảng màu ---------- */
export const SON = "#B8241E", SON_D = "#7A1410", SON_S = "#E2503A", VANG = "#E8B84A", VANG_D = "#A8782A", VANG_S = "#FFE6A0", XANH_R = "#3E8A6A";
export const GO_DO = "#B8884A", GO_DO_D = "#7A5228", GO_DO_S = "#E2C08A", DAU = "#5A3418";
export const TRAM = "#1C1418", TRAM_S = "#5E3E52", TRAM_B = "#9A7AA0";
export type Gio = "ngay" | "chieu" | "dem" | "sang";
export const gioOf = (has: (k: string) => boolean, md: Gio = "ngay"): Gio => (["ngay", "chieu", "dem", "sang"] as Gio[]).find((g) => has(g)) ?? md;
export const MAU: Record<Gio, { troi: string[]; nuoc: [string, string, string]; song: string; nui: [string, string]; dat: [string, string]; la: string[] }> = {
  ngay: { troi: ["#6FB4E2", "#A9D8EE", "#E6F4F0"], nuoc: ["#4FA8A4", "#3A8E90", "#2A6E78"], song: "#D8F4EC", nui: ["#5E9070", "#8AB49A"], dat: ["#C9B48C", "#A8916A"], la: ["#4E8A4A", "#6EA85A", "#3A6E3E"] },
  sang: { troi: ["#9EC4DC", "#D6E6E6", "#F6EEDC"], nuoc: ["#7AB4B0", "#5E9EA0", "#3E7E86"], song: "#F2FAF4", nui: ["#7A9E88", "#A8C2B0"], dat: ["#CFBE98", "#AE9A74"], la: ["#5E9A5A", "#7EB06A", "#4A7E4A"] },
  chieu: { troi: ["#3A2A5E", "#8E4A6A", "#E0805A", "#F6C47A"], nuoc: ["#B0705E", "#7A4A62", "#4A3456"], song: "#FFD8A0", nui: ["#4A3456", "#6E4A62"], dat: ["#8E6A5A", "#6A4E4A"], la: ["#3E3A44", "#4E4650", "#2E2A36"] },
  dem: { troi: ["#070A22", "#121C40", "#22305A"], nuoc: ["#1A3450", "#122840", "#0A1A2E"], song: "#7AA8D8", nui: ["#0E1830", "#18243E"], dat: ["#3A3A52", "#2A2A40"], la: ["#16243A", "#1E3048", "#0E1A2C"] },
};

/* ---------- trời, nước ---------- */
export const Nen: React.FC<{ c: string[]; y?: number; y0?: number }> = ({ c, y = 2000, y0 = -300 }) => { const id = useUid(); return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${(i / (c.length - 1)) * 100}%`} stopColor={k} />)}</linearGradient></defs><rect x={-300} y={y0} width={W + 600} height={y - y0} fill={`url(#${id})`} /></g>; };
/** trời tới y; trăng (đêm), mặt trời (ngày, chiều), mây */
export const Troi: React.FC<{ g: Gio; y: number; mx?: number; my?: number; may?: boolean }> = ({ g, y, mx = 820, my = 300, may = true }) => {
  const f = useCurrentFrame(), c = MAU[g];
  return <g><Nen c={c.troi} y={y + 120} />
    {g === "dem" && <g>{vach(46).map((_, i) => <circle key={i} cx={r01(i, 2) * 1180 - 50} cy={r01(i, 3) * y * 0.85} r={1.4 + r01(i, 4) * 2.4} fill="#FFF8DC" opacity={0.35 + 0.5 * Math.abs(Math.sin(f / 22 + i))} />)}<Quang x={mx} y={my} r={300} k={0.55} c="#C8DCFF" /><circle cx={mx} cy={my} r={56} fill="#FFF6D6" /><circle cx={mx - 16} cy={my - 8} r={10} fill="#E8DEBA" opacity={0.6} /></g>}
    {g === "ngay" && <g><Quang x={mx} y={my} r={440} k={0.6} c="#FFF6D0" /><circle cx={mx} cy={my} r={66} fill="#FFF8E0" /></g>}
    {g === "sang" && <g><Quang x={mx} y={my} r={500} k={0.7} c="#FFF0C8" /><circle cx={mx} cy={my} r={70} fill="#FFF4D8" /></g>}
    {g === "chieu" && <g><Quang x={mx} y={y - 40} r={620} k={1} c="#FFB060" /><circle cx={mx} cy={y - 30} r={92} fill="#FFD890" /></g>}
    {may && g !== "dem" && <g fill={g === "chieu" ? "#F4A07A" : "#FFFFFF"} opacity={g === "chieu" ? 0.55 : 0.8}>{[[140, 200, 1], [640, 120, 0.75], [960, 330, 0.6]].map(([x, yy, s], i) => <path key={i} transform={`translate(${((x + f * 0.25) % 1300) - 100} ${Math.min(yy, y - 120)}) scale(${s})`} d="M-130 30 Q-160 -20 -96 -24 Q-74 -76 -10 -54 Q36 -96 88 -42 Q150 -50 146 6 Q170 34 120 40 H-110 Q-150 42 -130 30Z" />)}</g>}
  </g>;
};
/** mặt sông từ y tới y1; sáng = vệt phản chiếu (x); n = số vệt gợn */
export const Song: React.FC<{ g: Gio; y: number; y1?: number; sang?: number; n?: number; im?: boolean }> = ({ g, y, y1 = H + 120, sang, n = 34, im }) => {
  const f = useCurrentFrame(), c = MAU[g], id = useUid();
  return <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.nuoc[0]} /><stop offset="0.45" stopColor={c.nuoc[1]} /><stop offset="1" stopColor={c.nuoc[2]} /></linearGradient></defs>
    <rect x={-300} y={y} width={W + 600} height={y1 - y} fill={`url(#${id})`} />
    {sang !== undefined && <g opacity={g === "dem" ? 0.5 : 0.7}>{vach(12).map((_, i) => { const t = i / 12, yy = y + 10 + t * t * (y1 - y) * 0.9; return <rect key={i} x={sang - 40 - t * 120 + Math.sin(f / 9 + i) * 16} y={yy} width={80 + t * 240} height={6 + t * 10} rx={6} fill={g === "dem" ? "#FFE0A0" : c.song} />; })}</g>}
    {vach(n).map((_, i) => { const t = r01(i, 2), yy = y + 14 + t * t * (y1 - y), w = 30 + t * 120, x = ((r01(i, 3) * 1300 + (im ? 0 : f * (0.3 + t))) % 1400) - 160; return <path key={i} d={`M${x} ${yy} q${w / 2} ${-6 - t * 6} ${w} 0`} stroke={c.song} strokeWidth={2 + t * 5} fill="none" opacity={0.25 + t * 0.35} strokeLinecap="round" />; })}
  </g>;
};
/** phủ nước lên phần chìm của vật: dải màu nước + gợn ở mép nước (y = mặt nước) */
export const MatNuoc: React.FC<{ g: Gio; x: number; y: number; w: number; h?: number; o?: number }> = ({ g, x, y, w, h = 200, o = 0.72 }) => {
  const f = useCurrentFrame(), c = MAU[g];
  return <g><rect x={x - w / 2} y={y} width={w} height={h} fill={c.nuoc[1]} opacity={o} /><path d={`M${x - w / 2} ${y} ${vach(8).map((_, i) => `q${w / 16} ${-7 + Math.sin(f / 7 + i) * 3} ${w / 8} 0`).join(" ")}`} stroke={c.song} strokeWidth={5} fill="none" opacity={0.8} /></g>;
};
/** vòng sóng lan quanh (x,y) */
export const VongSong: React.FC<{ x: number; y: number; r?: number; c?: string; n?: number; t0?: number }> = ({ x, y, r = 300, c = "#E8FFF6", n = 3, t0 = 0 }) => { const f = useCurrentFrame(); return <g>{vach(n).map((_, i) => { const u = (((f - t0) / 60 + i / n) % 1 + 1) % 1; return <ellipse key={i} cx={x} cy={y} rx={30 + u * r} ry={(30 + u * r) * 0.22} fill="none" stroke={c} strokeWidth={6 - u * 4} opacity={(1 - u) * 0.8} />; })}</g>; };
/** lớp phim cũ cho cảnh hồi tưởng: ngả vàng nâu, tối viền */
export const Xua: React.FC<{ k?: number }> = ({ k = 1 }) => <g><rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#C89A5A" opacity={0.26 * k} /><Oi k={0.6 * k} c="#3A2410" /></g>;

/* ---------- cây, núi, nhà ---------- */
/** bụi tre rủ xuống nước; gốc ở (x,y), cao h, rủ về hướng d (1 = phải) */
export const TreRu: React.FC<{ x: number; y: number; h?: number; d?: number; g: Gio; n?: number }> = ({ x, y, h = 900, d = 1, g, n = 9 }) => {
  const f = useCurrentFrame(), c = MAU[g].la;
  return <g strokeLinecap="round" fill="none">{vach(n).map((_, i) => { const k = i / (n - 1), lay = Math.sin(f / 30 + i) * 10, x0 = x + (k - 0.5) * 120, dx = d * (120 + k * 360) + lay, t = h * (0.75 + r01(i, 2) * 0.35); return <g key={i}><path d={`M${x0} ${y} Q${x0 + dx * 0.2} ${y - t} ${x0 + dx} ${y - t * 0.55}`} stroke={LN} strokeWidth={16} /><path d={`M${x0} ${y} Q${x0 + dx * 0.2} ${y - t} ${x0 + dx} ${y - t * 0.55}`} stroke={g === "dem" ? "#3A5A4A" : "#8AAE52"} strokeWidth={9} />{vach(7).map((_, j) => { const u = 0.35 + j * 0.1, px = x0 + dx * u * u + dx * 0.2 * u, py = y - t * (1.6 * u - 1.05 * u * u); return <path key={j} d={`M${px} ${py} q${d * 26} 14 ${d * 52} 46 M${px} ${py} q${d * 6} 26 ${d * 4} 60`} stroke={c[(i + j) % 3]} strokeWidth={13} />; })}</g>; })}</g>;
};
/** núi Ngọc Trản (nhìn từ sông): đỉnh ở x, chân ở y, cao h. dien = điện Hòn Chén giữa sườn (cổng, mái, bậc đá xuống bến); den = đèn đêm hầu */
export const NuiNgocTran: React.FC<{ x: number; y: number; h?: number; w?: number; g: Gio; dien?: boolean; den?: boolean; s?: number }> = ({ x, y, h = 520, w = 1300, g, dien = true, den, s = 1 }) => {
  const f = useCurrentFrame(), c = MAU[g], dem = g === "dem";
  return <g>
    <P d={`M${x - w / 2} ${y} Q${x - w * 0.3} ${y - h * 0.45} ${x - w * 0.1} ${y - h * 0.9} Q${x} ${y - h * 1.04} ${x + w * 0.14} ${y - h * 0.86} Q${x + w * 0.32} ${y - h * 0.5} ${x + w / 2} ${y}Z`} f={c.nui[0]} w={7} />
    {vach(26).map((_, i) => { const u = r01(i, 4), xx = x - w * 0.42 + u * w * 0.84, top = y - h * (1 - Math.abs(u - 0.45) * 1.7) * 0.95, yy = top + 40 + r01(i, 5) * (y - top - 60); return yy < y - 30 && <circle key={i} cx={xx} cy={yy} r={26 + r01(i, 6) * 30} fill={c.la[i % 3]} stroke={LN} strokeWidth={4} opacity={dem ? 0.8 : 1} />; })}
    {dien && <g transform={`translate(${x - 40} ${y}) scale(${s})`}>
      {/* bậc đá dốc thẳng từ bến lên cổng */}
      <P d="M-60 0 L-34 -250 H34 L60 0Z" f={dem ? "#5A5A72" : "#CFC6B2"} w={6} />{vach(12).map((_, i) => <path key={i} d={`M${-58 + i * 2.2} ${-i * 21} H${58 - i * 2.2}`} stroke={LN} strokeOpacity={0.35} strokeWidth={4} />)}
      {/* cổng tam quan, mái điện sau cây */}
      <R x={-80} y={-330} w={160} h={84} f={dem ? "#8A6A4A" : "#E8D2A0"} k={6} /><R x={-24} y={-310} w={48} h={64} f={dem ? "#FFB850" : "#7A2A1A"} k={5} r={20} />
      <P d="M-110 -330 Q-60 -350 -40 -372 H40 Q60 -350 110 -330Z" f={dem ? "#7A3A3A" : "#B8482E"} w={6} />
      <R x={-150} y={-440} w={300} h={70} f={dem ? "#7A6048" : "#E2CC98"} k={6} />{[-110, -40, 30, 100].map((k) => <R key={k} x={k} y={-430} w={34} h={56} f={dem ? "#FFC060" : "#8E3A24"} k={4} />)}
      <P d="M-200 -440 Q-120 -456 -90 -500 H90 Q120 -456 200 -440Z" f={dem ? "#6E3434" : "#A8402A"} w={6} /><P d="M-200 -440 q-14 -10 -10 -26 M200 -440 q14 -10 10 -26" w={6} />
      {dem && <g><Quang x={0} y={-400} r={260} k={1} c="#FFB050" />{[-170, 170, -90, 90].map((k, i) => <g key={k}><path d={`M${k} ${-300 + i * 30} v12`} stroke={LN} strokeWidth={3} /><ellipse cx={k} cy={-276 + i * 30} rx={13} ry={17} fill="#FF5A3A" /><Quang x={k} y={-276 + i * 30} r={50} k={0.8} c="#FF7A4A" /></g>)}</g>}
      {den && vach(5).map((_, i) => <circle key={i} cx={-40 + i * 20} cy={-60 - i * 40} r={6} fill="#FFD27A" opacity={0.6 + 0.4 * Math.sin(f / 6 + i)} />)}
    </g>}
  </g>;
};
/** nhà ván sát sông (xóm đò): gốc = giữa chân cột ở mặt nước */
export const NhaVan: React.FC<{ x: number; y: number; s?: number; g: Gio; c?: string; den?: boolean; flip?: boolean }> = ({ x, y, s = 1, g, c = "#8A6A4A", den, flip }) => {
  const dem = g === "dem" || g === "chieu", go = dem ? "#5A4A4A" : c;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    {[-150, -50, 50, 150].map((k) => <P key={k} d={`M${k} 0 V-110`} w={14} />)}{[-150, -50, 50, 150].map((k) => <P key={`b${k}`} d={`M${k} 0 V-110`} s="#6A5038" w={7} />)}
    <R x={-190} y={-130} w={380} h={26} f="#7A5A3A" k={6} />
    <R x={-170} y={-330} w={340} h={200} f={go} k={7} />{vach(7).map((_, i) => <path key={i} d={`M-170 ${-300 + i * 28} H170`} stroke={LN} strokeOpacity={0.3} strokeWidth={4} />)}
    <R x={-120} y={-280} w={90} h={110} f={den ? "#FFC060" : "#2A2026"} k={6} /><R x={30} y={-290} w={100} h={160} f={den ? "#FFB050" : "#3A2A26"} k={6} />
    {den && <Quang x={0} y={-220} r={260} k={0.8} c="#FFB050" />}
    <P d="M-230 -320 L0 -450 L230 -320 L210 -300 L0 -420 L-210 -300Z" f={dem ? "#4A4048" : "#7E7468"} w={7} />{vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 56} ${-310 - (i < 4 ? i : 7 - i) * 28} l24 -10`} stroke={LN} strokeOpacity={0.3} strokeWidth={4} />)}
  </g>;
};
/** đèn lồng đỏ treo: gốc = điểm treo */
export const DenLong: React.FC<{ x: number; y: number; s?: number; c?: string; sang?: number }> = ({ x, y, s = 1, c = "#E83A2A", sang = 1 }) => { const f = useCurrentFrame(), a = Math.sin(f / 26 + x) * 4; return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 0 V24" stroke={LN} strokeWidth={4} />{sang > 0 && <Quang x={0} y={62} r={150} k={0.9 * sang} c="#FF7A40" />}<rect x={-20} y={20} width={40} height={10} fill={VANG_D} stroke={LN} strokeWidth={3} /><ellipse cx={0} cy={62} rx={36} ry={34} fill={c} stroke={LN} strokeWidth={5} /><path d="M-30 50 Q0 44 30 50 M-34 64 H34 M-30 76 Q0 82 30 76" stroke="#FFD27A" strokeWidth={2.5} fill="none" opacity={0.8} /><rect x={-20} y={94} width={40} height={10} fill={VANG_D} stroke={LN} strokeWidth={3} /><path d="M-6 104 V130 M0 104 V136 M6 104 V130" stroke={VANG} strokeWidth={3} /></g>; };
/** lá cờ đuôi nheo bay trên cán: gốc = chân cán */
export const Co: React.FC<{ x: number; y: number; h: number; c: string; s?: number; phat?: number; vien?: string }> = ({ x, y, h, c, s = 1, phat = 0, vien = VANG }) => { const f = useCurrentFrame(), w = Math.sin(f / 8 + x) * 10 + Math.sin(f / 3.2) * 34 * phat, nga = Math.sin(f / 5) * 16 * phat; return <g transform={`translate(${x} ${y}) rotate(${nga}) scale(${s})`} strokeLinejoin="round"><path d={`M0 0 V${-h}`} stroke={LN} strokeWidth={12} /><path d={`M0 0 V${-h}`} stroke="#C8A050" strokeWidth={6} /><path d={`M0 ${-h} Q60 ${-h - 16 + w} 150 ${-h + 20 + w} L120 ${-h + 46 + w * 0.6} L150 ${-h + 74 + w * 0.5} Q70 ${-h + 70} 0 ${-h + 96}Z`} fill={c} stroke={LN} strokeWidth={5} /><path d={`M0 ${-h + 6} Q60 ${-h - 8 + w} 140 ${-h + 24 + w}`} stroke={vien} strokeWidth={5} fill="none" /></g>; };
export const NGU_SAC = ["#E8362A", "#F2C43A", "#3A8AD8", "#3EA85A", "#F4F4F0"];

/* ---------- thuyền ---------- */
/** ÁN, thuyền rồng đơn. gốc = giữa thân ở mặt nước; dài ~1000·s, đầu rồng bên TRÁI (lat: sang phải).
 *  trong = người, đồ ngồi trên sàn (vẽ sau vách mui, trước lan can); ban = ban thờ có khám phủ vải đỏ trong mui; coDo = cờ đỏ ra hiệu trên mũi (phat = đang phất); den = đèn lồng đêm */
export const ThuyenRong: React.FC<{ x: number; y: number; s?: number; lat?: boolean; trong?: React.ReactNode; ban?: boolean; coDo?: boolean; phat?: number; den?: boolean; mau?: string; lac?: number; mui?: boolean; nen?: boolean; tren?: boolean }> = ({ x, y, s = 1, lat, trong, ban = true, coDo, phat = 0, den, mau = SON, lac = 1, mui = true, nen = true, tren }) => {
  const f = useCurrentFrame(), b = Math.sin(f / 21) * 4 * lac, a = Math.sin(f / 27) * 0.8 * lac, id = useUid();
  return <g transform={`translate(${x} ${y + b}) rotate(${a}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mau} /><stop offset="1" stopColor={SON_D} /></linearGradient></defs>
    <ellipse cy={20} rx={520} ry={30} fill="#000" opacity={0.25} />
    {/* đuôi cong ở lái */}
    <P d="M440 -70 Q520 -120 510 -230 Q500 -300 446 -290 Q480 -250 470 -200 Q456 -130 400 -96Z" f={VANG} w={7} /><P d="M470 -270 q24 -6 28 18 M480 -220 q22 0 22 20" s={VANG_D} w={5} />
    {/* mui hai tầng: cột, ban thờ, mái */}
    {mui && <g>
      <R x={-160} y={-360} w={380} h={280} f={den ? "#5A1A18" : "#7A2A22"} k={7} />
      {ban && <g><R x={-40} y={-210} w={160} h={130} f={SON} k={6} /><path d="M-40 -186 H120" stroke={VANG} strokeWidth={6} />
        <P d="M-10 -210 V-300 Q40 -330 90 -300 V-210Z" f="#C8281E" w={6} /><path d="M-10 -280 Q40 -300 90 -280 M0 -240 Q40 -256 80 -240" stroke="#E8604A" strokeWidth={4} fill="none" />
        {[-26, 106].map((k) => <g key={k}><R x={k - 6} y={-236} w={12} h={26} f="#F4E8C8" k={3} /><path d={`M${k} -238 q-5 -10 0 -18 q5 8 0 18`} fill="#FFD060" />{den && <Quang x={k} y={-250} r={90} k={0.9} c="#FFC060" />}</g>)}
        <P d="M24 -210 L30 -226 H50 L56 -210Z" f={VANG} w={4} /></g>}
      {[-150, -60, 130, 210].map((k) => <R key={k} x={k - 8} y={-372} w={16} h={292} f={SON} k={5} />)}
      <P d="M-210 -360 Q-170 -380 -150 -410 H230 Q250 -380 290 -360 Z" f={den ? "#C08A3A" : VANG} w={7} /><path d="M-190 -372 H270" stroke={SON} strokeWidth={6} />
      <P d="M-140 -410 Q-110 -430 -96 -470 H180 Q196 -430 226 -410 Z" f={SON} w={7} />{vach(8).map((_, i) => <path key={i} d={`M${-110 + i * 38} -464 L${-128 + i * 42} -414`} stroke={SON_D} strokeWidth={4} />)}
      <P d="M-210 -360 q-22 -6 -26 -30 M290 -360 q22 -6 26 -30" s={VANG_D} w={7} />
      {den && [-200, 40, 280].map((k) => <DenLong key={k} x={k} y={-368} s={0.7} />)}
    </g>}
    {/* người, đồ trên sàn */}
    {trong}
    {/* lan can sơn son và thân */}
    {tren ? null : <g><path d="M-430 -118 H420" stroke={LN} strokeWidth={9} /><path d="M-430 -118 H420" stroke={VANG} strokeWidth={4} />{vach(18).map((_, i) => <R key={i} x={-420 + i * 48} y={-116} w={10} h={38} f={SON} k={3} />)}</g>}
    <P d="M-470 -80 Q-430 10 -320 20 H330 Q430 10 470 -80Z" f={`url(#${id})`} w={9} />
    <path d="M-462 -66 Q-420 -2 -320 4 H330 Q426 -2 462 -66" stroke={VANG} strokeWidth={8} fill="none" />
    {vach(9).map((_, i) => <path key={i} d={`M${-330 + i * 82} -56 q20 -16 40 0 q-20 16 -40 0Z`} fill={VANG} stroke={LN} strokeWidth={3} />)}
    <path d="M-472 -82 H470" stroke={LN} strokeWidth={9} /><path d="M-472 -82 H470" stroke={VANG_S} strokeWidth={4} />
    {/* đầu rồng ở mũi */}
    <g transform="translate(-470 -80)">
      <P d="M0 0 Q-30 -80 -10 -170 Q10 -240 -40 -280 L20 -270 Q60 -200 40 -120 Q30 -50 50 0Z" f={XANH_R} w={7} />{vach(6).map((_, i) => <path key={i} d={`M${-4 + i * 2} ${-30 - i * 38} q16 -10 30 4`} stroke={VANG} strokeWidth={5} fill="none" />)}
      <P d="M-40 -280 Q-110 -290 -130 -250 Q-120 -230 -90 -236 Q-110 -206 -80 -200 L-40 -226 Q0 -220 20 -270 Q-6 -300 -40 -280Z" f={VANG} w={7} />
      <circle cx={-56} cy={-262} r={9} fill="#FFF6DC" stroke={LN} strokeWidth={4} /><circle cx={-58} cy={-262} r={4} fill={LN} />
      <P d="M-20 -290 q10 -50 50 -60 q-20 30 -10 60 M-40 -288 q-10 -46 10 -76" s={VANG_D} w={8} /><P d="M-128 -250 q-30 10 -40 40 M-120 -240 q-24 30 -10 56" s={SON} w={6} />
      <P d="M10 -250 q40 10 50 50 M30 -190 q40 4 54 40 M40 -120 q36 0 50 34" s={SON} w={8} />
    </g>
    {/* cờ ngũ sắc dọc lan can, cờ đỏ ra hiệu ở mũi */}
    {[-320, -120, 320].map((k, i) => <Co key={k} x={k} y={-118} h={190 + (i % 2) * 40} c={NGU_SAC[i % 5]} s={0.8} />)}
    {coDo && <Co x={-380} y={-118} h={330} c="#D8201A" s={1} phat={phat} vien="#FFE070" />}
  </g>;
};
/** ĐÒ CON (đò nan Huế, không mui): gốc = giữa thân ở mặt nước, dài ~560·s, mũi bên TRÁI. trong = người, đồ ngồi trong lòng đò */
export const DoCon: React.FC<{ x: number; y: number; s?: number; lat?: boolean; trong?: React.ReactNode; r?: number; lac?: number; nghieng?: number; mui?: boolean; dem?: boolean }> = ({ x, y, s = 1, lat, trong, r = 0, lac = 1, nghieng = 0, mui, dem }) => {
  const f = useCurrentFrame(), b = Math.sin(f / 17) * 5 * lac, a = Math.sin(f / 22) * 1.4 * lac + r + nghieng;
  return <g transform={`translate(${x} ${y + b}) rotate(${a}) scale(${lat ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={22} rx={300} ry={20} fill="#000" opacity={0.25} />
    <P d="M-290 -86 Q0 -50 290 -86 L262 -60 Q0 -74 -262 -60Z" f={dem ? "#3A2A24" : "#5A3A22"} w={7} />
    {mui && <g><P d="M-60 -60 Q-40 -230 100 -236 Q220 -230 230 -66" f={dem ? "#4A4038" : "#8E7A52"} w={7} />{vach(7).map((_, i) => <path key={i} d={`M${-50 + i * 44} -80 Q${-30 + i * 44} -200 ${-20 + i * 46} -228`} stroke="#5E4E34" strokeWidth={4} fill="none" />)}</g>}
    {trong}
    <P d="M-300 -96 Q-270 10 -170 22 H170 Q270 10 300 -96 Q0 -42 -300 -96Z" f={dem ? "#6A4A36" : "#A8743E"} w={8} />
    <g stroke={dem ? "#4A3424" : "#6E4622"} strokeWidth={5} opacity={0.7}>{vach(11).map((_, i) => { const k = -240 + i * 48; return <path key={i} d={`M${k} ${-60 + Math.abs(k) * 0.08} L${k * 0.9} ${16 - Math.abs(k) * 0.05}`} />; })}</g>
    <P d="M-300 -96 Q0 -42 300 -96 L294 -80 Q0 -28 -294 -80Z" f={dem ? "#9A7A5A" : "#D8A45C"} w={6} />
  </g>;
};

/* ---------- hai khúc gỗ ---------- */
/** KHÚC GỖ DÓ ngâm dầu (đồ giả): vàng nâu, loang dầu, xơ bạc. gốc = giữa thân, dài ~360·s nằm ngang. bao = bọc bao tải; uot = dầu bóng ướt */
export const KhucGo: React.FC<{ x: number; y: number; s?: number; r?: number; bao?: boolean; uot?: boolean }> = ({ x, y, s = 1, r = 0, bao, uot }) => {
  const id = useUid();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={GO_DO_S} /><stop offset="0.45" stopColor={GO_DO} /><stop offset="1" stopColor={GO_DO_D} /></linearGradient></defs>
    {bao ? <g><P d="M-200 -58 Q-210 0 -196 56 Q0 74 200 56 Q214 0 200 -58 Q0 -74 -200 -58Z" f="#C8B07A" w={7} />{vach(9).map((_, i) => <path key={i} d={`M${-180 + i * 45} -62 Q${-176 + i * 45} 0 ${-180 + i * 45} 64`} stroke="#9A8458" strokeWidth={4} fill="none" />)}<path d="M-200 -20 H200 M-200 20 H200" stroke="#9A8458" strokeWidth={3} /><P d="M-120 -62 V62 M110 -62 V62" s="#6A5434" w={8} /><ellipse cx={208} cy={0} rx={22} ry={50} fill={GO_DO_D} stroke={LN} strokeWidth={6} /><ellipse cx={208} cy={0} rx={12} ry={30} fill={GO_DO_S} /></g>
      : <g><P d="M-180 -48 Q-120 -60 0 -54 Q120 -60 180 -44 L186 44 Q100 58 0 52 Q-120 58 -184 46Z" f={`url(#${id})`} w={7} />
        {[[-120, -10, 70], [40, 16, 90], [130, -18, 50]].map(([a, b, w], i) => <path key={i} d={`M${a - w / 2} ${b} q${w / 3} -18 ${w / 2} -6 q${w / 3} 16 ${w / 2} 4 q-${w / 2} 22 -${w} 2Z`} fill={DAU} opacity={0.55} />)}
        {vach(6).map((_, i) => <path key={i} d={`M-170 ${-36 + i * 15} Q0 ${-44 + i * 16 + (i % 2) * 6} 176 ${-32 + i * 14}`} stroke={GO_DO_D} strokeWidth={3} fill="none" opacity={0.7} />)}
        <path d="M-150 -40 Q0 -50 150 -38" stroke="#F8E0B0" strokeWidth={6} fill="none" opacity={uot ? 0.9 : 0.5} />
        <ellipse cx={-182} cy={0} rx={18} ry={47} fill={GO_DO_D} stroke={LN} strokeWidth={6} /><ellipse cx={-182} cy={0} rx={9} ry={28} fill="#E8D2A6" /><circle cx={-182} cy={0} r={4} fill={GO_DO_D} /></g>}
  </g>;
};
/** KHÚC TRẦM của vạn đò (đồ thật): đen bóng ánh tím, vân như nước, nặng, có HÀNG CHỮ KHẮC dọc thân. gốc = giữa thân, dài ~400·s.
 *  chu: 0 = không thấy chữ, 1 = vạch chữ mờ (ảnh xa), 2 = đọc được (ảnh cận) · nut = chỗ nứt đen tận lõi · bong = vệt sáng chạy */
export const KhucTram: React.FC<{ x: number; y: number; s?: number; r?: number; chu?: 0 | 1 | 2; nut?: boolean; uot?: boolean; bong?: number }> = ({ x, y, s = 1, r = 0, chu = 1, nut, uot = true, bong = 0 }) => {
  const id = useUid(), f = useCurrentFrame(), sv = bong ? ((f * 6) % 700) - 350 : -999;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={TRAM_S} /><stop offset="0.3" stopColor={TRAM} /><stop offset="0.75" stopColor="#120C10" /><stop offset="1" stopColor="#2A1C24" /></linearGradient>
      <clipPath id={`${id}c`}><path d="M-200 -50 Q-150 -66 -60 -60 Q60 -72 150 -58 Q204 -50 206 -6 Q210 44 150 56 Q40 70 -60 62 Q-170 68 -204 40 Q-220 0 -200 -50Z" /></clipPath></defs>
    <path d="M-200 -50 Q-150 -66 -60 -60 Q60 -72 150 -58 Q204 -50 206 -6 Q210 44 150 56 Q40 70 -60 62 Q-170 68 -204 40 Q-220 0 -200 -50Z" fill={`url(#${id})`} stroke={LN} strokeWidth={7} />
    <g clipPath={`url(#${id}c)`} fill="none">
      {vach(7).map((_, i) => <path key={i} d={`M-220 ${-44 + i * 15} Q-120 ${-58 + i * 15} -20 ${-40 + i * 14} T200 ${-46 + i * 15}`} stroke={i % 2 ? "#3A2430" : "#4A3040"} strokeWidth={4} opacity={0.8} />)}
      <path d="M-180 -40 Q-60 -54 160 -42" stroke={TRAM_B} strokeWidth={uot ? 9 : 5} opacity={uot ? 0.55 : 0.3} />
      {bong ? <rect x={sv} y={-80} width={60} height={160} fill="#E8D8F0" opacity={0.28} transform="skewX(-20)" /> : null}
      {nut && <g><path d="M30 -62 L44 -20 L28 6 L48 40 L36 70" stroke="#060406" strokeWidth={12} /><path d="M30 -62 L44 -20 L28 6 L48 40 L36 70" stroke="#2A1A22" strokeWidth={4} /></g>}
    </g>
    {chu === 1 && <g><path d="M-150 10 H150" stroke="#B89A6A" strokeWidth={9} strokeDasharray="14 7" opacity={0.75} /><path d="M-150 10 H150" stroke="#0A0608" strokeWidth={3} strokeDasharray="14 7" /></g>}
    {chu === 2 && <g><path d="M-176 -6 Q0 -14 176 -6 L176 30 Q0 22 -176 30Z" fill="#0E080C" opacity={0.6} /><text x={0} y={21} fontFamily={FONT} fontWeight={800} fontSize={25} textAnchor="middle" fill="#C8AE7E" stroke="#3A2418" strokeWidth={1.4} textLength={340} lengthAdjust="spacingAndGlyphs" letterSpacing={2}>VẠN ĐÒ BÃI DÂU KÍNH DÂNG THÁNH MẪU</text></g>}
    <path d="M196 -40 Q214 0 196 44" stroke="#2A1A22" strokeWidth={10} fill="none" /><path d="M-206 -36 Q-222 4 -204 38" stroke="#3A2430" strokeWidth={8} fill="none" />
  </g>;
};
/** mùi trầm: mấy sợi khói mỏng uốn lên (không phải khói đốt) */
export const MuiTram: React.FC<{ x: number; y: number; h?: number; o?: number }> = ({ x, y, h = 320, o = 0.45 }) => { const f = useCurrentFrame(); return <g fill="none" stroke="#F4E8FF" strokeLinecap="round" opacity={o}>{[0, 1, 2].map((i) => <path key={i} strokeWidth={6 - i * 1.5} d={`M${x + (i - 1) * 40} ${y} q${Math.sin(f / 20 + i) * 50} ${-h * 0.3} 0 ${-h * 0.55} t${Math.sin(f / 16 + i) * 40} ${-h * 0.45}`} />)}</g>; };
/** mảnh trầm năm ngoái (giả): khối gỗ cỡ bàn tay. tach = chẻ đôi để lộ lõi trắng ngà, lớp đen mỏng một chỉ ở vỏ. gốc = giữa */
export const ManhTram: React.FC<{ x: number; y: number; s?: number; r?: number; tach?: number }> = ({ x, y, s = 1, r = 0, tach = 0 }) => {
  const d = tach * 40;
  /* nửa mảnh: lưng đen bóng (vỏ khúc gỗ) phía ngoài, mặt chẻ hướng vào giữa; khi tách, mặt chẻ trắng ngà lộ ra, chỉ viền một lớp đen mỏng */
  const Nua = ({ l }: { l: boolean }) => { const k = l ? -1 : 1, X = (v: number) => v * k;
    const vo = `M${X(4)} -72 Q${X(70)} -96 ${X(132)} -60 Q${X(160)} 0 ${X(130)} 62 Q${X(70)} 96 ${X(4)} 74 L${X(10)} 40 L${X(2)} 12 L${X(12)} -20 L${X(2)} -46Z`;
    const mat = `M${X(14)} -62 Q${X(66)} -80 ${X(120)} -52 Q${X(144)} 0 ${X(118)} 54 Q${X(66)} 82 ${X(14)} 64 L${X(20)} 38 L${X(12)} 12 L${X(22)} -20 L${X(12)} -44Z`;
    return <g transform={`translate(${l ? -d : d} ${tach * 14}) rotate(${l ? -tach * 10 : tach * 10})`}>
      <path d={vo} fill="#1E141A" stroke={LN} strokeWidth={6} />
      {tach > 0.05 ? <g><path d={mat} fill="#F3E8CE" />{[-40, -14, 12, 38].map((v, i) => <path key={i} d={`M${X(24)} ${v} Q${X(70)} ${v + (i % 2 ? 8 : -6)} ${X(126)} ${v * 0.9}`} stroke="#D6C29A" strokeWidth={4} fill="none" />)}<path d={`M${X(30)} -52 Q${X(60)} -40 ${X(52)} -10`} stroke="#FFF8E8" strokeWidth={6} fill="none" opacity={0.8} /></g>
        : <path d={`M${X(30)} -60 Q${X(80)} -76 ${X(120)} -46`} stroke="#6A4A5A" strokeWidth={8} fill="none" opacity={0.7} />}
    </g>; };
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><ellipse cy={84} rx={200 + d} ry={18} fill="#000" opacity={0.2} /><Nua l /><Nua l={false} /></g>;
};
/** cái cưa tay: gốc = giữa lưỡi, dài ~360 */
export const Cua: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-170 -10 H140 L150 22 H-170Z" fill="#C8CED4" stroke={LN} strokeWidth={5} /><path d={`M-170 22 ${vach(20).map(() => "l8 10 l8 -10").join(" ")}`} fill="none" stroke={LN} strokeWidth={3} /><path d="M140 -24 Q200 -30 206 6 Q200 44 150 40 L150 -20Z" fill="#8A4A2A" stroke={LN} strokeWidth={5} /><ellipse cx={176} cy={8} rx={14} ry={16} fill="#3A2420" /></g>;
/** gậy tre của mệ Khế: gốc = đầu cầm, dài ~380 (thẳng xuống) */
export const GayTre: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinecap="round"><path d="M0 -20 Q-4 180 0 380" stroke={LN} strokeWidth={16} fill="none" /><path d="M0 -20 Q-4 180 0 380" stroke="#C8A866" strokeWidth={9} fill="none" />{[60, 150, 240, 320].map((k) => <path key={k} d={`M-7 ${k} H7`} stroke={LN} strokeWidth={4} />)}<path d="M0 -20 Q-26 -40 -40 -14" stroke={LN} strokeWidth={14} fill="none" /><path d="M0 -20 Q-26 -40 -40 -14" stroke="#C8A866" strokeWidth={7} fill="none" /></g>;
/** ba nén nhang cắm, khói mảnh: gốc = chân nhang */
export const NhangBa: React.FC<{ x: number; y: number; s?: number; sang?: number }> = ({ x, y, s = 1, sang = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}>{[-14, 0, 14].map((k, i) => <g key={k}><path d={`M${k * 0.4} 0 L${k} -120`} stroke="#B83A2A" strokeWidth={5} /><circle cx={k} cy={-122} r={5} fill="#FF7A3A" /><path d={`M${k} -126 q${Math.sin(f / 12 + i) * 18} -40 ${Math.sin(f / 9 + i) * 10} -90 t${Math.sin(f / 15 + i) * 16} -80`} stroke="#F4EEE8" strokeWidth={3} fill="none" opacity={0.5 * sang} /></g>)}</g>; };
/** bệ đá rêu: nền cũ miếu Mẫu vạn đò, gốc = giữa chân, rộng ~360·s */
export const BeDa: React.FC<{ x: number; y: number; s?: number; g: Gio; nhang?: boolean }> = ({ x, y, s = 1, g, nhang = true }) => {
  const dem = g === "dem", chieu = g === "chieu";
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <P d="M-200 0 L-186 -70 H186 L200 0Z" f={dem ? "#56566A" : chieu ? "#8A7470" : "#A8A094"} w={7} /><P d="M-150 -70 L-140 -130 H140 L150 -70Z" f={dem ? "#646478" : chieu ? "#9A8480" : "#B8B0A2"} w={7} />
    <P d="M-60 -130 V-196 Q0 -214 60 -196 V-130Z" f={dem ? "#5A5A6E" : chieu ? "#8E7A76" : "#9E978A"} w={6} /><path d="M-50 -170 L-20 -186 M10 -196 L30 -150 L50 -170" stroke={LN} strokeOpacity={0.4} strokeWidth={4} fill="none" />
    {[[-160, -20, 40], [120, -40, 50], [-90, -110, 30], [40, -136, 26], [-40, -190, 24], [170, -10, 30]].map(([a, b, r], i) => <ellipse key={i} cx={a} cy={b} rx={r} ry={r * 0.45} fill={dem ? "#3A5A4A" : chieu ? "#6A6A48" : "#6E9A4A"} opacity={0.85} />)}
    <path d="M-120 -40 L-100 -66 M60 -20 L90 -60 L120 -40" stroke={LN} strokeOpacity={0.4} strokeWidth={4} fill="none" />
    {nhang && <g><P d="M-26 -130 L-30 -150 H30 L26 -130Z" f="#8A8478" w={4} /><NhangBa x={0} y={-148} s={0.9} /></g>}
  </g>;
};

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-tram-mau-troi-ve.py) ---------- */
const D = "#1D1820";
export const DA_CAU = "#D2A07A", DA_THAN = "#C8946C", DA_KHE = "#D8AE8E", DA_MEN = "#F3D7BE", DA_DIEN = "#E6BE9A";
const CAU: CharacterLook = { hair: "braid", hairColor: D, skin: DA_CAU, shirt: "#8A5A3A", pants: "#2A2428", collar: "baBa", feet: "bare", headwear: "nonLa", tap: "tramMauNonHue" };
const THAN: CharacterLook = { hair: "short", hairColor: "#8E8884", skin: DA_THAN, shirt: "#6E7478", pants: "#3A3438", build: "thin", wrinkles: true, collar: "baBa", gaunt: true };
const THAN_HAU: CharacterLook = { ...THAN, shirt: "#C42A22", robe: "#C42A22", pants: "#C42A22", belt: "#E8B84A", hauDong: true, headwear: "phuDien", hatColor: "#C8201A" };
const KHE: CharacterLook = { hair: "greyBun", hairColor: "#EDEAE4", skin: DA_KHE, shirt: "#4E3E62", robe: "#4E3E62", pants: "#2A2430", wrinkles: true, hunch: true, build: "thin", tap: "tramMauKhanKhe" };
const DIEN: CharacterLook = { hair: "bun", hairColor: "#2A2026", skin: DA_DIEN, shirt: "#C8607A", pants: "#2E2A36", collar: "soMi", pattern: "hoa", patternColor: "#F4D0DA" };
const MEN: CharacterLook = { hair: "greyBun", hairColor: "#E8E4DC", skin: DA_MEN, headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true };
const TOI: CharacterLook = { hair: "short", hairColor: "#1F1A24", skin: "#EBC6A4", shirt: "#8A94A8", pants: "#3A3632", glasses: true, collar: "soMi" };
export const CC: Record<string, CharacterLook> = {
  cau: CAU, cauDau: { ...CAU, headwear: undefined, tap: undefined }, than: THAN, thanHau: THAN_HAU, thanTre: { hair: "messy", hairColor: D, skin: "#B98058", shirt: "#5A6A5A", pants: "#2E2A30", build: "thin", feet: "bare", wet: true },
  khe: KHE, dien: DIEN, men: MEN, toi: TOI,
  k1: { hair: "short", hairColor: "#6A646A", skin: "#CE9C74", shirt: "#3A5A7A", pants: "#2E2A30", wrinkles: true, collar: "soMi" }, k2: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#B04A5A", pants: "#2F2A33", collar: "soMi" },
  k3: { hair: "greyBun", hairColor: "#CFCBC6", skin: "#D8AC88", shirt: "#5A6E4A", pants: "#2F2A33", wrinkles: true }, k4: { hair: "short", hairColor: D, skin: "#D8A880", shirt: "#E4E8EC", pants: "#2A3040", collar: "soMi", build: "stout" },
  k5: { hair: "long", hairColor: D, skin: "#EFCBAC", shirt: "#E0A03A", pants: "#3B3540" }, k6: { hair: "short", hairColor: "#BDB8B0", skin: "#C48E64", shirt: "#8A6A4A", pants: "#3A3438", wrinkles: true },
  k7: { hair: "bun", hairColor: "#4A3A34", skin: "#DDB088", shirt: "#3E7A8A", pants: "#3B3540" },
  cv: { hair: "short", hairColor: "#D8D4CC", skin: "#D6A880", shirt: "#3A2A3A", robe: "#3A2A3A", pants: "#E9E4D8", headwear: "khanDong", prop: "dan", wrinkles: true },
  cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#4A2A2A", robe: "#4A2A2A", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
  dan1: { hair: "bun", hairColor: D, skin: "#D8A880", shirt: "#6A8AB0", pants: "#2E2A36", headwear: "nonLa" }, dan2: { hair: "short", hairColor: D, skin: "#B98058", shirt: "#8A8468", pants: "#3A3438" },
};
/** người vẽ trong nền: (x,y) = chân, size = cao. o = đè thêm vào look */
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; mo?: number; o?: Partial<CharacterLook>; talk?: boolean }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, mo, o, talk }) => {
  const look = { ...CC[who], ...o } as CharacterLook;
  if (back && look.headwear !== "nonLa" && look.headwear !== "phuDien") look.tap = `${look.tap ?? ""} tramMauSau${(look.skin ?? "#F3D7BE").slice(1).toUpperCase()}`.trim();
  return <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo}><Character look={look} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>;
};
/** miệng NGHIÊM khi nói (khóa trong TramMauDo.tsx): miệng nói của Character trông như cười, sai ở câu buồn, giận */
export const mieng = (who: string) => ({ tap: `${CC[who].tap ? CC[who].tap + " " : ""}tramMauMieng${who === "khe" ? "Khe" : who === "than" || who === "thanHau" ? "Than" : who === "men" ? "Men" : "Cau"}` });
