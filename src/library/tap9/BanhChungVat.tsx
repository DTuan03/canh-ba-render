import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../Overlays";
import { L, xam } from "./BanhChungNguoi";

/* Tập "Nồi bánh chưng mười hai tiếng không chín" (C105): ĐỒ VẬT. Nồi bánh (nhìn ngang, nhìn từ trên, cắt đôi), lửa củi, bánh, cặp bánh lạt đỏ, điện thoại, ánh lửa. */
export const S = { stroke: L, strokeWidth: 5, strokeLinejoin: "round" as const };
export const DO = "#D8242A"; // màu lạt đỏ, giống nhau suốt tập
export const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; a?: "start" | "middle" | "end"; r?: number }> = ({ x, y, s, c = L, children, w = 700, a = "middle", r = 0 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} transform={r ? `rotate(${r} ${x} ${y})` : undefined}>{children}</text>
);
export const kep = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ---------- ánh sáng ---------- */
/** phủ tối cả khung, chừa vùng sáng quanh (x,y); am = màu hắt ấm. id phải khác nhau giữa các kiểu */
export const Sang: React.FC<{ id: string; x: number; y: number; r: number; toi?: number; am?: number; mau?: string; nen?: string }> = ({ id, x, y, r, toi = 0.8, am = 0.3, mau = "#FF9A3C", nen = "#0A0818" }) => {
  const f = useCurrentFrame(), k = 1 + Math.sin(f / 4.3) * 0.025 + Math.sin(f / 2.1) * 0.015;
  return (
    <g>
      <defs>
        <radialGradient id={`banhChungT-${id}`} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r * k}><stop offset="0%" stopColor={nen} stopOpacity={0} /><stop offset="38%" stopColor={nen} stopOpacity={toi * 0.2} /><stop offset="70%" stopColor={nen} stopOpacity={toi * 0.68} /><stop offset="100%" stopColor={nen} stopOpacity={toi} /></radialGradient>
        <radialGradient id={`banhChungA-${id}`} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r * 0.8 * k}><stop offset="0%" stopColor={mau} stopOpacity={am} /><stop offset="55%" stopColor={mau} stopOpacity={am * 0.35} /><stop offset="100%" stopColor={mau} stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-200} y={-200} width={1480} height={2320} fill={`url(#banhChungT-${id})`} /><rect x={-200} y={-200} width={1480} height={2320} fill={`url(#banhChungA-${id})`} />
    </g>
  );
};
export const Phu: React.FC<{ c?: string; o: number }> = ({ c = "#0B0A1A", o }) => <rect x={-200} y={-200} width={1480} height={2320} fill={c} opacity={o} />;
/** hơi lạnh / hơi nóng: dải mờ trôi. lanh = xanh nhạt bò xuống, nong = trắng bốc lên */
export const Hoi: React.FC<{ x: number; y: number; w?: number; h?: number; n?: number; lanh?: boolean; o?: number }> = ({ x, y, w = 200, h = 380, n = 6, lanh, o = 0.45 }) => {
  const f = useCurrentFrame();
  const g = Math.min(1, Math.max(0.3, w / 190));
  return <g>{Array.from({ length: n }).map((_, i) => { const t = ((f * (lanh ? 0.5 : 1.3) + (i * 130) / n) % 130) / 130, k = i % 2 ? 1 : -1;
    return <ellipse key={i} cx={x + (((i * 0.61) % 1) - 0.5) * w + Math.sin(f / 24 + i * 2) * 18 * g + (lanh ? k * t * w * 0.7 : 0)} cy={y - (lanh ? 20 - t * h * 0.4 : t * h)} rx={((lanh ? 90 : 44) + t * 70) * g} ry={((lanh ? 22 : 30) + t * 26) * g} fill={lanh ? "#BFD8F2" : "#F6F2EA"} opacity={o * Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.02))} />; })}</g>;
};

/* ---------- lửa, củi ---------- */
/** lửa củi: gốc = giữa chân lửa */
export const Lua: React.FC<{ x: number; y: number; w?: number; h?: number; n?: number; seed?: number }> = ({ x, y, w = 300, h = 150, n = 6, seed = 0 }) => {
  const f = useCurrentFrame() + seed * 31;
  const lop = (c: string, k: number, d: number) => Array.from({ length: n }).map((_, i) => {
    const t = (i + 0.5) / n - 0.5, cx = t * w * (0.96 - d * 0.1), cao = h * k * (1 - Math.abs(t) * 0.7) * (0.82 + 0.2 * Math.sin(f / 3.1 + i * 2.1 + d) + 0.12 * Math.sin(f / 1.7 + i * 3.7)), r = (w / n) * 0.72 * k, lech = Math.sin(f / 4.7 + i * 1.3) * r * 0.45;
    return <path key={`${d}${i}`} d={`M${cx - r} 0 Q${cx - r * 1.05} ${-cao * 0.42} ${cx + lech * 0.3} ${-cao * 0.66} Q${cx + lech} ${-cao * 0.86} ${cx + lech * 1.6} ${-cao} Q${cx + r * 1.15} ${-cao * 0.5} ${cx + r} 0Z`} fill={c} />;
  });
  return <g transform={`translate(${x} ${y})`}>{lop("#D9421E", 1, 0)}{lop("#F2812A", 0.74, 1)}{lop("#FFD25A", 0.46, 2)}</g>;
};
/** mấy thanh củi gác, đầu hồng than; gốc = giữa */
export const Cui: React.FC<{ x: number; y: number; s?: number; than?: boolean }> = ({ x, y, s = 1, than = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>
    {[[-10, -190, 6, 14], [8, -160, 4, -12], [-4, -120, 0, 2]].map(([r, a, , dy], i) => <g key={i} transform={`translate(0 ${dy}) rotate(${r})`}><rect x={a} y={-15} width={330} height={30} rx={8} fill={["#7A4E30", "#8E5E3A", "#6A4028"][i]} /><ellipse cx={a + 330} cy={0} rx={9} ry={15} fill="#D9B07E" />{than && <rect x={a + 60} y={-13} width={110} height={26} rx={8} fill="#E8552A" stroke="none" opacity={0.85} />}</g>)}
  </g>
);
/** đống củi khô xếp ở góc: gốc = góc dưới trái */
export const DongCui: React.FC<{ x: number; y: number; r?: number; c?: number }> = ({ x, y, r = 4, c = 4 }) => (
  <g {...S} strokeWidth={4}>{Array.from({ length: r * c }).map((_, i) => { const h = Math.floor(i / c), k = i % c; return <g key={i} transform={`translate(${x + 34 + k * 64 + (h % 2) * 30} ${y - 30 - h * 54})`}><circle r={30} fill={["#B98550", "#A8743F", "#C6935E"][(i * 5) % 3]} /><path d="M-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M0 -30 L4 -8" fill="none" strokeWidth={2.5} opacity={0.6} /></g>; })}</g>
);

/* ---------- bánh ---------- */
const VAN = ["M-46 -20 Q0 -8 46 -24", "M-46 22 Q0 32 46 18"];
/** một cái bánh chưng vuông nhìn thẳng, tâm (0,0), cạnh ~100. lat = màu lạt */
export const Banh: React.FC<{ x: number; y: number; s?: number; r?: number; lat?: string; la?: string; no?: boolean }> = ({ x, y, s = 1, r = 0, lat = "#E6D79A", la = "#4F8A4C", no }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <rect x={-50} y={-50} width={100} height={100} rx={9} fill={la} stroke={L} strokeWidth={4.5} />
    {VAN.map((d) => <path key={d} d={d} stroke="#000" strokeOpacity={0.16} strokeWidth={4} fill="none" />)}
    <path d="M-50 -17 H50 M-50 17 H50 M-17 -50 V50 M17 -50 V50" stroke={L} strokeWidth={9} /><path d="M-50 -17 H50 M-50 17 H50 M-17 -50 V50 M17 -50 V50" stroke={lat} strokeWidth={5.5} />
    {no && <g fill="none" strokeLinecap="round"><path d="M0 0 q-30 -28 -34 -4 q4 16 34 4 q30 -28 34 -4 q-4 16 -34 4 M0 0 l-22 30 M0 0 l20 32" stroke={L} strokeWidth={10} /><path d="M0 0 q-30 -28 -34 -4 q4 16 34 4 q30 -28 34 -4 q-4 16 -34 4 M0 0 l-22 30 M0 0 l20 32" stroke={lat} strokeWidth={6} /></g>}
  </g>
);
/** CẶP BÁNH LẠT ĐỎ (hình nhận ra của tập): hai bánh ép vào nhau, lạt nhuộm đỏ buộc vòng cả cặp, nơ đỏ có quai xách. Tâm (0,0), rộng ~170 cao ~150 ở s=1 */
export const CapDo: React.FC<{ x: number; y: number; s?: number; r?: number; nong?: boolean; quai?: boolean }> = ({ x, y, s = 1, r = 0, nong, quai = true }) => (
  <g>
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-44 -54 L-20 -78 H86 L62 -54Z M62 -54 L86 -78 V26 L62 50Z" fill="#3E7440" stroke={L} strokeWidth={4.5} />
      <path d="M-32 -66 H74 M74 -66 V38" stroke={DO} strokeWidth={6} fill="none" />
      <g transform="translate(9 -2)"><Banh x={0} y={0} s={1.06} lat={DO} /></g>
      {quai && <g fill="none"><path d="M8 -70 Q-34 -132 8 -138 Q50 -132 14 -70" stroke={L} strokeWidth={11} /><path d="M8 -70 Q-34 -132 8 -138 Q50 -132 14 -70" stroke={DO} strokeWidth={6.5} /></g>}
      <g fill="none"><path d="M9 -2 q-36 -34 -42 -4 q6 20 42 4 q36 -34 42 -4 q-6 20 -42 4 M9 -2 l-28 44 M9 -2 l24 46" stroke={L} strokeWidth={12} /><path d="M9 -2 q-36 -34 -42 -4 q6 20 42 4 q36 -34 42 -4 q-6 20 -42 4 M9 -2 l-28 44 M9 -2 l24 46" stroke={DO} strokeWidth={7.5} /></g>
    </g>
    {nong && <Hoi x={x + 10 * s} y={y - 70 * s} w={90 * s} h={190 * s} n={5} o={0.5} />}
  </g>
);
/** nắm lạt giang: vài sợi trắng ngà, do = số sợi đỏ; gốc = chỗ nắm, xòe lên trên */
export const NamLat: React.FC<{ x: number; y: number; s?: number; r?: number; n?: number; do_?: number; dai?: number }> = ({ x, y, s = 1, r = 0, n = 9, do_ = 4, dai = 190 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="none" strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const a = (i - (n - 1) / 2) * (56 / n), red = i % 2 === 1 && Math.floor(i / 2) < do_, k = Math.sin(f / 15 + i) * 4;
    const d = `M${a * 0.12} 40 Q${a * 0.5} ${-dai * 0.4} ${a * 2.2 + k} ${-dai + Math.abs(a) * 1.2}`;
    return <g key={i}><path d={d} stroke={L} strokeWidth={9} /><path d={d} stroke={red ? DO : "#E6D79A"} strokeWidth={5.5} /></g>; })}</g>;
};

/* ---------- nồi nhìn ngang ---------- */
export type Nuoc = "lang" | "lanTan" | "soi" | "";
/** nồi luộc bánh bằng tôn: gốc (0,0) = tâm miệng nồi; miệng rộng 400, cao 300. nap: kin | he | (trống). Trẻ con (children) = vật nổi trên mặt nước */
export const Noi: React.FC<{ x: number; y: number; s?: number; nap?: "kin" | "he" | "bay"; nuoc?: Nuoc; children?: React.ReactNode; caoNap?: number }> = ({ x, y, s = 1, nap, nuoc = "lang", children, caoNap = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g {...S}>
        <path d="M-226 60 q-46 0 -46 40 q0 36 44 34 M226 60 q46 0 46 40 q0 36 -44 34" fill="none" strokeWidth={22} /><path d="M-226 60 q-46 0 -46 40 q0 36 44 34 M226 60 q46 0 46 40 q0 36 -44 34" fill="none" stroke="#8E979E" strokeWidth={12} />
        <path d="M-206 0 L-190 282 Q0 330 190 282 L206 0Z" fill="#9AA4AB" />
        <path d="M-194 200 L-190 282 Q0 330 190 282 L194 200 Q150 176 110 206 Q60 176 10 204 Q-50 174 -96 206 Q-150 178 -194 200Z" fill="#26222A" stroke="none" />
        <path d="M-206 0 L-190 282 Q0 330 190 282 L206 0" fill="none" /><path d="M-203 66 Q0 116 203 66" fill="none" stroke="#6E777E" strokeWidth={6} />
        <path d="M-160 60 L-150 190" stroke="#D6DCE0" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
      </g>
      <ellipse rx={208} ry={54} fill="#AEB7BD" {...S} /><ellipse cy={5} rx={188} ry={43} fill="#22303A" {...S} strokeWidth={4} />
      {nap !== "kin" && (
        <g>
          <ellipse cy={13} rx={181} ry={35} fill={nuoc === "soi" ? "#8CA79A" : "#6E95A8"} />
          {nuoc === "lang" && <g><path d="M-120 6 Q-60 -10 10 -8" stroke="#D8EAF2" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} /><path d="M40 26 Q90 24 124 14" stroke="#D8EAF2" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} /></g>}
          {(nuoc === "soi" ? Array.from({ length: 16 }) : nuoc === "lanTan" ? Array.from({ length: 7 }) : []).map((_, i) => { const t = ((f * (nuoc === "soi" ? 2.2 : 1) + i * 17) % 40) / 40, r = (nuoc === "soi" ? 22 : 8) * Math.sin(Math.PI * t); return <ellipse key={i} cx={((i * 83) % 320) - 160} cy={12 + ((i * 29) % 34) - 17} rx={r} ry={r * 0.72} fill="#DCECEC" stroke="#4E7480" strokeWidth={2.5} />; })}
          {children}
        </g>
      )}
      {nap && (
        <g transform={nap === "kin" ? `translate(0 ${nuoc === "soi" ? -3 - Math.abs(Math.sin(f / 1.8)) * 7 : 0})` : nap === "he" ? "translate(6 -20) rotate(-6)" : `translate(${10 + caoNap * 0.1} ${-30 - caoNap}) rotate(${-7 - caoNap * 0.03})`}>
          <path d="M-214 4 Q-190 -58 0 -66 Q190 -58 214 4 Q0 62 -214 4Z" fill="#B4BDC3" {...S} /><path d="M-160 -18 Q-60 -44 40 -44" stroke="#E4E9EC" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-34 -62 q0 -34 34 -34 q34 0 34 34" fill="none" stroke={L} strokeWidth={20} /><path d="M-34 -62 q0 -34 34 -34 q34 0 34 34" fill="none" stroke="#5E4030" strokeWidth={10} />
        </g>
      )}
    </g>
  );
};
/** bếp gạch kê nồi: ba chồng gạch, củi, lửa; gốc = tâm miệng nồi như Noi, đáy đất ở y=+440. lua = cao ngọn lửa (0: than hồng) */
export const BepNoi: React.FC<{ x: number; y: number; s?: number; lua?: number; children?: React.ReactNode } & Omit<React.ComponentProps<typeof Noi>, "x" | "y" | "s">> = ({ x, y, s = 1, lua = 150, children, ...n }) => (
  <g>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={440} rx={330} ry={44} fill="#1C1418" opacity={0.45} /><ellipse cy={436} rx={190} ry={26} fill="#E8552A" /><ellipse cy={436} rx={130} ry={16} fill="#FFB648" />
      <g {...S} strokeWidth={4}><rect x={-60} y={316} width={120} height={56} fill="#7A3E2C" /><rect x={-60} y={372} width={120} height={56} fill="#8E4A34" /></g>
      <Cui x={-60} y={424} s={1.05} />
      {lua > 0 && <Lua x={0} y={440} w={330} h={lua} n={7} />}
    </g>
    <Noi x={x} y={y} s={s} {...n}>{children}</Noi>
    <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>{[-236, 146].map((k) => <g key={k}>{[0, 1, 2].map((i) => <rect key={i} x={k + (i % 2) * 6 - 3} y={270 + i * 58} width={90} height={58} fill={["#A85A40", "#96503A", "#B26548"][i]} />)}</g>)}</g>
    {lua > 160 && <g opacity={0.92}><Lua x={x - 170 * s} y={y + 330 * s} w={90 * s} h={lua * 1.1 * s} n={2} seed={2} /><Lua x={x + 170 * s} y={y + 330 * s} w={90 * s} h={lua * 1.2 * s} n={2} seed={5} /></g>}
  </g>
);

/* ---------- nồi nhìn từ trên xuống ---------- */
/** miệng nồi tròn cả khung: tâm (540,cy), r = bán kính nước. banh = 18 cái chìm mờ. mau = màu nước */
export const NoiTren: React.FC<{ cy?: number; r?: number; mau?: string; banh?: boolean; soi?: "lanTan" | "tat"; lua?: boolean; children?: React.ReactNode; soiBong?: boolean }> = ({ cy = 860, r = 430, mau = "#44697C", banh = true, soi, lua = true, children, soiBong }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-100} y={-100} width={1280} height={2120} fill="#4A342C" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-100 ${i * 230 + (i % 2) * 40} H1180`} stroke="#3C2822" strokeWidth={6} />)}
      {lua && Array.from({ length: 20 }).map((_, i) => { const a = i * 18 + Math.sin(f / 9 + i) * 3; return <g key={i} transform={`translate(540 ${cy}) rotate(${a}) translate(0 ${-r - 50})`}><Lua x={0} y={40} w={120} h={120 + 30 * Math.sin(f / 6 + i * 2)} n={2} seed={i} /></g>; })}
      <circle cx={540} cy={cy} r={r + 52} fill="#9AA4AB" {...S} strokeWidth={7} /><circle cx={540} cy={cy} r={r + 26} fill="#C4CBD0" /><circle cx={540} cy={cy} r={r} fill={mau} {...S} strokeWidth={7} />
      <defs><clipPath id="banhChungNuoc"><circle cx={540} cy={cy} r={r - 4} /></clipPath><radialGradient id="banhChungSau" gradientUnits="userSpaceOnUse" cx={540} cy={cy} r={r}><stop offset="0%" stopColor="#0C1A28" stopOpacity={0.62} /><stop offset="60%" stopColor="#0C1A28" stopOpacity={0.3} /><stop offset="100%" stopColor="#0C1A28" stopOpacity={0} /></radialGradient></defs>
      <g clipPath="url(#banhChungNuoc)">
        {banh && <g opacity={0.55}>{Array.from({ length: 18 }).map((_, i) => { const c = [3, 4, 4, 4, 3], h = i < 3 ? 0 : i < 7 ? 1 : i < 11 ? 2 : i < 15 ? 3 : 4, k = i - [0, 3, 7, 11, 15][h]; return <Banh key={i} x={540 + (k - (c[h] - 1) / 2) * 150} y={cy + (h - 2) * 146} s={1.32} r={((i * 7) % 5) - 2} la="#2F5E4C" lat="#9DA889" />; })}<rect x={0} y={cy - r} width={1080} height={2 * r} fill={mau} opacity={0.5} /></g>}
        <circle cx={540} cy={cy} r={r} fill="url(#banhChungSau)" />
        {soiBong && <g opacity={0.5}><circle cx={690} cy={cy - 190} r={54} fill="#EFE4BC" /></g>}
        {soi && Array.from({ length: 26 }).map((_, i) => { const a = i * 2.4, rr = r * (0.55 + ((i * 37) % 40) / 100), t = ((f + i * 11) % 44) / 44, het = soi === "tat" ? interpolate(f, [10 + (i % 7) * 9, 40 + (i % 7) * 9], [1, 0], kep) : 1, q = (9 + (i % 4) * 5) * Math.sin(Math.PI * t) * het; return <circle key={i} cx={540 + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={q} fill="#CFE4EA" stroke="#2E5566" strokeWidth={q > 1 ? 3 : 0} />; })}
        <path d={`M${540 - r * 0.72} ${cy - r * 0.36} Q${540 - r * 0.5} ${cy - r * 0.72} ${540 - r * 0.1} ${cy - r * 0.8}`} stroke="#E4F1F6" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.55} />
        {children}
      </g>
    </g>
  );
};
/** vòng nước loang quanh (x,y) */
export const VongNuoc: React.FC<{ x: number; y: number; r?: number; dep?: number }> = ({ x, y, r = 170, dep = 0.9 }) => { const f = useCurrentFrame(); return <g>{[0, 1, 2].map((k) => { const t = ((f + k * 24) % 72) / 72; return <ellipse key={k} cx={x} cy={y} rx={30 + r * t} ry={(30 + r * t) * dep} fill="none" stroke="#DCEEF4" strokeWidth={6} opacity={(1 - t) * 0.8} />; })}</g>; };

/* ---------- điện thoại ---------- */
/** điện thoại tự vẽ, không logo: khung 640x1240, tâm ngang (540), đỉnh y=170. ten = tên đầu máy */
export const May: React.FC<{ ten: string; nen?: string; children?: React.ReactNode; rung?: boolean; y?: number }> = ({ ten, nen = "#EAF0F2", children, rung, y = 170 }) => {
  const f = useCurrentFrame(), d = rung ? Math.sin(f * 1.7) * 5 * ((f % 40) < 24 ? 1 : 0) : 0;
  return (
    <g transform={`translate(${220 + d} ${y})`}>
      <rect x={-22} y={-22} width={684} height={1344} rx={70} fill="#24212C" {...S} strokeWidth={7} /><rect width={640} height={1300} rx={50} fill={nen} />
      {ten && <g><path d="M0 50 Q0 0 50 0 H590 Q640 0 640 50 V150 H0Z" fill="#3F6E7E" /><circle cx={92} cy={86} r={40} fill="#86AECB" {...S} strokeWidth={4} /><Chu x={92} y={102} s={44} c="#fff" w={900}>{ten[0]}</Chu><Chu x={156} y={102} s={48} c="#fff" w={800} a="start">{ten}</Chu></g>}
      {children}
    </g>
  );
};
/** bong bóng tin: trai = tin người kia (trắng), phai = tin mình (xanh); dong = các dòng chữ, y = đỉnh */
export const Tin: React.FC<{ y: number; dong: React.ReactNode[]; phai?: boolean; w: number; s?: number; mo?: number }> = ({ y, dong, phai, w, s = 44, mo = 1 }) => {
  const h = dong.length * s * 1.36 + 46, x = phai ? 612 - w : 28;
  return <g opacity={mo}><rect x={x} y={y} width={w} height={h} rx={34} fill={phai ? "#BFE3C8" : "#FFFFFF"} stroke="#9FB0B6" strokeWidth={3} />{dong.map((t, i) => <Chu key={i} x={x + 32} y={y + 34 + s * 0.78 + i * s * 1.36} s={s} a="start" w={600}>{t}</Chu>)}</g>;
};
export { xam };
