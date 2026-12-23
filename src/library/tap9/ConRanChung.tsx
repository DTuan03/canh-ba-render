import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE as LN, type CharacterLook, type Expression, type Pose } from "../Character";
import { useUid as uidGoc } from "../SceneryVotVong";
import { Roi, type RoiProps } from "./AoKhauNguoi";
import { Chu, clamp, P, Quang, R, r01 } from "./ToSoChung";

/* Tập "Con rắn trên xà nhà" (23/12/2026): đồ dùng chung của các file ConRan*.tsx.
 * RẮN: <Ran> vẽ theo đường (đuôi → đầu), kieu soc = sọc dưa · trang = rắn trắng thật (trắng sứ, KHÔNG mào) · den = hổ mang · vaiXanh, vaiTrang = rắn vải (có mào đỏ, đường khâu).
 * ĐÔI ÔNG LỐT bằng vải trên xà: <DoiLot>. Con trắng LUÔN sạch; con xanh bám bụi, chỉ sạch khi sach (cảnh cuối).
 * LỒNG phủ vải đỏ: <Long>, cửa và then ở mặt BÊN TRÁI. · HỔ MANG nhìn thẳng: <HoMang>.
 * Bảng màu: gạch mộc nâu đỏ, gỗ lim đen, xanh rêu, vàng nến. */
export { Bui, Chu, clamp, FONT, Khoi, MayTroi, P, Quang, R, r01, useHas, useHien } from "./ToSoChung";
export { LoHoa, MamQua, Tay } from "./DongXuChung";
export { Nen, Oi } from "./DenMoiChung";
export { H, LN, Roi, W };
export const useUid = () => `conRan-${uidGoc()}-`;
export const GO = "#4A2E26", GO2 = "#301C18", GO3 = "#6A4434", GACH = "#B4664A", VUA = "#8E4A36", REU = "#4E7A4A", DO = "#C4281E", DO2 = "#8E1812", VANG = "#E8B23A";
export type P2 = [number, number];

/* ---------- Dàn vai (khớp K.CAST ở scripts/build-con-ran-tren-xa.py) ---------- */
const D = "#1D1820";
export const DA_CHUNG = "#D8A478", AO_CHUNG = "#2F7F86", DA_COM = "#F0CBA6", AO_COM = "#F4C63E";
export const CR: Record<string, CharacterLook> = {
  chung: { hair: "short", hairColor: D, skin: DA_CHUNG, shirt: AO_CHUNG, pants: "#33343E", tap: "conRanPolo" },
  chungHau: { hair: "short", hairColor: D, skin: DA_CHUNG, shirt: "#2E7A4E", robe: "#2E7A4E", pants: "#F0EADC", belt: "#C4281E", headwear: "khanDong", hauDong: true, thread: "#E8B23A" },
  com: { hair: "messy", hairColor: "#2A1E1E", skin: DA_COM, shirt: AO_COM, pants: "#3E5A86", child: true, tap: "conRanAoCom" },
  thao: { hair: "braid", hairColor: "#33222A", skin: "#E9BE98", shirt: "#D9577E", pants: "#2F2A38", tie: "#F4C63E", tap: "conRanAoThao" },
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", skin: "#F3D7BE", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true, headwear: "khanVan", hatColor: "#5A3A22" },
  toi: { hair: "short", hairColor: "#1F1A24", skin: "#EBC6A4", shirt: "#8A94A8", pants: "#3A3632", glasses: true, collar: "soMi" },
  k1: { hair: "greyBun", hairColor: "#CFCAC4", skin: "#D8AC88", shirt: "#7A5A8E", pants: "#2F2A33", wrinkles: true, headwear: "moQua" }, k2: { hair: "bun", hairColor: D, skin: "#E8C09C", shirt: "#C86A3E", pants: "#2F2A33" }, k3: { hair: "bun", hairColor: "#7A7074", skin: "#D09A72", shirt: "#3E7E6A", pants: "#3A3438", wrinkles: true },
  k4: { hair: "short", hairColor: D, skin: "#DDB088", shirt: "#5E6EA0", pants: "#2E3448" }, k5: { hair: "long", hairColor: "#33242A", skin: "#F0CDAE", shirt: "#E0A8B4", pants: "#34343E" }, k6: { hair: "short", hairColor: "#6A646A", skin: "#C48E64", shirt: "#A8A07E", pants: "#4A4448", wrinkles: true, stubble: "#5A5050" }, k7: { hair: "messy", hairColor: D, skin: "#C88E66", shirt: "#B8483E", pants: "#3A3438" },
  hd1: { hair: "bun", hairColor: D, skin: "#F0CFB2", shirt: "#E8C878", robe: "#E8C878", pants: "#F4F1EA", headwear: "khanVan" }, hd2: { hair: "short", hairColor: D, skin: "#E2B892", shirt: "#D8B868", robe: "#D8B868", pants: "#F4F1EA", headwear: "khanDong" },
  cv: { hair: "short", hairColor: "#D8D4CC", skin: "#D6A880", shirt: "#2A2A34", robe: "#2A2A34", pants: "#E9E4D8", headwear: "khanDong", prop: "dan" }, cv2: { hair: "short", hairColor: D, skin: "#C8936A", shirt: "#3A3046", robe: "#3A3046", pants: "#E9E4D8", headwear: "khanDong", prop: "trong" },
};
type NgP = { who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string; mo?: number; talk?: boolean; them?: Partial<CharacterLook> };
export const Ng: React.FC<NgP> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc, mo, talk, them }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}><Character look={{ ...CR[who], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg>
);
const DUNG = ["k1", "k2", "k3", "k4", "k5", "k6", "k7"];
/** đám khách: hang = [y chân, cỡ, số người]; kieu sau = quay lưng, gian = tức giận */
export const Dam: React.FC<{ hang: [number, number, number][]; kieu?: "sau" | "gian" | "ngoi" | "so"; loi?: number; seed?: number; loc?: string }> = ({ hang, kieu = "ngoi", loi = 0, seed = 0, loc }) => <g style={loc ? { filter: loc } : undefined}>{hang.map(([y, size, n], h) => <g key={h}>{Array.from({ length: n }).map((_, i) => {
  const x = ((i + 0.5 + (h % 2) * 0.36 - 0.18) / n) * (W + 60) - 30 + (r01(i, h) - 0.5) * 16; if (loi && Math.abs(x - W / 2) < loi) return null;
  const who = DUNG[(i * 3 + h * 2 + seed) % 7], q = { who: kieu === "sau" && who === "k5" ? "k2" : who, x, y: y + (r01(i, h + 3) - 0.5) * 18, size: size * (0.95 + r01(i, h + 9) * 0.1), seed: i + h * 3 };
  return kieu === "sau" ? <Ng key={i} {...q} p="sit" back /> : kieu === "gian" ? <Ng key={i} {...q} e="angry" p={i % 3 === 1 ? "point" : i % 3 === 2 ? "wave" : "idle"} flip={x > W / 2} /> : <Ng key={i} {...q} e={kieu === "so" ? "surprised" : i % 3 ? "neutral" : "happy"} p="sit" flip={x > W / 2} />;
})}</g>)}</g>;
/** anh Chung bế thằng Còm. (x,y) = chân, s = cỡ (1 = cao 400) */
export const BeCom: React.FC<{ x: number; y: number; s: number; e?: Expression; mat?: RoiProps["mat"]; eCom?: Expression; hau?: boolean; talk?: boolean; quy?: boolean; ng?: number }> = ({ x, y, s, e = "sad", mat = "mo", eCom = "neutral", hau = true, talk, quy, ng = 0 }) => {
  const dy = quy ? 76 : 0, v = (a: number, b: number): P2 => [x + (a - 100) * s, y + (b + dy - 384) * s];
  return <Roi w="" them={hau ? CR.chungHau : CR.chung} khongTheu x={x} y={y} s={s} e={e} mat={mat} talk={talk} quy={quy} ng={ng} dau={5} t={v(112, 232)} p={v(84, 196)} gt={1} gp={-1} dai={62}
    boc={<g transform="translate(-8 88) rotate(-7 70 120)"><svg x={0} y={0} width={125} height={250} overflow="visible"><Character look={CR.com} expression={eCom} pose="hug" seed={3} /></svg></g>} />;
};

/* ---------- RẮN ---------- */
export type Kieu = "soc" | "trang" | "den" | "vaiXanh" | "vaiTrang";
const MAUR: Record<Kieu, { b: string; d: string; s: string; bung: string }> = {
  soc: { b: "#D8A04A", d: "#3A2618", s: "#F2CC82", bung: "#F0DCA8" }, trang: { b: "#FBFCFA", d: "#C4D2D8", s: "#FFFFFF", bung: "#EAF0F0" }, den: { b: "#24222C", d: "#0E0C14", s: "#6A6880", bung: "#C8B888" },
  vaiXanh: { b: "#4FA05A", d: "#256A3C", s: "#A8DC8A", bung: "#D8E8A8" }, vaiTrang: { b: "#F8F6EE", d: "#B8C4CC", s: "#FFFFFF", bung: "#F6E4C0" },
};
/** nối trơn (Catmull-Rom) rồi chia đều theo chiều dài */
const noi = (p: P2[]): P2[] => {
  const q: P2[] = [];
  for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < 16; k++) { const t = k / 16, t2 = t * t, t3 = t2 * t; q.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)) as P2); } }
  q.push(p[p.length - 1]);
  const l = [0]; for (let i = 1; i < q.length; i++) l.push(l[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  const L = l[l.length - 1], N = 200, out: P2[] = []; let j = 0;
  for (let i = 0; i <= N; i++) { const s = (L * i) / N; while (j < l.length - 2 && l[j + 1] < s) j++; const u = (s - l[j]) / (l[j + 1] - l[j] || 1); out.push([q[j][0] + (q[j + 1][0] - q[j][0]) * u, q[j][1] + (q[j + 1][1] - q[j][1]) * u]); }
  return out;
};
/** đầu rắn nhìn nghiêng, gốc = cổ, hướng +x, cỡ theo thân dày 40 */
const Dau: React.FC<{ k: Kieu; f: number; luoi: boolean }> = ({ k, f, luoi }) => {
  const c = MAUR[k], vai = k.startsWith("vai"), t = f % 70, th = luoi && t < 16 ? 1 : 0;
  return <g strokeLinejoin="round" strokeLinecap="round">
    {vai ? <path d={`M58 8 q22 ${4 + Math.sin(f / 11) * 4} 34 22 m-12 -16 q14 0 22 6`} stroke={DO} strokeWidth={7} fill="none" /> : th > 0 && <path d={`M62 8 L88 ${12 + Math.sin(f) * 4} l12 -8 m-12 8 l12 8`} stroke="#A8283A" strokeWidth={4} fill="none" />}
    {vai && <path d="M-6 -20 Q-14 -52 8 -44 Q10 -66 28 -46 Q46 -56 42 -26 Q20 -16 -6 -20Z" fill={DO} stroke={LN} strokeWidth={5} />}
    <path d="M-12 -18 Q12 -32 40 -20 Q64 -10 68 2 Q66 16 42 20 Q14 26 -12 18Z" fill={c.b} stroke={LN} strokeWidth={6} /><path d="M66 6 Q46 8 24 14 Q8 22 -6 17 Q14 25 42 19 Q62 15 66 6Z" fill={c.bung} /><path d="M66 6 Q44 8 20 13" stroke={LN} strokeWidth={4} fill="none" />
    {k === "soc" && <path d="M-10 -8 L24 -14 M-8 6 L20 2 M38 2 L30 12" stroke={c.d} strokeWidth={5} />}{k === "trang" && <path d="M-4 -14 Q14 -22 30 -16" stroke="#DCE8EC" strokeWidth={5} fill="none" />}
    {vai ? <g><circle cx={32} cy={-6} r={10} fill="#26222B" stroke={LN} strokeWidth={3} /><circle cx={32} cy={-6} r={10} fill="none" stroke={VANG} strokeWidth={3} /><circle cx={35} cy={-9} r={3} fill="#fff" /></g> : <g><circle cx={34} cy={-6} r={8} fill={k === "trang" ? "#E8A83A" : k === "den" ? "#E8B84A" : "#FFF3C0"} stroke={LN} strokeWidth={3.5} /><ellipse cx={35} cy={-6} rx={2.4} ry={6} fill={LN} /></g>}
    <circle cx={58} cy={-3} r={2.4} fill={LN} />
  </g>;
};
/** p: đường đi, đuôi → đầu; thân nằm từ tu tới den (0–1) của đường, đổi tu/den theo khung là bò. lac = biên độ uốn (px); bui 0–1 = bám bụi */
export const Ran: React.FC<{ p: P2[]; k: Kieu; w?: number; tu?: number; den?: number; lac?: number; dau?: number; bui?: number; luoi?: boolean; seed?: number; mat?: boolean }> = ({ p, k, w = 40, tu = 0, den = 1, lac = 0, dau = 1, bui = 0, luoi = true, seed = 0, mat = true }) => {
  const f = useCurrentFrame() + seed * 13, key = p.join(), Q = React.useMemo(() => noi(p), [key]), M = 72, c = MAUR[k], vai = k.startsWith("vai");
  const at = (t: number): P2 => { const x = Math.max(0, Math.min(1, t)) * 200, i = Math.min(199, Math.floor(x)), u = x - i; return [Q[i][0] + (Q[i + 1][0] - Q[i][0]) * u, Q[i][1] + (Q[i + 1][1] - Q[i][1]) * u]; };
  const G = Array.from({ length: M + 1 }).map((_, i) => at(tu + ((den - tu) * i) / M));
  const nv = (i: number): P2 => { const a = G[Math.max(0, i - 1)], b = G[Math.min(M, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  const N = G.map((_, i) => nv(i)), X = G.map(([x, y], i): P2 => { const d = lac * Math.sin(i * 0.3 - f * 0.11) * Math.sin((Math.PI * i) / M * 0.9 + 0.2); return [x + N[i][0] * d, y + N[i][1] * d]; });
  const r = (i: number) => { const u = i / M; return w * Math.min(1, 0.14 + Math.pow(u / 0.42, 0.8)) * (u > 0.86 ? 1 - (u - 0.86) * 2 : 1); };
  const lech = (i: number, o: number): string => `${(X[i][0] + N[i][0] * r(i) * o).toFixed(1)} ${(X[i][1] + N[i][1] * r(i) * o).toFixed(1)}`;
  const g = (Math.atan2(X[M][1] - X[M - 4][1], X[M][0] - X[M - 4][0]) * 180) / Math.PI, lat = Math.abs(g) > 90 ? -1 : 1, up = lat; // mặt lưng luôn ở phía trên
  const B = 4;
  return <g fill="none">{Array.from({ length: M / B }).map((_, j) => { const a = j * B, b = a + B, a1 = Math.max(0, a - 1), it = (o: number, i0 = a1) => `M${Array.from({ length: b - i0 + 1 }).map((_, q) => lech(i0 + q, o)).join(" L")}`, rr = (r(a) + r(b)) / 2, u = j / (M / B);
    return <g key={j} strokeLinejoin="round"><path d={it(0, a)} stroke={LN} strokeWidth={rr + 12} strokeLinecap={j === 0 ? "round" : "butt"} /><path d={it(0)} stroke={c.b} strokeWidth={rr} strokeLinecap={j === 0 ? "round" : "butt"} />
      <path d={it(0.36 * up)} stroke={c.bung} strokeWidth={rr * 0.2} opacity={0.9} />
      {k === "soc" && <g opacity={u < 0.4 ? 0.3 : 1}><path d={it(-0.26 * up)} stroke={c.d} strokeWidth={rr * 0.13} /><path d={it(0.08 * up)} stroke={c.d} strokeWidth={rr * 0.13} /></g>}
      {(k === "den" || k === "trang") && <path d={it(-0.24 * up)} stroke={c.s} strokeWidth={rr * 0.12} strokeDasharray="22 12" opacity={0.9} />}{k === "trang" && <path d={`M${lech(a + 2, -0.34)} L${lech(Math.min(M, a + 4), 0)} L${lech(a + 2, 0.34)}`} stroke={c.d} strokeWidth={3} opacity={0.75} />}
      {vai && j > 1 && <g><path d={`M${lech(a, 0)} L${lech(a + 2, -0.36)} L${lech(b, 0)} L${lech(a + 2, 0.36)}Z`} fill={j % 2 ? c.s : VANG} stroke={c.d} strokeWidth={3} /><path d={`M${lech(a, -0.5)} L${lech(a, 0.5)}`} stroke={c.d} strokeWidth={3} strokeDasharray="5 5" /></g>}
      {bui > 0 && <path d={it(-0.12 * up)} stroke="#8E8676" strokeWidth={rr * 0.8} opacity={bui * (0.42 + r01(j, 3) * 0.25)} />}</g>; })}
    {bui > 0 && Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={X[8 + i * 5][0] + (r01(i, 2) - 0.5) * w * 0.7} cy={X[8 + i * 5][1] - w * 0.2} r={3 + r01(i, 5) * 4} fill="#C8BEA8" opacity={bui * 0.8} />)}
    {mat && <g transform={`translate(${X[M][0]} ${X[M][1]}) rotate(${g}) scale(${(w / 40) * dau} ${(w / 40) * dau * lat})`}><Dau k={k} f={f} luoi={luoi} />{bui > 0 && <path d="M-6 -16 Q14 -28 38 -18 Q56 -10 62 -2 Q30 -4 -8 4Z" fill="#8E8676" opacity={bui * 0.55} />}</g>}
  </g>;
};
/** ĐÔI ÔNG LỐT bằng vải, vắt trên xà: gốc = giữa mặt trên xà, rộng ~1000, thõng xuống ~150. dong = con trắng khẽ động */
export const DoiLot: React.FC<{ x: number; y: number; s?: number; sach?: boolean; dong?: boolean }> = ({ x, y, s = 1, sach, dong }) => {
  const f = useCurrentFrame(), n = dong ? Math.sin(f / 26) * 12 : 0, bui = sach ? 0 : 1;
  const X: P2[] = [[-478, 196], [-470, 90], [-430, -14], [-360, -26], [-318, 70], [-272, 146], [-212, 126], [-186, 20], [-146, -40], [-96, -50], [-62, -92]];
  const T: P2[] = X.map(([a, b], i): P2 => [-a, b + (i > 7 ? n * (i - 7) * 0.4 : 0)]);
  return <g transform={`translate(${x} ${y}) scale(${s})`}><Ran p={X} k="vaiXanh" w={48} dau={1.15} bui={bui} luoi={false} /><Ran p={T} k="vaiTrang" w={48} dau={1.15} luoi={false} />{sach && [[-360, -40], [-200, 90], [300, 100]].map(([a, b], i) => <path key={i} d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20Z" transform={`translate(${a} ${b}) scale(${0.6 + 0.5 * Math.abs(Math.sin(f / 16 + i * 2))})`} fill="#FFF6D0" />)}
    {!sach && <path d="M-478 196 q-40 30 -20 80 M-430 -14 l-70 -80 M-466 70 q-60 -10 -90 -60 M-448 20 q-40 -20 -56 -60" stroke="#D8D0C0" strokeWidth={2.5} fill="none" opacity={0.7} />}</g>;
};
/** HỔ MANG ngóc đầu nhìn thẳng. Gốc = giữa đáy cuộn, cao ~360. rut 0–1: rụt cổ, khép mang */
export const HoMang: React.FC<{ x: number; y: number; s?: number; rut?: number }> = ({ x, y, s = 1, rut = 0 }) => {
  const f = useCurrentFrame(), h = 250 - rut * 130, b = 1 - rut * 0.62, l = Math.sin(f / 22) * (10 - rut * 6), t = f % 54 < 12;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><ellipse cy={6} rx={190} ry={26} fill="#000" opacity={0.35} />
    {[[0, -26, 170, 40], [-6, -66, 136, 36], [8, -102, 98, 30]].map(([a, c, rx, ry], i) => <g key={i}><ellipse cx={a} cy={c} rx={rx} ry={ry} fill="#4A4A66" stroke={LN} strokeWidth={8} /><path d={`M${a - rx * 0.7} ${c - ry * 0.3} Q${a} ${c - ry * 1.05} ${a + rx * 0.7} ${c - ry * 0.3}`} stroke="#A2A2C4" strokeWidth={8} fill="none" strokeDasharray="34 16" /></g>)}
    <path d={`M-30 -100 Q${-40 + l} ${-100 - h * 0.4} ${-26 + l} ${-100 - h} H${26 + l} Q${40 + l} ${-100 - h * 0.4} 34 -100Z`} fill="#4A4A66" stroke={LN} strokeWidth={8} />
    <g transform={`translate(${l} ${-100 - h})`}><path d={`M-24 96 Q${-104 * b - 14} 60 ${-104 * b - 10} -14 Q${-80 * b - 8} -82 0 -92 Q${80 * b + 8} -82 ${104 * b + 10} -14 Q${104 * b + 14} 60 24 96Z`} fill="#4A4A66" stroke={LN} strokeWidth={8} /><path d={`M-20 90 Q${-50 * b - 8} 40 ${-40 * b - 8} -20 H${40 * b + 8} Q${50 * b + 8} 40 20 90Z`} fill="#D8C486" />{[-4, 20, 44, 66].map((v) => <path key={v} d={`M${-38 * b - 6} ${v} Q0 ${v + 12} ${38 * b + 6} ${v}`} stroke="#5E5234" strokeWidth={6} fill="none" />)}<path d={`M${-80 * b} -34 Q${-84 * b} 20 ${-58 * b} 54`} stroke="#A2A2C4" strokeWidth={8} fill="none" />
      <path d="M-40 -34 Q-46 -92 0 -98 Q46 -92 40 -34 Q24 -2 0 0 Q-24 -2 -40 -34Z" fill="#5A5A7A" stroke={LN} strokeWidth={7} />{[-1, 1].map((k) => <g key={k}><ellipse cx={k * 22} cy={-50} rx={10} ry={11} fill="#F0C04A" stroke={LN} strokeWidth={4} /><ellipse cx={k * 22} cy={-50} rx={3} ry={9} fill={LN} /><path d={`M${k * 8} -62 L${k * 38} -70`} stroke={LN} strokeWidth={6} /><circle cx={k * 7} cy={-24} r={2.6} fill={LN} /></g>)}<path d="M-20 -14 Q0 -4 20 -14" stroke={LN} strokeWidth={5} fill="none" />{t && <path d="M0 -8 V18 l-9 14 M0 18 l9 14" stroke="#C83A4A" strokeWidth={5} fill="none" />}</g></g>;
};

/* ---------- LỒNG phủ vải đỏ ---------- */
const Luoi: React.FC<{ x: number; y: number; w: number; h: number; id: string }> = ({ x, y, w, h, id }) => <g><defs><pattern id={id} width={26} height={26} patternUnits="userSpaceOnUse"><path d="M0 0 L26 26 M26 0 L0 26" stroke="#A8A49A" strokeWidth={3} /></pattern></defs><rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} /></g>;
/** LỒNG. Gốc = góc đáy gần (chỗ hai mặt gặp nhau); mặt trước sang phải tới x=330, mặt CỬA (bên trái) lùi tới x=-290. vai: phu = kín, ven = vén mặt cửa, mo = giật hẳn; cua 0–1 = cửa hé; then = then còn cài */
export const Long: React.FC<{ x: number; y: number; s?: number; vai?: "phu" | "ven" | "mo"; ran?: "soc" | "den"; rut?: number; cua?: number; then?: boolean; toi?: boolean }> = ({ x, y, s = 1, vai = "ven", ran, rut, cua = 0, then = true }) => {
  const id = useUid(), f = useCurrentFrame(), q = Math.sin(f / 24) * 3;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-300 -70 L0 30 L350 20 L350 -30Z" fill="#000" opacity={0.3} style={{ filter: "blur(10px)" }} />
    <path d="M-290 -92 L0 0 H330 V-360 L60 -452 H-290Z" fill="#1A1214" stroke={LN} strokeWidth={9} />
    {ran === "soc" && <Ran k="soc" w={34} p={[[-190, -90], [-60, -60], [80, -50], [220, -60], [250, -110], [140, -140], [10, -130], [-60, -160], [-20, -220], [70, -210]]} lac={3} />}{ran === "den" && <HoMang x={30} y={-46} s={0.9} rut={rut} />}
    {/* mặt trước */}<Luoi id={`${id}a`} x={0} y={-360} w={330} h={360} /><path d="M0 0 H330 V-360 H0Z M165 0 V-360" fill="none" stroke={LN} strokeWidth={26} /><path d="M0 0 H330 V-360 H0Z M165 0 V-360" fill="none" stroke="#8A5A3A" strokeWidth={14} />
    {/* mặt cửa */}<g transform="translate(-290 -92) skewY(17.6)"><Luoi id={`${id}b`} x={0} y={-360} w={290} h={360} /><path d="M0 0 H290 V-360 H0Z" fill="none" stroke={LN} strokeWidth={26} /><path d="M0 0 H290 V-360 H0Z" fill="none" stroke="#8A5A3A" strokeWidth={14} />
      {cua > 0 && <path d={`M250 -26 V-330 H${250 - cua * 130} V-26Z`} fill="#0A0608" />}<g transform={`translate(28 0) scale(${1 - cua * 0.3} 1) skewY(${cua * 9})`}><path d="M0 -28 H222 V-328 H0Z" fill="none" stroke={LN} strokeWidth={22} /><path d="M0 -28 H222 V-328 H0Z M0 -178 H222" fill="none" stroke="#B07A4E" strokeWidth={11} /><g transform={`translate(196 -178) rotate(${then ? 0 : 58})`}><path d="M-44 0 H56" stroke={LN} strokeWidth={24} strokeLinecap="round" /><path d="M-44 0 H56" stroke="#D8DCE0" strokeWidth={12} strokeLinecap="round" /><circle cx={-20} r={13} fill="#A8ACB4" stroke={LN} strokeWidth={5} /></g></g></g>
    {/* vải đỏ */}{vai === "phu" && <g><path d={`M-300 -440 Q-200 -480 60 -470 L342 -374 Q${362 + q} -180 352 10 Q300 34 250 8 Q190 36 130 12 Q70 38 6 16 Q-60 6 -120 -26 Q-180 -34 -230 -66 Q-280 -66 -312 -88 Q${-322 + q} -260 -300 -440Z`} fill={DO} stroke={LN} strokeWidth={9} /><path d={`M2 -366 Q${-6 + q} -180 6 12 M90 -364 Q${104 + q} -170 92 14 M210 -366 Q${196 + q} -180 212 14 M300 -380 Q${312 + q} -200 306 14 M-100 -396 Q${-90 + q} -200 -104 -20 M-210 -424 Q${-220 + q} -240 -206 -56`} stroke={DO2} strokeWidth={9} fill="none" /><path d="M-300 -440 Q-140 -400 2 -366 Q180 -372 342 -374" stroke="#F0604A" strokeWidth={7} fill="none" /></g>}
    {vai === "ven" && <g><path d={`M-300 -440 Q-200 -480 60 -470 L342 -374 Q${362 + q} -180 352 10 Q300 34 250 8 Q190 36 130 12 Q90 26 ${64 + q} -40 Q30 -230 -30 -330 Q-150 -400 -316 -386Z`} fill={DO} stroke={LN} strokeWidth={9} /><path d={`M60 -350 Q${110 + q} -170 104 10 M200 -368 Q${190 + q} -180 212 14 M296 -380 Q${312 + q} -200 306 14 M-240 -430 Q-120 -420 0 -350`} stroke={DO2} strokeWidth={9} fill="none" /><path d="M-30 -330 Q-150 -400 -316 -386 L-300 -350 Q-150 -366 -44 -296Z" fill={DO2} stroke={LN} strokeWidth={6} /></g>}
    {vai === "mo" && <path d="M180 40 Q220 -60 330 -40 Q430 -90 470 0 Q520 60 420 78 Q300 100 180 40Z M250 20 Q320 -20 400 10 M300 60 Q360 30 440 40" fill={DO} stroke={LN} strokeWidth={8} />}</g>;
};
/** gậy móc bắt rắn: gốc = giữa cán */
export const GayMoc: React.FC<{ x: number; y: number; r?: number; s?: number; l?: number }> = ({ x, y, r = 0, s = 1, l = 620 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinecap="round" fill="none"><path d={`M0 ${l / 2} V${-l / 2} q0 -56 44 -52 q40 6 30 48`} stroke={LN} strokeWidth={26} /><path d={`M0 ${l / 2} V${-l / 2 + 60}`} stroke="#B07A3E" strokeWidth={15} /><path d={`M0 ${-l / 2 + 60} V${-l / 2} q0 -56 44 -52 q40 6 30 48`} stroke="#C4CCD2" strokeWidth={13} /></g>;
/** bao tải vải thô: gốc = giữa đáy, cao ~360. buoc = buộc miệng */
export const Bao: React.FC<{ x: number; y: number; s?: number; buoc?: boolean }> = ({ x, y, s = 1, buoc = true }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={4} rx={170} ry={20} fill="#000" opacity={0.3} /><P d="M-150 0 Q-190 -130 -110 -230 Q-60 -270 -40 -282 L-64 -340 Q0 -366 64 -340 L40 -282 Q80 -260 118 -220 Q186 -120 150 0 Q0 26 -150 0Z" f="#C4A878" w={8} /><path d="M-100 -60 Q-60 -150 -30 -260 M90 -40 Q70 -160 30 -262 M-120 -120 h60 M20 -100 h80 M-40 -40 h70" stroke="#94784A" strokeWidth={6} fill="none" />{buoc && <g><path d="M-48 -284 Q0 -266 48 -284" stroke={LN} strokeWidth={24} fill="none" /><path d="M-48 -284 Q0 -266 48 -284 M10 -276 l40 50 M4 -276 l-30 54" stroke="#E8E0C8" strokeWidth={11} fill="none" /></g>}</g>;
/** đèn sưởi treo dây */
export const DenSuoi: React.FC<{ x: number; y: number; s?: number; sang?: boolean; day?: number }> = ({ x, y, s = 1, sang = true, day = 600 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{sang && <Quang x={0} y={60} r={460} k={1.1} c="#FF7A2E" />}<path d={`M0 -70 V${-70 - day}`} stroke={LN} strokeWidth={8} /><P d="M-26 -74 H26 L34 -40 Q96 -10 104 44 H-104 Q-96 -10 -34 -40Z" f="#8A9298" w={8} /><P d="M-62 44 Q0 112 62 44Z" f={sang ? "#FFB060" : "#7A5048"} w={7} />{sang && <path d="M-30 58 q14 16 30 0 t30 0" stroke="#FFF0B0" strokeWidth={6} fill="none" />}</g>;
/** quả trứng luộc bóc vỏ (nua = nửa quả thấy lòng đỏ) trên đĩa nhỏ */
export const Trung: React.FC<{ x: number; y: number; s?: number; nua?: boolean; dia?: boolean }> = ({ x, y, s = 1, nua, dia = true }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{dia && <g><ellipse cy={12} rx={92} ry={26} fill="#E8EEF0" stroke={LN} strokeWidth={6} /><ellipse cy={8} rx={62} ry={14} fill="none" stroke="#4E74B0" strokeWidth={4} /></g>}{nua ? <g><P d="M-46 -6 Q-52 -60 0 -72 Q52 -60 46 -6 Q0 22 -46 -6Z" f="#FFFDF6" w={6} /><ellipse cy={-28} rx={26} ry={24} fill="#F4B03A" stroke="#C87E1E" strokeWidth={4} /></g> : <g><P d="M0 -92 Q48 -74 46 -26 Q40 14 0 14 Q-40 14 -46 -26 Q-48 -74 0 -92Z" f="#FFFDF6" w={6} /><path d="M-22 -58 Q-14 -76 2 -78" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M28 -10 Q20 4 2 4" stroke="#D8D0C0" strokeWidth={6} fill="none" /></g>}</g>;

/* ---------- nền ---------- */
/** tường gạch mộc (cả khối, y0 → y1) */
export const Gach: React.FC<{ y0?: number; y1?: number; toi?: number; x0?: number; x1?: number }> = ({ y0 = -300, y1 = 1100, toi = 0, x0 = -300, x1 = W + 300 }) => { const id = useUid(); return <g><defs><pattern id={id} width={132} height={88} patternUnits="userSpaceOnUse"><rect width={132} height={88} fill={VUA} /><rect x={3} y={3} width={126} height={38} rx={4} fill={GACH} /><rect x={-63} y={47} width={126} height={38} rx={4} fill="#A85C42" /><rect x={69} y={47} width={126} height={38} rx={4} fill="#BE7052" /><path d="M14 12 h40 M84 60 h30" stroke="#D08A68" strokeWidth={3} /></pattern></defs><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id})`} />{toi > 0 && <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#120A16" opacity={toi} />}</g>; };
/** nền gạch bát lát chéo, từ y0 */
export const SanGach: React.FC<{ y0: number; c?: [string, string]; toi?: number }> = ({ y0, c = ["#A4583E", "#74382A"], toi = 0 }) => <g><rect x={-300} y={y0} width={W + 600} height={2300 - y0} fill={c[0]} />{Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M${540 + (i - 9) * 90} ${y0} L${540 + (i - 9) * 330} 2300`} stroke={c[1]} strokeWidth={5} />)}{[0, 0.05, 0.12, 0.21, 0.33, 0.49, 0.7].map((t) => <path key={t} d={`M-300 ${y0 + t * (2100 - y0)} H1400`} stroke={c[1]} strokeWidth={5} />)}<path d={`M-300 ${y0} H1400`} stroke={LN} strokeWidth={8} />{toi > 0 && <rect x={-300} y={y0} width={W + 600} height={2300 - y0} fill="#120A16" opacity={toi} />}</g>;
/** mái ngói, rui mè nhìn từ trong nhà lên, từ trên cùng tới y1 */
export const MaiTrong: React.FC<{ y1: number; mua?: boolean; dem?: boolean }> = ({ y1, mua, dem }) => { const f = useCurrentFrame(); return <g><rect x={-300} y={-300} width={W + 600} height={y1 + 300} fill={dem ? "#2A1A1C" : "#5E3A30"} />{Array.from({ length: Math.ceil((y1 + 300) / 62) }).map((_, r) => <path key={r} d={`M-300 ${-300 + r * 62} ${Array.from({ length: 24 }).map(() => "q36 34 72 0").join(" ")}`} stroke={dem ? "#4A2E2C" : "#8A5442"} strokeWidth={8} fill="none" />)}{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${540 + (i - 4.5) * 90} -300 L${540 + (i - 4.5) * 200} ${y1}`} stroke={LN} strokeWidth={34} />)}{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${540 + (i - 4.5) * 90} -300 L${540 + (i - 4.5) * 200} ${y1}`} stroke={dem ? "#3A2420" : GO3} strokeWidth={20} />)}
  {mua && Array.from({ length: 9 }).map((_, i) => { const u = (f / 22 + r01(i, 2)) % 1, x = 120 + i * 104; return <path key={i} d={`M${x} ${y1 - 330 + u * 900} v${26 + u * 20}`} stroke="#BFE0EE" strokeWidth={6} strokeLinecap="round" opacity={0.9 * (1 - u * 0.6)} />; })}</g>; };
export const Xa: React.FC<{ y: number; h: number }> = ({ y, h }) => <g><rect x={-300} y={y} width={W + 600} height={h} fill={GO} stroke={LN} strokeWidth={9} /><path d={`M-300 ${y + h * 0.78} H1400`} stroke={GO2} strokeWidth={h * 0.2} /><path d={`M-300 ${y + h * 0.18} H1400`} stroke={GO3} strokeWidth={h * 0.1} />{[60, 300, 620, 890].map((x, i) => <path key={x} d={`M${x} ${y + h * 0.45} q60 ${i % 2 ? -10 : 12} 130 0`} stroke={GO2} strokeWidth={5} fill="none" />)}</g>;
/** tiền vẽ cách điệu: không chân dung, không hình tờ thật */
export const Tien: React.FC<{ x: number; y: number; r?: number; s?: number; c?: string }> = ({ x, y, r = 0, s = 1, c = "#7FB08A" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><R x={-90} y={-42} w={180} h={84} f={c} k={6} r={5} /><rect x={-76} y={-29} width={152} height={58} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={4} /><circle r={18} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={5} /></g>;
export const TIEN_MAU = ["#7FB08A", "#C88A9A", "#7FA6C8", "#D8B46A"];
export const DongTien: React.FC<{ x: number; y: number; n: number; w?: number; h?: number; s?: number }> = ({ x, y, n, w = 300, h = 90, s = 1 }) => <g>{Array.from({ length: n }).map((_, i) => <Tien key={i} x={x + (r01(i, 1) - 0.5) * w} y={y - (i / n) * h + (r01(i, 4) - 0.5) * 30} r={(r01(i, 2) - 0.5) * 70} s={s} c={TIEN_MAU[i % 4]} />)}</g>;
export const Bien: React.FC<{ x: number; y: number; w: number; t: string; s?: number; f?: string; c?: string; h?: number; r?: number; tw?: number }> = ({ x, y, w, t, s = 44, f = "#FFF6DC", c = "#8E1812", h = 90, r = 0, tw }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><R x={-w / 2} y={-h / 2} w={w} h={h} f={f} k={8} r={6} /><Chu x={0} y={s * 0.36} s={s} b={900} a="middle" c={c} w={tw ?? w - 44}>{t}</Chu></g>;
/** hiện dần từ khung a tới b */
export const troi = (f: number, a: number, b: number, tu = 0, den = 1) => interpolate(f, [a, b], [tu, den], clamp);
