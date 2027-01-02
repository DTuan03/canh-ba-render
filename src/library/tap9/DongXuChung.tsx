import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { Character, LINE, type CharacterLook, type Expression, type Pose } from "../Character";
import { clamp, FONT, Quang, r01, useUid } from "../SceneryVotVong";

/* Tập "Hai đồng xu không bao giờ sai" (22/12/2026): đồ dùng chung của các file DongXu*.tsx.
 * ĐỒNG XU: SẤP = xanh đen, trăng khuyết bạc · NGỬA = vàng sáng, hoa đỏ. Hai mặt khác hẳn màu và hoa văn, không có chữ. */
export type Mat = "s" | "n";
export { clamp, FONT, H, LINE, Quang, r01, useUid, W };

/* ---------- Dàn vai vẽ sẵn trong nền (khớp K.CAST ở scripts/build-hai-dong-xu.py) ---------- */
const L = (hair: CharacterLook["hair"], hairColor: string, shirt: string, pants = "#33303A", o: Partial<CharacterLook> = {}): CharacterLook => ({ hair, hairColor, shirt, pants, ...o });
export const DX: Record<string, CharacterLook> = {
  k1: L("bun", "#2A2226", "#8A4A6A"), k2: L("short", "#2A2428", "#4E6A86", undefined, { skin: "#D8A47C" }), k3: L("greyBun", "#C9C6C2", "#6E5A46", undefined, { wrinkles: true, skin: "#DDB48E" }),
  k4: L("long", "#1F1A24", "#5E8A7A"), k5: L("short", "#8A8480", "#7A6A4A", undefined, { wrinkles: true, skin: "#CE9A70" }), k6: L("bun", "#1F1A24", "#C08A4A", undefined, { skin: "#E6BE98" }),
  k7: L("messy", "#1F1A24", "#5A5E7A", undefined, { skin: "#D2A078" }), k8: L("greyBun", "#DAD6CE", "#5A4A6A", undefined, { headwear: "khanVan", wrinkles: true }),
  cv1: L("short", "#1F1A24", "#26303E", "#26303E", { robe: "#26303E", headwear: "khanDong", prop: "dan" }), cv2: L("short", "#4A444A", "#3A2A3A", "#3A2A3A", { robe: "#3A2A3A", headwear: "khanDong", skin: "#D2A078" }),
  hd: L("bun", "#1F1A24", "#2F6E6A", "#F0ECE0", { robe: "#2F6E6A", trim: "#E9B949", headwear: "khanVan" }), tho: L("short", "#2A2226", "#C8783A", "#4A4A52", { headwear: "muBaoHo", skin: "#B98058" }), tho2: L("short", "#2A2226", "#6A8AA0", "#4A4A52", { headwear: "muBaoHo", hatColor: "#E8E4DA", skin: "#C08A62" }),
  // vai chính vẽ sẵn khi phải đứng SAU đồ vật (xe cháo, quầy, bàn, chậu)
  hien: L("bun", "#2A2024", "#5E8A6A", "#3A3438", { skin: "#D8A47C", collar: "canh" }), hienTham: L("bun", "#2A2024", "#5E8A6A", "#3A3438", { skin: "#D8A47C", collar: "canh", tham: true }), chuCam: L("short", "#1F1A24", "#26262E", "#26262E", { glasses: true, skin: "#E8C8A0", build: "stout" }),
  ngocQuan: L("long", "#1C161C", "#F0ECE0", "#2E3448", { skin: "#F3D7BE", build: "thin", gaunt: true, tham: true, tap: "dongXuQuanAn" }), ngaRua: L("bun", "#1C161C", "#7A6A8A", "#2E2830", { skin: "#E0B892", tap: "dongXuQuanAn" }), ngaMoc: L("bun", "#1C161C", "#7A6A8A", "#2E2830", { skin: "#F0CDAE" }),
  toi: L("short", "#17131A", "#D8B04A", "#2A2A34", { skin: "#E0B48A", tap: "dongXuDay" }), ca: L("short", "#1F1A24", "#4E7A4A", "#3E6A3E", { skin: "#D6A680", vv: "congAn" }),
  bacVuon: L("short", "#BDB8B0", "#6A6E5A", "#4A443C", { skin: "#C48E64", wrinkles: true }), sv1: L("short", "#1F1A24", "#E8ECF0"), sv2: L("long", "#1F1A24", "#E8ECF0"), con1: L("short", "#1F1A24", "#5AA0C8", "#3A4A6A", { child: true }), con2: L("haiBim", "#1F1A24", "#F0A0B0", "#5A3A5A", { child: true }),
};
/** người trong nền: (x, y) = chân, size = chiều cao như trường size của cảnh */
export const Ng: React.FC<{ who: string; x: number; y: number; size: number; e?: Expression; p?: Pose; flip?: boolean; back?: boolean; seed?: number; loc?: string }> = ({ who, x, y, size, e = "neutral", p = "idle", flip, back, seed = 0, loc }) => (
  <svg x={x - size / 4} y={y - size} width={size / 2} height={size} overflow="visible" style={loc ? { filter: loc } : undefined}>
    <Character look={DX[who]} expression={e} pose={p} flip={flip} back={back} seed={seed} />
  </svg>
);

/* ---------- Đồng xu, đĩa ---------- */
/** mặt xu nhìn thẳng, bán kính 100 */
const MatXu: React.FC<{ m: Mat }> = ({ m }) => (
  m === "s" ? (
    <g>
      <circle r={100} fill="#27304F" stroke={LINE} strokeWidth={7} /><circle r={86} fill="none" stroke="#8FA3CC" strokeWidth={7} />
      {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a + 45})`}><path d="M-15 -72 A19 19 0 1 0 15 -72 A15 15 0 1 1 -15 -72Z" fill="#C9D6F0" /></g>)}
      {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M-17 -60 q8 -10 17 0 q9 10 17 0" stroke="#8FA3CC" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      <rect x={-25} y={-25} width={50} height={50} fill="#F4F6F8" stroke="#8FA3CC" strokeWidth={8} />
    </g>
  ) : (
    <g>
      <circle r={100} fill="#F6BE2C" stroke={LINE} strokeWidth={7} /><circle r={86} fill="none" stroke="#B4651A" strokeWidth={7} />
      <path d="M-70 -44 A84 84 0 0 1 -20 -78" stroke="#FFF3B4" strokeWidth={9} fill="none" strokeLinecap="round" />
      {[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -36 Q-30 -56 0 -80 Q30 -56 0 -36Z" fill="#C8281E" stroke="#8A1A12" strokeWidth={3} /></g>)}
      {[45, 135, 225, 315].map((a) => <circle key={a} transform={`rotate(${a})`} cy={-60} r={8} fill="#C8281E" />)}
      <rect x={-25} y={-25} width={50} height={50} fill="#F4F6F8" stroke="#B4651A" strokeWidth={8} />
    </g>
  )
);
/** xu nằm hoặc đang lật. goc = góc lật (độ, 0 = nằm ngửa mặt a), nghieng = độ dẹt khi nhìn chéo */
export const Xu: React.FC<{ x: number; y: number; r?: number; a: Mat; b?: Mat; goc?: number; xoay?: number; nghieng?: number; bong?: boolean }> = ({ x, y, r = 100, a, b, goc = 0, xoay = 0, nghieng = 0.72, bong = true }) => {
  const c = Math.cos((goc * Math.PI) / 180), k = r / 100, sy = Math.max(0.07, Math.abs(c));
  const vien = (c >= 0 ? a : b ?? a) === "s" ? "#141A30" : "#8A4E12";
  return (
    <g transform={`translate(${x} ${y}) scale(${k} ${k * nghieng})`}>
      {bong && <ellipse cy={20} cx={10} rx={106} ry={100 * sy} fill="#20304A" opacity={0.28} />}
      <ellipse cy={14} rx={100} ry={100 * sy} fill={vien} stroke={LINE} strokeWidth={7} />
      <g transform={`scale(1 ${sy}) rotate(${xoay})`}><MatXu m={c >= 0 ? a : b ?? a} /></g>
    </g>
  );
};
/** nhãn tên mặt xu */
export const Nhan: React.FC<{ x: number; y: number; m: Mat; s?: number; o?: number }> = ({ x, y, m, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={m === "s" ? -84 : -104} y={-40} width={m === "s" ? 168 : 208} height={80} rx={40} fill={m === "s" ? "#27304F" : "#F6BE2C"} stroke="#FFF8E8" strokeWidth={6} />
    <text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill={m === "s" ? "#FFFFFF" : "#8A1A12"}>{m === "s" ? "SẤP" : "NGỬA"}</text>
  </g>
);
/** đĩa sứ trắng men lam, nhìn chéo; tâm (x, y), rx = nửa bề ngang */
export const Dia: React.FC<{ x: number; y: number; rx?: number; children?: React.ReactNode }> = ({ x, y, rx = 440, children }) => {
  const k = rx / 440;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse cy={50} rx={452} ry={300} fill="#000" opacity={0.3} /><ellipse cy={20} rx={440} ry={292} fill="#B9C6D2" stroke={LINE} strokeWidth={9} />
      <ellipse rx={440} ry={290} fill="#FBFCFD" stroke={LINE} strokeWidth={9} /><ellipse rx={414} ry={270} fill="none" stroke="#3E68B4" strokeWidth={8} />
      {Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2; return <g key={i} transform={`translate(${Math.cos(a) * 376} ${Math.sin(a) * 243})`}><circle r={12} fill="#3E68B4" /><path d="M-26 6 Q-14 -14 0 0 Q14 -14 26 6" stroke="#6E92D0" strokeWidth={5} fill="none" /></g>; })}
      <ellipse rx={336} ry={214} fill="#EFF3F7" stroke="#C2CEDA" strokeWidth={6} /><path d="M-290 -70 A320 200 0 0 1 -90 -184" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" />
      {children}
    </g>
  );
};
/** đĩa có hai xu nằm yên */
export const DiaXu: React.FC<{ x: number; y: number; rx?: number; m: [Mat, Mat]; nhan?: boolean }> = ({ x, y, rx = 440, m, nhan }) => (
  <Dia x={x} y={y} rx={rx}><Xu x={-138} y={-34} r={128} a={m[0]} xoay={-14} /><Xu x={142} y={26} r={128} a={m[1]} xoay={22} />{nhan && <g><Nhan x={-138} y={92} m={m[0]} s={1.05} /><Nhan x={142} y={152} m={m[1]} s={1.05} /></g>}</Dia>
);

/* ---------- Nến, hoa, chữ, tay ---------- */
export const Nen: React.FC<{ x: number; y: number; h?: number; q?: number; c?: string }> = ({ x, y, h = 90, q = 150, c = "#F6EFD8" }) => {
  const f = useCurrentFrame() + x * 3, a = Math.sin(f / 3.2) * 3;
  return (
    <g>
      {q > 0 && <Quang x={x} y={y - h - 20} r={q} k={0.8} />}
      <rect x={x - h * 0.1} y={y - h} width={h * 0.2} height={h} rx={3} fill={c} stroke={LINE} strokeWidth={3} />
      <path d={`M${x} ${y - h - 2} Q${x - h * 0.15} ${y - h * 1.18} ${x + a} ${y - h * 1.48} Q${x + h * 0.15} ${y - h * 1.18} ${x} ${y - h - 2}Z`} fill="#FF9A2C" /><path d={`M${x} ${y - h - 2} Q${x - h * 0.07} ${y - h * 1.14} ${x + a * 0.6} ${y - h * 1.28} Q${x + h * 0.07} ${y - h * 1.14} ${x} ${y - h - 2}Z`} fill="#FFF2B0" />
    </g>
  );
};
export const LoHoa: React.FC<{ x: number; y: number; s?: number; c?: string; lo?: string }> = ({ x, y, s = 1, c = "#F2A8B8", lo = "#3E68B4" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-46, -24, 0, 24, 46].map((a, i) => <g key={a} transform={`translate(0 -70) rotate(${a})`}><path d={`M0 0 V-${104 + (i % 2) * 26}`} stroke="#4E8A48" strokeWidth={6} /><path d="M0 -50 q20 -8 26 -28 q-24 2 -26 28Z" fill="#5E9E48" /><g transform={`translate(0 -${112 + (i % 2) * 26})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} transform={`rotate(${r})`} cy={-14} rx={11} ry={16} fill={c} stroke={LINE} strokeWidth={2} />)}<circle r={8} fill="#F6D060" /></g></g>)}
    <path d="M-24 -80 H24 L18 -60 Q44 -36 28 0 H-28 Q-44 -36 -18 -60Z" fill="#F4F6F8" stroke={LINE} strokeWidth={4} /><path d="M-30 -32 Q0 -18 30 -32 M-26 -14 H26" stroke={lo} strokeWidth={5} fill="none" />
  </g>
);
export const MamQua: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-34, -30, "#F08A2C"], [0, -26, "#D8402E"], [34, -30, "#8CBC4A"], [-17, -58, "#F2C03A"], [17, -58, "#F08A2C"], [0, -86, "#D8402E"]].map(([a, b, c], i) => <g key={i}><circle cx={a as number} cy={b as number} r={21} fill={c as string} stroke={LINE} strokeWidth={3} /><path d={`M${(a as number) - 9} ${(b as number) - 8} q4 -7 10 -7`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} /></g>)}
    <path d="M-66 -14 H66 L48 6 H-48Z" fill="#D9A640" stroke={LINE} strokeWidth={3} /><path d="M-16 6 H16 L26 26 H-26Z" fill="#B8842A" stroke={LINE} strokeWidth={3} />
  </g>
);
export const Chu: React.FC<{ x: number; y: number; s: number; c?: string; w?: number; a?: "start" | "middle" | "end"; b?: number; children: React.ReactNode; nghieng?: boolean }> = ({ x, y, s, c = LINE, w, a = "start", b = 700, children, nghieng }) => (
  <text x={x} y={y} fontFamily={FONT} fontWeight={b} fontSize={s} fill={c} textAnchor={a} fontStyle={nghieng ? "italic" : undefined} {...(w ? { textLength: w, lengthAdjust: "spacingAndGlyphs" as const } : {})}>{children}</text>
);
const Ngon: React.FC<{ d: string; da: string; w?: number }> = ({ d, da, w = 44 }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={LINE} strokeWidth={w + 14} /><path d={d} stroke={da} strokeWidth={w} /></g>;
/** bàn tay cận: tay áo đi từ phía +x tới, ngón hướng về gốc (0,0). cam = hai ngón kẹp vật ở gốc · xoe = lòng bàn tay ngửa · nam = nắm lại */
export const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; lat?: boolean; da?: string; ao?: string; vien?: string; kieu?: "cam" | "xoe" | "nam" }> = ({ x, y, r = 0, s = 1, lat, da = "#F0CDAE", ao = "#B8281E", vien, kieu = "cam" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${lat ? -s : s})`}>
    <path d="M250 -96 L900 -170 V190 L250 104Z" fill={ao} stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M420 -60 Q600 -40 860 -70 M440 50 Q620 70 860 60" stroke="#000" strokeOpacity={0.18} strokeWidth={12} fill="none" />
    {vien && <path d="M250 -96 L306 -104 V112 L250 104Z" fill={vien} stroke={LINE} strokeWidth={8} />}
    {kieu === "xoe" ? (
      <g><path d="M-30 -96 Q120 -140 260 -84 V92 Q120 140 -20 100 Q-80 0 -30 -96Z" fill={da} stroke={LINE} strokeWidth={10} />
        <Ngon da={da} d="M-20 -74 L-190 -112" /><Ngon da={da} d="M-40 -26 L-226 -40" /><Ngon da={da} d="M-40 26 L-216 34" /><Ngon da={da} d="M-20 76 L-176 104" w={38} /><Ngon da={da} d="M120 -96 Q60 -170 -20 -186" w={48} />
        <path d="M-46 -90 Q90 -130 240 -78 V84 Q100 126 -36 92Z" fill={da} /><path d="M20 -70 Q90 0 60 90 M100 -84 Q30 -20 -40 -10" stroke="#B0805E" strokeWidth={7} fill="none" /></g>
    ) : kieu === "nam" ? (
      <g><path d="M40 -90 Q150 -120 270 -78 V84 Q150 120 40 96 Q-30 0 40 -90Z" fill={da} stroke={LINE} strokeWidth={10} />{[-62, -20, 22, 62].map((v) => <Ngon key={v} da={da} d={`M96 ${v} Q10 ${v - 6} 36 ${v + 8}`} w={34} />)}<Ngon da={da} d="M150 -86 Q70 -112 30 -60" w={40} /></g>
    ) : (
      <g><Ngon da={da} d="M150 60 Q60 118 24 70" w={40} /><Ngon da={da} d="M150 40 Q44 96 10 52" w={40} /><path d="M90 -70 Q180 -110 270 -78 V84 Q170 118 110 80 Q60 10 90 -70Z" fill={da} stroke={LINE} strokeWidth={10} /><Ngon da={da} d="M130 6 Q60 50 6 22" w={42} /><Ngon da={da} d="M150 -66 Q70 -84 4 -20" w={46} /><path d="M120 -40 Q170 0 150 60" stroke="#B0805E" strokeWidth={6} fill="none" /></g>
    )}
  </g>
);
export const Khoi: React.FC<{ x: number; y: number; h?: number; o?: number; w?: number }> = ({ x, y, h = 300, o = 0.35, w = 8 }) => { const f = useCurrentFrame(); return <g fill="none" stroke="#FFF6E8" strokeLinecap="round" opacity={o}>{[0, 1].map((i) => <path key={i} strokeWidth={w - i * 2} d={`M${x + i * 12} ${y} q${Math.sin(f / 18 + i) * 26} -${h * 0.25} 0 -${h * 0.5} t${Math.sin(f / 21 + i * 2) * 30} -${h * 0.5}`} />)}</g>; };
export const Bui: React.FC<{ n?: number; c?: string; o?: number }> = ({ n = 26, c = "#FFE8B0", o = 0.5 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const u = (r01(i, 5) + f / 380) % 1; return <circle key={i} cx={r01(i, 6) * W + Math.sin(f / 30 + i) * 22} cy={1500 - u * 1300} r={2 + r01(i, 7) * 4} fill={c} opacity={o * Math.sin(u * 3.14)} />; })}</g>; };
/** hiện dần từ khung a, trong 8 khung */
export const useHien = () => { const f = useCurrentFrame(); return (a: number, d = 8) => interpolate(f, [a, a + d], [0, 1], clamp); };

const VANG = "#E3B04A";
/** thanh đồng ngồi trùm khăn phủ diện, một tay giơ ba ngón. Gốc = giữa mép dưới, cao ~760 */
export const TrumKhan: React.FC<{ x: number; y: number; s?: number; tay?: boolean; ao?: string; mong?: boolean }> = ({ x, y, s = 1, tay = true, ao = "#B8281E" }) => {
  const f = useCurrentFrame(), l = Math.sin(f / 20) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={330} ry={40} fill="#000" opacity={0.28} />
      <path d="M-120 -330 Q-300 -120 -330 -20 Q0 40 330 -20 Q300 -120 120 -330Z" fill={ao} stroke={LINE} strokeWidth={8} /><path d="M-300 -60 Q0 0 300 -60" stroke={VANG} strokeWidth={14} fill="none" />{[-200, -100, 0, 100, 200].map((k) => <path key={k} d={`M${k - 34} -88 q17 -30 34 0 q17 30 34 0`} stroke={VANG} strokeWidth={8} fill="none" />)}
      <path d="M-130 -330 Q-220 -250 -170 -170 Q-90 -130 -10 -170" stroke={LINE} strokeWidth={92} fill="none" strokeLinecap="round" /><path d="M-130 -330 Q-220 -250 -170 -170 Q-90 -130 -10 -170" stroke={ao} strokeWidth={76} fill="none" strokeLinecap="round" /><ellipse cx={18} cy={-168} rx={36} ry={28} fill="#F0CDAE" stroke={LINE} strokeWidth={6} />
      {tay && <g transform={`rotate(${l * 0.3} 150 -300)`}><path d="M130 -330 Q250 -280 262 -430" stroke={LINE} strokeWidth={92} fill="none" strokeLinecap="round" /><path d="M130 -330 Q250 -280 262 -430" stroke={ao} strokeWidth={76} fill="none" strokeLinecap="round" /><path d="M214 -452 L310 -462 L304 -424 L220 -414Z" fill={VANG} stroke={LINE} strokeWidth={6} />{[[-22, -10], [0, 0], [22, 10]].map(([a, b], i) => <g key={i} strokeLinecap="round"><path d={`M${264 + a} -500 L${266 + a * 1.5} ${-578 + Math.abs(b)}`} stroke={LINE} strokeWidth={27} /><path d={`M${264 + a} -500 L${266 + a * 1.5} ${-578 + Math.abs(b)}`} stroke="#F0CDAE" strokeWidth={17} /></g>)}<circle cx={264} cy={-486} r={36} fill="#F0CDAE" stroke={LINE} strokeWidth={6} /><path d="M236 -484 Q262 -462 292 -486" stroke={LINE} strokeWidth={6} fill="none" /></g>}
      <path d={`M-150 -520 Q-160 -740 0 -752 Q160 -740 150 -520 Q196 -380 ${180 + l} -262 Q0 -218 ${-180 + l} -262 Q-196 -380 -150 -520Z`} fill="#D2342A" stroke={LINE} strokeWidth={8} /><path d="M-118 -560 Q-120 -690 -20 -716" stroke="#F0705A" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M-60 -480 Q-90 -380 -86 -290 M60 -480 Q96 -380 90 -290" stroke="#9A1E18" strokeWidth={9} fill="none" />
      <path d={`M${-176 + l} -300 Q0 -256 ${176 + l} -300`} stroke={VANG} strokeWidth={14} fill="none" />{[-140, -70, 0, 70, 140].map((k) => <path key={k} d={`M${k - 22} -350 q22 -40 44 0 q-22 30 -44 0Z`} fill={VANG} opacity={0.9} />)}{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-168 + i * 28 + l} ${-254 + Math.sin((i / 12) * Math.PI) * 18} v34`} stroke={VANG} strokeWidth={7} />)}
    </g>
  );
};
