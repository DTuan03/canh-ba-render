import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "./Character";

/* "Vớt vong con tôi, trăm hai mươi triệu" (Xuân Trường, Nam Định, dựng; 15/12/2026). Mọi khóa có tiền tố votVong.
 * Sông đồng bằng: nước xanh đen, bờ tre, ống khói lò gạch; đêm chỉ có ĐUỐC (trăng rằm khuất sau mây), không dùng nền trăng lam của Thác Bờ, Cô Bơ.
 * Thuyền đàn lễ dựng bằng tọa độ ba chiều (Thuyen3D) nên quay được thật. File này: sông, bến, thuyền, dây, dép. Nhà cửa, ảnh cận: SceneryVotVongNha.tsx.
 * KHÔNG vẽ: người dưới nước, thi thể, bóng đứng trên sông. */

export const FONT = '"Be Vietnam Pro", sans-serif';
export const useHas = (variant?: string) => (k: string) => (variant ?? "").split(/\s+/).includes(k);
export const useUid = () => `vv${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
export const r01 = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
export const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-vot-vong.py) ---------- */
const LAM: CharacterLook = { hair: "short", hairColor: "#1A1418", skin: "#E2BC98", build: "thin", beard: "#1E1A1E", glasses: true, headwear: "khanDong", hatColor: "#C8871A", shirt: "#E2A526", robe: "#E2A526", pants: "#E2A526", trim: "#A8281E", belt: "#A8281E", prop: "none" };
const BAO: CharacterLook = { hair: "messy", hairColor: "#17131A", skin: "#C08A62", shirt: "#A8452E", pants: "#26242C" };
const DIU: CharacterLook = { hair: "bun", hairColor: "#ECE8E0", skin: "#D2A27C", shirt: "#D9C6A2", pants: "#3A3030", wrinkles: true };
export const VV: Record<string, CharacterLook> = {
  lam: LAM, lamChuong: { ...LAM, prop: "vvChuong" }, lamRoi: { ...LAM, headwear: undefined, hair: "messy", tham: true },
  lamSau: { ...LAM, robe: undefined, trim: undefined, belt: undefined, headwear: undefined, hair: "messy", shirt: "#6A6E72", pants: "#3A3A40", tham: true },
  bao: BAO, baoVong: { ...BAO, headwear: "khanTang" }, baoChan: { ...BAO, shirt: "#D8B04A", feet: "bare" }, baoLon: { ...BAO, shirt: "#4E7A5A" },
  diu: DIU, diuDen: { ...DIU, hairColor: "#221C20", wrinkles: false }, diuXam: { ...DIU, hairColor: "#8A847E" }, diuNon: { ...DIU, hairColor: "#5A5450", headwear: "nonLa" }, diuAo: { ...DIU, shirt: "#8A7A66" },
  tu: { hair: "short", hairColor: "#17131A", skin: "#D6A47C", build: "thin", shirt: "#2F66B0", pants: "#26304A", vv: "dongPhuc" },
  tre1: { hair: "short", hairColor: "#1F1A24", shirt: "#E8B23A", pants: "#2E5A8A", child: true }, tre2: { hair: "haiBim", hairColor: "#1F1A24", shirt: "#E86A7A", pants: "#3A4A6A", child: true },
  tre3: { hair: "short", hairColor: "#2A2020", shirt: "#5AA0C8", pants: "#3A3A4A", child: true, skin: "#CE9A70" }, khach: { hair: "bun", hairColor: "#1F1A24", shirt: "#A85A6A", pants: "#2F2A33", headwear: "nonLa" }, laiDo: { hair: "short", hairColor: "#4A444A", shirt: "#4E6A5A", pants: "#3B3540", headwear: "nonLa" },
};
/** người trong nền: (x, y) = chân, size = chiều cao như trường size của cảnh */
export const Nguoi: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; talk?: boolean; mo?: number; loc?: string }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, talk, mo = 1, loc }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" opacity={mo} style={loc ? { filter: loc } : undefined}>
    <Character look={VV[who]} expression={e} pose={p} flip={flip} back={back} seed={seed} talk={talk} />
  </svg>
);

/* ---------- Trời, sông ---------- */
export type Gio = "dem" | "trua" | "chieu" | "may" | "rang" | "mua";
export const gioOf = (has: (k: string) => boolean): Gio => (["trua", "chieu", "may", "rang", "mua"] as Gio[]).find((k) => has(k)) ?? "dem";
const MAU: Record<Gio, { sky: string[]; bo: string[]; nuoc: string[]; vet: string; da: string[] }> = {
  dem: { sky: ["#070B10", "#15201F", "#3B3122"], bo: ["#1A2320", "#0E1614"], nuoc: ["#2A2C22", "#10201E", "#070F10"], vet: "#FF9A3C", da: ["#6A5242", "#4A382E", "#2C211C"] },
  trua: { sky: ["#4FA6DC", "#A9DCEC", "#F4F3D8"], bo: ["#7FB066", "#4E8A48"], nuoc: ["#BFE4D8", "#6DB8A6", "#3A8A82"], vet: "#FFFFFF", da: ["#D9C6A6", "#BFA884", "#9C8464"] },
  chieu: { sky: ["#4A3A66", "#B4607A", "#F2A86A"], bo: ["#5A4A58", "#3A3040"], nuoc: ["#E09A72", "#8A5A6C", "#3E3350"], vet: "#FFD9A0", da: ["#A8846E", "#80624E", "#5A4438"] },
  may: { sky: ["#8E9A9E", "#BCC4C0", "#DAD8CC"], bo: ["#7E8E7E", "#57695A"], nuoc: ["#B4BDB4", "#7F9088", "#55665F"], vet: "#F2F2EA", da: ["#B4A894", "#948874", "#736856"] },
  rang: { sky: ["#5E7486", "#E0A88E", "#FBE2B8"], bo: ["#7C7A78", "#555658"], nuoc: ["#F0CFAE", "#A99C92", "#5E6E74"], vet: "#FFF4DC", da: ["#C0A68C", "#9A8270", "#736052"] },
  mua: { sky: ["#3E4A50", "#66757A", "#8C9896"], bo: ["#51605A", "#3A4844"], nuoc: ["#7E8E8C", "#566764", "#364442"], vet: "#CFDAD8", da: ["#8A8074", "#6A6258", "#4C463E"] },
};

/** quầng lửa mềm, id riêng từng chỗ */
export const Quang: React.FC<{ x: number; y: number; r: number; k?: number; c?: string }> = ({ x, y, r, k = 1, c = "#FFA040" }) => {
  const f = useCurrentFrame();
  const id = useUid();
  const fl = 1 + Math.sin(f / 3.1 + x) * 0.04 + Math.sin(f / 7.3 + y) * 0.03;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs><radialGradient id={id}><stop offset="0%" stopColor="#FFD890" stopOpacity={0.6 * k} /><stop offset="24%" stopColor={c} stopOpacity={0.3 * k} /><stop offset="60%" stopColor={c} stopOpacity={0.09 * k} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs>
      <circle cx={x} cy={y} r={r * fl} fill={`url(#${id})`} />
    </g>
  );
};

/** ngọn đuốc tre: (x, y) = chân cán */
export const Duoc: React.FC<{ x: number; y: number; s?: number; i?: number; quang?: boolean; dung?: boolean }> = ({ x, y, s = 1, i = 0, quang = true, dung }) => {
  const f = useCurrentFrame() + i * 13;
  const k = dung ? 0.2 : 1;
  const a = Math.sin(f / 2.6) * 9 * k, b = Math.sin(f / 3.7 + 1) * 12 * k;
  return (
    <g>
      {quang && <Quang x={x} y={y - 250 * s} r={300 * s} k={0.95} />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-8 0 L-11 -200 H11 L8 0Z" fill="#8A6A3A" stroke={LINE} strokeWidth={4} /><path d="M-9 -60 H9 M-10 -130 H10" stroke="#5E4522" strokeWidth={4} />
        <path d="M-19 -192 H19 L23 -226 H-23Z" fill="#5A3A22" stroke={LINE} strokeWidth={4} />
        <path d={`M-25 -222 Q-38 -262 ${-12 + a} -296 Q${-6 + a} -276 ${2 + b * 0.6} -330 Q${26 + b} -290 25 -262 Q34 -242 25 -222Z`} fill="#F0702A" />
        <path d={`M-16 -222 Q-22 -250 ${-4 + a * 0.6} -270 Q${4 + b * 0.5} -292 ${8 + b * 0.4} -300 Q20 -262 16 -222Z`} fill="#FFB43A" />
        <path d={`M-8 -222 Q-10 -240 ${b * 0.2} -258 Q10 -240 8 -222Z`} fill="#FFF0B0" />
        {!dung && [0, 1, 2].map((j) => { const t = ((f * 1.6 + j * 31) % 90) / 90; return <circle key={j} cx={Math.sin(t * 7 + j * 2) * 20} cy={-300 - t * 190} r={3.4 * (1 - t)} fill="#FFC060" opacity={1 - t} />; })}
      </g>
    </g>
  );
};

const BuiTre: React.FC<{ x: number; y: number; h: number; c: string; i?: number }> = ({ x, y, h, c, i = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g stroke={c} fill="none" strokeLinecap="round">
      {Array.from({ length: 9 }).map((_, k) => {
        const d = (k - 4) * h * 0.1, g = Math.sin(f / 26 + i + k) * h * 0.012;
        return <g key={k}><path d={`M${x + d * 0.4} ${y} Q${x + d} ${y - h * 0.6} ${x + d * 2.1 + g} ${y - h * (0.86 + r01(k, i + 3) * 0.2)}`} strokeWidth={h * 0.022} />
          {[0.5, 0.68, 0.86].map((t, m) => <ellipse key={m} cx={x + d * (0.5 + t * 1.5) + g} cy={y - h * t * (0.9 + r01(k, i) * 0.12)} rx={h * 0.1} ry={h * 0.035} fill={c} stroke="none" transform={`rotate(${(k - 4) * 9} ${x + d * (0.5 + t * 1.5)} ${y - h * t * 0.95})`} />)}</g>;
      })}
    </g>
  );
};

/** trời + bờ xa + mặt sông từ yH xuống yD */
export const SongCanh: React.FC<{ gio: Gio; yH: number; yD: number; duocXa?: boolean; dx?: number }> = ({ gio, yH, yD, duocXa, dx = 0 }) => {
  const f = useCurrentFrame();
  const id = useUid();
  const m = MAU[gio];
  const dem = gio === "dem";
  return (
    <g>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">{m.sky.map((c, i) => <stop key={i} offset={`${[0, 62, 100][i]}%`} stopColor={c} />)}</linearGradient>
        <linearGradient id={`${id}n`} x1="0" y1="0" x2="0" y2="1">{m.nuoc.map((c, i) => <stop key={i} offset={`${[0, 35, 100][i]}%`} stopColor={c} />)}</linearGradient>
      </defs>
      <rect width={W} height={yH + 4} fill={`url(#${id}s)`} />
      {dem && <g><Quang x={300} y={yH * 0.36} r={230} k={0.42} c="#D8CFA0" /></g>}
      {gio === "chieu" && <g><Quang x={300} y={yH - 70} r={380} k={1.1} c="#FFB060" /><circle cx={300} cy={yH - 60} r={58} fill="#FFE2A0" /></g>}
      {gio === "rang" && <Quang x={760} y={yH - 30} r={460} k={1.2} c="#FFC890" />}
      {gio === "trua" && <g><circle cx={850} cy={yH * 0.2} r={64} fill="#FFF8D0" /><Quang x={850} y={yH * 0.2} r={260} k={0.9} c="#FFF0A0" /></g>}
      {/* mây dày, rìa sáng */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = ((i * 337 + f * (0.25 + i * 0.07)) % (W + 560)) - 420, y = yH * (0.1 + i * 0.155), w = 320 + r01(i, 9) * 260;
        return <path key={i} d={`M${x} ${y} q${w * 0.14} -62 ${w * 0.36} -30 q${w * 0.16} -50 ${w * 0.36} 2 q${w * 0.22} -8 ${w * 0.28} 34 q${-w * 0.5} 26 ${-w} 6 q-20 -2 0 -12Z`} fill={dem ? "#26302E" : gio === "mua" ? "#4C585C" : gio === "chieu" ? "#7A5070" : gio === "may" ? "#A4AEAE" : "#FFFFFF"} opacity={dem ? 0.75 : gio === "trua" ? 0.85 : 0.5} />;
      })}
      {/* bờ bên kia: đê, tre, lò gạch */}
      <g transform={`translate(${dx} 0)`}>
        <path d={`M${-W} ${yH + 4} V${yH - 40} Q${-W / 2} ${yH - 66} 0 ${yH - 46} T${W} ${yH - 44} T${W * 2} ${yH - 50} V${yH + 4}Z`} fill={m.bo[0]} />
        {[-900, -620, -300, 90, 250, 560, 930, 1250, 1600, 1900].map((x, i) => <BuiTre key={x} x={x} y={yH - 30} h={130 + r01(i, 2) * 90} c={m.bo[1]} i={i} />)}
        <g fill={m.bo[1]}><path d={`M706 ${yH - 30} L716 ${yH - 250} H748 L758 ${yH - 30}Z`} /><rect x={710} y={yH - 258} width={44} height={14} /><path d={`M640 ${yH - 30} V${yH - 84} L700 ${yH - 118} L820 ${yH - 112} V${yH - 30}Z`} /></g>
        {[0, 1, 2].map((i) => { const t = ((f * 0.5 + i * 60) % 180) / 180; return <ellipse key={i} cx={732 + t * 90} cy={yH - 270 - t * 110} rx={14 + t * 46} ry={10 + t * 22} fill={dem ? "#3A403A" : "#FFFFFF"} opacity={(1 - t) * 0.34} />; })}
        {duocXa && Array.from({ length: 26 }).map((_, i) => { const x = -W + 60 + i * 120 + r01(i, 5) * 50; return <g key={i}><circle cx={x} cy={yH - 34} r={22} fill="#FF9A3C" opacity={0.2} /><circle cx={x} cy={yH - 36 + Math.sin(f / 3 + i) * 1.4} r={6} fill="#FFD070" /><rect x={x - 5 - 14} y={yH - 26} width={9} height={22} rx={4} fill="#0A100E" /></g>; })}
      </g>
      <rect y={yH} width={W} height={yD - yH} fill={`url(#${id}n)`} />
      <rect y={yH} width={W} height={34} fill={m.bo[1]} opacity={0.35} />
      {/* gợn nước ngang, sông chảy */}
      {Array.from({ length: 40 }).map((_, i) => {
        const t = r01(i, 21), y = yH + 16 + t * t * (yD - yH - 24), w = (20 + t * 110) * (0.6 + r01(i, 22) * 0.7), x = ((r01(i, 23) * (W + 300) + f * (0.5 + t * 1.6)) % (W + 300)) - 150;
        return <path key={i} d={`M${x} ${y} q${w / 2} ${-3 - t * 5} ${w} 0`} stroke={dem ? (i % 3 ? "#3E4A40" : m.vet) : m.vet} strokeWidth={2 + t * 4} fill="none" strokeLinecap="round" opacity={dem ? 0.5 : 0.55} />;
      })}
      {gio === "mua" && <MuaRoi />}
    </g>
  );
};
export const MuaRoi: React.FC<{ n?: number }> = ({ n = 70 }) => { const f = useCurrentFrame(); return <g opacity={0.4}>{Array.from({ length: n }).map((_, i) => { const x = (i * 157 + f * 8) % (W + 200) - 100, y = (i * 263 + f * 46) % (H + 200) - 100; return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + 64} stroke="#DCE6E8" strokeWidth={3} />; })}</g>; };
/** vệt đuốc lung linh trên nước */
export const VetLua: React.FC<{ x: number; y0: number; y1: number; k?: number; w?: number }> = ({ x, y0, y1, k = 1, w = 1 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: 12 }).map((_, i) => { const t = i / 11, y = y0 + t * (y1 - y0), ww = (16 + t * 46) * w * (0.7 + 0.3 * Math.sin(f / 5 + i * 1.9)); return <rect key={i} x={x - ww + Math.sin(f / 8 + i * 1.3) * (4 + t * 12)} y={y} width={ww * 2} height={4 + t * 7} rx={4} fill={i % 2 ? "#FFB04A" : "#F0702A"} opacity={(0.62 - t * 0.34) * k} />; })}</g>;
};

/* ---------- Thuyền đàn lễ: dựng ba chiều, quay theo góc th ---------- */
const NGU = ["#C8281E", "#F0C030", "#2E8A4E", "#F2F0E8", "#2F66B0"];
type P3 = [number, number, number];
export const Thuyen3D: React.FC<{ cx: number; cy: number; s?: number; th: number; kieu?: "le" | "do"; nguoi?: { who: string; e?: Expression; p?: Pose; talk?: boolean } | null; khach?: boolean; gio?: Gio; chui?: number; id?: string }> = ({ cx, cy, s = 1, th, kieu = "le", nguoi = { who: "lam" }, khach, gio = "dem", chui = 0 }) => {
  const f = useCurrentFrame();
  const L = 300, B = 92, c = Math.cos(th), sn = Math.sin(th);
  const lac = Math.sin(f / 22) * 3;
  const Z = (p: P3) => p[0] * sn + p[2] * c;
  const pr = (p: P3): [number, number] => [cx + (p[0] * c - p[2] * sn) * s, cy + Z(p) * 0.36 * s - (p[1] + lac - (p[0] / L) * chui * 46) * s];
  const ds = (ps: P3[]) => "M" + ps.map((p) => pr(p).map((v) => v.toFixed(1)).join(" ")).join(" L") + "Z";
  const dem = gio === "dem";
  const n = 44;
  const vanh = (kx: number, kz: number, h: (x: number) => number): P3[] => Array.from({ length: n }).map((_, i) => { const a = (i / n) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); const x = L * ca * kx; return [x, h(x), B * Math.sign(sa) * Math.pow(Math.abs(sa), 0.8) * (1 - 0.22 * ca * ca) * kz]; });
  const tren = vanh(1, 1, (x) => 62 + 46 * Math.pow(Math.abs(x) / L, 2.4)), giua = vanh(0.93, 0.9, (x) => 36 + 34 * Math.pow(Math.abs(x) / L, 2.4)), duoi = vanh(0.8, 0.66, () => -6), san = vanh(0.86, 0.8, () => 34);
  const manh = tren.map((p, i) => { const j = (i + 1) % n; const nx = tren[j][2] - p[2], nz = -(tren[j][0] - p[0]); return { i, j, gan: nx * sn + nz * c > 0, z: Z([(p[0] + tren[j][0]) / 2, 0, (p[2] + tren[j][2]) / 2]) }; }).sort((a, b) => a.z - b.z);
  const go = dem ? ["#7A4A2A", "#5A341E", "#3A2216"] : ["#A8703E", "#86542E", "#5E3A20"];
  const vien = (xs: typeof manh) => xs.map((m) => { const a = pr(tren[m.i]), b = pr(tren[m.j]); return `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`; }).join(" ");
  const xa = manh.filter((m) => !m.gan), gan = manh.filter((m) => m.gan);
  const hop = (x0: number, x1: number, z0: number, z1: number, h0: number, h1: number, mau: [string, string], nap: string, key: string) => {
    const mat: [P3[], P3, string][] = [[[[x0, h0, z1], [x1, h0, z1], [x1, h1, z1], [x0, h1, z1]], [0, 0, 1], mau[0]], [[[x0, h0, z0], [x1, h0, z0], [x1, h1, z0], [x0, h1, z0]], [0, 0, -1], mau[0]], [[[x1, h0, z0], [x1, h0, z1], [x1, h1, z1], [x1, h1, z0]], [1, 0, 0], mau[1]], [[[x0, h0, z0], [x0, h0, z1], [x0, h1, z1], [x0, h1, z0]], [-1, 0, 0], mau[1]]];
    return <g key={key}>{mat.filter((m) => Z(m[1]) > 0.02).map((m, i) => { const a = pr(m[0][3]), b = pr(m[0][2]), d = pr(m[0][1]), e = pr(m[0][0]); return <g key={i}><path d={ds(m[0])} fill={m[2]} stroke={LINE} strokeWidth={3.5 * s} strokeLinejoin="round" /><path d={`M${a[0] + (e[0] - a[0]) * 0.3} ${a[1] + (e[1] - a[1]) * 0.3} L${b[0] + (d[0] - b[0]) * 0.3} ${b[1] + (d[1] - b[1]) * 0.3}`} stroke="#F0C850" strokeWidth={5 * s} /></g>; })}<path d={ds([[x0, h1, z0], [x1, h1, z0], [x1, h1, z1], [x0, h1, z1]])} fill={nap} stroke={LINE} strokeWidth={3.5 * s} strokeLinejoin="round" /></g>;
  };
  const doc = (p: P3, el: React.ReactNode, key: string) => { const [x, y] = pr(p); return <g key={key} transform={`translate(${x} ${y}) scale(${s})`}>{el}</g>; };
  const co = (i: number) => { const g = Math.sin(f / 7 + i) * 8, g2 = Math.sin(f / 7 + i + 1.4) * 10; return <g><path d="M0 0 V-190" stroke={LINE} strokeWidth={8} /><path d="M0 0 V-190" stroke="#C8A050" strokeWidth={4.5} />{[0, 1, 2, 3].map((k) => { const q = 1 - k * 0.22; return <path key={k} d={`M2 ${-186 + k * 9} Q${40 * q} ${-190 + g + k * 9} ${78 * q} ${-176 + g2 + k * 8} L${72 * q} ${-120 + g2 - k * 6} Q${38 * q} ${-112 + g - k * 8} 2 ${-112 - k * 9}Z`} fill={NGU[(i + k) % 5]} stroke={LINE} strokeWidth={k ? 1.6 : 3} strokeLinejoin="round" />; })}</g>; };
  const vat: { z: number; el: React.ReactNode }[] = [];
  if (kieu === "le") {
    vat.push({ z: Z([-70, 0, 0]), el: <g key="ban">{hop(-140, 0, -52, 52, 34, 104, ["#C8281E", "#96201A"], "#E0483A", "b1")}{hop(-128, -52, -40, 40, 104, 142, ["#E8B030", "#B8821E"], "#F6D468", "b2")}
      {doc([-28, 104, 22], <g><circle cx={-14} cy={-10} r={11} fill="#F0902A" stroke={LINE} strokeWidth={2.5} /><circle cx={8} cy={-10} r={11} fill="#D8382A" stroke={LINE} strokeWidth={2.5} /><circle cx={-3} cy={-26} r={11} fill="#F0C030" stroke={LINE} strokeWidth={2.5} /></g>, "q")}
      {doc([-28, 104, -24], <g><path d="M-10 0 V-34 H10 V0Z" fill="#F4F1EA" stroke={LINE} strokeWidth={2.5} /><path d={`M0 -36 q-7 -12 0 -24 q7 12 0 24Z`} fill="#FFC040" /></g>, "n")}
      {doc([-90, 142, 0], <g><path d="M-24 0 Q-28 -28 -18 -30 H18 Q28 -28 24 0Z" fill="#2F66B0" stroke={LINE} strokeWidth={3} />{[-9, 0, 9].map((x) => <g key={x}><path d={`M${x} -28 L${x * 1.5} -84`} stroke="#A8281E" strokeWidth={4} /><circle cx={x * 1.5} cy={-86} r={4} fill="#FFC060" /></g>)}{[0, 1, 2].map((i) => { const t = ((f + i * 40) % 120) / 120; return <circle key={i} cx={Math.sin(t * 6 + i) * 14} cy={-96 - t * 130} r={8 + t * 22} fill="#D8D4C8" opacity={(1 - t) * 0.22} />; })}</g>, "h")}</g> });
    vat.push({ z: Z([-258, 0, 0]), el: doc([-258, 62, 0], co(0), "c0") }, { z: Z([236, 0, 0]), el: doc([236, 60, 0], co(2), "c1") }, { z: Z([60, 0, -62]), el: doc([60, 52, -62], co(1), "c2") });
  } else vat.push({ z: Z([-60, 0, 0]), el: hop(-110, -20, -50, 50, 34, 62, ["#8A6A44", "#6A4E30"], "#B08A5A", "gh") });
  if (nguoi) vat.push({ z: Z([112, 0, 8]), el: <Nguoi key="ng" {...nguoi} x={pr([112, 34, 8])[0]} y={pr([112, 34, 8])[1] + 8 * s} size={290 * s} flip={c < 0} /> });
  if (khach) vat.push({ z: Z([-64, 0, 4]), el: <Nguoi key="kh" who="khach" p="sit" e="surprised" x={pr([-64, 62, 4])[0]} y={pr([-64, 62, 4])[1] + 28 * s} size={250 * s} flip={c > 0} /> }, { z: Z([-206, 0, 0]), el: <Nguoi key="ld" who="laiDo" e="surprised" x={pr([-206, 40, 0])[0]} y={pr([-206, 40, 0])[1] + 6 * s} size={270 * s} flip={c < 0} /> });
  vat.sort((a, b) => a.z - b.z);
  return (
    <g>
      <ellipse cx={cx} cy={cy + 12 * s} rx={(L * Math.abs(c) + B * Math.abs(sn)) * 0.98 * s} ry={(L * Math.abs(sn) + B * Math.abs(c)) * 0.36 * s + 16 * s} fill="#000" opacity={dem ? 0.5 : 0.22} />
      {xa.map((m) => <path key={m.i} d={ds([tren[m.i], tren[m.j], san[m.j], san[m.i]])} fill={go[2]} stroke={go[2]} strokeWidth={2} />)}
      <path d={ds(san)} fill={go[1]} stroke={LINE} strokeWidth={3} />
      {[-0.5, 0, 0.5].map((k) => { const a = pr([-L * 0.74, 34, B * k * 0.9]), b = pr([L * 0.74, 34, B * k * 0.9]); return <path key={k} d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke={LINE} strokeWidth={2} opacity={0.5} />; })}
      <path d={vien(xa)} stroke={LINE} strokeWidth={11 * s} strokeLinecap="round" /><path d={vien(xa)} stroke={go[0]} strokeWidth={6 * s} strokeLinecap="round" />
      {vat.map((v) => v.el)}
      {gan.map((m) => <path key={m.i} d={ds([tren[m.i], tren[m.j], giua[m.j], giua[m.i]])} fill={go[0]} stroke={go[0]} strokeWidth={2} />)}
      {gan.map((m) => <path key={m.i} d={ds([giua[m.i], giua[m.j], duoi[m.j], duoi[m.i]])} fill={go[1]} stroke={go[1]} strokeWidth={2} />)}
      <path d={gan.map((m) => { const a = pr(giua[m.i]), b = pr(giua[m.j]); return `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`; }).join(" ")} stroke={LINE} strokeWidth={3.5 * s} opacity={0.7} />
      <path d={gan.map((m) => { const a = pr(duoi[m.i]), b = pr(duoi[m.j]); return `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`; }).join(" ")} stroke={LINE} strokeWidth={5 * s} strokeLinecap="round" />
      <path d={vien(gan)} stroke={LINE} strokeWidth={15 * s} strokeLinecap="round" /><path d={vien(gan)} stroke={dem ? "#B87A44" : "#D8A060"} strokeWidth={8 * s} strokeLinecap="round" />
    </g>
  );
};
/** chỗ buộc dây ở mũi thuyền (khung màn hình) cho thuyền đứng yên góc th */
export const muiThuyen = (cx: number, cy: number, s: number, th: number, chui = 0): [number, number] => [cx + 292 * Math.cos(th) * s, cy + 292 * Math.sin(th) * 0.36 * s - (106 - chui * 46) * s];

/** dây thừng trắng: xoắn, có viền */
export const DayTrang: React.FC<{ d: string; w?: number; sang?: number }> = ({ d, w = 10, sang = 0.25 }) => (
  <g fill="none" strokeLinecap="round"><path d={d} stroke="#FFF4D8" strokeWidth={w * 3.4} opacity={sang} /><path d={d} stroke={LINE} strokeWidth={w + 5} /><path d={d} stroke="#F8F4E8" strokeWidth={w} /><path d={d} stroke="#B8AE98" strokeWidth={w * 0.8} strokeDasharray={`${w * 0.35} ${w * 1.1}`} strokeLinecap="butt" /></g>
);

/* ---------- Dân làng đứng xem ---------- */
const MAU_AO = ["#5E6A48", "#8A4A52", "#4A5478", "#7A6238", "#3E6A64", "#6A4668", "#8A6A4E", "#46525A"];
export const Dan: React.FC<{ x: number; y: number; s: number; i: number; dem?: boolean; cui?: boolean; may?: boolean; lung?: boolean }> = ({ x, y, s, i, dem, cui, may, lung }) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 13 + i * 1.7) * 2.4, kieu = i % 5, da = ["#D8AC88", "#C69470", "#E0B894"][i % 3], ao = MAU_AO[(i * 3) % 8];
  const toc = kieu === 2 ? "#C8C4BC" : "#1E1A20";
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`} style={dem ? { filter: "brightness(0.66) sepia(0.3) saturate(1.25)" } : undefined}>
      <path d="M-46 0 Q-50 -120 -34 -134 Q0 -148 34 -134 Q50 -120 46 0Z" fill={ao} stroke={LINE} strokeWidth={4} />
      {!lung && <path d="M-12 -138 L0 -118 L12 -138" stroke={LINE} strokeWidth={3} fill="none" />}
      <g transform={`translate(0 ${cui ? 12 : 0}) rotate(${cui ? 7 : Math.sin(f / 31 + i) * 2})`}>
        <circle cy={-176} r={42} fill={lung ? toc : da} stroke={LINE} strokeWidth={4} />
        {!lung && (kieu === 1 || kieu === 4 ? <path d="M-42 -172 Q-46 -222 0 -222 Q46 -222 42 -172 Q28 -202 0 -200 Q-28 -202 -42 -172Z" fill={toc} stroke={LINE} strokeWidth={3} /> : <path d="M-42 -176 Q-44 -220 0 -220 Q44 -220 42 -176 Q34 -200 18 -200 Q0 -190 -18 -200 Q-34 -200 -42 -176Z" fill={toc} stroke={LINE} strokeWidth={3} />)}
        {(kieu === 1) && <path d="M-72 -194 Q0 -262 72 -194 Q0 -212 -72 -194Z" fill="#E0C080" stroke={LINE} strokeWidth={4} />}
        {kieu === 4 && <circle cy={-226} r={13} fill={toc} stroke={LINE} strokeWidth={3} />}
        {!lung && (cui ? <path d="M-20 -168 q6 5 12 0 M8 -168 q6 5 12 0 M-7 -150 Q0 -155 7 -150" stroke={LINE} strokeWidth={3.4} fill="none" strokeLinecap="round" /> : <g><circle cx={-14} cy={-172} r={4} fill={LINE} /><circle cx={14} cy={-172} r={4} fill={LINE} />{i % 2 ? <ellipse cy={-152} rx={5} ry={6} fill="#6A2A34" /> : <path d="M-6 -152 H6" stroke={LINE} strokeWidth={3.4} strokeLinecap="round" />}</g>)}
      </g>
      {may && <g><path d="M30 -110 L52 -150" stroke={LINE} strokeWidth={24} strokeLinecap="round" /><path d="M30 -110 L52 -150" stroke={ao} strokeWidth={17} strokeLinecap="round" /><rect x={36} y={-206} width={32} height={54} rx={5} fill="#16181E" stroke={LINE} strokeWidth={3} /><circle cx={52} cy={-196} r={4} fill="#BFE4FF" /></g>}
    </g>
  );
};

/* ---------- Nền bến đá ---------- */
const SanDa: React.FC<{ y: number; gio: Gio }> = ({ y, gio }) => {
  const id = useUid();
  const c = MAU[gio].da;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c[0]} /><stop offset="100%" stopColor={c[1]} /></linearGradient></defs>
      <rect y={y} width={W} height={H - y} fill={`url(#${id})`} />
      {[0, 1, 2, 3, 4, 5].map((r) => { const y0 = y + (H - y) * Math.pow(r / 6, 1.5), y1 = y + (H - y) * Math.pow((r + 1) / 6, 1.5), nn = 6; return <g key={r}><path d={`M0 ${y0} H${W}`} stroke={c[2]} strokeWidth={3 + r} />{Array.from({ length: nn + 1 }).map((_, k) => { const t = (k + (r % 2) * 0.5) / nn - 0.5; return <path key={k} d={`M${W / 2 + t * W * (1 + r * 0.16)} ${y0} L${W / 2 + t * W * (1.16 + r * 0.16)} ${y1}`} stroke={c[2]} strokeWidth={3 + r * 0.6} />; })}</g>; })}
      {Array.from({ length: 16 }).map((_, i) => <ellipse key={i} cx={r01(i, 31) * W} cy={y + 40 + r01(i, 32) * (H - y - 60)} rx={20 + r01(i, 33) * 60} ry={5 + r01(i, 34) * 10} fill={i % 2 ? c[2] : "#FFFFFF"} opacity={i % 2 ? 0.28 : 0.06} />)}
    </g>
  );
};

/** BẾN nhìn RA SÔNG */
const Ben: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gio = gioOf(has);
  const le = has("le"), yH = 560, yB = 1130;
  const chui = has("cang") ? interpolate(f, [0, 30], [0, 1], clamp) : 0;
  const tx = has("vao") ? interpolate(f, [0, 70], [760, 640], clamp) : 640, ty = 950, ts = 1.08, th = -0.3;
  const m = muiThuyen(tx, ty, ts, th, chui);
  const coThuyen = le || has("thuyen");
  return (
    <g>
      <SongCanh gio={gio} yH={yH} yD={yB + 10} duocXa={le} />
      {le && <g><VetLua x={150} y0={760} y1={yB} k={0.8} /><VetLua x={950} y0={760} y1={yB} k={0.8} /></g>}
      {coThuyen && <Thuyen3D cx={tx} cy={ty} s={ts} th={th} gio={gio} chui={chui} nguoi={has("khongThay") ? null : { who: has("vao") ? "lamRoi" : has("chuong") ? "lamChuong" : "lam", p: has("chuong") ? "wave" : "idle", e: has("so") ? "surprised" : has("vao") ? "sad" : "determined", talk: has("chuong") }} />}
      {le && <g><DayTrang d={`M${m[0]} ${m[1]} Q${m[0] + 34 - chui * 30} ${m[1] + 60} ${m[0] + 18} ${ty + 70}`} w={7} /><ellipse cx={m[0] + 18} cy={ty + 72} rx={34 + Math.sin(f / 5) * 5} ry={8} fill="none" stroke="#F8E8C0" strokeWidth={3} opacity={0.7} /></g>}
      {/* bậc đá xuống nước */}
      {[0, 1, 2].map((i) => <g key={i}><rect x={-20} y={yB - 46 + i * 20} width={W + 40} height={24} fill={MAU[gio].da[i === 0 ? 2 : 1]} stroke={LINE} strokeWidth={3} opacity={i === 0 ? 0.85 : 1} /></g>)}
      <SanDa y={yB + 14} gio={gio} />
      {/* cọc neo, cỏ, dây neo */}
      {!le && <g><path d="M120 1180 V1040 Q120 1020 142 1020 Q164 1020 164 1040 V1180Z" fill="#8A6A4A" stroke={LINE} strokeWidth={5} /><path d="M116 1080 Q142 1096 168 1080 M116 1096 Q142 1112 168 1096" stroke="#E8DFC8" strokeWidth={8} fill="none" /></g>}
      {has("xe") && <XeMay x={860} y={1420} />}
      {has("bien") && <BienGo x={300} y={1420} s={1.15} />}
      {le && <g>
        {[[40, 1290, 1.0, 1], [158, 1262, 0.86, 2], [-10, 1450, 1.25, 6], [100, 1470, 1.16, 8], [1040, 1290, 1.0, 3], [926, 1262, 0.86, 4], [1092, 1450, 1.25, 5], [986, 1474, 1.16, 9]].map(([x, y, s, i]) => <Dan key={i} x={x} y={y} s={s} i={i} dem cui={has("im")} may={!has("im") && (i === 4 || i === 8)} />)}
        <Duoc x={222} y={1300} s={0.95} i={1} dung={has("im")} /><Duoc x={862} y={1300} s={0.95} i={4} dung={has("im")} />
        <Quang x={540} y={1500} r={620} k={0.5} />
      </g>}
      {has("bia") && <g><Nguoi who="baoVong" x={300} y={1480} size={820} p="kneel" e="cry" seed={1} /><Nguoi who="diu" x={790} y={1610} size={820} e="surprised" p="hold" flip seed={2} /></g>}
      {gio === "rang" && Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={((i * 290 + f * 0.6) % (W + 500)) - 200} cy={yH + 60 + i * 66} rx={260} ry={22} fill="#FFFFFF" opacity={0.22} />)}
      {has("vang") && <g><path d="M390 1300 q150 -26 300 0" stroke={MAU[gio].da[2]} strokeWidth={6} fill="none" opacity={0.5} /></g>}
    </g>
  );
};
const XeMay: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke={LINE} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={190} ry={14} fill="#000" opacity={0.2} stroke="none" />
    {[-118, 118].map((k) => <g key={k}><circle cx={k} cy={-50} r={52} fill="#2A2830" /><circle cx={k} cy={-50} r={28} fill="#C8CCD0" /></g>)}
    <path d="M-150 -116 Q-60 -150 -10 -112 H40 L70 -60 H-60 Q-70 -110 -150 -100Z" fill="#8A2A2A" /><path d="M-90 -142 Q-20 -160 30 -134 L22 -112 H-84Z" fill="#26242C" />
    <path d="M40 -112 L84 -190 L108 -190 L96 -130 L70 -60Z" fill="#A83434" /><path d="M70 -206 H124" strokeWidth={9} /><circle cx={112} cy={-166} r={17} fill="#FFF4C8" /><path d="M-60 -60 H74" strokeWidth={11} />
  </g>
);
export const BienGo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-13} y={-240} width={26} height={250} fill="#8A623A" stroke={LINE} strokeWidth={5} />
    <path d="M-176 -430 L172 -438 L178 -226 L-170 -220Z" fill="#E6C48A" stroke={LINE} strokeWidth={6} strokeLinejoin="round" /><path d="M-170 -366 L172 -374 M-168 -292 L175 -298" stroke="#B08A54" strokeWidth={4} />
    <g fontFamily={FONT} fontWeight={900} fill="#B0241C" textAnchor="middle"><text x={2} y={-372} fontSize={44}>CHỖ NÀY</text><text x={2} y={-312} fontSize={44}>NƯỚC XOÁY.</text><text x={2} y={-248} fontSize={44}>ĐỪNG TẮM.</text></g>
    {[-150, 150].map((k) => <circle key={k} cx={k} cy={-408} r={6} fill="#5A4A3A" />)}
  </g>
);

/** BẾN nhìn NGƯỢC LÊN BỜ: bậc đá, đám đông, đê */
const BenNguoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gio = gioOf(has);
  const dem = gio === "dem", id = useUid(), m = MAU[gio];
  const am = has("am"), im = has("im") || am, den = has("den");
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{m.sky.map((c, i) => <stop key={i} offset={`${i * 50}%`} stopColor={c} />)}</linearGradient></defs>
      <rect width={W} height={760} fill={`url(#${id})`} />
      {dem && <Quang x={770} y={230} r={260} k={0.5} c="#D8CFA0" />}
      <path d={`M0 560 Q270 500 540 520 T1080 540 V900 H0Z`} fill={m.bo[0]} stroke={LINE} strokeWidth={4} />
      {[40, 190, 900, 1040].map((x, i) => <BuiTre key={x} x={x} y={560} h={360 + (i % 2) * 70} c={m.bo[1]} i={i} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={-20} y={700 + i * 92} width={W + 40} height={94} fill={m.da[i % 2]} stroke={LINE} strokeWidth={4} /><rect x={-20} y={700 + i * 92} width={W + 40} height={20} fill={m.da[0]} opacity={0.8} /><rect x={-20} y={772 + i * 92} width={W + 40} height={22} fill="#000" opacity={0.16} /></g>)}
      <SanDa y={1250} gio={gio} />
      {!has("vang") && [0, 1, 2, 3].map((h) => Array.from({ length: 8 }).map((_, k) => {
        const s = 0.62 + h * 0.13, y = 742 + h * 136, x = 60 + k * 138 + (h % 2) * 60, i = h * 8 + k;
        if (h === 3 && k > 1 && k < 6) return null;
        const di = den ? interpolate(f, [0, 60], [(k - 4) * 46, 0], clamp) : 0;
        return <Dan key={i} x={x + di} y={y + 20} s={s} i={i} dem={dem} cui={im && !am} may={!im && i % 7 === 3} />;
      }))}
      {dem && [[96, 690, 0.62], [400, 668, 0.55], [690, 668, 0.55], [1000, 690, 0.62]].map(([x, y, s], i) => <Duoc key={x} x={x + (den ? interpolate(f, [0, 60], [(i - 1.5) * 60, 0], clamp) : 0)} y={y} s={s} i={i} dung={im} />)}
      {dem && <g><Duoc x={34} y={1430} s={1.25} i={7} dung={im} /><Duoc x={1046} y={1430} s={1.25} i={9} dung={im} /></g>}
      {am && <g><Quang x={540} y={900} r={900} k={1} c="#FFC46A" /><rect width={W} height={H} fill="#FFB860" opacity={0.1} /></g>}
    </g>
  );
};

/** TRÊN THUYỀN: sàn ván, đàn lễ trái, mạn thuyền, bên kia là nước và bờ đuốc (troi: bờ trôi ngang vì thuyền quay) */
const TrenThuyen: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gio = gioOf(has), dem = gio === "dem";
  const troi = has("troi");
  const dx = troi ? -((f * 7.5) % W) + W * 0.2 : 0;
  const go = dem ? ["#8A5832", "#66401F", "#3E2614"] : ["#B88250", "#946238", "#6A4424"];
  const ng = Math.sin(f / 20) * (troi ? 1.6 : 0.5);
  const CoTo = ({ x, i }: { x: number; i: number }) => { const g = Math.sin(f / 6 + i) * 14; return <g transform={`translate(${x} 1240)`}><path d="M0 0 V-660" stroke={LINE} strokeWidth={22} /><path d="M0 0 V-660" stroke="#C8A050" strokeWidth={14} />{[0, 1, 2, 3, 4].map((k) => { const q = 1 - k * 0.17; return <path key={k} d={`M6 ${-650 + k * 26} Q${120 * q} ${-664 + g + k * 26} ${230 * q} ${-622 + g * 1.5 + k * 22} L${214 * q} ${-452 + g - k * 16} Q${110 * q} ${-414 + g * 0.5 - k * 18} 6 ${-416 - k * 24}Z`} fill={NGU[(i + k) % 5]} stroke={LINE} strokeWidth={k ? 3 : 6} strokeLinejoin="round" transform={x > 540 ? "scale(-1 1)" : undefined} />; })}</g>; };
  return (
    <g>
      <g transform={`rotate(${ng} 540 900)`}>
        <g transform="translate(-40 -20) scale(1.08)"><SongCanh gio={gio} yH={700} yD={1260} duocXa={dem} dx={dx} />{dem && [260, 620, 900].map((x) => <VetLua key={x} x={((x + dx * 1 + W * 2) % W)} y0={730} y1={1180} k={0.7} />)}</g>
      </g>
      {has("xoay") && [0, 1, 2].map((i) => <path key={i} d={`M${-100 + ((f * 16 + i * 420) % 1300)} ${960 + i * 80} q120 -22 240 0`} stroke="#FFD8A0" strokeWidth={7} fill="none" opacity={0.5} strokeLinecap="round" />)}
      <CoTo x={1010} i={2} />
      {/* mạn thuyền */}
      <path d="M-20 1250 Q540 1170 1100 1250 V1350 Q540 1270 -20 1350Z" fill={go[1]} stroke={LINE} strokeWidth={7} /><path d="M-20 1232 Q540 1152 1100 1232 V1262 Q540 1182 -20 1262Z" fill={go[0]} stroke={LINE} strokeWidth={6} />
      <path d="M-20 1340 Q540 1262 1100 1340 V1940 H-20Z" fill={go[1]} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${i * 154} 1300 L${540 + (i * 154 - 540) * 1.5} 1930`} stroke={go[2]} strokeWidth={6} />)}
      {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={60 + i * 120} cy={1300 - Math.sin((i / 8) * Math.PI) * 64 + 8} r={7} fill={go[2]} />)}
      {/* đàn lễ: bàn phủ vải đỏ vàng, nhà giấy, xe giấy, hoa quả, hương nến */}
      {!has("khongDan") && <g transform="translate(-30 0)">
        {dem && <Quang x={210} y={960} r={420} k={0.9} />}
        <path d="M-20 1180 H420 L440 1560 H-20Z" fill="#C8281E" stroke={LINE} strokeWidth={7} /><path d="M-20 1180 H420 L424 1250 Q390 1290 356 1250 Q322 1290 288 1250 Q254 1290 220 1250 Q186 1290 152 1250 Q118 1290 84 1250 Q50 1290 -20 1250Z" fill="#F0C040" stroke={LINE} strokeWidth={5} />
        <text x={228} y={1430} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill="#F0C040" textLength={290} lengthAdjust="spacingAndGlyphs">VỚT VONG</text>
        <path d="M-20 1160 H428 V1190 H-20Z" fill="#8A1A14" stroke={LINE} strokeWidth={5} />
        {/* nhà giấy */}
        <g transform="translate(96 1160)"><rect x={-60} y={-130} width={150} height={130} fill="#F4B8C8" stroke={LINE} strokeWidth={5} /><path d="M-82 -126 L14 -206 L112 -126Z" fill="#3E8AC8" stroke={LINE} strokeWidth={5} strokeLinejoin="round" /><rect x={-4} y={-74} width={38} height={74} fill="#F0D040" stroke={LINE} strokeWidth={4} /><rect x={-44} y={-100} width={28} height={30} fill="#BFE8F8" stroke={LINE} strokeWidth={3} /><rect x={46} y={-100} width={28} height={30} fill="#BFE8F8" stroke={LINE} strokeWidth={3} /></g>
        {/* xe giấy */}
        <g transform="translate(262 1160)"><path d="M-58 -16 V-44 L-34 -50 L-20 -78 H24 L40 -48 L60 -42 V-16Z" fill="#E84A3A" stroke={LINE} strokeWidth={4} strokeLinejoin="round" /><circle cx={-32} cy={-12} r={14} fill="#2A2830" stroke={LINE} strokeWidth={3} /><circle cx={34} cy={-12} r={14} fill="#2A2830" stroke={LINE} strokeWidth={3} /></g>
        <g transform="translate(366 1160)"><path d="M-32 0 Q-36 -44 -24 -46 H24 Q36 -44 32 0Z" fill="#2F66B0" stroke={LINE} strokeWidth={4} />{[-12, 0, 12].map((x, i) => <g key={x}><path d={`M${x} -44 L${x * 1.7} -160`} stroke="#8A2418" strokeWidth={6} /><circle cx={x * 1.7} cy={-164} r={6} fill="#FFC060" />{dem && <path d={`M${x * 1.7} -170 Q${x * 1.7 + Math.sin(f / 12 + i) * 24} -250 ${x * 1.7 + Math.sin(f / 15 + i) * 30} -350`} stroke="#D8D4C8" strokeWidth={5} fill="none" opacity={0.3} />}</g>)}</g>
      </g>}
      {has("day") && <DayTrang d={`M1100 1196 Q760 1150 660 1208 Q600 1250 640 1330`} w={15} />}
    </g>
  );
};

/** GIỮA SÔNG: thuyền quay tròn nhìn từ bến (không nhìn từ trên xuống như tập Thác Bờ) */
const Xoay: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gio = gioOf(has), dem = gio === "dem", doo = has("do");
  const yH = 640, cx = 540 + Math.sin(f / 40) * 14, cy = 1080;
  const th = -0.3 + (has("yen") ? 0 : f * (doo ? 0.052 : 0.046));
  return (
    <g>
      <SongCanh gio={gio} yH={yH} yD={H} duocXa={dem} />
      {dem && [120, 420, 720, 960].map((x) => <VetLua key={x} x={x} y0={690} y1={930} k={0.55} />)}
      {/* vòng nước xoắn quanh thuyền */}
      {[0, 1, 2, 3, 4].map((i) => Array.from({ length: 4 }).map((_, k) => {
        const R = 330 + i * 78, a0 = f * 0.046 * (1.1 - i * 0.12) + k * (Math.PI / 2) + i * 0.5, n = 14, span = 1.05 - i * 0.1;
        const d = "M" + Array.from({ length: n }).map((_, j) => { const a = a0 + (j / (n - 1)) * span, rr = R + j * 2.4; return `${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + 20 + Math.sin(a) * rr * 0.36).toFixed(1)}`; }).join(" L");
        return <path key={`${i}-${k}`} d={d} stroke={dem ? (i % 2 ? "#C88A4A" : "#6E8A7C") : "#FFFFFF"} strokeWidth={9 - i} fill="none" strokeLinecap="round" opacity={(dem ? 0.75 : 0.7) - i * 0.1} />;
      }))}
      {dem && <Quang x={cx} y={cy - 120} r={430} k={0.75} />}
      <Thuyen3D cx={cx} cy={cy} s={1.3} th={th} kieu={doo ? "do" : "le"} gio={gio} khach={doo} nguoi={{ who: doo ? "lamSau" : has("rang") ? "lamRoi" : "lam", e: "surprised", p: has("rang") ? "sit" : doo ? "scared" : "spread" }} />
      {/* tiền cảnh: lau sậy, vai người đứng xem */}
      {[0, 1].map((k) => <g key={k}>{Array.from({ length: 9 }).map((_, i) => { const x = k ? W + 20 - i * 30 : -20 + i * 30, h = 300 + r01(i, k + 40) * 240, g = Math.sin(f / 20 + i) * 16; return <g key={i}><path d={`M${x} ${H + 10} Q${x + g / 2} ${H - h / 2} ${x + g} ${H - h}`} stroke={dem ? "#1E261C" : "#5E7A3E"} strokeWidth={12} fill="none" /><ellipse cx={x + g} cy={H - h - 34} rx={12} ry={48} fill={dem ? "#4A3A28" : "#C8A878"} /></g>; })}</g>)}
      {has("xem") && [140, 330, 560, 770, 960].map((x, i) => <Dan key={x} x={x} y={1960} s={1.5} i={i * 3 + 1} dem={dem} lung />)}
    </g>
  );
};

/** SỢI DÂY TRẮNG xuống nước, sát mũi thuyền */
const DayNuoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = useUid();
  const rung = has("rung"), cang = has("cang");
  const t = cang ? interpolate(f, [4, 34], [0, 1], clamp) : 0;             // mũi thuyền chúi
  const k = rung || cang ? 1 : interpolate(f, [30, 110], [0, 1], clamp);       // chùng → căng
  const yN = 1250, xN = 430, mx = 560, my = 690 + t * 150;
  const r = rung ? Math.sin(f * 1.9) * 17 * (0.5 + 0.5 * Math.sin(f / 9)) : cang ? Math.sin(f * 2.3) * 4 : 0;
  const chung = (1 - k) * 150;
  const d = `M${mx} ${my} Q${(mx + xN) / 2 - chung + r} ${(my + yN) / 2 + chung * 0.7} ${xN} ${yN}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A100F" /><stop offset="45%" stopColor="#1B2B26" /><stop offset="100%" stopColor="#060B0C" /></linearGradient>
        <radialGradient id={`${id}b`} cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#000" stopOpacity={0.85} /><stop offset="100%" stopColor="#000" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}a)`} />
      {/* bờ xa mờ đuốc */}
      <rect width={W} height={250} fill="#0D1413" /><path d={`M0 250 V180 Q300 150 560 176 T1080 168 V250Z`} fill="#141E1B" />
      {Array.from({ length: 9 }).map((_, i) => <g key={i}><circle cx={60 + i * 122} cy={168} r={40} fill="#FF8A30" opacity={0.2} /><circle cx={60 + i * 122} cy={168 + Math.sin(f / 3 + i) * 3} r={13} fill="#FFC060" /></g>)}
      {[60, 304, 548, 792, 1036].map((x, i) => <VetLua key={x} x={x + (i % 2) * 30} y0={270} y1={1780} k={0.62} w={1.15} />)}
      {Array.from({ length: 34 }).map((_, i) => { const a = r01(i, 61), y = 290 + a * 1600, w = 60 + a * 190; const x = ((r01(i, 62) * 1400 + f * (0.7 + a)) % 1400) - 200; return <path key={i} d={`M${x} ${y} q${w / 2} ${-8 - a * 8} ${w} 0`} stroke={i % 4 ? "#33473F" : "#C87A38"} strokeWidth={4 + a * 5} fill="none" strokeLinecap="round" opacity={0.6} />; })}
      <ellipse cx={xN} cy={yN + 18} rx={330} ry={110} fill={`url(#${id}b)`} />
      {/* vòng nước quanh dây */}
      {[0, 1, 2, 3].map((i) => { const u = ((f * (rung || cang ? 2.2 : 0.9) + i * 30) % 120) / 120; return <ellipse key={i} cx={xN} cy={yN + 6} rx={26 + u * 300} ry={8 + u * 92} fill="none" stroke="#F4D8A0" strokeWidth={7 * (1 - u) + 1} opacity={(1 - u) * (rung || cang ? 0.85 : 0.45)} />; })}
      <path d={`M${xN} ${yN} q${8 + r * 0.6} 60 ${-4} 120 q-14 60 4 130`} stroke="#E8E0C8" strokeWidth={11} fill="none" opacity={0.28} strokeLinecap="round" />
      {/* mũi thuyền vào từ góc phải */}
      <g transform={`translate(0 ${t * 150}) rotate(${t * -6} 1080 600)`}>
        <path d="M1120 470 Q820 520 520 640 Q500 662 530 690 Q760 800 1120 960Z" fill="#66401F" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
        <path d="M1120 640 Q820 690 590 722 M1120 800 Q900 800 700 766" stroke={LINE} strokeWidth={5} fill="none" opacity={0.7} /><path d="M1120 450 Q800 500 506 630 Q492 654 520 668 Q800 560 1120 520Z" fill="#B87A44" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
        <g transform="translate(600 640)">{[0, 1, 2].map((i) => <path key={i} d={`M${-26 + i * 17} -34 Q${-44 + i * 17} 10 ${-18 + i * 17} 62`} stroke={LINE} strokeWidth={19} fill="none" />)}{[0, 1, 2].map((i) => <path key={i} d={`M${-26 + i * 17} -34 Q${-44 + i * 17} 10 ${-18 + i * 17} 62`} stroke="#F8F4E8" strokeWidth={12} fill="none" />)}</g>
        <path d="M900 520 V300" stroke={LINE} strokeWidth={18} /><path d="M900 520 V300" stroke="#C8A050" strokeWidth={11} /><path d={`M906 306 Q980 ${300 + Math.sin(f / 7) * 12} 1060 ${330 + Math.sin(f / 7 + 1) * 14} L1050 440 Q970 ${420 + Math.sin(f / 7) * 10} 906 430Z`} fill="#C8281E" stroke={LINE} strokeWidth={6} /><path d={`M906 330 Q960 ${326 + Math.sin(f / 7) * 10} 1016 346 L1010 414 Q958 402 906 408Z`} fill="#F0C030" stroke={LINE} strokeWidth={4} />
        <Quang x={1010} y={420} r={420} k={0.8} />
      </g>
      <DayTrang d={d} w={22} sang={cang ? 0.4 : 0.22} />
      {(rung || cang) && Array.from({ length: 9 }).map((_, i) => { const u = ((f * 1.7 + i * 11) % 34) / 34, a = -1.2 + (i / 8) * 2.4; return <circle key={i} cx={xN + Math.sin(a) * 150 * u} cy={yN - 130 * u * Math.cos(a) + 170 * u * u} r={9 * (1 - u * 0.5)} fill="#E8F0E8" stroke={LINE} strokeWidth={2.5} opacity={1 - u} />; })}
    </g>
  );
};

/* ---------- HAI ĐÔI DÉP ---------- */
const DepToOng: React.FC<{ x: number; y: number; r?: number; s?: number; trai?: boolean }> = ({ x, y, r = 0, s = 1, trai }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${trai ? -s : s} ${s})`}>
    <path d="M-58 -128 Q-10 -176 44 -134 Q74 -90 56 0 Q62 84 40 124 Q0 156 -38 122 Q-58 70 -50 0 Q-74 -70 -58 -128Z" fill="#000" opacity={0.25} transform="translate(12 14)" />
    <path d="M-58 -128 Q-10 -176 44 -134 Q74 -90 56 0 Q62 84 40 124 Q0 156 -38 122 Q-58 70 -50 0 Q-74 -70 -58 -128Z" fill="#E8D08A" stroke={LINE} strokeWidth={7} />
    <path d="M-38 40 Q0 24 40 40 M-38 66 Q0 52 40 66 M-34 92 Q0 80 36 92" stroke="#B89A50" strokeWidth={5} fill="none" />
    <path d="M-66 -96 Q0 -140 66 -92 L60 4 Q0 -38 -56 2Z" fill="#F4E6B0" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
    {[-30, 0, 30].map((a) => [-74, -46].map((b) => <ellipse key={`${a}${b}`} cx={a + (b === -46 ? 4 : 0)} cy={b - Math.cos(a / 30) * 10 + 8} rx={9} ry={11} fill="#B89A50" stroke={LINE} strokeWidth={3} />))}
  </g>
);
const DepLao: React.FC<{ x: number; y: number; r?: number; s?: number; trai?: boolean; up?: boolean }> = ({ x, y, r = 0, s = 1, trai, up }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${trai ? -s : s} ${s})`}>
    <path d="M-52 -124 Q-4 -166 44 -126 Q68 -84 48 0 Q54 88 34 122 Q0 148 -34 120 Q-52 66 -44 0 Q-66 -70 -52 -124Z" fill="#000" opacity={0.25} transform="translate(12 14)" />
    <path d="M-52 -124 Q-4 -166 44 -126 Q68 -84 48 0 Q54 88 34 122 Q0 148 -34 120 Q-52 66 -44 0 Q-66 -70 -52 -124Z" fill={up ? "#22506E" : "#3E9AC8"} stroke={LINE} strokeWidth={7} />
    {up ? <g stroke="#15384E" strokeWidth={5} fill="none">{[-90, -60, -30, 0, 30, 60, 90].map((b) => <path key={b} d={`M-36 ${b} q18 -12 36 0 q18 12 34 0`} />)}<circle cx={-4} cy={-84} r={7} fill="#1E6A92" /></g> : <g><path d="M-40 -100 Q0 -140 34 -100 M-36 96 Q0 116 28 96" stroke="#8AD0EE" strokeWidth={6} fill="none" opacity={0.7} /><path d="M-4 -90 Q-40 -50 -46 10 M-4 -90 Q34 -56 46 8" stroke={LINE} strokeWidth={23} fill="none" strokeLinecap="round" /><path d="M-4 -90 Q-40 -50 -46 10 M-4 -90 Q34 -56 46 8" stroke="#1E6A92" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={-4} cy={-92} r={9} fill="#1E6A92" stroke={LINE} strokeWidth={4} /></g>}
  </g>
);
const CoDay: React.FC<{ y0: number; gio: Gio; n?: number; seed?: number }> = ({ y0, gio, n = 60, seed = 1 }) => {
  const f = useCurrentFrame();
  const m = gio === "trua" ? ["#6AA83E", "#8CC654", "#4E8A30"] : gio === "chieu" ? ["#5A5A3A", "#7E6E44", "#3E422E"] : ["#5A7A48", "#7A965A", "#44603A"];
  return <g>{Array.from({ length: n }).map((_, i) => { const a = r01(i, seed), y = y0 + a * (H - y0 + 30), x = r01(i, seed + 1) * W, h = 34 + a * 70, g = Math.sin(f / 17 + i) * (3 + a * 6); return <path key={i} d={`M${x - 14} ${y} Q${x - 16 + g} ${y - h * 0.6} ${x - 26 + g} ${y - h} M${x} ${y} Q${x + g} ${y - h * 0.7} ${x + 3 + g} ${y - h * 1.15} M${x + 12} ${y} Q${x + 18 + g} ${y - h * 0.6} ${x + 30 + g} ${y - h * 0.9}`} stroke={m[i % 3]} strokeWidth={5 + a * 4} fill="none" strokeLinecap="round" />; })}</g>;
};
const Dep: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = useUid();
  const gio = gioOf(has), kia = has("kia"), chay = has("chay");
  const dat = gio === "trua" ? ["#8CC05A", "#5E9A40"] : ["#7A7048", "#4E4A36"];
  const t = interpolate(f, [4, 95], [0, 1], clamp);
  const bx = 250 + t * 640, bs = 250 - t * 130, by = 640 - t * 34;
  const canh = (
    <g>
      <SongCanh gio={gio} yH={430} yD={760} />
      {/* con đê chạy chéo về xa */}
      {chay && <g><path d="M-20 700 Q420 640 1100 556 V620 Q560 720 -20 830Z" fill={dat[1]} stroke={LINE} strokeWidth={5} /><path d="M-20 716 Q420 654 1100 564 V584 Q520 690 -20 764Z" fill="#E6D0A0" /></g>}
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={dat[0]} /><stop offset="100%" stopColor={dat[1]} /></linearGradient></defs>
      <path d={`M-20 ${chay ? 800 : 770} Q300 ${chay ? 770 : 720} 620 ${chay ? 770 : 750} T1100 ${chay ? 720 : 740} V1940 H-20Z`} fill={`url(#${id})`} stroke={LINE} strokeWidth={6} />
      {chay && <Nguoi who="baoChan" x={bx} y={by + 60 - Math.abs(Math.sin(f / 3)) * 12} size={bs * 1.7} p="flail" back seed={2} />}
      <CoDay y0={860} gio={gio} n={54} seed={71} />
      <ellipse cx={330} cy={1290} rx={240} ry={150} fill={dat[0]} opacity={0.7} /><ellipse cx={790} cy={1330} rx={270} ry={190} fill={dat[0]} opacity={0.6} />
      <DepToOng x={262} y={1270} r={-5} s={1.02} trai /><DepToOng x={412} y={1270} r={5} s={1.02} />
      <DepLao x={720} y={1120} r={58} s={0.98} trai /><DepLao x={880} y={1500} r={-128} s={1.02} up />
      <CoDay y0={1440} gio={gio} n={30} seed={91} />
      {gio === "chieu" && <rect width={W} height={H} fill="#3A2450" opacity={0.16} />}
    </g>
  );
  return kia ? <g transform="translate(-1010 -1290) scale(1.9)"><g transform="translate(6 10)">{canh}</g></g> : canh;
};

/** TRƯA HÈ: bàn tay đẩy Bảo vào bờ cỏ (không thấy người dưới nước, chỉ cánh tay và bọt nắng) */
const TayDay: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = useUid();
  const phang = has("phang");
  const t = interpolate(f, [26, 52], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const nhip = phang ? 0 : Math.sin(f / 5) * 8 * (1 - t);
  // bàn tay giữ nguyên thế đẩy tới hết cảnh, không vẽ lúc buông hay lùi xuống nước (luật: không tả lúc chết)
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4FBE4" /><stop offset="32%" stopColor="#A4DCCB" /><stop offset="100%" stopColor="#3E948C" /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      <Quang x={180} y={160} r={760} k={1.3} c="#FFF4B0" />
      {Array.from({ length: 46 }).map((_, i) => { const x = r01(i, 81) * 1180 - 60, y = r01(i, 82) * 1900, w = 60 + r01(i, 83) * 150, a = phang ? 0.35 : 0.6; return <path key={i} d={`M${x} ${y} q${w / 2} ${-12 + Math.sin(f / (phang ? 22 : 8) + i) * 6} ${w} 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={a * (0.5 + 0.5 * Math.sin(f / 11 + i * 2))} />; })}
      {Array.from({ length: 16 }).map((_, i) => { const o = Math.max(0, Math.sin(f / 9 + i * 2.1)); const x = 60 + r01(i, 84) * 780, y = 80 + r01(i, 85) * 1200; return <path key={i} d={`M${x} ${y - 24} L${x + 5} ${y - 5} L${x + 24} ${y} L${x + 5} ${y + 5} L${x} ${y + 24} L${x - 5} ${y + 5} L${x - 24} ${y} L${x - 5} ${y - 5}Z`} fill="#FFFDE8" opacity={o * 0.9} />; })}
      {/* bờ cỏ bên phải */}
      <path d="M1100 420 Q900 560 860 860 Q830 1180 700 1400 Q600 1640 560 1940 H1100Z" fill="#8A6A44" stroke={LINE} strokeWidth={8} /><path d="M1100 380 Q960 520 918 840 Q880 1180 770 1400 Q680 1640 650 1940 H1100Z" fill="#7CB84A" stroke={LINE} strokeWidth={7} />
      {Array.from({ length: 34 }).map((_, i) => { const a = r01(i, 86), y = 560 + a * 1380, x0 = 930 - a * 260 + r01(i, 87) * 220, g = Math.sin(f / 14 + i) * 6; return <path key={i} d={`M${x0} ${y} q${-12 + g} -40 ${-26 + g} -66 M${x0 + 14} ${y} q${4 + g} -46 ${8 + g} -82`} stroke={i % 2 ? "#4E8A30" : "#A4D45E"} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
      {phang ? (
        <g>
          {/* vệt tay bấu trên cỏ, vòng nước cuối tan dần */}
          {[0, 1].map((i) => <path key={i} d={`M${838 - i * 70} ${1170 + i * 190} q60 -20 110 4 M${832 - i * 70} ${1196 + i * 190} q60 -14 104 8`} stroke="#5A3E22" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />)}
          {[0, 1, 2].map((i) => { const u = interpolate(f, [i * 14, 70 + i * 14], [0, 1], clamp); return <ellipse key={i} cx={420} cy={900} rx={60 + u * 340} ry={20 + u * 120} fill="none" stroke="#FFFFFF" strokeWidth={7 * (1 - u) + 0.5} opacity={(1 - u) * 0.8} />; })}
        </g>
      ) : (
        <g transform={`translate(${t * 150 + nhip} ${-t * 70})`}>
          {/* lưng Bảo mười bảy tuổi, tay bấu cỏ */}
          <path d="M620 900 Q760 830 850 760" stroke={LINE} strokeWidth={96} fill="none" strokeLinecap="round" /><path d="M620 900 Q760 830 850 760" stroke="#D8B04A" strokeWidth={80} fill="none" strokeLinecap="round" />
          <path d="M850 762 L930 706" stroke={LINE} strokeWidth={72} strokeLinecap="round" /><path d="M850 762 L930 706" stroke="#C08A62" strokeWidth={57} strokeLinecap="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${930 + i * 6} ${684 + i * 18} l46 ${-10 + i * 8}`} stroke={LINE} strokeWidth={27} strokeLinecap="round" />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${930 + i * 6} ${684 + i * 18} l46 ${-10 + i * 8}`} stroke="#C08A62" strokeWidth={17} strokeLinecap="round" />)}
          <path d="M430 1290 Q430 900 590 850 Q760 830 800 990 Q830 1160 760 1330 Q590 1400 430 1290Z" fill="#D8B04A" stroke={LINE} strokeWidth={9} /><path d="M590 900 Q560 1090 580 1330 M700 900 Q730 1090 690 1340" stroke="#A8842E" strokeWidth={7} fill="none" opacity={0.7} />
          <path d="M470 1240 Q600 1300 770 1270" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.35} />
          <g transform="translate(700 720)"><circle r={138} fill="#17131A" stroke={LINE} strokeWidth={9} />{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 46} ${-118 + Math.abs(i) * 18} l${i * 12 - 8} -46 l34 34Z`} fill="#17131A" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />)}<path d="M-60 -60 Q-20 -96 30 -88" stroke="#4A4452" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
        </g>
      )}
      {!phang && (
        <g transform={`translate(${t * 96 + nhip} ${-t * 40})`}>
          <path d="M-60 1620 Q170 1480 420 1180" stroke={LINE} strokeWidth={124} fill="none" strokeLinecap="round" /><path d="M-60 1620 Q170 1480 420 1180" stroke="#D6A47C" strokeWidth={106} fill="none" strokeLinecap="round" /><path d="M-40 1570 Q170 1440 400 1150" stroke="#F0C8A4" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.7} />
          <ellipse cx={470} cy={1120} rx={78} ry={70} fill="#D6A47C" stroke={LINE} strokeWidth={9} transform="rotate(-42 470 1120)" />
          {[[-78, 118], [-52, 148], [-26, 150], [0, 128]].map(([a, l], i) => { const r = ((a + 10) * Math.PI) / 180, x = 486 + Math.cos(r) * l, y = 1108 + Math.sin(r) * l; return <g key={i} strokeLinecap="round"><path d={`M480 1112 L${x} ${y}`} stroke={LINE} strokeWidth={48} /><path d={`M480 1112 L${x} ${y}`} stroke="#D6A47C" strokeWidth={36} /></g>; })}
          <path d="M430 1090 L410 1010" stroke={LINE} strokeWidth={46} strokeLinecap="round" /><path d="M430 1090 L410 1010" stroke="#D6A47C" strokeWidth={34} strokeLinecap="round" />
        </g>
      )}
      {!phang && Array.from({ length: 20 }).map((_, i) => { const u = ((f * 1.3 + i * 9) % 40) / 40, a = -2.8 + r01(i, 88) * 2.4; return <circle key={i} cx={360 + Math.cos(a) * 420 * u} cy={1420 + Math.sin(a) * 400 * u + 260 * u * u} r={(8 + r01(i, 89) * 15) * (1 - u * 0.6)} fill="#F4FFFA" stroke="#5AA098" strokeWidth={3} opacity={1 - u} />; })}
    </g>
  );
};

type Def = { label: string; outdoor?: boolean; variants?: Record<string, string>; render: (v?: string) => React.ReactElement };
export const VV_SONG: Record<string, Def> = {
  votVongBen: { label: "(Vớt vong) Bến đá nhìn RA sông đồng bằng, bờ tre, ống khói lò gạch; thuyền đàn lễ cờ ngũ sắc (đứng y≈1640 size 620–860; quỳ x≈0.35 y≈1680)", variants: { le: "đêm lễ: đuốc, dân đứng hai bên, thuyền đàn lễ có thầy, dây trắng", im: "(với le) cả bến cúi đầu, lửa đứng", chuong: "(với le) thầy rung chuông nói", cang: "(với le) dây căng, mũi thuyền chúi", so: "(với le) thầy hoảng", khongThay: "(với le) thuyền không người", trua: "trưa nắng", chieu: "hoàng hôn", may: "ngày u ám", rang: "rạng sáng, sương", mua: "mưa", xe: "xe máy dựng góc phải", thuyen: "có thuyền đàn lễ", vao: "(với thuyen) thuyền tấp vào, thầy rối tóc", bien: "biển gỗ NƯỚC XOÁY bên trái", vang: "bến vắng", bia: "ảnh bìa: Bảo quỳ, bà Dịu đứng" }, render: (v) => <Ben variant={v} /> },
  votVongBenNguoc: { label: "(Vớt vong) Bến đá nhìn NGƯỢC LÊN bờ: bậc đá kín người, đuốc trên đê, bụi tre (đứng y≈1640 size 700; cận mặt size 1300 y≈2130)", variants: { den: "dân kéo tới", im: "cả bến cúi đầu, lửa đứng", am: "ánh vàng ấm, lửa đứng yên", vang: "không có người xem", may: "ngày u ám", rang: "rạng sáng", trua: "trưa" }, render: (v) => <BenNguoc variant={v} /> },
  votVongThuyen: { label: "(Vớt vong) Trên sàn thuyền đàn lễ: bàn lễ đỏ bên trái có nhà giấy xe giấy, cờ ngũ sắc phải, mạn thuyền, bờ đuốc xa (thầy đứng x≈0.62 y≈1640 size 760; cận size 1300 y≈2130)", variants: { day: "dây trắng vắt qua mạn", troi: "bờ trôi ngang: thuyền đang quay", xoay: "vệt nước chạy", rang: "rạng sáng", khongDan: "không có bàn lễ" }, render: (v) => <TrenThuyen variant={v} /> },
  votVongXoay: { label: "(Vớt vong) Con thuyền quay tròn giữa sông, vòng nước xoắn (nhìn từ bờ; không đặt người)", variants: { rang: "rạng sáng, thầy ngồi thụp", do: "đò ngang chở khách, ban ngày", trua: "trưa", yen: "thuyền đứng yên", xem: "lưng người đứng xem sát ống kính" }, render: (v) => <Xoay variant={v} /> },
  votVongDay: { label: "(Vớt vong) Sợi dây trắng từ mũi thuyền thả xuống nước đen, đuốc loang", variants: { rung: "dây rung bần bật", cang: "dây căng, kéo mũi thuyền chúi xuống" }, render: (v) => <DayNuoc variant={v} /> },
  votVongDep: { label: "(Vớt vong) Hai đôi dép trên cỏ bờ sông: đôi tổ ong ngay ngắn, đôi dép lào văng mỗi nơi một chiếc", variants: { chieu: "chạng vạng", trua: "trưa nắng", kia: "máy sát đôi dép văng", chay: "bóng Bảo chạy chân đất trên đê, nhỏ dần" }, render: (v) => <Dep variant={v} /> },
  votVongTayDay: { label: "(Vớt vong) Trưa hè: bàn tay đẩy lưng Bảo vào bờ cỏ (chỉ thấy cánh tay)", variants: { phang: "mặt nước đã phẳng, không còn ai" }, render: (v) => <TayDay variant={v} /> },
};
