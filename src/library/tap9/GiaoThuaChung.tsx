import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../Overlays";
import { Character, type CharacterLook } from "../Character";

/** Đồ dùng chung của tập "Giao thừa, bố tôi đứng ngoài cổng nhà mình" (giao-thua-bo-ngoai-cong): người nhìn nghiêng (`Nghieng`, có khuỷu, gối), người nhìn thẳng (`Ng`),
 *  cổng sắt (`CongSat`), đèn đường, dây đèn nháy, cành đào, bát hương, ảnh thờ, tờ giấy vay gấp tư. Màu áo của từng vai ở `LK` (nghiêng) và `TH` (thẳng), hai bên cùng màu. */
export const L = "#2B2233";
export const S = { stroke: L, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const S3 = { ...S, strokeWidth: 3 };
export const RONG = 1080, CAO = 1920;
export const DA = "#F3D7BE";
export const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; i?: boolean; a?: "start" | "middle" | "end"; r?: number }> = ({ x, y, s, c = L, children, w = 800, i, a = "middle", r = 0 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} stroke="none" fontStyle={i ? "italic" : undefined} transform={r ? `rotate(${r} ${x} ${y})` : undefined}>{children}</text>
);
export const Toi: React.FC<{ o?: number; c?: string }> = ({ o = 0.5, c = "#170D1C" }) => <rect x={-120} y={-120} width={1320} height={2160} fill={c} opacity={o} />;
export const Glow: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; k?: number }> = ({ x, y, r, c = "#FFB84A", o = 0.2, k = 0.8 }) => (
  <g fill={c}>{[1, 0.72, 0.46].map((t) => <ellipse key={t} cx={x} cy={y} rx={r * t} ry={r * t * k} opacity={o * 0.5} />)}</g>
);
/** miệng đang nói: 0..1; dứt khi hết cảnh (trừ ~10 khung) */
export const useNoi = (noi?: boolean, tail = 0.12) => {
  const f = useCurrentFrame(); const { durationInFrames: d } = useVideoConfig();
  if (!noi || f < 5 || f > d - 8 - tail * 30) return 0;
  return Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7));
};

/* ================= NGƯỜI NHÌN THẲNG (Character) ================= */
export const TH = {
  tuyen: { hair: "short", hairColor: "#1F1A24", shirt: "#C9573F", pants: "#34303E", collar: "len" } as CharacterLook,
  thuoc: { hair: "short", hairColor: "#DAD6CE", shirt: "#5B7C96", pants: "#3F3B46", wrinkles: true, gaunt: true, collar: "the" } as CharacterLook,
  ngai: { hair: "short", hairColor: "#C9C4BA", shirt: "#8A6242", pants: "#40393A", wrinkles: true, gaunt: true, collar: "the" } as CharacterLook,
  thoa: { hair: "short", hairColor: "#2A2228", shirt: "#3F78B5", pants: "#33364A", collar: "soMi", skin: "#E6BE98" } as CharacterLook,
  thoaMayO: { hair: "short", hairColor: "#2A2228", shirt: "#F1EEE6", pants: "#33364A", skin: "#E6BE98", tay: "#E6BE98" } as CharacterLook,
  duyen: { hair: "bun", hairColor: "#241C22", shirt: "#9B7BC0", pants: "#3B3540" } as CharacterLook,
  pho: { hair: "short", hairColor: "#8E8A86", shirt: "#5E6E5A", pants: "#38343A", glasses: true, wrinkles: true, collar: "soMi" } as CharacterLook,
  muop: { hair: "haiBim", hairColor: "#2A2026", shirt: "#F2B632", pants: "#C8506A", child: true, tie: "#D8342E" } as CharacterLook,
  ty: { hair: "short", hairColor: "#1F1A24", shirt: "#2F8A62", pants: "#2A2A36", build: "stout", collar: "soMi" } as CharacterLook,
};
export type Vai = keyof typeof TH;
type E = React.ComponentProps<typeof Character>["expression"]; type P = React.ComponentProps<typeof Character>["pose"];
/** Người nhìn thẳng vẽ trong nền: chân ở (x,y). noi = nói bằng miệng buồn, nghiêm (miệng chung lúc há trông như cười); noiThuong = miệng nói chung */
export const Ng: React.FC<{ v: Vai; x: number; y: number; size: number; e?: E; p?: P; flip?: boolean; back?: boolean; mo?: number; noi?: boolean; noiThuong?: boolean; them?: Partial<CharacterLook>; tail?: number; seed?: number }> = ({ v, x, y, size, e = "neutral", p = "idle", flip, back, mo = 1, noi, noiThuong, them, tail, seed = 0 }) => {
  const f = useCurrentFrame() + seed * 17; const o = useNoi(noi, tail); const t = useNoi(noiThuong, tail);
  const ngoi = p === "kneel" || p === "sit" || p === "ngoiOm" || p === "quyNghe";
  const look = { ...TH[v], ...them };
  const dy = Math.sin(f / 9) * 2.2 + (ngoi ? 76 : look.child ? 42 : 0);
  return (
    <g transform={`translate(${x} ${y})`} opacity={mo}>
      <svg x={-size / 4} y={-size} width={size / 2} height={size} overflow="visible"><Character look={look} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={t > 0} /></svg>
      {noi && !back && o > 0.05 && (
        <g transform={`translate(${-size / 4} ${-size}) scale(${size / 400})`}>
          <g transform={`translate(0 ${dy})${look.hunch && !ngoi ? " rotate(6 100 380)" : ""}${e === "cry" ? " rotate(6 100 140)" : ""}`}>
            <path d="M84 100 H116 V118 H84Z" fill={look.skin ?? DA} />
            <path d={`M89 111 Q100 ${102 - o * 3} 111 111 Q100 ${103 + o * 11} 89 111Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" />
          </g>
        </g>
      )}
    </g>
  );
};

/* ================= NGƯỜI NHÌN NGHIÊNG ================= */
export type Kieu = { ao: string; quan: string; da?: string; toc: string; kieu?: "ngan" | "bui" | "be" | "hoi"; bong?: boolean; mu?: string; giay?: string; phanQuang?: boolean; mayO?: boolean; gia?: boolean; kinh?: boolean };
export const LK: Record<string, Kieu> = {
  tuyen: { ao: "#C9573F", quan: "#34303E", toc: "#1F1A24", giay: "#6A5A50" },
  tuyenTran: { ao: "#C9573F", quan: "#34303E", toc: "#1F1A24", giay: "tran" },
  thuoc: { ao: "#5B7C96", quan: "#3F3B46", toc: "#DAD6CE", kieu: "hoi", bong: true, gia: true, giay: "#4A4A44" },
  ngai: { ao: "#8A6242", quan: "#40393A", toc: "#C9C4BA", bong: true, gia: true, mu: "#5E6458", giay: "#5A4434" },
  thoa: { ao: "#3F78B5", quan: "#33364A", toc: "#2A2228", da: "#E6BE98", phanQuang: true, giay: "#4A3A32" },
  thoaMayO: { ao: "#F1EEE6", quan: "#33364A", toc: "#2A2228", da: "#E6BE98", mayO: true, giay: "#7A5A42" },
  duyen: { ao: "#9B7BC0", quan: "#3B3540", toc: "#241C22", kieu: "bui", giay: "#C86A7E" },
  ty: { ao: "#2F8A62", quan: "#2A2A36", toc: "#1F1A24", giay: "#1E1A22" },
  nguoiA: { ao: "#8E8A92", quan: "#3A3640", toc: "#2A2228", giay: "#4A3A32" },
  nguoiB: { ao: "#6E7E6A", quan: "#3A3640", toc: "#4A4448", giay: "#4A3A32" },
};
type D2 = [number, number];
const ik = (a: D2, b: D2, l1: number, l2: number, h: 1 | -1): [D2, D2] => {
  let dx = b[0] - a[0], dy = b[1] - a[1]; let d = Math.hypot(dx, dy) || 1; const m = l1 + l2 - 0.5;
  if (d > m) { dx *= m / d; dy *= m / d; d = m; }
  const mn = Math.abs(l1 - l2) + 1; if (d < mn) d = mn;
  const c = (l1 * l1 + d * d - l2 * l2) / (2 * d), q = Math.sqrt(Math.max(0, l1 * l1 - c * c));
  return [[a[0] + (dx / d) * c - h * (dy / d) * q, a[1] + (dy / d) * c + h * (dx / d) * q], [a[0] + dx, a[1] + dy]];
};
const Chi: React.FC<{ a: D2; k: D2; b: D2; w: number; c: string }> = ({ a, k, b, w, c }) => {
  const d = `M${a[0]} ${a[1]} L${k[0]} ${k[1]} L${b[0]} ${b[1]}`;
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={L} strokeWidth={w + 6} /><path d={d} stroke={c} strokeWidth={w} /></g>;
};
/** Người nhìn nghiêng quay sang phải (flip = sang trái). Khung 200x400 như Character: chân y=384, hông (100,262), đầu tâm (104,84).
 *  chan1/chan2 = mắt cá chân gần/xa; tay1/tay2 = bàn tay gần/xa (bỏ thì buông); hong = dời hông; lean = nghiêng thân (độ, dương = chúi trước); dau = cúi đầu (độ, dương = cúi). */
export const Nghieng: React.FC<{ v: keyof typeof LK | string; x: number; y: number; size: number; flip?: boolean; chan1?: D2; chan2?: D2; tay1?: D2; tay2?: D2; hong?: D2; lean?: number; dau?: number; mieng?: "thang" | "buon" | "cuoi" | "hien"; nham?: boolean; khoc?: boolean; noi?: boolean; tail?: number; mo?: number; cam?: React.ReactNode; bongDat?: boolean; tho?: number; r?: number }> = ({ v, x, y, size, flip, chan1 = [106, 372], chan2 = [92, 372], tay1, tay2, hong = [100, 262], lean = 0, dau = 0, mieng = "thang", nham, khoc, noi, tail, mo = 1, cam, bongDat = true, tho = 1, r = 0 }) => {
  const f = useCurrentFrame(); const o = useNoi(noi, tail);
  const k = LK[v]; const da = k.da ?? DA; const s = size / 400;
  const hien = mieng === "hien" || (v === "thuoc" && mieng === "thang"), th = Math.sin(f / 13) * 1.4 * tho; // thở
  const rad = (lean * Math.PI) / 180; const vaiY = -106;
  const vai: D2 = [hong[0] - Math.sin(rad) * vaiY + 2, hong[1] + Math.cos(rad) * vaiY + th];
  const t1 = tay1 ?? [vai[0] + 4 + Math.sin(f / 17) * 3, vai[1] + 104], t2 = tay2 ?? [vai[0] - 2 - Math.sin(f / 17) * 3, vai[1] + 104];
  const [k1, b1] = ik(vai, t1, 53, 53, 1), [k2, b2] = ik([vai[0] - 2, vai[1]], t2, 53, 53, 1);
  const [g1, c1] = ik([hong[0] + 2, hong[1] - 4], chan1, 60, 60, -1), [g2, c2] = ik([hong[0] - 4, hong[1] - 4], chan2, 60, 60, -1);
  const blink = (f + 50) % 97 < 4 ? 0.15 : 1; const toc = k.toc;
  const Giay: React.FC<{ c: D2; g: D2 }> = ({ c, g }) => {
    const goc = Math.atan2(c[1] - g[1], c[0] - g[0]) - Math.PI / 2; const xo = Math.max(-0.9, Math.min(0.9, goc)) * 57;
    return <g transform={`translate(${c[0]} ${c[1]}) rotate(${xo})`}><path d="M-14 -4 Q-16 13 -10 13 H30 Q34 2 14 -5 Z" fill={k.giay === "tran" ? da : k.giay ?? "#5B3A29"} stroke={L} strokeWidth={3} strokeLinejoin="round" />{k.giay === "tran" && <path d="M22 6 v6 M27 7 v5" stroke={L} strokeWidth={1.6} />}</g>;
  };
  const Tay: React.FC<{ a: D2; kk: D2; b: D2; xa?: boolean }> = ({ a, kk, b, xa }) => (
    <g>
      <Chi a={a} k={kk} b={b} w={k.bong ? 26 : 20} c={k.mayO ? da : k.ao} />
      {k.mayO && <circle cx={a[0]} cy={a[1]} r={9} fill={k.ao} />}
      {k.bong && <path d={`M${(a[0] + kk[0]) / 2 - 9} ${(a[1] + kk[1]) / 2} l18 4 M${(b[0] + kk[0]) / 2 - 9} ${(b[1] + kk[1]) / 2} l18 -2`} stroke="#000" strokeOpacity={0.22} strokeWidth={3} />}
      <circle cx={b[0]} cy={b[1]} r={11} fill={da} stroke={L} strokeWidth={3} />
      {xa && <circle cx={b[0]} cy={b[1]} r={11} fill="#000" opacity={0.08} />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})${r ? ` rotate(${r})` : ""} translate(-100 -384)`} opacity={mo}>
      {bongDat && <ellipse cx={104} cy={386} rx={54} ry={8} fill="#000" opacity={0.2} />}
      <Tay a={[vai[0] - 2, vai[1]]} kk={k2} b={b2} xa />
      <Chi a={[hong[0] - 4, hong[1] - 4]} k={g2} b={c2} w={27} c={k.quan} /><Giay c={c2} g={g2} />
      <Chi a={[hong[0] + 2, hong[1] - 4]} k={g1} b={c1} w={29} c={k.quan} /><Giay c={c1} g={g1} />
      <g transform={`translate(${hong[0]} ${hong[1]}) rotate(${lean}) translate(-100 -262)`}>
        <g transform={`translate(0 ${th})`}>
          <path d="M88 118 h30 v30 h-30Z" fill={da} stroke={L} strokeWidth={3} />
          {k.bong ? (
            <g>
              <clipPath id="gtAoBong"><path d="M62 156 Q66 136 100 134 Q136 136 140 160 L144 274 Q102 286 58 274Z" /></clipPath>
              <path d="M62 156 Q66 136 100 134 Q136 136 140 160 L144 274 Q102 286 58 274Z" fill={k.ao} stroke={L} strokeWidth={4} />
              <g clipPath="url(#gtAoBong)" stroke="#000" strokeOpacity={0.2} strokeWidth={2.6}>{[-3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${40 + i * 24} 130 l70 160 M${160 - i * 24 + 20} 130 l-70 160`} />)}</g>
              <path d="M84 134 Q104 152 126 138 L130 146 Q104 164 80 144Z" fill="#fff" fillOpacity={0.25} stroke={L} strokeWidth={3} />
              <path d="M126 146 Q134 200 132 280" stroke={L} strokeWidth={2.4} fill="none" />{[176, 206, 236, 264].map((yy) => <circle key={yy} cx={129} cy={yy} r={3.4} fill="#E6DCC4" stroke={L} strokeWidth={1.4} />)}
              <path d="M62 262 q14 5 24 2" stroke="#fff" strokeOpacity={0.3} strokeWidth={3} fill="none" />
            </g>
          ) : (
            <g>
              <path d="M70 154 Q74 138 100 136 Q128 138 130 158 L132 266 Q100 276 68 266Z" fill={k.ao} stroke={L} strokeWidth={4} strokeLinejoin="round" />
              {k.mayO ? <path d="M84 138 Q100 168 122 142" fill={da} stroke={L} strokeWidth={3} /> : <path d="M86 138 Q104 150 122 140" fill="none" stroke={L} strokeWidth={3} />}
              {k.phanQuang && <path d="M69 212 h62" stroke="#E8E46A" strokeWidth={9} />}
              {!k.phanQuang && !k.mayO && <path d="M69 254 Q100 262 132 254" stroke="#000" strokeOpacity={0.22} strokeWidth={4} fill="none" />}
            </g>
          )}
          <g transform={`rotate(${dau} 100 128)`}>
            {k.kieu === "bui" && <circle cx={46} cy={74} r={19} fill={toc} stroke={L} strokeWidth={3} />}
            <path d={k.gia ? "M104 34 Q146 34 150 76 Q164 90 152 98 Q152 122 128 130 Q104 138 86 128 Q56 112 56 82 Q58 36 104 34Z" : "M104 34 Q148 34 151 78 Q163 90 152 97 Q150 126 122 132 Q56 134 56 82 Q58 36 104 34Z"} fill={da} stroke={L} strokeWidth={4} strokeLinejoin="round" />
            <path d={k.kieu === "hoi" ? "M70 118 Q48 96 54 70 Q62 40 92 32 Q82 52 94 64 Q84 72 86 92 Q80 100 70 118Z" : k.kieu === "bui" ? "M74 122 Q44 98 54 62 Q66 24 108 26 Q142 30 148 62 Q126 48 112 58 Q104 82 86 96 Q82 112 74 122Z" : "M72 118 Q46 96 53 62 Q64 26 106 26 Q144 28 150 64 Q132 54 116 58 Q106 74 92 78 Q88 98 72 118Z"} fill={toc} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
            {k.kieu === "hoi" && <path d="M92 32 Q112 24 130 38 Q112 34 94 44" fill={toc} stroke={L} strokeWidth={2.4} />}
            {k.mu && <g><path d="M50 74 Q46 20 102 18 Q152 20 152 64 Q104 50 50 74Z" fill={k.mu} stroke={L} strokeWidth={4} strokeLinejoin="round" /><path d="M48 76 Q100 50 154 66 L153 52 Q100 38 48 62Z" fill={k.mu} stroke={L} strokeWidth={3.4} /><path d="M48 76 Q100 50 154 66 L153 52 Q100 38 48 62Z" fill="#fff" opacity={0.14} /></g>}
            <path d="M88 82 q-13 -2 -12 12 q2 13 12 9" fill={da} stroke={L} strokeWidth={3} />
            {nham || khoc ? <path d="M122 84 q8 6 16 0" stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" /> : <ellipse cx={131} cy={82} rx={4.4} ry={5.4 * blink} fill={L} />}
            {k.kinh && <g fill="none" stroke={L} strokeWidth={3}><circle cx={131} cy={84} r={13} /><path d="M118 82 L90 84" /></g>}
            <path d={hien ? "M119 66 Q130 58 142 65" : mieng === "cuoi" ? "M121 67 Q130 61 140 66" : "M121 70 Q130 66 141 62"} stroke={k.gia ? "#8E8880" : L} strokeWidth={4} fill="none" strokeLinecap="round" />
            {k.gia && <path d="M116 92 q-6 4 -8 10 M112 84 l-7 -4 M113 90 l-8 1 M118 104 q2 10 8 14" stroke="#B08E74" strokeWidth={2.4} fill="none" strokeLinecap="round" />}
            {o > 0.05 ? <path d={`M126 ${109} Q136 ${103 - o * 2} 147 106 Q140 ${108 + o * 12} 126 109Z`} fill="#4A1E24" stroke={L} strokeWidth={2.4} strokeLinejoin="round" /> : <path d={hien ? "M127 106 Q138 111 147 104" : mieng === "cuoi" ? "M126 104 Q136 113 147 104" : mieng === "buon" ? "M127 112 Q136 104 147 107" : "M129 108 L147 106"} stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" />}
            {khoc && [0, 1].map((i) => { const t = ((f + i * 20) % 40) / 40; return <ellipse key={i} cx={132 + t * 4} cy={92 + t * 34} rx={3.4} ry={5} fill="#8FCBEA" stroke={L} strokeWidth={1.2} opacity={1 - t * 0.6} />; })}
            {!k.gia && k.kieu !== "bui" ? null : null}
          </g>
        </g>
      </g>
      <Tay a={vai} kk={k1} b={b1} />
      {cam && <g transform={`translate(${b1[0]} ${b1[1]})`}>{cam}<circle r={11} fill={da} stroke={L} strokeWidth={3} /></g>}
    </g>
  );
};
/** bước đi: chân, tay theo khung f (k = độ dài bước) */
export const buoc = (f: number, k = 34, nhanh = 7): { chan1: D2; chan2: D2 } => {
  const c = (p: number): D2 => [100 + Math.cos(p) * k, 372 - Math.max(0, Math.sin(p)) * k * 0.5];
  return { chan1: c(-f / nhanh), chan2: c(-f / nhanh + Math.PI) };
};

/* ================= XE ĐẠP ================= */
/** Xe đạp cũ khung nâu, gốc = mặt đất giữa hai bánh, dài ~310 ở s=1, quay sang phải */
export const XeDap: React.FC<{ x: number; y: number; s?: number; f?: number; flip?: boolean }> = ({ x, y, s = 1, f = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...S} strokeWidth={4} fill="none">
    {[-98, 98].map((cx) => <g key={cx} transform={`translate(${cx} -62)`}><circle r={60} stroke={L} strokeWidth={11} /><circle r={60} stroke="#6A6670" strokeWidth={5} /><g transform={`rotate(${f * 5})`}>{[0, 45, 90, 135].map((a) => <path key={a} d="M-56 0 H56" stroke="#8E8A92" strokeWidth={2} transform={`rotate(${a})`} />)}</g><circle r={7} fill="#6A6670" strokeWidth={3} /></g>)}
    {[L, "#7E4A34"].map((c, i) => <path key={c} d="M-98 -62 L-10 -62 L62 -148 L-34 -148 L-98 -62 M-34 -148 L-10 -62 M98 -62 L58 -168 M-34 -148 L-38 -168" stroke={c} strokeWidth={i ? 7 : 13} />)}
    <path d="M58 -168 L52 -186 L84 -192" strokeWidth={7} /><path d="M-62 -172 h44 q4 10 -8 12 h-26 q-12 0 -10 -12Z" fill={L} />
    <path d="M-150 -138 h80 M-138 -138 l20 60" strokeWidth={6} stroke="#5A5660" />
    <g transform={`translate(-10 -62) rotate(${f * 5})`}><path d="M-22 0 H22" strokeWidth={6} /><circle r={9} fill="#6A6670" strokeWidth={3} /></g>
  </g>
);
/** Người đạp xe (quay phải). s = cỡ cả cụm */
export const DapXe: React.FC<{ v: string; x: number; y: number; s?: number; flip?: boolean; f: number; dung?: boolean }> = ({ v, x, y, s = 1, flip, f, dung }) => {
  const g = dung ? 0.6 : (f * 5 * Math.PI) / 180; const P = (a: number): D2 => [-10 + Math.cos(a) * 22 + 136, -62 + Math.sin(a) * 22 + 438 - 10];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <XeDap x={0} y={0} f={dung ? 0 : f} />
      <g transform="translate(-36 -54)"><Nghieng v={v} x={0} y={0} size={400} bongDat={false} hong={[100, 258]} chan1={P(g)} chan2={P(g + Math.PI)} tay1={[216, 192]} tay2={[210, 194]} lean={10} mieng="thang" /></g>
    </g>
  );
};

/* ================= CỔNG, ĐÈN, TẾT ================= */
export const CS = { cong: "#46566E", congSang: "#6A7C96", mui: "#E0B044", tru: "#E6D3AA", truDem: "#8A6E62" };
/** Ổ khóa đồng to: gốc = tâm càng khóa */
export const OKhoa: React.FC<{ x: number; y: number; s?: number; mo?: boolean }> = ({ x, y, s = 1, mo }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    <g transform={mo ? "rotate(24 18 20)" : undefined}><path d="M-20 24 V-4 Q-20 -28 0 -28 Q20 -28 20 -4 V24" fill="none" stroke={L} strokeWidth={15} /><path d="M-20 24 V-4 Q-20 -28 0 -28 Q20 -28 20 -4 V24" fill="none" stroke="#C8CCD2" strokeWidth={8} /></g>
    <rect x={-34} y={18} width={68} height={56} rx={9} fill="#D9A93E" /><path d="M-26 28 h40" stroke="#F6DC94" strokeWidth={5} />
    <circle cy={42} r={7} fill={L} strokeWidth={0} /><path d="M0 44 v14" strokeWidth={6} />
  </g>
);
/** một cánh cổng sắt: khung rộng w, cao h, gốc = góc dưới trái; dưới là tôn đặc, trên là song đứng mũi giáo vàng */
export const Canh: React.FC<{ w: number; h: number; n?: number; toi?: boolean }> = ({ w, h, n = 7, toi }) => {
  const c = toi ? "#2E3650" : CS.cong, d = toi ? "#46507022" : "#ffffff22"; const t = h * 0.36;
  return (
    <g {...S} strokeWidth={4}>
      {Array.from({ length: n }).map((_, i) => { const x = ((i + 1) * w) / (n + 1); return <g key={i}><rect x={x - 6} y={-h + 6} width={12} height={h - t} fill={c} strokeWidth={3} /><path d={`M${x - 11} ${-h + 8} L${x} ${-h - 30} L${x + 11} ${-h + 8}Z`} fill={toi ? "#B88A3A" : CS.mui} strokeWidth={3} /></g>; })}
      <rect x={0} y={-h} width={14} height={h} fill={c} /><rect x={w - 14} y={-h} width={14} height={h} fill={c} />
      <rect x={0} y={-h + 34} width={w} height={14} fill={c} strokeWidth={3} /><rect x={0} y={-t - 60} width={w} height={14} fill={c} strokeWidth={3} />
      <rect x={0} y={-t} width={w} height={t - 6} fill={c} />
      {[0, 1].map((i) => <rect key={i} x={18 + (i * (w - 18)) / 2} y={-t + 18} width={(w - 54) / 2} height={t - 42} fill={d} strokeWidth={3} />)}
    </g>
  );
};
/** Cổng sắt hai trụ nhìn thẳng: x = giữa, y = nền; rong = lòng cổng; mo = 0 khép .. 1 mở toang (cánh quay vào phía người xem) */
export const CongSat: React.FC<{ x: number; y: number; rong: number; cao: number; mo?: number; toi?: boolean; khoa?: boolean; huong?: boolean; n?: number; den?: boolean }> = ({ x, y, rong, cao, mo = 0, toi, khoa, huong, n, den }) => {
  const w = rong / 2, k = 1 - 0.8 * mo; const tr = toi ? CS.truDem : CS.tru;
  const nghi = mo * 14;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(${-w} 0) skewY(${nghi}) scale(${k} 1)`}><Canh w={w - 3} h={cao} n={n} toi={toi} /></g>
      <g transform={`translate(${w} 0) scale(-1 1) skewY(${nghi}) scale(${k} 1)`}><Canh w={w - 3} h={cao} n={n} toi={toi} /></g>
      {[-1, 1].map((j) => (
        <g key={j} {...S}><rect x={j * (w + 38) - 38} y={-cao - 40} width={76} height={cao + 40} fill={tr} /><rect x={j * (w + 38) - 50} y={-cao - 66} width={100} height={28} fill={toi ? "#6E4A46" : "#B85A42"} /><path d={`M${j * (w + 38) - 24} ${-cao - 10} h48 v${cao - 60} h-48Z`} fill="none" stroke="#000" strokeOpacity={0.16} strokeWidth={4} />
          {den && <g><circle cx={j * (w + 38)} cy={-cao - 92} r={24} fill="#FFE2A0" /></g>}
          <g transform={`translate(${j * (w + 38)} ${-cao * 0.62})`}><path d="M0 -44 L44 0 L0 44 L-44 0Z" fill="#D8342E" strokeWidth={3} transform="scale(.72)" /><Chu x={0} y={11} s={28} c="#FFE08A" w={900}>TẾT</Chu></g>
        </g>
      ))}
      {khoa && <g><path d={`M-26 ${-cao * 0.43} q26 22 52 0`} stroke={L} strokeWidth={12} fill="none" /><path d={`M-26 ${-cao * 0.43} q26 22 52 0`} stroke="#A8ACB4" strokeWidth={6} strokeDasharray="10 5" fill="none" /><OKhoa x={0} y={-cao * 0.4} s={0.62} /></g>}
      {huong && <g transform={`translate(-14 ${-cao * 0.5}) rotate(-18)`}><path d="M0 20 V-92" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M0 20 V-88" stroke="#D8453A" strokeWidth={5} strokeLinecap="round" /><path d="M0 -8 V-88" stroke="#C8965A" strokeWidth={6} strokeLinecap="round" /></g>}
    </g>
  );
};
/** Đèn đường vàng: gốc = chân cột; cần vươn sang phải (flip = trái); sang = có quầng, chùm sáng */
export const DenDuong: React.FC<{ x: number; y: number; cao: number; flip?: boolean; sang?: boolean; dat?: number }> = ({ x, y, cao, flip, sang = true, dat = 0 }) => {
  const f = useCurrentFrame(); const n = sang ? 1 - (Math.sin(f / 2.1) * Math.sin(f / 31) > 0.72 ? 0.25 : 0) : 0;
  const bx = 120, by = -cao + 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <defs><linearGradient id="gtChum" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFC24E" stopOpacity={0.55} /><stop offset="60%" stopColor="#FFB23C" stopOpacity={0.2} /><stop offset="100%" stopColor="#FFB23C" stopOpacity={0.06} /></linearGradient></defs>
      <g {...S} strokeWidth={4}><rect x={-11} y={-cao} width={22} height={cao} fill="#6A6270" /><path d={`M0 ${-cao + 4} Q30 ${-cao - 34} ${bx - 20} ${by - 22}`} fill="none" strokeWidth={16} /><path d={`M0 ${-cao + 4} Q30 ${-cao - 34} ${bx - 20} ${by - 22}`} fill="none" stroke="#6A6270" strokeWidth={9} />
        <path d={`M${bx - 46} ${by} Q${bx} ${by - 60} ${bx + 46} ${by}Z`} fill="#4E4856" /><ellipse cx={bx} cy={by} rx={40} ry={11} fill={sang ? "#FFF0B8" : "#C8C2B4"} /></g>
      {sang && <g opacity={n}><path d={`M${bx - 40} ${by + 4} L${bx - 250} ${dat} H${bx + 250} L${bx + 40} ${by + 4}Z`} fill="url(#gtChum)" /><ellipse cx={bx} cy={dat} rx={270} ry={54} fill="#FFBE4C" opacity={0.3} /><ellipse cx={bx} cy={dat} rx={160} ry={30} fill="#FFD27A" opacity={0.28} /><Glow x={bx} y={by} r={150} c="#FFC24E" o={0.4} k={1} /></g>}
    </g>
  );
};
/** Dây đèn nháy Tết từ (x1,y1) tới (x2,y2), võng `v` */
export const DayNhay: React.FC<{ x1: number; y1: number; x2: number; y2: number; v?: number; n?: number; sang?: boolean; r?: number }> = ({ x1, y1, x2, y2, v = 50, n = 12, sang = true, r = 10 }) => {
  const f = useCurrentFrame(); const M = ["#FF5A4E", "#FFD24A", "#5EE08A", "#5AB8FF", "#FF8AD0"];
  return (
    <g>
      <path d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + v * 2} ${x2} ${y2}`} stroke={L} strokeWidth={4} fill="none" />
      {Array.from({ length: n }).map((_, i) => { const t = (i + 0.5) / n, q = 1 - t; const x = q * q * x1 + 2 * q * t * ((x1 + x2) / 2) + t * t * x2, y = q * q * y1 + 2 * q * t * ((y1 + y2) / 2 + v * 2) + t * t * y2; const on = Math.floor(f / 11 + i) % 3 !== 0; return <g key={i}>{sang && on && <circle cx={x} cy={y + r} r={r * 2.4} fill={M[i % 5]} opacity={0.28} />}<circle cx={x} cy={y + r} r={r} fill={sang ? (on ? M[i % 5] : "#7A6A78") : M[i % 5]} stroke={L} strokeWidth={2.4} /></g>; })}
    </g>
  );
};
/** Bông đào năm cánh */
export const HoaDao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-10} rx={7.5} ry={10} fill="#F58CA6" stroke={L} strokeWidth={1.8} transform={`rotate(${a})`} />)}<circle r={4.5} fill="#FFD964" /></g>;
/** Cây đào trong chậu, gốc = đáy chậu; cao ~520 ở s=1 */
export const CayDao: React.FC<{ x: number; y: number; s?: number; chau?: boolean }> = ({ x, y, s = 1, chau = true }) => {
  const H: D2[] = [[-120, -330], [-150, -390], [-80, -420], [-40, -480], [-100, -500], [10, -420], [40, -500], [90, -440], [130, -390], [150, -320], [80, -340], [-60, -340], [0, -540], [70, -560], [110, -500], [-10, -360], [-140, -450], [160, -430]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[L, "#6E4A3A"].map((c, i) => <path key={c} d="M0 -90 Q-10 -190 0 -260 Q-40 -330 -110 -370 L-150 -440 M0 -260 Q30 -340 100 -380 L150 -430 M-6 -290 Q-6 -400 0 -540 M50 -330 Q50 -430 84 -520 M-60 -335 Q-70 -420 -100 -490" stroke={c} strokeWidth={i ? 11 : 18} fill="none" strokeLinecap="round" />)}
      {H.map(([a, b], i) => <HoaDao key={i} x={a} y={b} s={1.25 + (i % 3) * 0.2} />)}
      {H.slice(0, 9).map(([a, b], i) => <circle key={i} cx={b / 4 + a + 60} cy={b + 34} r={6} fill="#E8607E" stroke={L} strokeWidth={1.6} />)}
      {chau && <g {...S} strokeWidth={4}><path d="M-86 -90 H86 L64 0 H-64Z" fill="#C4553C" /><rect x={-96} y={-112} width={192} height={28} fill="#D86E50" /><path d="M-60 -44 h120" stroke="#F2C25A" strokeWidth={6} /></g>}
    </g>
  );
};
/** Câu đối giấy đỏ chữ quốc ngữ, mỗi chữ một dòng; gốc = giữa mép trên */
export const CauDoi: React.FC<{ x: number; y: number; chu: string[]; s?: number }> = ({ x, y, chu, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}><rect x={-66} y={0} width={132} height={chu.length * 62 + 40} fill="#CE2E2A" /><rect x={-57} y={9} width={114} height={chu.length * 62 + 22} fill="none" stroke="#F2C25A" strokeWidth={3} />{chu.map((c, i) => <Chu key={i} x={0} y={66 + i * 62} s={c.length > 4 ? 27 : c.length > 3 ? 32 : 38} c="#FFE08A" w={900}>{c}</Chu>)}</g>
);
/** Pháo hoa xa */
export const PhaoHoa: React.FC<{ x: number; y: number; r: number; tre?: number; c?: string }> = ({ x, y, r, tre = 0, c = "#FFD24A" }) => {
  const f = useCurrentFrame(); const t = ((f + tre) % 84) / 84; const n = 14;
  return <g opacity={t < 0.75 ? 0.95 : (1 - t) * 3.8}>{Array.from({ length: n }).map((_, i) => { const a = (i / n) * Math.PI * 2, e = Math.min(1, t * 1.7), d = r * (1 - (1 - e) ** 2); return <g key={i}><path d={`M${x + Math.cos(a) * d * 0.62} ${y + Math.sin(a) * d * 0.62} L${x + Math.cos(a) * d} ${y + Math.sin(a) * d + t * 16}`} stroke={c} strokeWidth={5} strokeLinecap="round" opacity={0.75} /><circle cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d + t * 16} r={5} fill="#FFF2C8" /></g>; })}</g>;
};
/** Nhà hai tầng mới xây (mặt trước): gốc = giữa chân nhà; rộng ~560, cao ~860 ở s=1. dem = đêm có đèn */
export const Nha2Tang: React.FC<{ x: number; y: number; s?: number; dem?: boolean; mo?: boolean }> = ({ x, y, s = 1, dem, mo = true }) => {
  const t = dem ? "#7E6A78" : "#F0DEB4", t2 = dem ? "#6A5666" : "#E2CB98", kinh = dem ? "#FFCF74" : "#A9CFDA";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={5}>
      <rect x={-270} y={-800} width={540} height={800} fill={t} /><path d="M-310 -800 H310 L280 -864 H-280Z" fill={dem ? "#6E3E3E" : "#C2583E"} />
      <rect x={-290} y={-430} width={580} height={36} fill={t2} />
      <g>{[-190, 70].map((a) => <g key={a}><rect x={a} y={-720} width={120} height={180} fill={kinh} /><path d={`M${a + 60} -720 v180 M${a} -640 h120`} strokeWidth={4} /></g>)}</g>
      <g fill="none" stroke={dem ? "#C8A070" : "#8A6A44"} strokeWidth={6}><path d="M-276 -500 H276" />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-264 + i * 44} -500 v70`} strokeWidth={5} />)}</g>
      {mo ? <g><rect x={-90} y={-320} width={180} height={320} fill={dem ? "#FFD788" : "#7A5A48"} /><path d="M-90 -320 L-140 -300 V-14 L-90 0Z M90 -320 L140 -300 V-14 L90 0Z" fill="#8A4E32" /></g> : <g><rect x={-90} y={-320} width={180} height={320} fill="#8A4E32" /><path d="M0 -320 V0" /></g>}
      <rect x={-240} y={-290} width={84} height={150} fill={kinh} /><rect x={156} y={-290} width={84} height={150} fill={kinh} />
      <rect x={-300} y={-14} width={600} height={24} fill={t2} />
    </g>
  );
};
/** Nhà nhỏ của ông Ngãi (cấp bốn, mái ngói): gốc giữa chân; rộng ~360 */
export const NhaNho: React.FC<{ x: number; y: number; s?: number; dem?: boolean; tang?: boolean }> = ({ x, y, s = 1, dem, tang }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-160} y={-170} width={320} height={170} fill={dem ? "#6A5660" : "#DCC8A0"} /><path d="M-196 -166 L-130 -286 H130 L196 -166Z" fill={dem ? "#4A2E38" : "#9E4A36"} />
    <rect x={-40} y={-134} width={80} height={134} fill={dem ? "#FFC867" : "#6E4630"} /><rect x={-128} y={-120} width={54} height={56} fill={dem ? "#FFC867" : "#8E7A66"} /><path d="M100 0 v-110" strokeWidth={4} />
    {dem && <Glow x={0} y={-80} r={170} o={0.3} />}
    {tang && <g><path d="M210 0 V-330" strokeWidth={9} /><path d="M210 -326 h110 l-18 34 l18 34 h-110Z" fill="#F4F1EA" /><path d="M224 -312 h70 M224 -274 h70" stroke="#1E1A22" strokeWidth={8} /></g>}
  </g>
);

/* ================= BAN THỜ, GIẤY ================= */
/** Ảnh thờ ông Thược: khung gỗ, ảnh đen trắng, áo bông, mặt hiền. gốc = giữa đáy khung; nghieng = độ nghiêng quanh góc đáy phải */
export const AnhTho: React.FC<{ x: number; y: number; s?: number; nghieng?: number; ai?: "thuoc" | "ngai" }> = ({ x, y, s = 1, nghieng = 0, ai = "thuoc" }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${nghieng} 60 0)`} {...S} strokeWidth={4}>
    <rect x={-86} y={-216} width={172} height={216} rx={4} fill="#7A4A2A" /><rect x={-70} y={-200} width={140} height={184} fill="#C9CCC8" />
    <path d="M-58 -16 Q-54 -74 -16 -80 H16 Q54 -74 58 -16Z" fill={ai === "ngai" ? "#6E6A66" : "#7E858A"} strokeWidth={3} />
    <path d="M-14 -78 L0 -56 L14 -78" fill="#E6E4DE" strokeWidth={3} />{ai === "thuoc" && <path d="M-40 -60 l22 40 M40 -60 l-22 40 M-52 -34 l14 18 M52 -34 l-14 18" stroke="#5A6066" strokeWidth={2.5} />}
    <path d="M-34 -124 Q-36 -166 0 -168 Q36 -166 34 -124 Q32 -86 0 -80 Q-32 -86 -34 -124Z" fill="#E4E0D8" strokeWidth={3} />
    {ai === "ngai" ? <path d="M-40 -134 Q-42 -180 0 -182 Q42 -180 40 -134 Q0 -150 -40 -134Z" fill="#56585A" strokeWidth={3} /> : <path d="M-35 -124 Q-44 -172 0 -174 Q44 -172 35 -124 Q34 -152 14 -154 Q-20 -152 -35 -124Z" fill="#F4F2EC" strokeWidth={3} />}
    <circle cx={-13} cy={-122} r={3} fill={L} strokeWidth={0} /><circle cx={13} cy={-122} r={3} fill={L} strokeWidth={0} /><path d="M-10 -98 Q0 -91 10 -98" fill="none" strokeWidth={3} /><path d="M-24 -110 q4 8 6 12 M24 -110 q-4 8 -6 12" stroke="#A8A298" fill="none" strokeWidth={2.4} />
  </g>
);
/** Bát hương sứ trắng vẽ lam. chay: 0 tắt (đầu hương xám), 1 cháy; khoi = khói thẳng. gốc = giữa đáy */
export const BatHuong: React.FC<{ x: number; y: number; s?: number; chay?: boolean; khoiTat?: boolean; so?: number; giay?: boolean }> = ({ x, y, s = 1, chay, khoiTat, so = 1, giay }) => {
  const f = useCurrentFrame(); const Q = so === 1 ? [0] : [-16, 0, 16];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
      {giay && <path d="M-20 4 L78 -4 L84 12 L-14 18Z" fill="#EFDDB0" strokeWidth={3} />}
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-28 + i * 7} -84 l${(i - 4) * 1.6} -34`} stroke="#A8443A" strokeWidth={3} />)}
      {Q.map((q) => <g key={q}><path d={`M${q} -84 L${q * 1.3} -226`} stroke={L} strokeWidth={8} /><path d={`M${q} -84 L${q * 1.3} -224`} stroke="#C8965A" strokeWidth={4.6} />
        {chay ? <g><circle cx={q * 1.3} cy={-228} r={14} fill="#FF8A3A" opacity={0.4 + Math.sin(f / 6 + q) * 0.12} stroke="none" /><circle cx={q * 1.3} cy={-228} r={5.4} fill="#FF5A2A" strokeWidth={0} /><path d={`M${q * 1.3} -240 q${Math.sin(f / 21 + q) * 5} -90 0 -180 q${Math.sin(f / 25 + q) * 7} -100 0 -210`} stroke="#F6EFE2" strokeWidth={5} fill="none" opacity={0.6} /></g>
          : <g><circle cx={q * 1.3} cy={-226} r={4.6} fill="#5A5458" strokeWidth={0} />{khoiTat && [0, 1, 2].map((i) => { const t = ((f + i * 24) % 72) / 72; return <circle key={i} cx={q * 1.3 + Math.sin(t * 7 + i) * 14} cy={-236 - t * 90} r={5 + t * 9} fill="#B8B0B4" opacity={(1 - t) * 0.45} stroke="none" />; })}</g>}</g>)}
      <path d="M-62 -84 H62 Q66 -20 34 0 H-34 Q-66 -20 -62 -84Z" fill="#F4F1E8" /><path d="M-66 -92 H66 V-78 H-66Z" fill="#F4F1E8" /><path d="M-62 -92 Q0 -112 62 -92Z" fill="#CFC4B0" strokeWidth={3} />
      <path d="M-44 -48 q14 -18 28 0 t28 0 t28 0" stroke="#3E68B0" strokeWidth={5} fill="none" /><path d="M-34 -18 h68" stroke="#3E68B0" strokeWidth={4} />
    </g>
  );
};
/** Tờ giấy gấp tư (đang gấp), mép mòn: tâm ở giữa, rộng ~150 */
export const GiayGap: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S} strokeWidth={4}>
    <path d="M-72 -48 L66 -54 L74 44 L30 48 L24 44 L-66 52Z" fill="#E8D29C" /><path d="M-72 -48 L66 -54 L70 34 L-68 40Z" fill="#F2E2B4" />
    <path d="M-60 -30 l12 -2 M-66 -8 l8 6 M52 -46 l10 8 M58 20 l8 6" stroke="#C6A868" strokeWidth={3} /><path d="M-44 -24 h70 M-44 -6 h84 M-44 12 h52" stroke="#9A8CA8" strokeWidth={4} opacity={0.55} />
  </g>
);
/** Tay áo + bàn tay cận: cổ tay ở (0,0), cánh tay kéo xuống; rot xoay quanh cổ tay. nam = bàn tay nắm (đè ngón cái lên vật) */
export const TayCan: React.FC<{ x: number; y: number; ao: string; rot?: number; da?: string; s?: number; dai?: number; nam?: boolean; bong?: boolean; lat?: boolean }> = ({ x, y, ao, rot = 0, da = DA, s = 1, dai = 900, nam, bong, lat }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${lat ? -s : s} ${s})`} {...S}>
    <path d={`M-74 92 L-104 ${dai} H104 L74 92Z`} fill={ao} />{bong && Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-78 - i * 5} ${170 + i * 130} Q0 ${200 + i * 130} ${78 + i * 5} ${170 + i * 130}`} stroke="#000" strokeOpacity={0.22} fill="none" />)}
    <rect x={-84} y={64} width={168} height={48} rx={18} fill={ao} />
    {nam ? (
      <g fill={da}><path d="M-60 72 Q-84 0 -58 -44 Q0 -80 56 -46 Q82 0 60 72Z" />{[-44, -16, 12, 40].map((k, i) => <rect key={k} x={k - 15} y={-74 + (i % 3) * 5} width={30} height={64} rx={15} />)}<path d="M-56 20 Q-20 -26 30 -14 Q44 4 24 14 Q-10 14 -40 46" /></g>
    ) : (
      <g fill={da}>{[-42, -14, 14, 42].map((k, i) => <rect key={k} x={k - 15} y={[-108, -126, -120, -96][i]} width={30} height={110} rx={15} />)}<path d="M-60 72 Q-78 -10 -56 -36 Q0 -58 56 -36 Q78 -10 60 72Z" /><path d="M-54 40 Q-104 6 -96 -40 Q-70 -50 -48 -4" /></g>
    )}
  </g>
);
/** Nền cận cảnh: chuyển sắc tròn (id riêng theo màu) */
export const NenCan: React.FC<{ a: string; b: string }> = ({ a, b }) => { const id = `gtNen${a.slice(1)}${b.slice(1)}`; return <g><defs><radialGradient id={id} cx="50%" cy="46%" r="66%"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></radialGradient></defs><rect x={-120} y={-120} width={1320} height={2160} fill={`url(#${id})`} /></g>; };
