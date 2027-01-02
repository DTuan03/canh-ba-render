import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Brows, Character, Hair, HauDongEmbroidery, LINE, Mouth, Tears, type CharacterLook, type Expression, type Pose } from "../Character";
import { clamp } from "../SceneryVotVong";

/* "Người mua áo hầu của mẹ tôi" (Văn Yên, Yên Bái, dựng): người, bộ áo hầu xanh của cụ Hợi, cái áo bé khâu dở.
 * BỘ ÁO HẦU (nhận ra ngay dù ai mặc): xanh lá, cành ban trắng thêu chéo từ gấu lên vai, đai bản to đỏ dệt trám, gấu dệt tam giác; khăn xanh cài bông ban, dải thả một bên.
 * CÁI ÁO BÉ: cùng màu xanh, thêu con vịt vàng ở ngực; THIẾU TAY BÊN PHẢI KHUNG trong mọi cảnh, tới cảnh 29 mới đủ hai tay. */

export const X = { xanh: "#45A24F", xanhDam: "#2C7A3C", xanhNhat: "#8FD07E", do: "#C8402C", vang: "#F2C94C", kem: "#FFF6E0" };

/* ---------- hoa ban, cành ban thêu ---------- */
export const Ban: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0 Q-7 -8 0 -16 Q7 -8 0 0Z" fill="#FFFDF4" stroke="#C98AA0" strokeWidth={1} transform={`rotate(${a})`} />)}<circle r={2.8} fill="#D8557A" /></g>
);
const La: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M0 0 Q-6 -8 0 -17 Q6 -8 0 0Z" fill="#CDEB9A" stroke={X.xanhDam} strokeWidth={1} />;
const Tram: React.FC<{ x0: number; x1: number; y: number; h: number; n: number; cong?: number }> = ({ x0, x1, y, h, n, cong = 0 }) => {
  const w = (x1 - x0) / n, yy = (t: number) => y + cong * 4 * t * (1 - t);
  return <g>{Array.from({ length: n }).map((_, i) => { const a = i / n, b = (i + 1) / n, m = (a + b) / 2; return <path key={i} d={`M${x0 + i * w} ${yy(a) + h} L${x0 + (i + 0.5) * w} ${yy(m)} L${x0 + (i + 1) * w} ${yy(b) + h}Z`} fill={i % 2 ? X.vang : X.kem} stroke={LINE} strokeWidth={0.9} />; })}</g>;
};
/** thêu đè lên áo hầu (hệ tọa độ nhân vật). quy = đang quỳ, ngồi */
export const TheuAo: React.FC<{ quy?: boolean }> = ({ quy }) => (
  <g>
    {!quy && <g><path d="M46 326 Q100 336 154 326 L160 362 Q100 371 40 362Z" fill={X.do} stroke={LINE} strokeWidth={2.5} /><Tram x0={45} x1={155} y={332} h={22} n={10} cong={5} /><path d="M43 358 Q100 366 157 358" stroke={X.vang} strokeWidth={3} fill="none" /></g>}
    <path d={quy ? "M66 286 Q84 262 76 236" : "M58 320 Q92 298 78 262 Q74 240 84 234"} stroke="#8A6A3A" strokeWidth={3.4} fill="none" strokeLinecap="round" />
    <path d="M96 198 Q118 186 124 164 Q128 150 138 142" stroke="#8A6A3A" strokeWidth={3.4} fill="none" strokeLinecap="round" />
    {!quy && <><La x={70} y={312} r={-60} /><La x={86} y={286} r={50} s={1.1} /><Ban x={62} y={306} s={1.1} /><Ban x={92} y={302} r={20} s={0.95} /><Ban x={74} y={270} r={30} s={1.25} /></>}
    {quy && <><Ban x={70} y={272} s={1.1} /><La x={78} y={258} r={60} /></>}
    <La x={108} y={190} r={-30} /><La x={122} y={170} r={70} /><La x={126} y={158} r={-50} />
    <Ban x={98} y={194} s={0.95} r={10} /><Ban x={116} y={182} s={1.2} r={30} /><Ban x={134} y={164} s={0.9} /><Ban x={124} y={150} s={1.05} r={50} />
    <path d="M53 204 H147 V230 H53Z" fill={X.do} stroke={LINE} strokeWidth={2.6} /><path d="M53 209 H147 M53 225 H147" stroke={X.vang} strokeWidth={2.2} />
    {[62, 78, 94, 110, 126, 140].map((x, i) => <path key={x} d={`M${x} 211 l6 6 l-6 6 l-6 -6Z`} fill={i % 2 ? X.kem : X.vang} stroke={LINE} strokeWidth={0.9} />)}
  </g>
);
/** khăn xanh giá Chầu Đệ Nhị: vấn nhiều nếp, cài bông ban, dải thả bên phải khung */
export const KhanXanh: React.FC<{ f: number; back?: boolean }> = ({ f, back }) => (
  <g strokeLinejoin="round">
    <path d={`M144 66 Q${172 + Math.sin(f / 12) * 3} 112 ${164 + Math.sin(f / 14) * 4} 190 L148 186 Q156 120 132 76Z`} fill={X.xanhDam} stroke={LINE} strokeWidth={2.6} /><path d={`M${150 + Math.sin(f / 14) * 4} 176 l${16} 3`} stroke={X.vang} strokeWidth={4} />
    <path d="M44 76 Q30 18 88 8 Q152 0 160 50 Q160 66 154 76 Q126 50 98 52 Q64 52 44 76Z" fill={X.xanh} stroke={LINE} strokeWidth={3} />
    <path d="M48 62 Q72 34 156 44 M52 44 Q86 16 148 28 M44 72 Q80 38 156 60" stroke={X.xanhDam} strokeWidth={2.6} fill="none" />
    <path d="M46 70 Q74 42 104 44 Q136 44 155 70" stroke={X.do} strokeWidth={5} fill="none" /><path d="M46 70 Q74 42 104 44 Q136 44 155 70" stroke={X.vang} strokeWidth={1.8} fill="none" strokeDasharray="5 5" />
    {!back && <><Ban x={134} y={32} s={1.25} r={14} /><Ban x={116} y={22} s={0.85} r={40} /><La x={146} y={24} r={60} s={0.9} /></>}
  </g>
);

/** sợi tóc bạc rẽ ngôi, vài lọn lòa xòa hai bên (để tóc trắng không ra cái mũ) */
export const TocBac: React.FC<{ back?: boolean; den?: boolean }> = ({ back, den }) => back ? null : (
  <g fill="none" strokeLinecap="round"><path d="M54 78 Q40 104 52 124 Q48 104 60 84Z M146 78 Q160 104 148 124 Q152 104 140 84Z" fill={den ? "#4A4248" : "#F1EEE8"} stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" /><g stroke={den ? "#7A7078" : "#A8A29C"} strokeWidth={2.4}><path d="M100 38 V57 M97 40 Q70 44 60 74 M96 48 Q78 52 68 68 M88 38 Q62 44 55 70 M103 40 Q130 44 140 74 M104 48 Q122 52 132 68 M112 38 Q138 44 145 70" /><path d="M88 22 Q100 14 112 22 M86 30 Q100 20 114 30 M92 42 Q100 36 108 42" /></g></g>
);

/* ---------- cái áo bé ---------- */
/** áo xanh bé xíu, gốc = giữa cổ áo, cao ~200. du = đã đủ hai tay (tay mới khâu, xanh non hơn một chút); nhau = nhàu */
export const AoBe: React.FC<{ x: number; y: number; r?: number; s?: number; du?: boolean; nhau?: boolean; kim?: boolean }> = ({ x, y, r = 0, s = 1, du, nhau, kim }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-56 12 L-112 78 L-78 108 L-50 74Z" fill={X.xanh} stroke={LINE} strokeWidth={4.5} /><path d="M-106 84 L-84 104" stroke={X.do} strokeWidth={9} />
      {du && <g><path d="M56 12 L112 78 L78 108 L50 74Z" fill="#6DBE5E" stroke={LINE} strokeWidth={4.5} /><path d="M106 84 L84 104" stroke={X.do} strokeWidth={9} /><path d="M58 20 L52 70" stroke={X.kem} strokeWidth={3} strokeDasharray="6 5" /></g>}
      <path d="M-24 -4 Q0 14 24 -4 L58 12 L62 178 Q0 190 -62 178 L-58 12Z" fill={X.xanh} stroke={LINE} strokeWidth={4.5} />
      {!du && <g><path d="M56 16 Q40 44 54 74" fill="#2A5A30" stroke={LINE} strokeWidth={4} /><path d="M52 14 Q34 44 50 80" stroke={X.kem} strokeWidth={3.4} fill="none" strokeDasharray="7 6" /><path d={`M50 80 q16 22 6 42 q${8 + Math.sin(f / 14) * 4} 12 ${2 + Math.sin(f / 12) * 6} 28`} stroke={X.kem} strokeWidth={2.6} fill="none" /></g>}
      {kim && !du && <path d="M54 146 l16 26" stroke="#DDE6EC" strokeWidth={4} />}
      <path d="M-24 -4 Q0 14 24 -4 L18 -12 Q0 2 -18 -12Z" fill={X.do} stroke={LINE} strokeWidth={3.5} /><path d="M0 8 V174" stroke={X.xanhDam} strokeWidth={3} />{[34, 72, 110].map((b) => <circle key={b} cy={b} r={4.4} fill={X.vang} stroke={LINE} strokeWidth={1.8} />)}
      <path d="M-62 158 Q0 170 62 158 L62 178 Q0 190 -62 178Z" fill={X.do} stroke={LINE} strokeWidth={3.5} /><path d="M-56 170 Q0 181 56 170" stroke={X.vang} strokeWidth={3} fill="none" strokeDasharray="7 6" />
      <VitTheu x={-32} y={64} s={0.62} />
      {nhau && <path d="M-44 118 Q-10 104 -22 146 M18 40 Q44 58 20 86 M10 122 Q40 110 44 144 M-50 30 Q-30 40 -40 56" stroke={X.xanhDam} strokeWidth={4} fill="none" opacity={0.85} />}
    </g>
  );
};
/** con vịt con thêu chỉ vàng */
export const VitTheu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-26 6 Q-30 30 4 30 Q34 28 32 4 Q18 12 6 4 Q18 -20 -4 -24 Q-26 -22 -20 0Z" fill={X.vang} stroke="#8A5A1A" strokeWidth={3.4} /><path d="M-22 -10 l-14 5 l14 5Z" fill="#F08A2E" stroke="#8A5A1A" strokeWidth={2.6} /><circle cx={-8} cy={-10} r={2.8} fill="#3A2418" /><path d="M4 14 q10 8 18 0" stroke="#8A5A1A" strokeWidth={2.6} fill="none" /></g>;
/** vịt con thật, đi lạch bạch */
export const VitCon: React.FC<{ x: number; y: number; s?: number; i?: number; k?: number; trang?: boolean }> = ({ x, y, s = 1, i = 0, k = 1, trang }) => { const f = useCurrentFrame() + i * 9; return <g transform={`translate(${x} ${y - Math.abs(Math.sin(f / 5)) * 5 * s}) scale(${k * s} ${s}) rotate(${Math.sin(f / 5) * 5})`} strokeLinejoin="round"><path d="M-8 34 v14 h-10 M10 34 v14 h-10" stroke="#E0802A" strokeWidth={5} fill="none" /><path d="M-26 6 Q-30 36 6 36 Q40 32 40 -2 Q22 10 6 4 Q20 -24 -4 -28 Q-28 -26 -20 0Z" fill={trang ? "#FFFDF2" : "#F6D45A"} stroke={LINE} strokeWidth={3.6} /><path d="M-23 -14 l-16 6 l16 6Z" fill="#F08A2E" stroke={LINE} strokeWidth={3} /><circle cx={-8} cy={-13} r={3.4} fill={LINE} /></g>; };

/* ---------- dàn vai (khớp K.CAST trong scripts/build-ao-khau-do.py) ---------- */
const AO = { shirt: X.xanh, robe: X.xanh, belt: X.do, thread: X.vang, hauDong: true };
const HOI: CharacterLook = { hair: "greyBun", hairColor: "#F1EEE8", skin: "#E3BA94", shirt: "#E6D3AE", pants: "#3A3036", wrinkles: true, feet: "bare", tap: "aoKhauAoCu aoKhauToc" };
const KHANG: CharacterLook = { hair: "short", hairColor: "#17131A", skin: "#EBC3A0", shirt: "#2E3F66", pants: "#22283E", tap: "aoKhauComLe" };
const DAN: CharacterLook[] = [
  { hair: "bun", hairColor: "#2A2226", shirt: "#B8607A", pants: "#2F2A33" }, { hair: "short", hairColor: "#1F1A24", shirt: "#5E7EA8", pants: "#2F2A33", skin: "#D8A47C" }, { hair: "greyBun", hairColor: "#C9C6C2", shirt: "#7A5A8A", pants: "#2F2A33", wrinkles: true },
  { hair: "long", hairColor: "#241E24", shirt: "#E0A84E", pants: "#33303A" }, { hair: "short", hairColor: "#8A8684", shirt: "#8A7A62", pants: "#3A3A40", skin: "#CE9A70", wrinkles: true }, { hair: "bun", hairColor: "#4A4246", shirt: "#C8645A", pants: "#2F2A33", skin: "#E6BE98" },
  { hair: "braid", hairColor: "#1F1A24", shirt: "#D8D0C0", pants: "#3E4A66", tie: "#C8584A" }, { hair: "short", hairColor: "#2A2428", shirt: "#7A8890", pants: "#2F2A33", build: "stout" },
];
export const LOOK: Record<string, CharacterLook> = {
  hoi: HOI, hoiAo: { ...HOI, ...AO, tap: "aoKhauAo aoKhauKhan" },
  hoiTre: { ...HOI, hairColor: "#4A4248", wrinkles: false, skin: "#EBC6A2", shirt: "#7A6A9A", tap: "aoKhauChia aoKhauTocDen" },
  hoiTreAo: { ...HOI, ...AO, hairColor: "#4A4248", wrinkles: false, skin: "#EBC6A2", tap: "aoKhauAo aoKhauKhan" },
  khang: KHANG, khangAo: { ...KHANG, ...AO, feet: "bare", tap: "aoKhauAo aoKhauKhan" }, khangTrang: { ...KHANG, shirt: "#F4F1E8", robe: undefined, pants: "#F4F1E8", feet: "bare", tap: "aoKhauLot" },
  khangNau: { ...KHANG, shirt: "#8A6240", pants: "#5E4632", tap: "aoKhauAoNau" },
  quyet: { hair: "messy", hairColor: "#4A444A", skin: "#C9966E", shirt: "#6E8FA8", pants: "#3A3A40", stubble: "#5A4A44", tap: "aoKhauAoPhong" },
  be: { hair: "messy", hairColor: "#241C1E", skin: "#C08A60", shirt: "#A8845A", pants: "#4A4240", child: true, build: "thin", feet: "bare", tap: "aoKhauAoBeRach" },
  beMoi: { hair: "short", hairColor: "#1F1A1E", skin: "#D8A67E", shirt: "#E8763E", pants: "#2F4E7A", child: true, feet: "dep", tap: "aoKhauKe" },
  baMen: { hair: "bun", hairColor: "#E8E4DC", headwear: "khanVan", hatColor: "#5A3A22", shirt: "#7A5234", robe: "#7A5234", trim: "#C9A25A", pants: "#3B3030", wrinkles: true },
  toi: { hair: "short", hairColor: "#1F1A24", shirt: "#5E7A6A", pants: "#3A3632", glasses: true },
  dang: { hair: "bun", hairColor: "#1F1A24", shirt: "#8E2A3E", robe: "#8E2A3E", pants: "#F0EADC", headwear: "khanVan", hatColor: "#6A1E2E", trim: X.vang },
  cungVan: { hair: "short", hairColor: "#3A343A", skin: "#D8AA80", shirt: "#23283C", robe: "#23283C", pants: "#F0EADC", headwear: "khanDong", tap: "aoKhauDanNguyet" },
  cungVan2: { hair: "short", hairColor: "#8A8684", skin: "#CE9A70", shirt: "#2E3A55", robe: "#2E3A55", pants: "#F0EADC", headwear: "khanDong", wrinkles: true },
  btc: { hair: "short", hairColor: "#1F1A24", skin: "#D8AA80", shirt: "#F2F0E8", pants: "#2F3340", tap: "aoKhauBang" },
  ...Object.fromEntries(DAN.map((d, i) => [`d${i}`, d])),
};
export const Ng: React.FC<{ w: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; mo?: number; loc?: string; r?: number; talk?: boolean; them?: Partial<CharacterLook> }> = ({ w, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, mo = 1, loc, r = 0, talk, them }) => (
  <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} opacity={mo} style={loc ? { filter: loc } : undefined}><svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible"><Character look={{ ...LOOK[w], ...them }} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} /></svg></g>
);

/* ---------- RỐI: người vẽ riêng, tay gập khuỷu đưa tới đúng chỗ (cảnh cầm tay, đỡ, ôm, khoác áo) ---------- */
type P2 = [number, number];
/** đổi tọa độ của người này sang tọa độ khung: người đặt chân ở (x,y), cỡ s (1 = cao 400) */
export const ve = (x: number, y: number, s: number, p: P2): P2 => [x + (p[0] - 100) * s, y + (p[1] - 384) * s];
/** ngược lại: điểm trên khung → tọa độ trong người */
export const tu = (x: number, y: number, s: number, p: P2): P2 => [(p[0] - x) / s + 100, (p[1] - y) / s + 384];
const Canh: React.FC<{ vai: P2; tay: P2; gap: number; look: CharacterLook; dai?: number; ngon?: boolean }> = ({ vai, tay, gap, look, dai = 56, ngon = true }) => {
  const dx = tay[0] - vai[0], dy = tay[1] - vai[1], d = Math.hypot(dx, dy) || 1, L = Math.max(dai, d / 2 + 0.5), h = Math.sqrt(L * L - (d / 2) ** 2);
  const ex = (vai[0] + tay[0]) / 2 - (dy / d) * h * gap, ey = (vai[1] + tay[1]) / 2 + (dx / d) * h * gap;
  const ux = (tay[0] - ex) / L, uy = (tay[1] - ey) / L, g = (Math.atan2(uy, ux) * 180) / Math.PI;
  const c: P2 = [tay[0] - ux * 13, tay[1] - uy * 13], da = look.skin ?? "#F3D7BE", D = `M${vai[0]} ${vai[1]} L${ex} ${ey} L${c[0]} ${c[1]}`;
  return (
    <g strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d={D} stroke={LINE} strokeWidth={25} /><path d={D} stroke={look.shirt} strokeWidth={19} />
      <g transform={`translate(${tay[0]} ${tay[1]}) rotate(${g})`}>
        <circle r={10.5} fill={da} stroke={LINE} strokeWidth={2.6} />{ngon && <path d="M1 -7 Q8 -6 9 -2 M2 0 H10 M1 7 Q8 6 9 3" stroke={LINE} strokeWidth={1.5} />}
        {look.hauDong ? <g><path d="M-36 -11 L-8 -19 L-8 19 L-36 11Z" fill={look.shirt} stroke={LINE} strokeWidth={2.6} /><path d="M-14 -16 V16" stroke={X.do} strokeWidth={6} /><path d="M-14 -16 V16" stroke={X.vang} strokeWidth={2} strokeDasharray="4 4" /></g> : <path d="M-16 -10 V10" stroke={LINE} strokeWidth={2} />}
      </g>
    </g>
  );
};
export type MatKieu = "mo" | "cuoi" | "nham" | "khoc" | "to" | "diu";
const Mat: React.FC<{ k: MatKieu; lx: number }> = ({ k, lx }) => {
  const cy = useCurrentFrame() % 110, b = cy < 4 ? interpolate(cy, [0, 2, 4], [1, 0.12, 1]) : 1;
  if (k === "cuoi") return <path d="M77 87 Q85 78 93 87 M107 87 Q115 78 123 87" stroke={LINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
  if (k === "nham" || k === "khoc") return <path d="M77 85 Q85 92 93 85 M107 85 Q115 92 123 85" stroke={LINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
  const r = k === "to" ? 6.5 : 4.6;
  return <g>{[85, 115].map((x) => <g key={x}><ellipse cx={x + lx} cy={86} rx={r} ry={(r + 1) * b} fill={LINE} />{b > 0.5 && <circle cx={x + lx + 1.8} cy={83.6} r={1.9} fill="#FFF" />}{k === "diu" && <path d={`M${x - 9 + lx * 0.4} 72 Q${x + lx * 0.4} 65 ${x + 9 + lx * 0.4} 72`} stroke="#8A8078" strokeWidth={3} fill="none" strokeLinecap="round" />}</g>)}</g>;
};
export type RoiProps = {
  w: string; x: number; y: number; s: number; e?: Expression; mat?: MatKieu; nhin?: number; talk?: boolean;
  /** nghiêng cả người quanh bàn chân, nghiêng đầu, đầu cúi xuống (px) */ ng?: number; dau?: number; cui?: number;
  /** tay trái/phải KHUNG: điểm bàn tay (tọa độ KHUNG), hướng gập khuỷu, vẽ sau thân */ t?: P2; p?: P2; gt?: number; gp?: number; tSau?: boolean; pSau?: boolean; dai?: number;
  /** gấu áo bay */ gau?: number; quy?: boolean; mo?: number; them?: Partial<CharacterLook>; boc?: React.ReactNode; chan?: [number, number]; khongTheu?: boolean;
};
export const Roi: React.FC<RoiProps> = ({ w, x, y, s, e = "neutral", mat = "mo", nhin = 0, talk, ng = 0, dau = 0, cui = 0, t, p, gt = 1, gp = -1, tSau, pSau, dai = 56, gau = 0, quy, mo = 1, them, boc, chan = [0, 0], khongTheu }) => {
  const f = useCurrentFrame(), look = { ...LOOK[w], ...them }, da = look.skin ?? "#F3D7BE", tap = look.tap ?? "";
  // điểm trên khung → trong người (bỏ phần nghiêng quanh chân)
  const vao = (q: P2): P2 => { const a = (-ng * Math.PI) / 180, dx = q[0] - x, dy = q[1] - y, r: P2 = [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)]; return [r[0] / s + 100, r[1] / s + 384]; };
  const dy = quy ? 76 : 0, vt: P2 = [62, 148 + dy], vp: P2 = [138, 148 + dy];
  const T = <Canh vai={vt} tay={t ? vao(t) : [49, 253 + dy]} gap={gt} look={look} dai={dai} />, Ph = <Canh vai={vp} tay={p ? vao(p) : [151, 253 + dy]} gap={gp} look={look} dai={dai} />;
  const open = talk ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0;
  return (
    <g opacity={mo} transform={`translate(${x} ${y}) rotate(${ng}) scale(${s}) translate(-100 -384)`}>
      <ellipse cx={100} cy={384} rx={quy ? 66 : 54} ry={8} fill="#000" opacity={0.2} />
      {tSau && T}{pSau && Ph}
      <g transform={`translate(0 ${dy})`}>
        {quy ? <g><path d="M54 246 Q100 238 146 246 L158 300 Q100 314 42 300Z" fill={look.robe ?? look.pants} stroke={LINE} strokeWidth={3} strokeLinejoin="round" /></g>
          : look.robe ? <g>{[70, 104].map((cx, i) => <rect key={cx} x={cx + chan[i]} y={356} width={27} height={14} rx={7} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={LINE} strokeWidth={2.6} />)}<path d={`M54 240 L146 240 L${160 + gau} 362 Q${100 + gau * 1.6} 371 ${40 + gau} 362Z`} fill={look.robe} stroke={LINE} strokeWidth={3} strokeLinejoin="round" /></g>
            : <g>{[72, 104].map((cx, i) => <g key={cx}><path d={`M${cx} 248 h24 l${chan[i]} 122 h-24Z`} fill={look.pants} stroke={LINE} strokeWidth={3} /><rect x={cx - 3 + chan[i]} y={362} width={31} height={13} rx={6.5} fill={look.feet === "bare" ? da : "#5B3A29"} stroke={LINE} strokeWidth={2.6} /></g>)}</g>}
        <path d="M58 136 Q100 124 142 136 L148 262 L52 262Z" fill={look.shirt} stroke={LINE} strokeWidth={3} strokeLinejoin="round" /><path d="M122 132 Q136 134 142 136 L148 262 L126 262Z" fill="#000" opacity={0.08} />
        {!look.hauDong && <path d="M86 131 L100 152 L114 131" fill="none" stroke={LINE} strokeWidth={2.5} />}
        {look.hauDong && <HauDongEmbroidery look={look} legH={122} kneel={!!quy} child={false} frame={f} />}
        {tap.includes("aoKhauAoCu") && <AoCu />}{tap.includes("aoKhauLot") && <AoLot />}{tap.includes("aoKhauAoNau") && <AoNau />}{tap.includes("aoKhauAoBeRach") && <AoBeRach />}{tap.includes("aoKhauAoPhong") && <AoPhong />}
        {look.hauDong && !khongTheu && <g transform={gau ? `translate(${gau * 0.5} 0)` : undefined}><TheuAo quy={quy} /></g>}
        {boc}
      </g>
      <g transform={`translate(0 ${dy + cui}) rotate(${dau} 100 132)`}>
        <rect x={92} y={118} width={16} height={18} fill={da} stroke={LINE} strokeWidth={2.5} /><circle cx={100} cy={84} r={50} fill={da} stroke={LINE} strokeWidth={3} /><path d="M136 50 A50 50 0 0 1 112 133 A56 56 0 0 0 136 50Z" fill="#000" opacity={0.06} />
        {[73, 127].map((cx) => <circle key={cx} cx={cx + nhin * 0.5} cy={101} r={9} fill="#E9A3A0" opacity={0.55} />)}
        <Hair look={look} />{tap.includes("aoKhauToc") && <TocBac den={tap.includes("aoKhauTocDen")} />}{tap.includes("aoKhauKhan") && <KhanXanh f={f} />}
        {look.wrinkles && <g stroke={LINE} strokeWidth={2} fill="none" opacity={0.42} strokeLinecap="round"><path d="M80 64 Q100 59 120 64 M70 88 l-6 -3 M130 88 l6 -3 M84 98 Q80 108 86 116 M116 98 Q120 108 114 116" /></g>}
        <g transform={`translate(${nhin * 0.4} 0)`}><Brows expression={e} /></g><Mat k={mat} lx={nhin} /><g transform={`translate(${nhin * 0.6} 0)`}><Mouth expression={e} open={open} />{mat === "khoc" && <Tears frame={f} />}</g>
      </g>
      {!tSau && T}{!pSau && Ph}
    </g>
  );
};

/* ---------- áo quần đời thường ---------- */
/** áo cánh lụa mỡ gà của cụ Hợi */
export const AoCu: React.FC = () => <g><path d="M84 130 L100 150 L116 130" stroke="#B89A66" strokeWidth={5} fill="none" /><path d="M100 150 V260" stroke="#B89A66" strokeWidth={2.6} />{[166, 190, 214, 238].map((y) => <circle key={y} cx={100} cy={y} r={3.2} fill="#8A6A3E" />)}<path d="M62 218 h26 v28 h-26Z M112 218 h26 v28 h-26Z" fill="none" stroke="#B89A66" strokeWidth={2.4} /><path d="M66 176 q8 10 2 22 M134 172 q-6 12 0 26" stroke="#C8AE7E" strokeWidth={2.4} fill="none" /></g>;
export const AoLot: React.FC = () => <g><path d="M84 130 L100 156 L116 130" stroke="#C8C0AE" strokeWidth={5} fill="none" /><path d="M100 156 L130 190 V260" stroke="#C8C0AE" strokeWidth={2.6} fill="none" /><path d="M66 170 q6 14 0 30 M84 216 q8 14 0 30" stroke="#D8D2C2" strokeWidth={2.4} fill="none" /></g>;
export const AoNau: React.FC = () => <g><path d="M84 130 L100 150 L116 130" stroke="#5E3E24" strokeWidth={5} fill="none" /><path d="M100 150 V260" stroke="#5E3E24" strokeWidth={2.6} />{[168, 194, 220, 244].map((y) => <path key={y} d={`M92 ${y} h16`} stroke="#4A2E1A" strokeWidth={4} strokeLinecap="round" />)}<path d="M112 214 h26 v28 h-26Z" fill="none" stroke="#5E3E24" strokeWidth={2.4} /></g>;
export const AoPhong: React.FC = () => <g><path d="M82 130 Q100 156 118 130 L122 136 Q100 166 78 136Z" fill="#4E6E88" stroke={LINE} strokeWidth={2} /><path d="M54 186 H146 M53 198 H147" stroke="#A8C0D0" strokeWidth={6} /><path d="M112 232 l12 -8 l4 14" stroke="#4E6E88" strokeWidth={2.6} fill="none" /></g>;
export const AoBeRach: React.FC = () => <g><path d="M60 196 h26 v24 h-26Z" fill="#7E6A8A" stroke={LINE} strokeWidth={2} strokeDasharray="5 4" /><path d="M116 150 q12 16 2 34" stroke="#7E5E3A" strokeWidth={2.6} fill="none" /><path d="M52 262 l10 -12 l10 12 l12 -10 l12 10 M112 262 l12 -14 l12 14" stroke="#7E5E3A" strokeWidth={3} fill="none" /></g>;
export { clamp };
