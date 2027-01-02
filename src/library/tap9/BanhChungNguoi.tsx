import React from "react";
import { useCurrentFrame } from "remotion";
import story from "../../story.json";
import timings from "../../timings.json";
import { Brows, Hair, Headwear, Mouth, Tears, type CharacterLook, type Expression } from "../Character";

/* Tập "Nồi bánh chưng mười hai tiếng không chín" (C105): NGƯỜI vẽ sẵn trong nền, khung khớp (hông, cổ, tay, chân đặt điểm) để ngồi xổm, cúi, với tay, đi xe…
 * Cùng nét đầu tròn, áo phẳng với Character.tsx (đầu bán kính 50, người cao ~385 đơn vị). Gốc (0,0) = mặt đất giữa hai chân, y âm là lên.
 * DÀN VAI: THIỆU 40 áo khoác thợ xanh rêu, râu lún phún · KHANH 36 tóc búi, áo bông hoa đỏ mận · CỦ 7 áo len vàng · ỔI 33 tóc dài, áo len xanh da trời, bụng bầu
 * ÔNG ĐẠC (bố) tóc trắng, râu trắng, áo bông chần xanh xám · TÔI (người dẫn) áo khoác chàm · BÀ MẾN đúng màu ba_men.py · HÀNG XÓM ông tóc muối tiêu áo nâu tím */
export const L = "#2B2233";
export type P2 = [number, number];
type Ao = "tho" | "bong" | "ke" | "len" | "chan" | "khoac" | "men" | "tron";
export type Vai = Partial<CharacterLook> & { hair: CharacterLook["hair"]; hairColor: string; shirt: string; pants: string; ao: Ao; ao2?: string; be?: boolean; /** vai khai ở tập khác: mã người nói, hoa văn áo riêng, màu bàn chân */ ten?: string; hoa?: (back?: boolean) => React.ReactNode; chan?: string };
const DA = "#F3D7BE";
export const VAI = {
  thieu: { hair: "short", hairColor: "#1F1A24", shirt: "#5E7540", ao2: "#D9CBA6", pants: "#3A3540", ao: "tho", stubble: "#6A5A58", skin: "#EBC6A4" } as Vai,
  khanh: { hair: "bun", hairColor: "#2A1E22", shirt: "#A8465E", ao2: "#F2C9C4", pants: "#35303E", ao: "bong" } as Vai,
  cu: { hair: "short", hairColor: "#1F1A24", shirt: "#EDBE3E", ao2: "#C8642E", pants: "#3F5E8C", ao: "ke", be: true } as Vai,
  oi: { hair: "long", hairColor: "#241A20", shirt: "#86AECB", ao2: "#E8F0F2", pants: "#4A4250", ao: "len" } as Vai,
  oiBe: { hair: "haiBim", hairColor: "#241A20", shirt: "#D98C9C", ao2: "#F2D6DA", pants: "#5A5470", ao: "ke", be: true } as Vai,
  dac: { hair: "short", hairColor: "#F1EFEA", shirt: "#7F8DA3", ao2: "#5E6B82", pants: "#4B4650", ao: "chan", wrinkles: true, skin: "#E6C3A2", beard: "#F1EFEA" } as Vai,
  toi: { hair: "short", hairColor: "#2A2224", shirt: "#33475E", ao2: "#D8D0C0", pants: "#2E2C38", ao: "khoac" } as Vai,
  baMen: { hair: "greyBun", hairColor: "#E8E4DC", shirt: "#7A5234", ao2: "#C9A25A", pants: "#3B3030", ao: "men", wrinkles: true, headwear: "khanVan" } as Vai,
  xom: { hair: "short", hairColor: "#A8A29C", shirt: "#7C6A8E", ao2: "#5E4E70", pants: "#3A3540", ao: "tron", wrinkles: true, skin: "#DDB48E" } as Vai,
};
export type TenVai = keyof typeof VAI;

/* ---------- hồi ức màu bạc: khử màu, ngả xanh lạnh ---------- */
export const xam = (h: string, k = 0.9): string => {
  if (!/^#[0-9a-f]{6}$/i.test(h)) return h;
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), y = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
  const d = [y * 0.96, y * 1.0, Math.min(255, y * 1.07)];
  return "#" + c.map((v, i) => Math.round(v * (1 - k) + d[i] * k).toString(16).padStart(2, "0")).join("");
};
const xamVai = (v: Vai): Vai => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === "string" && x[0] === "#" ? xam(x) : x])) as Vai;

/* ---------- miệng nói theo giọng: tìm cảnh theo khóa + biến thể (mỗi cảnh có mã c<số> riêng) ---------- */
type Nhip = { chunks: { from: number; to: number }[] };
export const CtxNoi = React.createContext<{ ai: string; o: number }>({ ai: "", o: 0 });
export const NenNoi: React.FC<{ bg: string; variant?: string; children: React.ReactNode }> = ({ bg, variant, children }) => {
  const f = useCurrentFrame();
  const n = (story.scenes as { bg?: string; variant?: string; speaker?: string; moiNgan?: boolean }[]).findIndex((c) => c.bg === bg && c.variant === variant && !c.moiNgan);
  const sp = n < 0 ? "" : ((story.scenes as { speaker?: string }[])[n].speaker ?? "");
  const cum = n < 0 ? [] : ((timings.scenes as unknown as Nhip[])[n]?.chunks ?? []);
  const o = sp && cum.some((k) => f >= k.from && f < k.to - 3) ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0;
  return <CtxNoi.Provider value={{ ai: sp, o }}>{children}</CtxNoi.Provider>;
};

/* ---------- khớp ---------- */
const khop = (a: P2, b: P2, l1: number, l2: number, k: number): P2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
  if (d >= l1 + l2) return [a[0] + (dx * l1) / (l1 + l2), a[1] + (dy * l1) / (l1 + l2)];
  const dd = Math.max(d, Math.abs(l1 - l2) + 1), c = (l1 * l1 + dd * dd - l2 * l2) / (2 * dd), h = Math.sqrt(Math.max(0, l1 * l1 - c * c));
  return [a[0] + (dx / d) * c - (dy / d) * h * k, a[1] + (dy / d) * c + (dx / d) * h * k];
};
const Ong: React.FC<{ p: P2[]; c: string; w: number }> = ({ p, c, w }) => {
  const d = "M" + p.map((q) => q.join(" ")).join(" L");
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={L} strokeWidth={w + 6} /><path d={d} stroke={c} strokeWidth={w} /></g>;
};

/* ---------- áo: gốc = chân cổ (0,0), thân dài 128 xuống dưới ---------- */
const HoaTiet: React.FC<{ v: Vai; back?: boolean }> = ({ v, back }) => {
  const a = v.ao2 ?? "#fff";
  if (v.hoa) return <>{v.hoa(back)}</>;
  if (v.ao === "tho") return back ? <g><path d="M-40 26 Q0 36 40 26" stroke={L} strokeWidth={2.5} opacity={0.5} fill="none" /><path d="M-30 -2 Q0 12 30 -2 L26 -10 Q0 0 -26 -10Z" fill={a} stroke={L} strokeWidth={2.5} /></g>
    : <g strokeLinejoin="round"><path d="M-22 -6 L0 22 L22 -6 L30 6 L4 34 H-4 L-30 6Z" fill={a} stroke={L} strokeWidth={2.5} /><path d="M0 32 V126" stroke={L} strokeWidth={3} />{[-34, 12].map((x) => <path key={x} d={`M${x} 52 h22 v24 h-22Z M${x} 60 h22`} fill="none" stroke={L} strokeWidth={2.2} opacity={0.7} />)}</g>;
  if (v.ao === "bong") return <g>{[[-28, 26], [26, 22], [-34, 62], [-12, 48], [20, 60], [36, 88], [-24, 96], [6, 92], [30, 118], [-38, 118], ...(back ? [[0, 20], [0, 70]] : [])].map(([x, y]) => <g key={`${x}${y}`} fill={a}>{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={x + Math.cos(q / 57.3) * 4} cy={y + Math.sin(q / 57.3) * 4} r={2.8} />)}<circle cx={x} cy={y} r={2} fill="#E9B949" /></g>)}{!back && <g><path d="M-20 -6 Q0 14 20 -6 L24 4 Q0 26 -24 4Z" fill={a} stroke={L} strokeWidth={2.4} /><path d="M0 18 V126" stroke={L} strokeWidth={2.6} /></g>}</g>;
  if (v.ao === "ke") return <g fill={a}>{[34, 60, 86].map((y) => <path key={y} d={`M-46 ${y} H46 V${y + 10} H-46Z`} />)}<path d="M-20 -8 Q0 8 20 -8 L20 2 Q0 18 -20 2Z" stroke={L} strokeWidth={2.4} /></g>;
  if (v.ao === "len") return back ? <path d="M-22 -4 Q0 8 22 -4" stroke={a} strokeWidth={8} fill="none" /> : <g><path d="M-18 -8 L-12 128 H12 L18 -8 Q0 10 -18 -8Z" fill={a} stroke={L} strokeWidth={2.4} />{[36, 64, 92].map((y) => <circle key={y} cx={-20} cy={y} r={3.4} fill={L} />)}</g>;
  if (v.ao === "chan") return <g fill="none" stroke={a} strokeWidth={3}>{[-30, -10, 10, 30].map((x) => <path key={x} d={`M${x} ${2 + Math.abs(x) / 8} V126`} />)}{[28, 56, 84, 110].map((y) => <path key={y} d={`M-46 ${y} H46`} />)}{!back && <><path d="M-20 -6 Q0 12 20 -6" stroke={L} strokeWidth={5} />{[24, 50, 76, 102].map((y) => <path key={y} d={`M-9 ${y} h18`} stroke={L} strokeWidth={5} strokeLinecap="round" />)}</>}{back && <path d="M-24 -4 Q0 10 24 -4" stroke={a} strokeWidth={9} />}</g>;
  if (v.ao === "khoac") return back ? <path d="M-40 28 Q0 38 40 28" stroke="#000" strokeOpacity={0.3} strokeWidth={3} fill="none" /> : <g><path d="M-16 -8 H16 L8 128 H-8Z" fill={a} stroke={L} strokeWidth={2.4} /><path d="M-18 -8 L-6 26 M18 -8 L6 26" stroke={L} strokeWidth={3} /></g>;
  if (v.ao === "men") return back ? null : <g fill="none"><path d="M-14 -8 H14 V4 Q0 10 -14 4Z" fill="#5A3A22" stroke={L} strokeWidth={2.2} /><path d="M0 6 Q22 14 32 38 V126" stroke={a} strokeWidth={3} /><path d="M-24 4 Q0 60 24 4" stroke={L} strokeWidth={6} /><path d="M-24 4 Q0 60 24 4" stroke="#8A5A3A" strokeWidth={3.4} strokeDasharray="4 2.5" /></g>;
  return back ? null : <path d="M-14 -6 L0 16 L14 -6 M0 16 V126" stroke={L} strokeWidth={2.6} fill="none" />;
};

/* ---------- đầu: tâm (0,0) ---------- */
export const Dau: React.FC<{ v: Vai; mat?: Expression; o?: number; back?: boolean; q?: number; n?: number; nham?: boolean; mo?: number; hien?: boolean; roi?: boolean }> = ({ v, mat = "sad", o = 0, back, q = 0, n = 0, nham, hien, roi }) => {
  const f = useCurrentFrame();
  const da = v.skin ?? DA, look = v as unknown as CharacterLook, ngan = v.hair === "short";
  const chop = f % 105 > 100 ? 0.15 : 1;
  const nhin = mat === "happy" || nham;
  return (
    <g transform="translate(-100 -84)">
      {v.hair === "long" && !back && !roi && <path d="M50 84 Q44 150 56 196 Q100 206 144 196 Q156 150 150 84Z" fill={v.hairColor} stroke={L} strokeWidth={3} />}
      {(back || Math.abs(q) > 0.25) && (back ? [-1, 1] : [q > 0 ? -1 : 1]).map((k) => <ellipse key={k} cx={100 + k * 50} cy={92} rx={8} ry={12} fill={da} stroke={L} strokeWidth={2.6} />)}
      <circle cx={100} cy={84} r={50} fill={da} stroke={L} strokeWidth={3} />
      {back ? (
        <g>
          {ngan ? <path d="M50 90 Q44 30 100 32 Q156 30 150 90 Q146 112 126 120 Q100 128 74 120 Q54 112 50 90Z" fill={v.hairColor} stroke={L} strokeWidth={3} /> : <circle cx={100} cy={84} r={51} fill={v.hairColor} stroke={L} strokeWidth={3} />}
          {ngan && <path d="M100 36 Q96 76 100 122 M76 44 Q66 80 78 118 M124 44 Q134 80 122 118" stroke="#000" strokeOpacity={0.16} strokeWidth={3} fill="none" />}
          {v.hair === "long" && <path d={`M52 92 Q44 160 56 ${210 + Math.sin(f / 20) * 2} Q100 222 144 ${210 + Math.sin(f / 22) * 2} Q156 160 148 92Z`} fill={v.hairColor} stroke={L} strokeWidth={3} />}
          {(v.hair === "bun" || v.hair === "greyBun") && <circle cx={100} cy={52} r={19} fill={v.hairColor} stroke={L} strokeWidth={3} />}
          {v.headwear === "khanVan" && <g><path d="M48 80 Q44 28 100 26 Q156 28 152 80 Q100 62 48 80Z" fill="#5B3A2E" stroke={L} strokeWidth={3} /><circle cx={100} cy={30} r={16} fill={v.hairColor} stroke={L} strokeWidth={3} /></g>}
        </g>
      ) : (
        <g>
          <g transform={`translate(${q * 17} ${n * 8})`}>
            <circle cx={73} cy={101} r={9} fill="#E9A3A0" opacity={q < -0.5 ? 0 : 0.55} /><circle cx={127} cy={101} r={9} fill="#E9A3A0" opacity={q > 0.5 ? 0 : 0.55} />
          </g>
          <g transform={`translate(${-q * 3} 0)`}>{v.hair !== "long" ? <Hair look={look} /> : <path d="M50 88 Q46 34 100 34 Q154 34 150 88 Q128 54 100 58 Q72 54 50 88Z" fill={v.hairColor} stroke={L} strokeWidth={3} />}</g>
          {v.headwear && <Headwear kind={v.headwear} color={v.hatColor} />}
          <g transform={`translate(${q * 17} ${n * 8})`}>
            {v.wrinkles && <g stroke={L} strokeWidth={2} fill="none" opacity={0.5} strokeLinecap="round"><path d="M84 66 Q100 61 116 66 M86 96 Q84 108 90 116 M114 96 Q116 108 110 116 M70 84 l-6 -3 M130 84 l6 -3" /></g>}
            {v.stubble && <g fill={v.stubble} opacity={0.6}>{Array.from({ length: 22 }).map((_, i) => { const a = Math.PI * (0.18 + (i / 21) * 0.64), r = 35 + (i % 3) * 4; return <circle key={i} cx={100 + Math.cos(a) * r} cy={94 + Math.sin(a) * r * 0.8} r={1.5} />; })}</g>}
            <Brows expression={hien ? "neutral" : mat} />
            {nhin ? <g stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round">{nham ? <path d="M78 85 Q85 91 92 85 M108 85 Q115 91 122 85" /> : <path d="M78 86 Q85 79 92 86 M108 86 Q115 79 122 86" />}</g>
              : mat === "cry" ? <g stroke={L} strokeWidth={3.5} fill="none" strokeLinecap="round"><path d="M78 84 Q85 90 92 84 M108 84 Q115 90 122 84" /></g>
                : <g fill={L}>{[85, 115].map((x) => <g key={x}><ellipse cx={x} cy={86} rx={mat === "surprised" ? 6.5 : 4.4} ry={(mat === "surprised" ? 7.5 : 5.4) * chop} />{mat === "surprised" && <circle cx={x + 2} cy={83} r={1.9} fill="#fff" />}</g>)}</g>}
            {v.beard && <g><path d="M80 104 Q90 98 100 103 Q110 98 120 104 Q112 108 100 107 Q88 108 80 104Z" fill={v.beard} stroke={L} strokeWidth={1.8} /><path d="M84 120 Q100 128 116 120 Q112 150 100 158 Q88 150 84 120Z" fill={v.beard} stroke={L} strokeWidth={2.2} /></g>}
            {!v.beard && (o > 0.05 ? <path d={`M89 ${110 + o} Q100 ${105 - o * 10} 111 ${110 + o} Q100 ${111 + o * 8} 89 ${110 + o}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /> : <Mouth expression={mat} open={0} />)}
            {v.beard && <path d="M94 113 h12" stroke={L} strokeWidth={2.4} strokeLinecap="round" />}
            {mat === "cry" && <Tears frame={f} />}
          </g>
        </g>
      )}
    </g>
  );
};

export type NgProps = {
  v: TenVai | Vai; x: number; y: number; s?: number; flip?: boolean; bac?: boolean; mo?: number;
  hip?: P2; co?: P2; dau?: P2; r?: number; q?: number; n?: number; mat?: Expression; back?: boolean; nham?: boolean; hien?: boolean;
  tT?: P2; tP?: P2; kT?: number; kP?: number; cT?: P2; cP?: P2; gT?: number; gP?: number;
  hep?: number; /** chân vẽ đè lên thân (ngồi xổm, ngồi ghế) */ ct?: boolean; /** tay trái nằm sau thân */ sauT?: boolean; sauP?: boolean; /** ngồi bệt nhìn thẳng */ bet?: boolean;
  /** tà áo dài bà Mến: dung / ngoi */ ta?: "dung" | "ngoi"; bau?: boolean; tat?: boolean; khongChan?: boolean; khongTay?: boolean;
  camT?: React.ReactNode; camP?: React.ReactNode; /** vật trước ngực, dưới tay */ om?: React.ReactNode; vai?: string; bang?: boolean;
};
/** Người có khớp. tT/tP = điểm bàn tay (trái/phải khung hình), cT/cP = bàn chân; k*, g* = chiều gập khuỷu, gối (1 hoặc -1) */
export const Ng: React.FC<NgProps> = ({ v: ten, x, y, s = 1.5, flip, bac, mo = 1, hip = [0, -122], co = [0, -250], dau = [0, -51], r = 0, q = 0, n = 0, mat = "sad", back, nham, hien, tT, tP, kT = 1, kP = -1, cT = [-15, 0], cP = [15, 0], gT = 1, gP = -1, hep = 1, ct, sauT, sauP, bet, ta, bau, tat, khongChan, khongTay, camT, camP, om, bang }) => {
  const f = useCurrentFrame(), noi = React.useContext(CtxNoi);
  const goc: Vai = typeof ten === "string" ? VAI[ten] : ten, ma = typeof ten === "string" ? ten : ten.ten ?? "?";
  const v = bac ? xamVai(goc) : goc, da = v.skin ?? DA;
  const o = noi.ai === ma || (ma === "thieu" && noi.ai.startsWith("thieu")) ? noi.o : 0;
  const vx = hip[0] - co[0], vy = hip[1] - co[1], dai = Math.hypot(vx, vy), th = Math.atan2(-vx, vy);
  const nhip = Math.sin(f / 11 + x) * 1.6;
  const R = (px: number, py: number): P2 => [co[0] + px * Math.cos(th) - py * Math.sin(th), co[1] + px * Math.sin(th) + py * Math.cos(th)];
  const vT = R(-33 * hep, 15), vP = R(33 * hep, 15);
  // ngồi bệt mà tay để ngang bụng thì khuỷu bè ra như chống nạnh: hạ tay xuống gối
  const goi = (p: P2 | undefined, cam?: React.ReactNode): P2 | undefined => (p && bet && !cam && !om && Math.abs(p[0]) > 28 && Math.abs(p[0]) < 64 && p[1] > hip[1] - 48 && p[1] < hip[1] + 2 ? [p[0], hip[1] + 14] : p);
  const hT = goi(tT, camT) ?? ([vT[0] - 10, vT[1] + 98] as P2), hP = goi(tP, camP) ?? ([vP[0] + 10, vP[1] + 98] as P2);
  const l = v.be ? 44 : 63, lt = v.be ? 50 : 55;
  const Chan: React.FC<{ d: P2; k: number; ben: number }> = ({ d, k, ben }) => {
    const h: P2 = [hip[0] + ben * 13 * hep, hip[1] - 4], g = khop(h, d, l, l, k);
    return <g><Ong p={[h, g, d]} c={v.pants} w={25} />{tat && <Ong p={[[(g[0] + d[0] * 2) / 3, (g[1] + d[1] * 2) / 3], [d[0], d[1] - 6]]} c="#A66A48" w={21} />}
      {tat ? <g><path d={`M${d[0] - 15} ${d[1] - 8} Q${d[0] - 16} ${d[1] + 6} ${d[0]} ${d[1] + 6} h18 q16 -2 10 -13 q-10 -8 -26 -7Z`} fill="#A66A48" stroke={L} strokeWidth={2.6} /><path d={`M${d[0] - 11} ${d[1] - 22} h22 M${d[0] - 10} ${d[1] - 34} h20`} stroke="#F0E3C6" strokeWidth={5} /></g> : <ellipse cx={d[0] + 3} cy={d[1] - 1} rx={19} ry={8} fill={bac ? "#5E6066" : v.chan ?? "#5B3A29"} stroke={L} strokeWidth={2.6} />}</g>;
  };
  const Tay: React.FC<{ a: P2; b: P2; k: number; cam?: React.ReactNode; ben: 0 | 1 }> = ({ a, b, k, cam, ben }) => {
    const e = khop(a, b, lt, lt, k), u: P2 = [b[0] + (e[0] - b[0]) * 0.13, b[1] + (e[1] - b[1]) * 0.13];
    return <g><Ong p={[a, e, u]} c={v.shirt} w={20} />{cam && <g transform={`translate(${b[0]} ${b[1]})`}>{cam}</g>}<circle cx={b[0]} cy={b[1]} r={11} fill={da} stroke={L} strokeWidth={2.8} />{bang && ben === 1 && <path d={`M${b[0] - 11} ${b[1] - 6} l22 6 M${b[0] - 12} ${b[1] + 1} l22 6`} stroke="#F6F1E4" strokeWidth={7} />}</g>;
  };
  const chan = khongChan || ta === "dung" ? null : bet ? (
    <g transform={`translate(${hip[0]} ${hip[1]})`}><path d="M-46 -8 Q0 -16 46 -8 L62 38 Q0 58 -62 38Z" fill={v.pants} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M0 -2 V44" stroke={L} strokeWidth={2.5} /></g>
  ) : <g><Chan d={cT} k={gT} ben={-1} /><Chan d={cP} k={gP} ben={1} /></g>;
  const dH: P2 = [co[0] + dau[0], co[1] + dau[1] + nhip * 0.7];
  const than = (
    <g transform={`translate(${co[0]} ${co[1]}) rotate(${(th * 180) / Math.PI}) scale(${hep} ${dai / 128})`}>
      <path d="M-42 4 Q0 -10 42 4 L49 130 Q0 138 -49 130Z" fill={v.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" />
      {bau && <path d="M-34 60 Q-6 44 36 58 Q62 92 44 124 Q0 138 -40 122Z" fill={v.shirt} stroke={L} strokeWidth={3} />}
      <HoaTiet v={v} back={back} />
      {bau && <path d="M-4 66 Q40 70 40 112" stroke="#fff" strokeOpacity={0.35} strokeWidth={5} fill="none" strokeLinecap="round" />}
      <path d="M24 0 Q36 2 42 4 L49 130 L28 133Z" fill="#000" opacity={0.09} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={mo}>
      {sauT && !khongTay && <Tay a={vT} b={hT} k={kT} cam={camT} ben={0} />}
      {sauP && !khongTay && <Tay a={vP} b={hP} k={kP} cam={camP} ben={1} />}
      {!ct && chan}
      {ta === "dung" && <g>{[-15, 15].map((k) => <ellipse key={k} cx={k} cy={-2} rx={17} ry={8} fill="#5B3A29" stroke={L} strokeWidth={2.6} />)}<path d={`M${hip[0] - 47} ${hip[1] - 14} L${hip[0] + 47} ${hip[1] - 14} L58 -14 Q0 -2 -58 -14Z`} fill={v.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-57 -24 Q0 -12 57 -24 L58 -14 Q0 -2 -58 -14Z" fill={v.ao2} stroke={L} strokeWidth={2} /></g>}
      {v.hair === "long" && !back && <path transform={`translate(${dH[0] - 100} ${dH[1] - 84})`} d="M50 84 Q44 160 52 214 Q100 226 148 214 Q156 160 150 84Z" fill={v.hairColor} stroke={L} strokeWidth={3} />}
      {than}
      {ta === "ngoi" && <path d={`M${hip[0] - 48} ${hip[1] - 8} Q${hip[0]} ${hip[1] - 18} ${hip[0] + 48} ${hip[1] - 8} L${hip[0] + 66} ${hip[1] + 44} Q${hip[0]} ${hip[1] + 60} ${hip[0] - 66} ${hip[1] + 44}Z`} fill={v.shirt} stroke={L} strokeWidth={3} strokeLinejoin="round" />}
      {ct && chan}
      {om}
      <path d={`M${co[0]} ${co[1] + 6} L${dH[0]} ${dH[1] + 30}`} stroke={L} strokeWidth={22} /><path d={`M${co[0]} ${co[1] + 6} L${dH[0]} ${dH[1] + 30}`} stroke={da} strokeWidth={16} />
      <g transform={`translate(${dH[0]} ${dH[1]}) rotate(${r})`}><Dau v={v} mat={mat} o={o} back={back} q={q} n={n} nham={nham} hien={hien} roi /></g>
      {!sauT && !khongTay && <Tay a={vT} b={hT} k={kT} cam={camT} ben={0} />}
      {!sauP && !khongTay && <Tay a={vP} b={hP} k={kP} cam={camP} ben={1} />}
    </g>
  );
};

/** Bàn tay cận, gốc = cổ tay, các ngón chỉ lên trên; ao = màu tay áo */
export const BanTay: React.FC<{ x: number; y: number; s?: number; r?: number; ao: string; da?: string; gia?: boolean; lat?: boolean; bang?: boolean; dai?: number; muoi?: boolean }> = ({ x, y, s = 1, r = 0, ao, da = "#EBC6A4", gia, lat, bang, dai = 520, muoi }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`} stroke={L} strokeWidth={5} strokeLinejoin="round">
    <path d={`M-66 30 L-92 ${dai} H92 L66 30Z`} fill={ao} />
    <path d="M56 6 Q100 -14 112 -66 Q116 -92 96 -92 Q80 -90 72 -60 Q66 -44 50 -40Z" fill={da} />
    <path d="M-52 36 Q-72 -40 -56 -78 Q0 -104 56 -78 Q70 -40 52 36Z" fill={da} />
    {[[-41, 74], [-14, 92], [14, 88], [40, 66]].map(([k, h]) => <rect key={k} x={k - 15} y={-78 - h} width={30} height={h + 34} rx={15} fill={da} />)}
    <path d="M-54 -62 Q0 -84 54 -62 L52 -30 H-54Z" fill={da} stroke="none" />
    {gia && <g fill="none" stroke="#9A7458" strokeWidth={4}><path d="M-34 -52 Q-26 -10 -32 24 M-6 -56 Q4 -16 -4 26 M24 -52 Q30 -16 24 22" />{[-41, -14, 14, 40].map((k) => <path key={k} d={`M${k - 8} -100 h16`} />)}</g>}
    {muoi && <g fill="#2B2233" stroke="none" opacity={0.35}><ellipse cx={-20} cy={-20} rx={22} ry={12} /><ellipse cx={-14} cy={-140} rx={10} ry={16} /><ellipse cx={30} cy={-80} rx={14} ry={10} /></g>}
    {bang && <g><path d="M-62 -58 L62 -74 V24 L-60 40Z" fill="#F6F1E4" /><path d="M-60 -30 L62 -46 M-60 0 L62 -16" fill="none" stroke="#CFC5AE" strokeWidth={4} /></g>}
    <rect x={-74} y={22} width={148} height={40} rx={16} fill={ao} />
  </g>
);
