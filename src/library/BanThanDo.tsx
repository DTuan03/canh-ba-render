import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Character, type CharacterLook, type Expression, type Pose } from "./Character";
import { CastContext } from "./cast";

/* Đồ vật, người, tượng, thần dùng chung của tập "Người bán thần sông Tô Lịch" (15/12/2026). Bối cảnh: SceneryBanThan.tsx, ảnh cận: BanThanCan.tsx. */
export const L = "#2B2233"; // không lấy LINE của Character: hai file gọi vòng nhau
export const VANG = "#F2C230", VANG_D = "#B8841C", VANG_L = "#FFE58A", DAT = "#6B4630", DAT_D = "#3A251B", DAT_L = "#8E6242", TIA = "#5A2E78";
export const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 4.3) * 43758.5453; return x - Math.floor(x); };
export const kep = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const di = (f: number, a: number, b: number, x = 0, y = 1) => interpolate(f, [a, Math.max(a + 1, b)], [x, y], kep);
export const em = (t: number) => t * t * (3 - 2 * t);
export const co = (v = "") => (k: string) => v.split(/\s+/).includes(k);
/** mốc hình khớp tiếng: token c<khung> */
export const mocs = (v = "", md: number[] = []) => { const m = v.split(/\s+/).filter((x) => /^c\d+$/.test(x)).map((x) => +x.slice(1)); return m.length ? m : md; };
/** độ mở miệng của nhân vật vẽ trong nền: n<khung> mở lời, m<khung> dứt lời */
export const useNoi = (v = "") => {
  const f = useCurrentFrame();
  const a = v.match(/\bn(\d+)\b/), b = v.match(/\bm(\d+)\b/);
  if (!a || !b || f < +a[1] || f > +b[1]) return 0;
  return Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7));
};

/* ---------- ánh sáng, trời ---------- */
export const Quang: React.FC<{ x: number; y: number; r: number; ry?: number; c?: string; o?: number; id: string }> = ({ x, y, r, ry, c = "#FFA94A", o = 0.6, id }) => (
  <g>
    <defs><radialGradient id={`bt-${id}`}><stop offset="0%" stopColor={c} stopOpacity={o} /><stop offset="45%" stopColor={c} stopOpacity={o * 0.38} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#bt-${id})`} />
  </g>
);
export const Nen: React.FC<{ c: string[]; h?: number; y?: number; id: string }> = ({ c, h = 1920, y = 0, id }) => (
  <g><defs><linearGradient id={`bt-${id}`} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={`${(i * 100) / (c.length - 1)}%`} stopColor={k} />)}</linearGradient></defs><rect x={-40} y={y} width={1160} height={h} fill={`url(#bt-${id})`} /></g>
);
export const Sao: React.FC<{ n?: number; h?: number }> = ({ n = 50, h = 700 }) => {
  const f = useCurrentFrame();
  return <g fill="#E8ECFF">{Array.from({ length: n }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 60) * h} r={1.5 + rnd(i + 9) * 2.6} opacity={0.35 + 0.35 * Math.sin(f / 14 + i)} />)}</g>;
};
export const May: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; v?: number }> = ({ x, y, s = 1, c = "#fff", o = 0.85, v = 0.35 }) => {
  const f = useCurrentFrame();
  return <path transform={`translate(${x + f * v} ${y}) scale(${s})`} d="M-150 20 Q-160 -20 -110 -22 Q-96 -64 -44 -52 Q-10 -92 44 -60 Q92 -70 104 -26 Q156 -24 148 20Z" fill={c} opacity={o} />;
};
/** ngọn lửa, gốc (0,0) */
export const Lua: React.FC<{ s?: number; i?: number }> = ({ s = 1, i = 0 }) => {
  const f = useCurrentFrame() + i * 13, a = Math.sin(f / 3) * 9, b = Math.sin(f / 4.3 + 1) * 12;
  return (
    <g transform={`scale(${s})`}>
      <path d={`M-34 0 Q-50 -46 ${-20 + a} -84 Q${-14 + a} -60 ${-4 + a} -66 Q${2 + b} -118 ${14 + b} -142 Q${22 + a} -92 38 -66 Q56 -28 34 0Z`} fill="#E2501C" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M-20 -2 Q-28 -36 ${-6 + a} -58 Q${4 + b} -84 ${10 + b} -100 Q${14 + a} -62 26 -44 Q34 -18 20 -2Z`} fill="#FFA22E" /><path d={`M-9 -2 Q-12 -24 ${2 + a * 0.6} -46 Q16 -24 11 -2Z`} fill="#FFE9A0" />
    </g>
  );
};
export const Duoc: React.FC<{ x: number; y: number; s?: number; i?: number; cao?: number; quang?: boolean }> = ({ x, y, s = 1, i = 0, cao = 300, quang = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {quang && <Quang x={0} y={-cao - 60} r={330} id={`duoc${i}-${Math.round(x)}`} o={0.62} />}
    <path d={`M-8 0 L-9 ${-cao} L9 ${-cao} L8 0Z`} fill="#6A452A" stroke={L} strokeWidth={4} />
    <path d={`M-24 ${-cao - 46} L24 ${-cao - 46} L14 ${-cao + 14} L-14 ${-cao + 14}Z`} fill="#8A6238" stroke={L} strokeWidth={4} /><path d={`M-20 ${-cao - 24} h40 M-17 ${-cao - 6} h34`} stroke="#D8B070" strokeWidth={5} />
    <g transform={`translate(0 ${-cao - 42})`}><Lua s={0.95} i={i} /></g>
  </g>
);
export const TroBay: React.FC<{ n?: number; c?: string; o?: number; y0?: number; h?: number }> = ({ n = 60, c = "#9A9488", o = 0.9, y0 = -60, h = 2000 }) => {
  const f = useCurrentFrame();
  return <g fill={c} opacity={o}>{Array.from({ length: n }).map((_, i) => { const t = (rnd(i) * h + f * (2.4 + rnd(i + 5) * 3)) % h; return <path key={i} transform={`translate(${rnd(i + 30) * 1120 - 20 + Math.sin(f / 22 + i) * 34} ${y0 + t}) rotate(${f * 2 + i * 50}) scale(${0.6 + rnd(i + 7)})`} d="M-8 0 L-2 -6 L8 -2 L3 6Z" />; })}</g>;
};
export const TanBay: React.FC<{ n?: number; x?: number; y?: number; w?: number; h?: number; c?: string }> = ({ n = 26, x = 540, y = 900, w = 800, h = 900, c = "#FFC860" }) => {
  const f = useCurrentFrame();
  return <g fill={c}>{Array.from({ length: n }).map((_, i) => { const t = ((f * (0.5 + rnd(i) * 0.7) + rnd(i + 3) * 120) % 120) / 120; return <circle key={i} cx={x + (rnd(i + 11) - 0.5) * w + Math.sin(f / 15 + i) * 18} cy={y - t * h} r={2 + rnd(i + 20) * 4} opacity={Math.sin(Math.PI * t) * 0.9} />; })}</g>;
};

/* ---------- thóc, lúa ---------- */
/** rải n hạt: chuỗi path, mỗi hạt một hình thoi bầu */
export const hat = (n: number, fn: (i: number) => [number, number, number?, number?]) => {
  let d = "";
  for (let i = 0; i < n; i++) {
    const [x, y, a = rnd(i + 3) * 180, s = 1] = fn(i);
    const c = Math.cos((a * Math.PI) / 180), k = Math.sin((a * Math.PI) / 180), p = (u: number, v: number) => `${(x + (u * c - v * k) * s).toFixed(1)} ${(y + (u * k + v * c) * s).toFixed(1)}`;
    d += `M${p(-13, 0)}Q${p(-3, -8)} ${p(13, 0)}Q${p(-3, 8)} ${p(-13, 0)}Z`;
  }
  return d;
};
/** một hạt thóc lớn, tâm (0,0), dài ~200 */
/** cục nhỏ tròn méo (đất): dùng khi chưa được lộ là thóc */
export const cuc = (n: number, fn: (i: number) => [number, number, number?, number?]) => {
  let d = "";
  for (let i = 0; i < n; i++) { const [x, y, , s = 1] = fn(i), r = (5 + rnd(i + 11) * 6) * s; d += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${(r * 0.8).toFixed(1)} 0 1 0 ${(2 * r).toFixed(1)} 0a${r.toFixed(1)} ${(r * 0.8).toFixed(1)} 0 1 0 ${(-2 * r).toFixed(1)} 0Z`; }
  return d;
};
export const HatTo: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinecap="round">
    <path d="M-112 0 C-84 -44 30 -50 112 -8 Q124 0 112 6 C34 48 -84 44 -112 0Z" fill={VANG} stroke={L} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-104 0 C-70 -22 30 -26 112 -3 M-104 2 C-70 20 30 24 112 1" stroke={VANG_D} strokeWidth={5} fill="none" /><path d="M-70 -27 C-30 -38 24 -38 66 -24" stroke={VANG_L} strokeWidth={8} fill="none" />
    <path d="M-112 0 Q-96 -26 -62 -24 Q-84 -10 -82 0 Q-84 10 -62 22 Q-96 24 -112 0Z" fill={VANG_D} stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-118 0 h-8 M118 -1 L134 -5" stroke={L} strokeWidth={6} fill="none" />
  </g>
);
export type CayLua = { x: number; y: number; h: number; lech?: number; i?: number; dir?: number };
/** vẽ cả khóm lúa bằng ba path (thân, lá, hạt) cho nhẹ. chin 0 = xanh, 1 = vàng; moc 0..1 = cao dần */
export const KhomLua: React.FC<{ cay: CayLua[]; chin?: number; moc?: number; to?: number; gio?: number; bong?: boolean; vien?: boolean; than?: string; mau?: string }> = ({ cay, chin = 1, moc = 1, to = 1, gio = 12, bong = true, vien = true, than, mau }) => {
  const f = useCurrentFrame();
  let st = "", la = "", ht = "";
  cay.forEach((c, k) => {
    const i = c.i ?? k, h = c.h * moc, dir = c.dir ?? (rnd(i + 2) > 0.5 ? 1 : -1), sw = Math.sin(f / 20 + c.x / 130) * gio;
    const tx = c.x + (c.lech ?? 0) * moc + sw, ty = c.y - h;
    st += `M${c.x.toFixed(0)} ${c.y.toFixed(0)}Q${c.x.toFixed(0)} ${(c.y - h * 0.6).toFixed(0)} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
    const ly = c.y - h * (0.34 + rnd(i + 8) * 0.25), lx = c.x + (tx - c.x) * 0.25;
    la += `M${lx.toFixed(1)} ${ly.toFixed(1)}q${dir * -26 * to} ${-70 * to} ${dir * -74 * to} ${-60 * to}q${dir * 40 * to} ${14 * to} ${dir * 74 * to} ${60 * to}Z`;
    if (bong) {
      st += `q${dir * 14 * to} ${-22 * to} ${dir * 62 * to} ${16 * to}`;
      for (let j = 0; j < 8; j++) {
        const t = j / 7, px = tx + dir * (4 + t * 62) * to, py = ty + (-14 * Math.sin(t * 2.4) + t * t * 30) * to, a = dir > 0 ? 40 + j * 5 : 140 - j * 5;
        ht += hat(1, () => [px, py + (j % 2 ? 7 : -4) * to, a, 0.82 * to]);
      }
    }
  });
  const ct = than ?? (chin > 0.6 ? "#C79A2E" : "#6FA040"), cl = chin > 0.6 ? "#DDB544" : "#86BC4E", ch = mau ?? (chin > 0.6 ? "#F8CE4C" : "#A8CE5C");
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {vien && <path d={st} stroke={L} strokeWidth={9 * to} fill="none" />}<path d={la} fill={cl} stroke={vien ? L : "none"} strokeWidth={2.4} /><path d={st} stroke={ct} strokeWidth={5 * to} fill="none" />
      {bong && <path d={ht} fill={ch} stroke={vien ? L : "none"} strokeWidth={2.2} />}
    </g>
  );
};

/* ---------- cái đấu ---------- */
export type Trong = "rong" | "thoc" | "vai" | "dat" | "nua" | "gao" | "ngon";
/** đấu gỗ vuông, miệng loe; tâm thân (0,0), rộng ~210. cu = cái đấu của ông Tô Lịch: gỗ lên nước, khắc bông lúa */
export const Dau: React.FC<{ x?: number; y?: number; s?: number; r?: number; trong?: Trong; cu?: boolean; mau?: string }> = ({ x = 0, y = 0, s = 1, r = 0, trong = "rong", cu, mau }) => {
  const go = cu ? "#7E4A28" : "#A9794A", goD = cu ? "#542E18" : "#7A5230", goL = cu ? "#B87A44" : "#D0A06A";
  const hc = trong === "dat" ? "#4A2E1E" : trong === "gao" ? "#F6F0E0" : VANG;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <path d="M-112 -58 L-84 -98 L84 -98 L112 -58Z" fill={goL} stroke={L} strokeWidth={5} /><path d="M-92 -62 L-72 -90 L72 -90 L92 -62Z" fill="#2E1A12" stroke={L} strokeWidth={3} />
      {trong === "nua" && <path d="M-84 -63 L-74 -76 L74 -76 L84 -63Z" fill="#F6F0E0" />}
      {(trong === "thoc" || trong === "dat" || trong === "gao" || trong === "ngon") && (
        <g><path d={trong === "ngon" ? "M-100 -60 Q-60 -110 -20 -168 Q0 -188 22 -166 Q62 -108 100 -60Z" : "M-98 -60 Q-70 -108 0 -116 Q70 -108 98 -60Z"} fill={trong === "ngon" ? "#F6F0E0" : hc} stroke={L} strokeWidth={4} />
          <path d={hat(trong === "ngon" ? 46 : 26, (i) => { const t = rnd(i + 40), u = (rnd(i + 70) - 0.5) * 2; const h = trong === "ngon" ? 100 : 44; return [u * 84 * (1 - t * 0.9), -66 - t * h, rnd(i) * 180, 0.62]; })} fill={trong === "dat" ? "#6A4630" : trong === "thoc" ? VANG_L : "#fff"} stroke={trong === "dat" ? "#2E1A12" : trong === "thoc" ? VANG_D : "#C8BCA0"} strokeWidth={1.6} /></g>
      )}
      <path d="M-112 -58 L112 -58 L90 78 L-90 78Z" fill={mau ?? go} stroke={L} strokeWidth={5} />
      <path d="M-106 -22 Q0 -14 106 -22 M-100 14 Q0 24 100 14 M-96 48 Q0 56 96 48" stroke={goD} strokeWidth={3} fill="none" opacity={0.8} />
      <path d="M-112 -58 L112 -58 L109 -40 L-109 -40Z" fill={goL} stroke={L} strokeWidth={4} /><path d="M-93 58 L93 58 L90 78 L-90 78Z" fill={goD} stroke={L} strokeWidth={4} />
      {cu && <g stroke="#E8B060" strokeWidth={5} fill="none" strokeLinecap="round"><path d="M-34 44 Q-20 0 20 -22" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-28 + k * 12} ${26 - k * 14} q14 -16 26 -8 q-10 14 -26 8 M${-30 + k * 12} ${22 - k * 14} q-12 -14 -4 -24 q12 8 4 24`} strokeWidth={4} />)}</g>}
      {trong === "vai" && <g><path d="M-120 -52 Q-104 -112 0 -124 Q104 -112 120 -52 L110 2 Q84 -22 60 6 Q30 -20 2 8 Q-30 -20 -56 6 Q-84 -22 -110 2Z" fill="#8A7E96" stroke={L} strokeWidth={5} /><path d="M-60 -100 Q-74 -50 -58 -4 M0 -118 Q8 -50 2 -2 M60 -100 Q78 -50 60 -4" stroke="#645A72" strokeWidth={4} fill="none" /></g>}
    </g>
  );
};

/* ---------- tượng sắt không mặt ---------- */
/** gốc = giữa đế, cao ~640, rộng ~480. tan 0..1 = hóa tro */
export const TuongSat: React.FC<{ x: number; y: number; s?: number; r?: number; tan?: number; sang?: string }> = ({ x, y, s = 1, r = 0, tan = 0, sang = "#8A98B8" }) => {
  const f = useCurrentFrame();
  const A = "#262A36", B = "#363C4C", C = "#1A1D26";
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      <g opacity={1 - tan}>
        <path d="M-196 0 L-176 -66 L176 -66 L196 0Z" fill={C} stroke={L} strokeWidth={6} /><path d="M-176 -66 L176 -66" stroke={sang} strokeWidth={5} opacity={0.7} />
        <path d="M-158 -66 Q-150 -220 -108 -320 L108 -320 Q150 -220 158 -66Z" fill={A} stroke={L} strokeWidth={6} />
        {[-1, 1].map((k) => <path key={k} d={`M${k * 24} -70 Q${k * 34} -200 ${k * 20} -310 M${k * 76} -70 Q${k * 84} -200 ${k * 56} -310 M${k * 122} -70 Q${k * 120} -180 ${k * 86} -300`} stroke={C} strokeWidth={8} fill="none" />)}
        {/* thân giáp */}
        <path d="M-124 -316 Q-150 -420 -108 -476 L108 -476 Q150 -420 124 -316Z" fill={B} stroke={L} strokeWidth={6} /><rect x={-128} y={-338} width={256} height={34} fill={C} stroke={L} strokeWidth={5} />
        {[0, 1, 2].map((q) => <path key={q} d={`M${-106 + q * 4} ${-440 + q * 34} Q0 ${-420 + q * 34} ${106 - q * 4} ${-440 + q * 34}`} stroke={C} strokeWidth={6} fill="none" />)}
        {/* hai cánh tay ép xuống */}
        {[-1, 1].map((k) => (
          <g key={k} transform={`scale(${k} 1)`}>
            <path d="M104 -474 Q188 -470 206 -380 Q218 -290 226 -214 L168 -206 Q150 -300 128 -366Z" fill={A} stroke={L} strokeWidth={6} /><path d="M92 -484 Q196 -508 224 -410 Q170 -386 120 -392Z" fill={B} stroke={L} strokeWidth={6} /><path d="M108 -470 Q176 -478 204 -424" stroke={sang} strokeWidth={5} fill="none" opacity={0.75} />
            <path d="M156 -214 L244 -226 Q262 -196 250 -168 L240 -168 L238 -188 L226 -164 L218 -188 L206 -162 L198 -186 L184 -164 L176 -184 L158 -176Z" fill={B} stroke={L} strokeWidth={5} />
          </g>
        ))}
        {/* đầu: mũ trụ, mặt nhẵn lì không mắt mũi */}
        <rect x={-34} y={-506} width={68} height={40} fill={C} stroke={L} strokeWidth={5} />
        <path d="M-70 -560 Q-72 -660 0 -664 Q72 -660 70 -560 Q62 -500 0 -494 Q-62 -500 -70 -560Z" fill="#454C60" stroke={L} strokeWidth={6} />
        <path d="M-48 -610 Q-52 -560 -38 -530" stroke={sang} strokeWidth={9} fill="none" opacity={0.5} strokeLinecap="round" />
        <path d="M-84 -566 Q-92 -690 0 -698 Q92 -690 84 -566 Q66 -630 0 -634 Q-66 -630 -84 -566Z" fill={A} stroke={L} strokeWidth={6} /><path d="M-12 -696 L0 -752 L12 -696Z" fill={C} stroke={L} strokeWidth={5} /><path d="M-66 -650 Q-40 -684 0 -686" stroke={sang} strokeWidth={5} fill="none" opacity={0.8} />
      </g>
      {tan > 0 && <g fill="#8E8A86">{Array.from({ length: 120 }).map((_, i) => { const u = (rnd(i) - 0.5) * 400, v = -rnd(i + 50) * 680, t = Math.max(0, tan * 1.5 - rnd(i + 90) * 0.5); return <path key={i} opacity={Math.min(1, tan * 3) * Math.max(0, 1 - t * 0.6)} transform={`translate(${u + t * (260 + rnd(i + 4) * 300)} ${v - t * 240 * rnd(i + 8) + Math.sin(f / 9 + i) * 8}) rotate(${i * 40 + f * 3}) scale(${1.6 + rnd(i + 2) * 2})`} d="M-8 0 L-2 -6 L8 -2 L3 6Z" fill={i % 4 ? "#6E6C70" : i % 8 ? "#FF9A40" : "#C8C0B4"} />; })}</g>}
    </g>
  );
};
export const DayChao: React.FC<{ d: string; w?: number }> = ({ d, w = 16 }) => (
  <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={w + 7} /><path d={d} stroke="#B08A54" strokeWidth={w} /><path d={d} stroke="#6E5230" strokeWidth={w * 0.8} strokeDasharray={`4 ${w}`} strokeLinecap="butt" /></g>
);

/* ---------- người ---------- */
export const DAN: CharacterLook[] = [
  { hair: "bun", hairColor: "#1E181C", skin: "#C99468", shirt: "#7A5A3E", pants: "#3A302A", feet: "bare", banThan: "dauVai" },
  { hair: "bun", hairColor: "#1E181C", skin: "#DDAE88", shirt: "#5E6A50", pants: "#332C2A", headwear: "khanVan", feet: "bare", banThan: "dauVai" },
  { hair: "greyBun", hairColor: "#C8C2BA", skin: "#CC9C74", shirt: "#6A4A52", pants: "#332C2A", wrinkles: true, hunch: true, feet: "bare", banThan: "dauVai" },
  { hair: "messy", hairColor: "#2A2226", skin: "#B47C54", shirt: "#8A7A58", pants: "#3A302A", feet: "bare", stubble: "#3A3034", banThan: "dauVai" },
  { hair: "bun", hairColor: "#241C20", skin: "#D8A47A", shirt: "#4E5E72", pants: "#2E2A2E", feet: "bare", banThan: "dauVai" },
  { hair: "long", hairColor: "#1E181C", skin: "#E2B690", shirt: "#8E5E4A", pants: "#332C2A", feet: "bare", banThan: "dauVai" },
];
/** đặt một nhân vật vào trong hình nền: chân ở (x, y), cao size. ai = tên trong cast hoặc look */
export const Nguoi: React.FC<{ ai: string | CharacterLook; x: number; y: number; size: number; mat?: Expression; dang?: Pose; flip?: boolean; back?: boolean; loc?: string; i?: number; r?: number; noi?: boolean }> = ({ ai, x, y, size, mat = "neutral", dang = "idle", flip, back, loc, i = 0, r = 0, noi }) => {
  const cast = React.useContext(CastContext);
  const look = typeof ai === "string" ? cast[ai] ?? cast.father : ai;
  return (
    <g transform={r ? `rotate(${r} ${x} ${y})` : undefined} style={loc ? { filter: loc } : undefined}>
      <svg x={x - size / 4} y={y - size} width={size / 2} height={size} style={{ overflow: "visible" }}><Character look={look} expression={mat} pose={dang} flip={flip} back={back} seed={i} talk={noi} /></svg>
    </g>
  );
};
/** cánh tay áo + bàn tay: vai → khuỷu → cổ tay */
export const Tay: React.FC<{ p: number[]; w?: number; ao: string; da: string; ban?: "nam" | "xoe" | "khong"; vien?: string }> = ({ p: [x1, y1, x2, y2, x3, y3], w = 50, ao, da, ban = "nam", vien }) => {
  const d = `M${x1} ${y1} Q${x2} ${y2} ${x3} ${y3}`, a = (Math.atan2(y3 - y2, x3 - x2) * 180) / Math.PI, k = w / 50;
  return (
    <g strokeLinecap="round" fill="none">
      {ban !== "khong" && <g transform={`translate(${x3} ${y3}) rotate(${a}) scale(${k})`}>
        {ban === "xoe" ? <g>{[-26, -9, 9, 26].map((r) => <path key={r} d={`M26 ${r * 0.6} L72 ${r}`} stroke={L} strokeWidth={21} />)}<path d="M18 -18 L34 -46" stroke={L} strokeWidth={21} /><circle cx={24} r={27} fill={da} stroke={L} strokeWidth={5} />{[-26, -9, 9, 26].map((r) => <path key={r} d={`M26 ${r * 0.6} L72 ${r}`} stroke={da} strokeWidth={13} />)}<path d="M18 -18 L34 -46" stroke={da} strokeWidth={13} /></g>
          : <g><circle cx={24} r={28} fill={da} stroke={L} strokeWidth={5} /><path d="M34 -16 h14 M37 -4 h14 M36 8 h13" stroke={L} strokeWidth={3} /></g>}
      </g>}
      <path d={d} stroke={L} strokeWidth={w + 10} strokeLinecap="butt" /><path d={d} stroke={ao} strokeWidth={w} strokeLinecap="butt" /><circle cx={x1} cy={y1} r={w / 2} fill={ao} />
      {vien && <path d={`M${x3 - Math.cos((a * Math.PI) / 180) * 10} ${y3 - Math.sin((a * Math.PI) / 180) * 10} L${x3} ${y3}`} stroke={vien} strokeWidth={w} strokeLinecap="butt" />}
    </g>
  );
};

/* ---------- Ông Tô Lịch ---------- */
const TOC = "#F6F5F0", TOC_D = "#C2C4CC", DA_TL = "#EFCBA6";
/** khuôn mặt dùng chung mọi lúc ông hiện: tóc bạc như cước, mày dài, mắt cười. Tâm mặt (0,0), bán kính ~100 */
export const MatToLich: React.FC<{ noi?: number; met?: boolean; ngo?: boolean; bui?: boolean; non?: boolean }> = ({ noi = 0, met, ngo, bui = true }) => (
  <g stroke={L} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((k) => <path key={k} transform={`scale(${k} 1)`} d="M78 -64 Q136 -10 124 96 Q122 170 142 214 Q100 206 84 150 Q70 90 84 20Z" fill={TOC} />)}
    {bui && <g><circle cy={-128} r={34} fill={TOC} /><path d="M-18 -140 Q0 -156 18 -140 M-22 -124 Q0 -138 22 -124" stroke={TOC_D} strokeWidth={4} fill="none" /><path d="M-30 -104 Q0 -92 30 -104" stroke="#8A5A34" strokeWidth={11} fill="none" /></g>}
    <path d="M-94 -16 Q-96 -108 0 -110 Q96 -108 94 -16 Q92 64 46 94 Q0 112 -46 94 Q-92 64 -94 -16Z" fill={DA_TL} />
    <path d="M-100 2 Q-112 -116 0 -120 Q112 -116 100 2 Q92 -54 44 -72 Q0 -88 -44 -72 Q-92 -54 -100 2Z" fill={TOC} /><path d="M-70 -62 Q-46 -100 -8 -108 M70 -62 Q46 -100 8 -108" stroke={TOC_D} strokeWidth={4} fill="none" />
    <path d="M-34 -52 Q0 -60 34 -52" stroke="#B88A66" strokeWidth={3.5} fill="none" />
    <circle cx={-58} cy={22} r={19} fill="#E8907A" opacity={0.45} stroke="none" /><circle cx={58} cy={22} r={19} fill="#E8907A" opacity={0.45} stroke="none" />
    {ngo ? <g fill={L} stroke="none"><circle cx={-38} cy={-8} r={10} /><circle cx={38} cy={-8} r={10} /><circle cx={-34} cy={-12} r={3.5} fill="#fff" /><circle cx={42} cy={-12} r={3.5} fill="#fff" /></g>
      : met ? <path d="M-54 -6 Q-38 4 -22 -6 M22 -6 Q38 4 54 -6" strokeWidth={6} fill="none" /> : <path d="M-56 -2 Q-38 -22 -20 -2 M20 -2 Q38 -22 56 -2" strokeWidth={7} fill="none" />}
    <path d="M-62 -2 l-14 -6 M-60 8 l-14 4 M62 -2 l14 -6 M60 8 l14 4" stroke="#B88A66" strokeWidth={3.5} fill="none" />
    <path d={`M-72 ${met ? -30 : -36} Q-46 ${met ? -46 : -58} -14 -36 Q-40 -38 -60 -26 Q-78 -14 -88 4 Q-86 -20 -72 ${met ? -30 : -36}Z`} fill={TOC} strokeWidth={4} /><path d={`M72 ${met ? -30 : -36} Q46 ${met ? -46 : -58} 14 -36 Q40 -38 60 -26 Q78 -14 88 4 Q86 -20 72 ${met ? -30 : -36}Z`} fill={TOC} strokeWidth={4} />
    <path d="M-6 -4 Q-18 22 -8 28 Q2 34 12 26" fill="none" strokeWidth={4.5} />
    <path d="M-88 22 Q-76 60 -42 48 Q0 36 42 48 Q76 60 88 22 Q98 118 48 186 Q18 226 4 262 Q-14 226 -48 186 Q-98 118 -88 22Z" fill={TOC} />
    <path d="M-50 92 Q-40 150 -10 200 M50 92 Q40 150 10 200 M0 110 V210 M-70 70 Q-68 110 -46 146 M70 70 Q68 110 46 146" stroke={TOC_D} strokeWidth={4} fill="none" />
    <path d={`M-28 60 Q0 ${met ? 62 : 74} 28 60 Q${20 + noi * 4} ${74 + noi * 34} 0 ${78 + noi * 36} Q${-20 - noi * 4} ${74 + noi * 34} -28 60Z`} fill={noi > 0.05 || !met ? "#8A3030" : "#6A2A2A"} strokeWidth={4} />
    <path d="M-2 40 Q-30 30 -54 50 Q-70 64 -84 56 Q-70 84 -40 68 Q-14 58 -2 46 Q10 58 40 68 Q70 84 84 56 Q70 64 54 50 Q30 30 -2 40Z" fill={TOC} strokeWidth={4} />
  </g>
);
/** ông già áo vải, ngồi xếp bằng; gốc = giữa chỗ ngồi, cao ~620. dang: gio (hai tay giơ sắp vỗ), vo (chập lại theo t), gat (gạt miệng đấu), om (ôm đấu) */
export const OngGia: React.FC<{ x: number; y: number; s?: number; flip?: boolean; dang?: "gio" | "gat" | "om"; t?: number; noi?: number; met?: boolean; ngo?: boolean; ao?: string; dung?: boolean; cui?: number; trong?: Trong }> = ({ x, y, s = 1, flip, dang = "gio", t = 0, noi = 0, met, ngo, ao = "#8FB0AC", dung, cui = 0, trong = "rong" }) => {
  const f = useCurrentFrame(), n = Math.sin(f / 22) * 4, aoD = "#5E827E", g = Math.sin(f / 9) * 46;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
      {dung ? <g><path d="M-96 -20 L-84 -260 L84 -260 L96 -20Z" fill="#5A5048" stroke={L} strokeWidth={5} /><path d="M0 -20 L0 -180" stroke={L} strokeWidth={4} />{[-52, 52].map((k) => <ellipse key={k} cx={k} cy={-14} rx={42} ry={16} fill={DA_TL} stroke={L} strokeWidth={5} />)}</g>
        : <g><path d="M-190 -14 Q-210 -84 -120 -104 L120 -104 Q210 -84 190 -14 Q100 8 0 4 Q-100 8 -190 -14Z" fill="#5A5048" stroke={L} strokeWidth={5} /><path d="M-150 -30 Q-40 -60 60 -12 M150 -30 Q60 -66 0 -42" stroke={L} strokeWidth={4} fill="none" /></g>}
      <g transform={`translate(0 ${dung ? -150 : 0}) rotate(${cui} 0 -80)`}>
        <path d={`M-104 -70 Q-112 -240 -78 -324 Q0 -352 78 -324 Q112 -240 104 -70 Q0 -48 -104 -70Z`} fill={ao} stroke={L} strokeWidth={5} /><path d="M-30 -334 L0 -240 L34 -334 M0 -240 V-68" stroke={L} strokeWidth={4} fill="none" /><path d="M-104 -120 Q0 -98 104 -120 L104 -96 Q0 -74 -104 -96Z" fill={aoD} stroke={L} strokeWidth={4} />
        <path d="M60 -320 Q92 -240 88 -80" stroke={aoD} strokeWidth={16} fill="none" opacity={0.5} />
        {dang === "om" && <g transform="translate(0 -110)"><Dau s={0.72} cu trong={trong} /></g>}
        {dang === "gat" && <g transform="translate(0 -120)"><Dau s={0.86} cu trong="thoc" /></g>}
        {dang !== "gio" && <g><Tay p={[-82, -290, -190, -190, -92, -110]} ao={ao} da={DA_TL} w={48} />{dang === "gat" ? <g><path d={`M${-70 + g} -206 L${110 + g} -214`} stroke={L} strokeWidth={20} strokeLinecap="round" /><path d={`M${-70 + g} -206 L${110 + g} -214`} stroke="#D0A06A" strokeWidth={12} strokeLinecap="round" /><Tay p={[82, -290, 210, -250, 108 + g, -204]} ao={ao} da={DA_TL} w={48} /></g> : <Tay p={[82, -290, 190, -190, 92, -110]} ao={ao} da={DA_TL} w={48} />}</g>}
        <g transform={`translate(0 ${-424 + n}) scale(0.98)`}><MatToLich noi={noi} met={met} ngo={ngo} /></g>
        {dang === "gio" && [-1, 1].map((k) => { const m = em(t); return <Tay key={k} p={[k * 84, -290, k * (250 - 90 * m), -250, k * (190 - 158 * m), -360 + 30 * m + n]} ao={ao} da={DA_TL} w={48} ban={t > 0.9 ? "nam" : "xoe"} />; })}
      </g>
    </g>
  );
};
/** Thần hiện: cao hơn hai trượng, áo vàng, mũ tía, thẻ vàng; vẫn khuôn mặt ấy. Gốc = mặt nước, cao ~1240 ở s=1.
 *  dang: the (tay cầm thẻ vàng) · vo (chắp tay theo t) */
export const ThanToLich: React.FC<{ x: number; y: number; s?: number; dang?: "the" | "vo"; t?: number; noi?: number; hao?: boolean }> = ({ x, y, s = 1, dang = "the", t = 0, noi = 0, hao = true }) => {
  const f = useCurrentFrame(), w = Math.sin(f / 28) * 10, n = Math.sin(f / 34) * 6, m = em(t), id = `than${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFE27A" /><stop offset="50%" stopColor="#F2B92A" /><stop offset="100%" stopColor="#C6861A" /></linearGradient>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8A4AB0" /><stop offset="100%" stopColor="#4A2070" /></linearGradient>
      </defs>
      {hao && <g><Quang x={0} y={-760} r={860} ry={1020} c="#FFD860" o={0.75} id={`${id}h`} />{Array.from({ length: 20 }).map((_, i) => <path key={i} transform={`translate(0 -960) rotate(${i * 18 + f * 0.12})`} d="M-14 -300 L0 -640 L14 -300Z" fill="#FFF0B0" opacity={0.16 + 0.08 * Math.sin(f / 16 + i)} />)}<circle cy={-980} r={262} fill="#FFF3C0" opacity={0.5} /><circle cy={-980} r={262} fill="none" stroke="#FFF8DC" strokeWidth={9} /></g>}
      {/* thân áo xòe xuống nước */}
      <path d={`M-150 -760 Q-236 -420 ${-310 + w} 10 Q-160 46 0 40 Q160 46 ${310 + w} 10 Q236 -420 150 -760Z`} fill={`url(#${id}a)`} stroke={L} strokeWidth={7} />
      <path d={`M-70 -700 Q-100 -340 ${-130 + w} 30 M70 -700 Q100 -340 ${130 + w} 30 M-130 -560 Q-190 -260 ${-228 + w} 20 M130 -560 Q190 -260 ${228 + w} 20`} stroke="#A86E12" strokeWidth={6} fill="none" opacity={0.6} />
      {/* gấu áo: sóng nước lam và bông lúa */}
      <path d={`M${-296 + w} -56 ${[0, 1, 2, 3, 4, 5].map((k) => `q25 -34 49 0 q25 34 49 0`).join(" ")} L${310 + w} 10 Q160 46 0 40 Q-160 46 ${-310 + w} 10Z`} fill="#3E8FA6" stroke={L} strokeWidth={5} /><path d={`M${-290 + w} -24 ${[0, 1, 2, 3, 4, 5].map(() => "q24 -26 48 0 q24 26 48 0").join(" ")}`} stroke="#BFEAF0" strokeWidth={6} fill="none" />
      {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 150 + w * 0.6} -190) scale(${k} 1) rotate(14)`} stroke="#8E5A0E" strokeWidth={5} fill="#FFF0A8"><path d="M0 70 Q-6 -20 -40 -90" fill="none" />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${-4 - j * 7} ${20 - j * 24} q26 -20 34 4 q-20 14 -34 -4 M${-6 - j * 7} ${14 - j * 24} q-30 -10 -30 12 q20 8 30 -12`} />)}</g>)}
      {/* vạt trước, đai ngọc */}
      <path d="M-44 -560 L44 -560 L62 -60 Q0 -40 -62 -60Z" fill="#6A3A90" stroke={L} strokeWidth={5} /><path d="M-30 -540 L-42 -84 M30 -540 L42 -84" stroke={VANG_L} strokeWidth={5} /><path d={hat(12, (i) => [(i % 2 ? 1 : -1) * 13, -500 + i * 36, i % 2 ? -50 : 230, 1.3])} fill={VANG_L} />
      <path d="M-164 -600 Q0 -560 164 -600 L170 -540 Q0 -500 -170 -540Z" fill="#4A2070" stroke={L} strokeWidth={6} />{[-110, -55, 0, 55, 110].map((k) => <rect key={k} x={k - 19} y={-578 + (55 - Math.abs(k) / 2) * 0.35} width={38} height={34} rx={8} fill="#BFE8D0" stroke={L} strokeWidth={4} />)}
      {/* cổ áo */}
      <path d="M-152 -770 Q-80 -830 0 -836 Q80 -830 152 -770 L0 -610Z" fill="#FFF4D8" stroke={L} strokeWidth={6} /><path d="M-160 -772 L0 -600 L160 -772" stroke="#6A3A90" strokeWidth={26} fill="none" /><path d="M-160 -772 L0 -600 L160 -772" stroke={VANG_L} strokeWidth={6} fill="none" />
      {/* đầu, mũ tía */}
      <g transform={`translate(0 ${-956 + n}) scale(1.34)`}>
        <MatToLich noi={noi} bui={false} />
        <g stroke={L} strokeWidth={5}>
          {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><path d="M96 -78 Q150 -120 196 -100 Q206 -78 184 -66 Q140 -70 100 -48Z" fill={VANG} /><path d={`M108 -52 Q${128 + w * 0.5} 20 118 92`} stroke="#8A4AB0" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={118} cy={100} r={11} fill={VANG} /></g>)}
          <path d="M-106 -52 Q-124 -176 -62 -214 Q-30 -190 0 -236 Q30 -190 62 -214 Q124 -176 106 -52 Q0 -104 -106 -52Z" fill={`url(#${id}m)`} />
          <path d="M-108 -54 Q0 -108 108 -54 L104 -82 Q0 -134 -104 -82Z" fill={VANG} /><path d="M0 -206 L22 -164 L0 -124 L-22 -164Z" fill="#7FE0D0" /><path d="M-70 -120 Q-60 -170 -44 -186 M70 -120 Q60 -170 44 -186" stroke={VANG_L} strokeWidth={6} fill="none" />
        </g>
      </g>
      {/* tay áo rộng + bàn tay */}
      {dang === "the" ? (
        <g>
          <path d={`M-140 -752 Q-300 -640 -300 -470 Q-260 -420 -196 ${-452 + w} Q-190 -560 -108 -620Z`} fill={`url(#${id}a)`} stroke={L} strokeWidth={7} /><path d="M-296 -476 Q-250 -428 -198 -456" stroke="#6A3A90" strokeWidth={17} fill="none" /><g transform="translate(-246 -440)"><path d="M-30 -10 Q-40 40 -6 52 Q34 50 30 -12Z" fill={DA_TL} stroke={L} strokeWidth={5} /><path d="M-14 24 v22 M4 26 v22" stroke={L} strokeWidth={4} /></g>
          <path d={`M140 -752 Q300 -690 296 -560 Q250 -480 170 ${-486 + w} Q180 -560 108 -620Z`} fill={`url(#${id}a)`} stroke={L} strokeWidth={7} /><path d={`M296 -566 Q246 -486 172 ${-490 + w}`} stroke="#6A3A90" strokeWidth={17} fill="none" /><TheVang x={214} y={-560 + n} /><g transform={`translate(214 ${-566 + n})`}><path d="M-34 -24 Q-44 20 -10 34 Q34 36 38 -8 Q36 -34 0 -36Z" fill={DA_TL} stroke={L} strokeWidth={5} /><path d="M-32 -8 h26 M-32 8 h26 M-26 22 h22" stroke={L} strokeWidth={4} /></g>
        </g>
      ) : [-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><path d={`M140 -752 Q${390 - 120 * m} -720 ${350 - 190 * m} ${-560 - 20 * m} Q${300 - 200 * m} -450 ${220 - 150 * m} ${-520 + 20 * m} Q190 -600 108 -620Z`} fill={`url(#${id}a)`} stroke={L} strokeWidth={7} /><g transform={`translate(${330 - 296 * m} ${-640 + 6 * m}) rotate(${-20 - 64 * m})`}>{[-20, -7, 7, 20].map((r) => <path key={r} d={`M0 ${r} L64 ${r * 1.1}`} stroke={L} strokeWidth={20} strokeLinecap="round" />)}<circle r={32} fill={DA_TL} stroke={L} strokeWidth={5} />{[-20, -7, 7, 20].map((r) => <path key={r} d={`M0 ${r} L64 ${r * 1.1}`} stroke={DA_TL} strokeWidth={12} strokeLinecap="round" />)}</g></g>)}
    </g>
  );
};
/** thẻ vàng sáng rực (hốt vàng), tay nắm ở (x,y) */
export const TheVang: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 8 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Quang x={0} y={-150} r={280} c="#FFF2A0" o={0.7 + 0.2 * Math.sin(f / 10)} id={`the${Math.round(x)}${Math.round(y / 40)}`} /><path d="M-34 40 L-46 -270 Q0 -316 46 -270 L34 40Z" fill="#FFD84A" stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d="M-20 24 L-30 -256 Q0 -284 30 -256 L20 24Z" fill="none" stroke="#B87A10" strokeWidth={4} /><path d="M-12 -250 L-6 10" stroke="#FFF8D0" strokeWidth={9} strokeLinecap="round" /><path d="M10 -210 q10 -14 0 -28 M10 -160 q10 -14 0 -28 M10 -110 q10 -14 0 -28" stroke="#B87A10" strokeWidth={4} fill="none" /></g>;
};

/* ---------- đất, thành, nhà ---------- */
/** bức thành đất nện: đỉnh y0 (từ x0 tới x1), chân y1; có lớp nện, lỗ giáo, giàn tre */
export const ThanhDat: React.FC<{ x0?: number; x1?: number; y0: number; y1: number; c?: string; d?: string; gian?: boolean; rang?: boolean }> = ({ x0 = -40, x1 = 1120, y0, y1, c = "#A8794E", d = "#7E5636", gian, rang }) => {
  const n = Math.floor((y1 - y0) / 46);
  return (
    <g strokeLinejoin="round">
      <path d={`M${x0} ${y1} L${x0 + 20} ${y0} ${rang ? Array.from({ length: Math.floor((x1 - x0 - 40) / 110) }).map((_, i) => `L${x0 + 30 + i * 110} ${y0} v-44 h56 v44`).join(" ") : ""} L${x1 - 20} ${y0} L${x1} ${y1}Z`} fill={c} stroke={L} strokeWidth={6} />
      {Array.from({ length: n }).map((_, k) => <path key={k} d={`M${x0 + 16} ${y0 + 40 + k * 46} q${(x1 - x0) / 4} ${k % 2 ? 9 : -7} ${(x1 - x0) / 2} 0 t${(x1 - x0) / 2 - 26} 0`} stroke={d} strokeWidth={4} fill="none" opacity={0.75} />)}
      {Array.from({ length: Math.floor((x1 - x0) / 60) }).map((_, i) => <g key={i}><ellipse cx={x0 + 50 + i * 60 + (i % 3) * 8} cy={y0 + 60 + ((i * 97) % Math.max(60, y1 - y0 - 90))} rx={10} ry={6} fill={d} /><path d={`M${x0 + 40 + i * 63} ${y0 + 90 + ((i * 61) % Math.max(60, y1 - y0 - 120))} l14 5`} stroke={d} strokeWidth={5} strokeLinecap="round" /></g>)}
      {gian && <g stroke={L} fill="none" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => { const x = x0 + 80 + i * ((x1 - x0 - 160) / 4); return <g key={i}><path d={`M${x} ${y1 + 20} V${y0 - 90}`} strokeWidth={17} /><path d={`M${x} ${y1 + 20} V${y0 - 90}`} strokeWidth={9} stroke="#C9A860" /></g>; })}{[0.2, 0.62].map((t) => <g key={t}><path d={`M${x0 + 50} ${y0 + (y1 - y0) * t} H${x1 - 50}`} strokeWidth={19} /><path d={`M${x0 + 50} ${y0 + (y1 - y0) * t} H${x1 - 50}`} strokeWidth={11} stroke="#B8944E" /></g>)}</g>}
    </g>
  );
};
export const NhaTranh: React.FC<{ x: number; y: number; s?: number; den?: boolean; mo?: number; toi?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, den, mo = 0, toi, children }) => {
  const v = toi ? "#4E4450" : "#B08C5C", m = toi ? "#5A4E48" : "#C0A060", md = toi ? "#3A3238" : "#8E7038";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-200 0 V-230 H200 V0Z" fill={v} stroke={L} strokeWidth={6} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-178 + i * 44} -226 q8 110 0 222`} stroke={L} opacity={0.25} strokeWidth={4} fill="none" />)}
      <rect x={-66} y={-196} width={132} height={196} fill={den ? "#FFC25A" : "#1C141A"} stroke={L} strokeWidth={6} />{children}
      <path d={`M-66 -196 h${132 * (1 - mo)} v196 h${-132 * (1 - mo)}Z`} fill={toi ? "#5E4A3E" : "#8A6238"} stroke={L} strokeWidth={5} />{mo < 0.7 && [1, 2, 3].map((k) => <path key={k} d={`M${-66 + k * 33 * (1 - mo)} -192 V-4`} stroke={L} strokeWidth={3} opacity={0.6} />)}
      <path d="M-262 -206 Q-150 -350 -96 -402 L96 -402 Q150 -350 262 -206 Q130 -232 0 -226 Q-130 -232 -262 -206Z" fill={m} stroke={L} strokeWidth={6} />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${-230 + i * 33} ${-218 - (i % 2) * 8} L${-190 + i * 27} ${-268 - (i % 3) * 14} M${-150 + i * 21} -318 l8 -34`} stroke={md} strokeWidth={5} strokeLinecap="round" />)}<path d="M-100 -402 H100" stroke={md} strokeWidth={20} strokeLinecap="round" />
    </g>
  );
};
export const Tre: React.FC<{ x: number; y: number; h?: number; toi?: boolean; i?: number }> = ({ x, y, h = 700, toi, i = 0 }) => {
  const f = useCurrentFrame(), a = toi ? "#2A3E38" : "#7E9E46", b = toi ? "#1E302E" : "#567A34";
  return <g strokeLinecap="round">{[0, 1, 2, 3, 4].map((k) => { const tx = x + (k - 2) * 52 + Math.sin(f / 32 + k + i) * 10, ty = y - h * (0.82 + (k % 3) * 0.09), bx = x + (k - 2) * 16; return <g key={k}><path d={`M${bx} ${y} Q${bx} ${y - h * 0.6} ${tx} ${ty}`} stroke={L} strokeWidth={17} fill="none" /><path d={`M${bx} ${y} Q${bx} ${y - h * 0.6} ${tx} ${ty}`} stroke={a} strokeWidth={10} fill="none" />{[0.62, 0.78, 0.92, 1].map((p, j) => { const u = 1 - p, px = u * u * bx + 2 * u * p * bx + p * p * tx, py = u * u * y + 2 * u * p * (y - h * 0.6) + p * p * ty; return <g key={j} transform={`translate(${px} ${py}) rotate(${Math.sin(f / 26 + j + k) * 5})`}>{[20, 60, 120, 160].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 0 Q38 -15 88 0 Q38 13 0 0Z" fill={(r + j) % 40 ? b : a} stroke={L} strokeWidth={2.5} />)}</g>; })}</g>; })}</g>;
};
/** mặt nước có gợn */
export const Nuoc: React.FC<{ y: number; h?: number; c?: string[]; gon?: number; l?: string; id: string }> = ({ y, h = 1200, c = ["#6FB0B0", "#2E6E7C"], gon = 1, l = "#D8F0EC", id }) => {
  const f = useCurrentFrame();
  return <g><Nen c={c} y={y} h={h} id={id} />{gon > 0 && Array.from({ length: 26 }).map((_, i) => { const yy = y + 24 + (i * i * 1.7) % h, w = 50 + rnd(i) * 130; return <path key={i} d={`M${((rnd(i + 8) * 1300 + f * gon * (0.6 + rnd(i))) % 1300) - 120} ${yy} q${w / 4} -9 ${w / 2} 0 t${w / 2} 0`} stroke={l} strokeWidth={4} fill="none" opacity={0.5} strokeLinecap="round" />; })}</g>;
};
/** thuyền gỗ nhìn ngang, gốc = giữa mặt sàn thuyền, dài ~1000 */
export const Thuyen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-560 -70 Q-470 -6 -380 0 L380 0 Q470 -6 570 -96 Q540 96 380 140 L-360 140 Q-520 100 -560 -70Z" fill="#8A5A34" stroke={L} strokeWidth={7} /><path d="M-540 -34 Q-440 34 -380 38 L380 38 Q470 30 556 -56" stroke="#C08A50" strokeWidth={15} fill="none" /><path d="M-500 50 Q-420 88 -360 88 L370 88 Q450 80 510 34" stroke="#5E3A20" strokeWidth={6} fill="none" /></g>
);
