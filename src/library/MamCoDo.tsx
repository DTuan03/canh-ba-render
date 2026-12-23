import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { HoaNhai } from "./MamCoNguoi";
/* Đồ vật, hình người ngồi ghế, núi Tản, ngựa trắng của tập "Mâm cỗ bẫy Thánh" (15/12/2026).
 * Đức Thánh Tản: chưa có nguồn tả mặt, mũ, áo → chỉ vẽ khối sáng trên ngựa trắng (ngựa trắng: Lĩnh Nam chích quái). */
export const L = "#2B2233";
export const GO = "#8A5A34", GO_D = "#5E3A22", GO_L = "#B98450", VAI = "#F4EFE6", VAI_D = "#CDC5D0", TIA = "#56306E", DA = ["#F0CDAE", "#E3B994", "#D9A97F", "#EFC8A6"];
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const kep = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const di = (f: number, a: number, b: number, x = 0, y = 1) => interpolate(f, [a, Math.max(a + 1, b)], [x, y], kep);
export const em = (t: number) => t * t * (3 - 2 * t);
/** mốc c<khung> trong variant */
export const mocs = (v = "", md: number[] = []) => { const m = v.split(/\s+/).filter((x) => /^c\d+$/.test(x)).map((x) => +x.slice(1)); return m.length ? m : md; };

/* ---------- Lửa, quầng, khói ---------- */
export const Quang: React.FC<{ x: number; y: number; r: number; c?: string; o?: number; ry?: number }> = ({ x, y, r, c = "#FF9A3C", o = 0.5, ry }) => {
  const id = `mcq${c.slice(1)}`;
  return <g opacity={o}><defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={1} /><stop offset="45%" stopColor={c} stopOpacity={0.42} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} /></g>;
};
/** ngọn lửa gốc (0,0), rạp: -1..1 nghiêng theo gió */
export const Lua: React.FC<{ s?: number; rap?: number; i?: number; c?: [string, string, string] }> = ({ s = 1, rap = 0, i = 0, c = ["#E8541E", "#FFA63A", "#FFE9A0"] }) => {
  const f = useCurrentFrame() + i * 13;
  const w = Math.sin(f / 3.1) * 7 + Math.sin(f / 5.3) * 5, h = 1 + Math.sin(f / 4.3) * 0.08;
  const p = (b: number, t: number) => { const dx = rap * t * 1.25 + w * (1 - Math.abs(rap) * 0.4), ty = -t * h * (1 - Math.abs(rap) * 0.62); return `M${-b} 0 Q${-b * 1.35 + dx * 0.15} ${ty * 0.45} ${dx} ${ty} Q${b * 1.35 + dx * 0.35} ${ty * 0.42} ${b} 0 Q0 ${b * 0.6} ${-b} 0Z`; };
  return <g transform={`scale(${s})`}><path d={p(30, 120)} fill={c[0]} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d={p(20, 84)} fill={c[1]} /><path d={p(10, 46)} fill={c[2]} /></g>;
};
export const Duoc: React.FC<{ x: number; y: number; s?: number; rap?: number; i?: number; cao?: number }> = ({ x, y, s = 1, rap = 0, i = 0, cao = 330 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={4} rx={40} ry={10} fill="#000" opacity={0.35} /><path d={`M-9 0 L-6 ${-cao} H6 L9 0Z`} fill={GO_D} stroke={L} strokeWidth={4} /><path d={`M-26 0 L0 -70 L26 0`} stroke={GO_D} strokeWidth={9} fill="none" />
    <path d={`M-30 ${-cao - 26} L-18 ${-cao + 24} H18 L30 ${-cao - 26} Q0 ${-cao - 12} -30 ${-cao - 26}Z`} fill="#4A4048" stroke={L} strokeWidth={4} /><path d={`M-26 ${-cao - 8} H26`} stroke="#8A7A70" strokeWidth={4} />
    <Quang x={rap * 60} y={-cao - 70} r={230} o={0.5} /><g transform={`translate(0 ${-cao - 18})`}><Lua rap={rap} i={i} /></g>
    {[0, 1, 2].map((k) => <Tan key={k} i={i * 3 + k} y={-cao - 90} rap={rap} />)}
  </g>
);
const Tan: React.FC<{ i: number; y: number; rap: number }> = ({ i, y, rap }) => { const f = useCurrentFrame(), t = ((f + rnd(i) * 70) % 70) / 70; return <circle cx={(rnd(i + 5) - 0.5) * 60 + Math.sin(t * 6 + i) * 18 + rap * t * 260} cy={y - t * 190 * (1 - Math.abs(rap) * 0.6)} r={4 * (1 - t) + 1} fill="#FFC25A" opacity={1 - t} />; };
export const KhoiBay: React.FC<{ x: number; y: number; h?: number; o?: number; c?: string; w?: number; i?: number }> = ({ x, y, h = 260, o = 0.5, c = "#E6E2F0", w = 9, i = 0 }) => {
  const f = useCurrentFrame() / 22 + i;
  return <path d={`M${x} ${y} Q${x + Math.sin(f) * 22} ${y - h * 0.25} ${x - Math.sin(f + 0.7) * 20} ${y - h * 0.5} T${x + Math.sin(f + 1.6) * 34} ${y - h}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" opacity={o} />;
};
export const May: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; v?: number; i?: number }> = ({ x, y, s = 1, c = "#fff", o = 0.9, v = 0.3, i = 0 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x + Math.sin(f / 90 + i) * 30 * v} ${y}) scale(${s})`} opacity={o} fill={c}><ellipse cx={0} cy={0} rx={190} ry={34} /><circle cx={-70} cy={-20} r={48} /><circle cx={10} cy={-40} r={64} /><circle cx={90} cy={-16} r={44} /><ellipse cx={-150} cy={8} rx={90} ry={20} /><ellipse cx={170} cy={10} rx={100} ry={20} /></g>;
};

/* ---------- Trời và núi Tản ba đỉnh (đỉnh giữa xòe như cái tán) ---------- */
export type Gio = "ngay" | "chieu" | "chieuTa" | "dem" | "sang" | "thieng";
const TROI: Record<Gio, string[]> = { ngay: ["#6FB2D8", "#B8DCE2", "#F3EBCB"], chieu: ["#6A6AA6", "#E58F6A", "#FBD18A"], chieuTa: ["#3E3560", "#A8506A", "#F09A5A"], dem: ["#0C1230", "#222C5C", "#4C4A80"], sang: ["#5E7AAE", "#D8B4C0", "#FBE2B4"], thieng: ["#141C48", "#3E5CA0", "#BFD4F0"] };
const NUI: Record<Gio, string[]> = { ngay: ["#7FA8B4", "#4E8478", "#2F6650"], chieu: ["#8A6A92", "#6A4A72", "#3E3350"], chieuTa: ["#6A4468", "#4A3054", "#2E2038"], dem: ["#2C3768", "#1D264E", "#131A38"], sang: ["#8E9CC0", "#5E7396", "#3A5068"], thieng: ["#5A74B0", "#33477E", "#1A2448"] };
export const Troi: React.FC<{ g: Gio; h?: number }> = ({ g, h = 1920 }) => {
  const f = useCurrentFrame(), c = TROI[g];
  return (
    <g><defs><linearGradient id={`mcTroi${g}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset=".6" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
      <rect width={1080} height={h} fill={`url(#mcTroi${g})`} />
      {(g === "dem" || g === "thieng") && Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 60) * h * 0.55} r={1.5 + rnd(i + 9) * 2.2} fill="#E8ECFF" opacity={0.35 + 0.35 * Math.sin(f / 14 + i * 2)} />)}
    </g>
  );
};
export const NuiTan: React.FC<{ g: Gio; x?: number; y?: number; s?: number; may?: boolean }> = ({ g, x = 540, y = 900, s = 1, may = true }) => {
  const c = NUI[g], mc = g === "dem" ? "#5E6AA0" : g === "thieng" ? "#DCE8FF" : g === "chieu" || g === "chieuTa" ? "#F4B8A0" : "#FFFFFF";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-760 0 Q-640 -170 -520 -190 Q-430 -330 -380 -250 Q-260 -180 -200 0Z M200 0 Q300 -200 400 -270 Q470 -330 520 -210 Q660 -120 780 0Z" fill={c[0]} />
      {/* đỉnh giữa: thắt cổ rồi xòe thành tán */}
      <path d="M-330 0 Q-210 -250 -120 -330 Q-84 -380 -96 -430 Q-150 -446 -140 -476 Q-60 -560 8 -600 Q76 -556 150 -478 Q160 -448 104 -430 Q92 -380 130 -330 Q230 -240 350 0Z" fill={c[1]} stroke={L} strokeWidth={5} />
      <path d="M-96 -430 Q0 -404 104 -430 Q92 -380 130 -330 Q60 -370 20 -300 Q-10 -390 -120 -330 Q-84 -380 -96 -430Z" fill={c[2]} opacity={0.65} />
      <path d="M8 -600 Q-20 -520 -60 -470 M8 -600 Q40 -530 90 -470 M-20 -300 Q-60 -160 -110 -40 M40 -290 Q110 -150 150 -30" stroke={c[2]} strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" />
      <path d="M-620 0 Q-500 -230 -400 -300 Q-350 -350 -300 -286 Q-180 -160 -90 0Z" fill={c[2]} stroke={L} strokeWidth={5} opacity={0.96} /><path d="M110 0 Q220 -190 330 -262 Q390 -310 440 -240 Q560 -130 650 0Z" fill={c[2]} stroke={L} strokeWidth={5} opacity={0.96} />
      {may && <g><May x={-180} y={-330} s={0.8} c={mc} o={0.75} i={1} /><May x={230} y={-390} s={0.7} c={mc} o={0.7} i={2} /><May x={20} y={-200} s={1.15} c={mc} o={0.6} i={3} /><May x={-460} y={-90} s={1} c={mc} o={0.55} i={4} /><May x={470} y={-80} s={1.1} c={mc} o={0.55} i={5} /></g>}
    </g>
  );
};

/* ---------- Ghế có chốt khóa chân, gốc (0,0) giữa hai chân trước, cao ~300 ---------- */
export const Ghe: React.FC<{ sau?: boolean; khoa?: number; tre?: number }> = ({ khoa = 1, tre = 0 }) => (
  <g stroke={L} strokeWidth={4} strokeLinejoin="round">
    <path d="M-66 -120 L-70 -292 H-54 L-52 -120Z M66 -120 L70 -292 H54 L52 -120Z" fill={GO_D} /><path d="M-74 -296 Q0 -322 74 -296 L72 -268 Q0 -292 -72 -268Z" fill={GO} /><path d="M-56 -232 H56 V-212 H-56Z" fill={GO} />
    {[-28, 0, 28].map((x) => <rect key={x} x={x - 5} y={-280} width={10} height={160} fill={GO_D} strokeWidth={3} />)}
    <rect x={-70} y={-120} width={14} height={122} fill={GO_D} /><rect x={56} y={-120} width={14} height={122} fill={GO_D} />
    <path d="M-78 -132 H78 L72 -112 H-72Z" fill={GO} /><path d="M-60 -124 H40" stroke={GO_L} strokeWidth={4} />
    {khoa >= 0 && <g><rect x={-66 + (1 - khoa) * -8} y={-40 - (1 - khoa) * 20} width={132} height={12} fill={GO_L} /><rect x={-66} y={-26} width={132} height={12} fill={GO_L} /></g>}
    {tre > 0 && <g fill="none" stroke="#6A4A2E" strokeWidth={9} strokeLinecap="round">{[-63, 63].map((x) => <path key={x} d={`M${x} 0 q${x * 0.4 * tre} 6 ${x * 0.9 * tre} ${26 * tre} M${x} 0 q${-x * 0.2 * tre} 14 ${-x * 0.3 * tre} ${30 * tre}`} />)}</g>}
  </g>
);

const TOC = "#1E1820";
/** Cô gái áo trắng ngồi ghế. k: mức động 0..1, kieu: cách động. sau = nhìn từ sau lưng. i=0 chị Dậu (khăn lam), i=16 Nhài (hoa nhài). */
export const CoNgoi: React.FC<{ i?: number; sau?: boolean; k?: number; kieu?: number; nhin?: number; khoa?: number; nangLen?: number; namTay?: boolean; tre?: number; nhamMat?: boolean; ghe?: boolean; vui?: boolean }> = ({ i = 0, sau, k = 0, kieu, nhin = 0, khoa = 1, nangLen = 0, namTay, tre = 0, nhamMat, ghe = true, vui }) => {
  const f = useCurrentFrame() + i * 19, kd = kieu ?? [0, 1, 2, 3, 4, 5][i % 6], e = em(k), da = i === 16 ? DA[0] : i === 0 ? "#DDAE88" : DA[i % 4];
  const tho = Math.sin(f / 13) * 1.6, rung = k === 0 ? Math.sin(f / 1.7) * 0.5 : 0, lac = Math.sin(f / 11) * e;
  const nghieng = kd === 1 ? 24 * e + lac * 3 : kd === 4 ? 10 * e : lac * 5, quay = kd === 2 ? 17 * e : kd === 5 ? -15 * e : nhin * 9;
  const gioP = kd === 0 || kd === 3 ? e : kd === 5 ? e * 0.6 : 0, gioT = kd === 3 ? e : kd === 4 ? e * 0.7 : 0, nguoi = kd === 4 ? -9 * e : kd === 2 ? 4 * e : 0;
  const hP: [number, number] = namTay ? [92, -150] : [14 + gioP * (66 + lac * 12), -146 - gioP * 226], hT: [number, number] = namTay ? [-92, -150] : [-14 - gioT * (66 - lac * 12), -144 - gioT * 220];
  const tay = (x: number, [hx, hy]: [number, number]) => { const g = x > 0 ? gioP : gioT, d = `M${x} -230 Q${x * (1.75 + g * 0.5)} ${-184 - g * 50} ${hx} ${hy}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={29} /><path d={d} stroke={VAI} strokeWidth={22} /><circle cx={hx} cy={hy - g * 8} r={10} fill={da} stroke={L} strokeWidth={3.5} /></g>; };
  const toc = i === 0 ? 0 : i === 16 ? 0 : i % 4;
  const len = -64 * em(nangLen);
  return (
    <g strokeLinejoin="round">
      <ellipse cy={4} rx={96} ry={17} fill="#000" opacity={0.32} />
      {!sau && ghe && <Ghe khoa={-1} tre={tre} />}
      <g transform={`translate(${rung} ${len})`}>
        {/* vạt áo, chân */}
        {!sau && <g><path d="M-26 -60 V-12 M26 -60 V-12" stroke={L} strokeWidth={24} /><path d="M-26 -60 V-12 M26 -60 V-12" stroke={da} strokeWidth={17} /><ellipse cx={-28} cy={-8} rx={19} ry={9} fill={da} stroke={L} strokeWidth={3.5} /><ellipse cx={28} cy={-8} rx={19} ry={9} fill={da} stroke={L} strokeWidth={3.5} /></g>}
        <path d={sau ? "M-50 -140 L50 -140 L66 -22 Q0 -6 -66 -22Z" : `M-52 -158 H52 L66 ${-54 + nangLen * 20} Q0 ${-38 + nangLen * 22} -66 ${-54 + nangLen * 20}Z`} fill={VAI} stroke={L} strokeWidth={4} /><path d="M-18 -150 L-24 -54 M20 -150 L28 -54" stroke={VAI_D} strokeWidth={5} />
        <g transform={`rotate(${nguoi} 0 -140)`}>
          {toc === 2 && !sau && <path d="M-46 -296 Q-56 -210 -40 -180 H40 Q56 -210 46 -296Z" fill={TOC} stroke={L} strokeWidth={4} />}
          <path d={`M-46 ${-246 + tho} Q0 ${-262 + tho} 46 ${-246 + tho} L54 -138 H-54Z`} fill={VAI} stroke={L} strokeWidth={4} /><path d={`M22 ${-250 + tho} L46 ${-246 + tho} L54 -138 H30Z`} fill={VAI_D} opacity={0.7} />
          {!sau && <path d={`M-16 ${-256 + tho} L0 -226 L16 ${-256 + tho}`} fill={da} stroke={L} strokeWidth={3.5} />}
          {!sau && tay(-40, hT)}{!sau && tay(40, hP)}
          {sau && gioT > 0.05 && tay(-40, hT)}{sau && gioP > 0.05 && tay(40, hP)}
          <g transform={`translate(0 ${tho}) rotate(${nghieng} 0 -252)`}>
            <circle cy={-296} r={43} fill={da} stroke={L} strokeWidth={4} />
            {sau ? <g><circle cy={-297} r={44} fill={TOC} stroke={L} strokeWidth={4} />{toc === 2 ? <path d="M-40 -292 Q-48 -190 -30 -160 H30 Q48 -190 40 -292Z" fill={TOC} stroke={L} strokeWidth={4} /> : toc === 3 ? <g fill={TOC} stroke={L} strokeWidth={4}><circle cx={-34} cy={-330} r={17} /><circle cx={34} cy={-330} r={17} /></g> : <circle cy={-322 - (toc === 1 ? -44 : 16)} r={18} fill={TOC} stroke={L} strokeWidth={4} />}</g>
              : <g>
                <g transform={`translate(${quay} ${kd === 3 ? -6 * e : 0})`}>
                  <g stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round">
                    {nhamMat || vui ? <path d={vui ? "M-22 -292 q7 -7 14 0 M8 -292 q7 -7 14 0" : "M-22 -292 q7 6 14 0 M8 -292 q7 6 14 0"} /> : <g><ellipse cx={-15} cy={-293} rx={7} ry={8} fill="#fff" strokeWidth={2.6} /><ellipse cx={15} cy={-293} rx={7} ry={8} fill="#fff" strokeWidth={2.6} /><circle cx={-15 + nhin * 3.4} cy={-292} r={3.6} fill={L} stroke="none" /><circle cx={15 + nhin * 3.4} cy={-292} r={3.6} fill={L} stroke="none" /></g>}
                    <path d={vui ? "M-24 -308 q9 -5 16 0 M8 -308 q7 -5 16 0" : "M-24 -304 l15 -6 M24 -304 l-15 -6"} /><path d={vui ? "M-9 -271 q9 9 18 0" : "M-7 -268 q7 -6 14 0"} />
                  </g>
                  <circle cx={-25} cy={-280} r={6} fill="#E88A80" opacity={0.5} /><circle cx={25} cy={-280} r={6} fill="#E88A80" opacity={0.5} />
                </g>
                {toc === 3 && <g fill={TOC} stroke={L} strokeWidth={4}><circle cx={-38} cy={-332} r={17} /><circle cx={38} cy={-332} r={17} /></g>}{(toc === 0 || toc === 1) && <circle cx={toc ? 30 : 0} cy={-346} r={17} fill={TOC} stroke={L} strokeWidth={4} />}
                <path d="M-43 -290 Q-48 -342 0 -342 Q48 -342 43 -290 Q32 -318 0 -318 Q-32 -318 -43 -290Z" fill={TOC} stroke={L} strokeWidth={4} />
              </g>}
            {i === 0 && <path d={sau ? "M-44 -312 Q0 -296 44 -312 L42 -288 Q0 -274 -42 -288Z" : "M-44 -306 Q-40 -346 0 -346 Q40 -346 44 -306 Q0 -334 -44 -306Z"} fill="#2E6A92" stroke={L} strokeWidth={4} />}
            {i === 16 && <g transform={sau ? "translate(26 -332)" : "translate(38 -326)"}><HoaNhai s={1.1} /></g>}
          </g>
        </g>
        {namTay && <g><circle cx={94} cy={-148} r={13} fill={da} stroke={L} strokeWidth={4} /></g>}
      </g>
      {sau && ghe && <Ghe khoa={-1} tre={tre} />}
      {!sau && ghe && khoa >= 0 && <g stroke={L} strokeWidth={4}><rect x={-66} y={-44 - (1 - khoa) * 26} width={132} height={13} fill={GO_L} /><rect x={-66} y={-26} width={132} height={13} fill={GO_L} /></g>}
    </g>
  );
};
/** Hình nhân rơm mặc áo con gái, ngồi ghế */
export const RomNgoi: React.FC<{ i?: number; sau?: boolean; do?: boolean }> = ({ i = 0, sau }) => {
  const ao = ["#D88A92", "#8AA8C8", "#E0C070", "#A890C0", "#90B890"][i % 5], R = "#DDB75E", RD = "#A07A30";
  return (
    <g strokeLinejoin="round">
      <ellipse cy={4} rx={92} ry={16} fill="#000" opacity={0.32} />{!sau && <Ghe khoa={-1} />}
      <path d="M-30 -110 L-34 -6 M-22 -110 L-18 -4 M28 -110 L34 -6 M20 -110 L20 -4" stroke={RD} strokeWidth={9} /><path d="M-26 -110 L-26 -8 M26 -110 L28 -8" stroke={R} strokeWidth={12} />
      <path d="M-50 -150 H50 L60 -66 Q0 -50 -60 -66Z" fill={ao} stroke={L} strokeWidth={4} /><path d="M-46 -244 Q0 -256 46 -244 L52 -138 H-52Z" fill={ao} stroke={L} strokeWidth={4} /><path d="M-14 -250 L0 -220 L14 -250" fill={R} stroke={L} strokeWidth={3} />
      {[-1, 1].map((k) => <g key={k}><path d={`M${k * 42} -226 L${k * 84} -178`} stroke={L} strokeWidth={30} strokeLinecap="round" /><path d={`M${k * 42} -226 L${k * 84} -178`} stroke={ao} strokeWidth={22} strokeLinecap="round" /><path d={`M${k * 84} -178 l${k * 26} 4 M${k * 84} -178 l${k * 22} 20 M${k * 84} -178 l${k * 8} 28 M${k * 84} -178 l${k * 28} -12`} stroke={R} strokeWidth={5} strokeLinecap="round" /></g>)}
      <g transform={`rotate(${(rnd(i) - 0.5) * 26} 0 -250)`}><path d="M-34 -330 Q-46 -280 -28 -254 H28 Q46 -280 34 -330 Q0 -352 -34 -330Z" fill={R} stroke={L} strokeWidth={4} />{[-22, -10, 2, 14, 24].map((x) => <path key={x} d={`M${x} -334 Q${x * 1.3} -290 ${x * 0.8} -256`} stroke={RD} strokeWidth={3} fill="none" />)}<path d="M-20 -336 l-10 -24 M-6 -340 l-4 -28 M8 -340 l6 -28 M22 -336 l14 -20" stroke={R} strokeWidth={7} strokeLinecap="round" /><path d="M-40 -306 Q0 -294 40 -306 M-30 -262 H30" stroke="#8A3A2A" strokeWidth={6} fill="none" /></g>
      {sau && <Ghe khoa={-1} />}
    </g>
  );
};

/* ---------- Mâm cỗ: gốc (0,0) tâm mặt mâm. huong 0..1 độ dài cây hương. tro 0..1 thành tro ---------- */
export const MamCoLon: React.FC<{ s?: number; huong?: number; tro?: number; chan?: boolean; roi?: boolean }> = ({ s = 1, huong = 1, tro = 0, chan = true }) => {
  const g = (c: string) => (tro >= 1 ? "#6E6A72" : c), x = 1 - tro * 0.45, hh = 40 + 190 * huong;
  const ha = (px: number, py: number, n: React.ReactNode) => <g transform={`translate(${px} ${py}) scale(1 ${x})`}>{n}</g>;
  return (
    <g transform={`scale(${s})`} stroke={L} strokeWidth={4} strokeLinejoin="round">
      {chan && <g><ellipse cy={104} rx={170} ry={40} fill="#000" opacity={0.35} stroke="none" /><path d="M-130 20 L-112 100 H112 L130 20Z" fill="#7A2220" /><path d="M-96 34 Q-70 84 -44 34 Q-18 84 8 34 Q34 84 60 34 Q84 80 104 34" fill="none" stroke="#D9A93C" strokeWidth={5} /></g>}
      <path d="M-176 0 Q-170 34 0 46 Q170 34 176 0Z" fill="#8A2A24" /><ellipse rx={176} ry={50} fill={g("#B8382E")} /><ellipse rx={152} ry={40} fill={g("#8A2A24")} strokeWidth={3} />
      {/* hương to giữa mâm */}
      {huong > 0 && <g><path d="M-30 -8 L-24 -44 H24 L30 -8Z" fill={g("#C9A040")} /><rect x={-9} y={-44 - hh} width={18} height={hh} fill="#A8482E" strokeWidth={3.5} /><rect x={-9} y={-44 - hh} width={18} height={16} fill="#FFB44A" strokeWidth={3} /><g stroke="none"><Quang x={0} y={-40 - hh} r={64} o={0.7} /></g><KhoiBay x={0} y={-48 - hh} h={230} w={8} /></g>}
      {ha(-104, -10, <g><path d="M-38 0 Q-34 -46 0 -48 Q34 -46 38 0Z" fill={g("#E0602E")} />{!tro && <path d="M-20 -22 q4 -4 8 0 M0 -34 q4 -4 8 0 M14 -16 q4 -4 8 0" strokeWidth={2.5} fill="none" />}</g>)}
      {ha(-44, 16, <g><path d="M-38 0 Q-50 -36 -14 -44 Q20 -50 38 -22 Q46 -6 36 0Z" fill={g("#E8B250")} /><path d="M-30 -38 Q-44 -66 -26 -70 Q-10 -68 -12 -44" fill={g("#E8B250")} />{!tro && <path d="M-34 -70 l4 -10 l6 8 l6 -8 l2 12" fill="#D23A2E" strokeWidth={3} />}</g>)}
      {ha(58, 18, <g><rect x={-32} y={-34} width={46} height={34} fill={g("#4E8A48")} /><rect x={-6} y={-30} width={44} height={32} fill={g("#5E9A52")} />{!tro && <path d="M16 -30 v32 M-6 -14 h44" stroke="#E6D8A0" strokeWidth={3} />}</g>)}
      {ha(112, -8, <g><path d="M-16 0 V-30 Q-18 -44 -7 -52 V-66 H7 V-52 Q18 -44 16 -30 V0Z" fill={g("#E8F0EE")} />{!tro && <path d="M-14 -24 q14 8 28 0" stroke="#3A6AA8" strokeWidth={4} fill="none" />}</g>)}
      {ha(66, -22, <g>{[[-14, 0], [12, 0], [0, -20]].map(([a, b], k) => <circle key={k} cx={a} cy={b - 10} r={15} fill={g(["#E8862E", "#D23A2E", "#E0B030"][k])} strokeWidth={3} />)}</g>)}
      {tro > 0 && <g stroke="none" fill="#8E8A94">{[-110, -50, 10, 70, 120].map((a, k) => <ellipse key={a} cx={a} cy={6 + (k % 2) * 12} rx={46} ry={12} opacity={0.8 * tro} />)}</g>}
    </g>
  );
};

/* ---------- Vòng 17 ghế ---------- */
export const viTri = (i: number, cx: number, cy: number, rx: number, ry: number) => { const a = -Math.PI / 2 - 0.16 + (i * 2 * Math.PI) / 17, sn = Math.sin(a), cs = Math.cos(a); return { x: cx + rx * cs, y: cy + ry * sn, t: (sn + 1) / 2, sau: sn > 0.42, nhin: -cs }; };
export const Vong: React.FC<{ cx?: number; cy?: number; rx?: number; ry?: number; s0?: number; s1?: number; ve: (i: number, p: ReturnType<typeof viTri>) => React.ReactNode; giua?: React.ReactNode }> = ({ cx = 540, cy = 1230, rx = 420, ry = 320, s0 = 0.58, s1 = 0.86, ve, giua }) => {
  const ds = Array.from({ length: 17 }).map((_, i) => ({ i, p: viTri(i, cx, cy, rx, ry) })).sort((a, b) => a.p.y - b.p.y);
  const G = ({ i, p }: (typeof ds)[0]) => <g key={i} transform={`translate(${p.x} ${p.y}) scale(${s0 + (s1 - s0) * p.t})`}>{ve(i, p)}</g>;
  return <g>{ds.filter((d) => d.p.y <= cy + 40).map(G)}{giua}{ds.filter((d) => d.p.y > cy + 40).map(G)}</g>;
};

/* ---------- Ngựa trắng và khối sáng trên lưng. Khung vẽ ~1000x900, quay đầu sang trái.
 * Cả mình, cổ, đầu, chân vẽ hai lượt (nét trước, nền sau) nên liền một khối, không lộ chỗ ghép. ---------- */
export const NguaTrang: React.FC<{ dau?: number; nguoi?: boolean }> = ({ dau = 0, nguoi = true }) => {
  const f = useCurrentFrame(), w = (k: number, a = 12) => Math.sin(f / 11 + k) * a, buoc = Math.sin(f / 13);
  const N = "#F6F9FF", B = "#C3D0F0", V = "#8496D2", tron = { strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  /** chân: đùi, ống, cổ chân, móng; g1 góc đùi, g2 gập gối, g3 gập cổ chân */
  const Chan: React.FC<{ x: number; y: number; g1: number; g2: number; g3: number; net?: boolean; c: string; to?: number }> = ({ x, y, g1, g2, g3, net, c, to = 1 }) => {
    const p = net ? { fill: V, stroke: V, strokeWidth: 13, ...tron } : { fill: c, stroke: "none" };
    return <g transform={`translate(${x} ${y}) rotate(${g1})`}><path d={`M${-62 * to} -60 Q${-64 * to} 70 -26 178 Q0 198 26 178 Q${52 * to} 70 ${64 * to} -60 Q0 -110 ${-62 * to} -60Z`} {...p} /><g transform={`translate(0 176) rotate(${g2})`}><path d="M-27 -10 Q-30 24 -17 60 Q-14 110 -20 146 Q0 162 20 146 Q15 110 17 60 Q30 24 27 -10 Q0 -32 -27 -10Z" {...p} /><g transform={`translate(0 146) rotate(${g3})`}><path d="M-20 -6 L-22 36 H24 L20 -6Z" {...p} /><path d="M-23 34 L-34 74 H32 L25 34Z" {...(net ? p : { fill: "#E2BE62", stroke: "none" })} /></g></g></g>;
  };
  const sau = (net: boolean) => <g><Chan x={770} y={500} g1={-26 + buoc * 7} g2={44} g3={-16} net={net} c={B} to={1.15} /><Chan x={392} y={510} g1={34 - buoc * 8} g2={-66} g3={-22} net={net} c={B} /></g>;
  const THAN = "M240 400 Q232 520 330 566 Q440 604 560 590 Q660 580 716 548 Q790 590 850 540 Q920 470 884 372 Q852 296 752 296 Q668 304 590 330 Q500 346 430 300 Q340 250 270 300 Q236 340 240 400Z";
  const truoc = (net: boolean) => { const p = net ? { fill: V, stroke: V, strokeWidth: 13, ...tron } : { fill: N, stroke: "none" }; return (
    <g><path d={THAN} {...p} /><Chan x={806} y={470} g1={12 - buoc * 7} g2={26} g3={-14} net={net} c={N} to={1.3} /><Chan x={318} y={480} g1={62 + buoc * 9} g2={-96} g3={-26} net={net} c={N} to={1.05} />
      <g transform={`rotate(${dau + w(0, 1.4)} 360 400)`}>
        <path d="M244 420 Q206 330 222 250 Q226 200 262 150 L352 120 Q432 190 456 316 Q462 380 420 440 Q330 500 244 420Z" {...p} />
        <path d="M344 112 Q272 78 218 132 Q170 190 104 262 Q74 298 88 336 Q106 368 150 356 Q206 338 250 318 Q318 296 350 226 Q372 160 344 112Z" {...p} /><path d="M292 112 Q276 54 296 20 Q336 54 340 112Z M330 114 Q330 62 354 34 Q384 78 366 134Z" {...p} /></g></g>); };
  const ao = (net: boolean) => { const p = net ? { fill: "#E9C25A", stroke: "#E9C25A", strokeWidth: 9, ...tron } : { fill: "url(#mcThanh)", stroke: "none" }; return (
    <g>
      {/* tà áo bay */}{[0, 1, 2].map((k) => <path key={k} d={`M640 ${150 + k * 60} Q${760 + w(k)} ${130 + k * 62} ${850 + w(k + 1, 22)} ${170 + k * 54 + w(k, 16)} Q${930 + w(k + 2, 20)} ${196 + k * 50} ${1010 - k * 30 + w(k + 2, 26)} ${150 + k * 70} Q${930 + w(k)} ${270 + k * 52} ${820 + w(k + 1)} ${264 + k * 50} Q${720} ${270 + k * 40} 630 ${290 + k * 24}Z`} {...p} opacity={net ? 1 : 0.94} />)}
      <path d="M560 76 Q600 92 646 76 L652 108 Q700 124 706 190 Q708 280 690 350 Q610 380 528 348 Q520 250 524 176 Q530 122 556 108Z" {...p} />
      {/* chân người bên này, tà áo phủ */}<path d="M532 310 Q476 360 462 416 Q470 470 500 520 L486 566 Q480 586 504 588 H566 Q576 566 560 540 Q556 470 570 430 Q650 420 690 340 Q610 290 532 310Z" {...p} />
      {/* tay cầm cương */}<path d="M548 120 Q508 150 496 214 Q460 226 424 224 Q402 232 412 250 Q470 268 516 252 Q548 222 574 168Z" {...p} />
      <path d="M600 -56 Q660 -56 660 14 Q656 82 602 88 Q548 82 544 14 Q544 -56 600 -56Z" {...p} /></g>); };
  return (
    <g>
      <defs><radialGradient id="mcThanh" gradientUnits="userSpaceOnUse" cx={600} cy={110} r={480}><stop offset="0" stopColor="#FFFFFF" /><stop offset=".45" stopColor="#FFF8DC" /><stop offset="1" stopColor="#FFE08A" /></radialGradient>
        <linearGradient id="mcBung" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stopColor="#A9BBE8" stopOpacity={0} /><stop offset="1" stopColor="#A9BBE8" stopOpacity={0.75} /></linearGradient></defs>
      <Quang x={520} y={360} r={760} c="#CFE0FF" o={0.75} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M850 350 Q${960 + w(k) + k * 14} ${270 + k * 34} ${1040 + w(k + 1, 18)} ${390 + k * 60} Q${1086 + w(k + 2, 22)} ${540 + k * 46} ${1016 + w(k + 3, 30) - k * 26} ${690 + k * 34} Q${1004 + k * 8} ${550 + k * 20} ${940 - k * 8} ${470 + k * 14} Q890 ${430 + k * 8} 850 ${400}Z`} fill={k % 2 ? "#DFE8FF" : "#FFFFFF"} stroke={V} strokeWidth={5} strokeLinejoin="round" />)}
      {sau(true)}{sau(false)}{truoc(true)}{truoc(false)}
      <path d={THAN} fill="url(#mcBung)" />
      <path d="M716 548 Q694 480 730 420 M852 560 Q880 520 884 470 M318 560 Q372 520 380 450" fill="none" stroke="#B4C3EC" strokeWidth={8} {...tron} />
      <g transform={`rotate(${dau + w(0, 1.4)} 360 400)`}>
        <path d="M250 318 Q300 300 334 254" fill="none" stroke="#B4C3EC" strokeWidth={8} {...tron} />
        <path d="M228 172 Q250 152 274 172 Q252 194 228 172Z" fill="#26305E" /><circle cx={246} cy={168} r={5} fill="#fff" /><path d="M220 160 Q246 136 280 160" fill="none" stroke={V} strokeWidth={7} {...tron} />
        <ellipse cx={108} cy={304} rx={8} ry={13} fill="#7A8CC8" transform="rotate(34 108 304)" /><path d="M96 338 Q130 338 158 318" fill="none" stroke={V} strokeWidth={6} {...tron} />
        <path d="M126 240 Q168 268 178 342 M212 140 Q214 230 262 304 M178 300 Q230 270 246 262" fill="none" stroke="#E0B64A" strokeWidth={10} {...tron} /><circle cx={172} cy={304} r={11} fill="#F2D27A" stroke="#C79A34" strokeWidth={4} />
        <path d={`M180 306 Q290 ${330 + w(1, 5)} 424 238`} fill="none" stroke="#E0B64A" strokeWidth={8} {...tron} />
        {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${346 + k * 22} ${104 + k * 54} Q${430 + w(k, 8) + k * 14} ${74 + k * 50} ${510 + w(k + 1, 18) + k * 4} ${146 + k * 48} Q${476 + w(k + 2, 10)} ${164 + k * 52} ${424 + k * 10} ${200 + k * 50} Q${376 + k * 16} ${172 + k * 54} ${346 + k * 22} ${104 + k * 54}Z`} fill={k % 2 ? "#DFE8FF" : "#FFFFFF"} stroke={V} strokeWidth={5} strokeLinejoin="round" />)}
        <path d="M350 100 Q280 88 238 150 Q272 140 296 164 Q344 150 366 122Z" fill="#E9F0FF" stroke={V} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {/* Đức Thánh: khối sáng có dáng người cưỡi, áo bay, không mặt, không mũ (chưa có nguồn tả) */}
      {nguoi && <g><Quang x={600} y={110} r={430} c="#FFE9A8" o={0.95} />
        {Array.from({ length: 18 }).map((_, k) => { const a = (k / 18) * Math.PI * 2 + f / 260, r1 = 170, r2 = 290 + (k % 2) * 90 + w(k, 14); return <path key={k} d={`M${602 + Math.cos(a) * r1} ${16 + Math.sin(a) * r1} L${602 + Math.cos(a) * r2} ${16 + Math.sin(a) * r2}`} stroke="#FFF3C4" strokeWidth={k % 2 ? 5 : 9} strokeLinecap="round" opacity={0.6} />; })}
        {ao(true)}{ao(false)}<path d="M548 176 Q560 250 534 310 M690 340 Q650 400 574 426 M640 120 Q664 220 650 320" fill="none" stroke="#F0CC6A" strokeWidth={6} opacity={0.75} {...tron} /><Quang x={602} y={16} r={150} c="#FFFFFF" o={1} /></g>}
    </g>
  );
};

/** nắm hai ngón (cái, trỏ) kẹp vật ở (0,0), cổ tay ở dưới */
export const TayKep: React.FC<{ da?: string; tay?: string; s?: number; r?: number; x?: number; y?: number; flip?: boolean }> = ({ da = "#B9825C", tay = "#6E5138", s = 1, r = 0, x = 0, y = 0, flip }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} stroke={L} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-70 330 L-50 210 H110 L150 330 L170 620 H-110Z" fill={tay} /><path d="M-60 290 H140" stroke="#000" opacity={0.3} />
    <path d="M-54 236 Q-84 150 -60 96 Q0 60 96 84 Q146 130 118 236Z" fill={da} />
    {[0, 1, 2].map((k) => <path key={k} d={`M${22 + k * 34} ${96 + k * 10} Q${26 + k * 36} ${36 + k * 14} ${52 + k * 34} ${40 + k * 16} Q${84 + k * 28} ${50 + k * 18} ${72 + k * 28} ${128 + k * 8}`} fill={da} />)}
    <path d="M-52 120 Q-74 40 -34 -2 Q-12 -14 -4 8 Q-14 60 2 116Z" fill={da} /><path d="M2 118 Q-6 50 8 4 Q20 -16 38 0 Q52 50 48 116" fill={da} />
    <path d="M-30 14 q10 -10 20 2 M14 12 q10 -10 18 2" strokeWidth={4} fill="none" /><path d="M-40 70 q12 6 22 2 M10 66 q16 6 30 2" strokeWidth={4} fill="none" opacity={0.6} />
  </g>
);
/** cái nêm gỗ nhỏ, dài 2*h dọc, gốc giữa */
export const Nem: React.FC<{ x?: number; y?: number; r?: number; s?: number; tuoi?: boolean }> = ({ x = 0, y = 0, r = 0, s = 1, tuoi }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={L} strokeWidth={6} strokeLinejoin="round"><path d="M-22 -60 H22 L14 60 H-14Z" fill={tuoi ? "#C8C07A" : "#D8A860"} /><path d="M22 -60 L34 -50 L24 56 L14 60Z" fill={tuoi ? "#8E8A4A" : "#9A6E36"} /><path d="M-10 -46 L-6 46 M6 -48 L4 46" stroke={tuoi ? "#7E8A3E" : "#9A6E36"} strokeWidth={3} fill="none" /></g>
);
/** đôi giày quan: gốc gót ở (0,0), mũi về bên trái */
export const GiayQuan: React.FC<{ s?: number; nhac?: number }> = ({ s = 1, nhac = 0 }) => (
  <g transform={`scale(${s})`} stroke={L} strokeWidth={6} strokeLinejoin="round">
    {[1, 0].map((k) => (
      <g key={k} transform={`translate(${k * 120 - 20} ${k ? -14 : 0}) rotate(${(k ? nhac : -nhac) * 12}) translate(0 ${-Math.max(0, k ? nhac : -nhac) * 46})`}>
        <path d="M-60 -420 L80 -420 L64 -60 H-54Z" fill="#1E1A26" /><path d="M-220 -22 Q-240 -96 -196 -92 Q-120 -104 -62 -150 H66 L72 -22Z" fill="#26212E" /><path d="M-222 -20 H74 V14 H-190 Q-228 10 -222 -20Z" fill="#EDE6DA" /><path d="M-180 -78 Q-120 -84 -70 -118" stroke="#D9A93C" strokeWidth={6} fill="none" /><path d="M-58 -150 H66" stroke="#4A4254" /><path d="M-20 -400 L-30 -160 M30 -400 L28 -160" stroke="#3A3446" strokeWidth={8} fill="none" />
      </g>
    ))}
    <path d="M-110 -1000 H250 L268 -330 Q210 -300 150 -330 Q90 -296 30 -330 Q-40 -300 -126 -336Z" fill={TIA} /><path d="M-126 -372 Q-40 -336 30 -366 Q90 -332 150 -366 Q210 -336 268 -366 L268 -330 Q210 -300 150 -330 Q90 -296 30 -330 Q-40 -300 -126 -336Z" fill="#D9A93C" /><path d="M-40 -900 L-60 -380 M60 -900 L70 -380 M170 -900 L190 -380" stroke="#3A1E4E" strokeWidth={10} fill="none" />
    {[[0, -560], [130, -520], [40, -720], [190, -700]].map(([x, y], i) => <g key={i} stroke="#B98AD8" strokeWidth={5} fill="none"><circle cx={x} cy={y} r={34} /><path d={`M${x - 20} ${y} q20 -26 40 0 q-20 26 -40 0`} /></g>)}
  </g>
);
/** Mặt ông Thạc nhìn thẳng, bán kính 200, tâm (0,0). mieng: che = bịt miệng, nem = ngậm nêm, can = cắn nêm ngửa lên, hahoc */
export const MatThac: React.FC<{ mieng?: "che" | "nem" | "can" | "thuong" | "gay"; nhin?: [number, number]; to?: boolean; hoi?: boolean }> = ({ mieng = "thuong", nhin = [0, 0], to, hoi = true }) => {
  const f = useCurrentFrame(), da = "#B9825C", dd = "#8E5E3E";
  return (
    <g stroke={L} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <circle cx={120} cy={-190} r={56} fill="#4A444A" /><ellipse cx={-196} cy={10} rx={30} ry={44} fill={da} /><ellipse cx={196} cy={10} rx={30} ry={44} fill={da} />
      <path d="M-190 -20 Q-196 -200 0 -204 Q196 -200 190 -20 Q188 110 110 176 Q0 226 -110 176 Q-188 110 -190 -20Z" fill={da} /><path d="M120 -170 Q196 -110 190 -20 Q188 110 110 176 Q60 200 20 204 Q150 120 140 -20 Q140 -110 120 -170Z" fill="#000" opacity={0.12} stroke="none" />
      <path d="M-196 -30 Q-206 -216 0 -220 Q206 -216 196 -30 Q170 -126 90 -140 Q0 -104 -90 -140 Q-170 -126 -196 -30Z" fill="#4A444A" /><path d="M-120 -170 Q-60 -196 0 -196 M40 -192 Q110 -184 150 -140" stroke="#8A8288" strokeWidth={6} fill="none" />
      <path d="M-90 -96 Q0 -116 90 -96 M-70 -74 Q0 -90 70 -74" stroke={dd} strokeWidth={6} fill="none" />
      {[-1, 1].map((k) => <g key={k}><ellipse cx={k * 74} cy={-6} rx={to ? 42 : 36} ry={to ? 36 : 26} fill="#FBF6EA" /><circle cx={k * 74 + nhin[0] * 16} cy={-6 + nhin[1] * 14} r={to ? 13 : 15} fill={L} stroke="none" /><circle cx={k * 74 + nhin[0] * 16 + 5} cy={-11 + nhin[1] * 14} r={4} fill="#fff" stroke="none" /><path d={`M${k * 116} -44 Q${k * 80} -66 ${k * 34} -48`} strokeWidth={13} stroke="#4A444A" fill="none" /><path d={`M${k * 40} 34 Q${k * 76} 46 ${k * 108} 30 M${k * 112} 8 l${k * 22} -8 M${k * 112} 18 l${k * 24} 6`} stroke={dd} strokeWidth={5} fill="none" /></g>)}
      <path d="M-8 -4 Q-34 52 -22 62 Q0 74 22 62" fill="none" stroke={dd} strokeWidth={8} /><path d="M-54 70 Q-70 110 -52 140 M54 70 Q70 110 52 140" fill="none" stroke={dd} strokeWidth={6} />
      {Array.from({ length: 40 }).map((_, i) => { const a = 0.3 + (i / 39) * 2.55, r = 150 + (i % 3) * 16; return <path key={i} d={`M${Math.cos(a) * r} ${Math.sin(a) * r} l0 9`} stroke="#5A5258" strokeWidth={5} />; })}
      {mieng === "thuong" && <path d="M-44 118 Q0 106 44 118" fill="none" />}
      {(mieng === "nem" || mieng === "can") && <path d="M-72 104 Q0 84 72 104 Q66 154 0 158 Q-66 154 -72 104Z" fill="#4A1E24" />}
      {mieng === "nem" && Array.from({ length: 11 }).map((_, i) => <Nem key={i} x={-60 + i * 12} y={128 + (i % 3) * 12} r={-46 + i * 9.4} s={0.62} />)}
      {mieng === "gay" && <g><path d="M-74 96 Q0 80 74 96 Q70 172 0 176 Q-70 172 -74 96Z" fill="#4A1E24" /><path d="M-64 98 h30 v26 h-24Z M-30 95 h28 v28 h-28Z M36 97 h28 l-6 24 h-22Z" fill="#F6EEDC" strokeWidth={5} /></g>}
      {hoi && [0, 1, 2].map((k) => { const t = ((f + k * 27) % 80) / 80; return <path key={k} d={`M${[-150, 146, -118][k]} ${-70 + t * 160} q-10 18 0 24 q10 -6 0 -24Z`} fill="#BFE0F2" strokeWidth={3.5} opacity={1 - t * 0.5} />; })}
      {mieng === "che" && <g><path d="M-320 330 Q-250 190 -130 150 L-40 250 Q-110 340 -120 420 H-330Z" fill="#6E5138" /><path d="M-140 168 Q-130 92 -60 82 L92 70 Q122 74 118 100 Q150 104 140 134 Q150 160 112 166 Q108 190 60 188 L-20 206 Q-100 226 -140 168Z" fill={da} /><path d="M-10 106 L118 100 M0 138 L138 134 M4 168 L110 166" stroke={dd} strokeWidth={6} /></g>}
    </g>
  );
};
/** Ông Thạc bò sát đất, nhìn ngang, đầu về bên phải. dài ~560, gốc ở bụng chạm đất */
export const ThacBo: React.FC<{ nem?: boolean; s?: number }> = ({ nem, s = 1 }) => {
  const f = useCurrentFrame(), b = Math.sin(f / 8), da = "#B9825C";
  const ong = (d: string, c: string, w: number) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={L} strokeWidth={w + 10} /><path d={d} stroke={c} strokeWidth={w} /></g>;
  return (
    <g transform={`scale(${s})`} stroke={L} strokeWidth={6} strokeLinejoin="round">
      <ellipse cx={-20} cy={6} rx={330} ry={16} fill="#000" opacity={0.4} stroke="none" />
      {ong(`M-130 -46 Q-200 ${-70 - b * 26} -250 -22 L-340 -16`, "#3A2E28", 40)}<ellipse cx={-352} cy={-16} rx={26} ry={13} fill={da} />
      {ong(`M100 -52 Q150 -20 ${196 + b * 24} -12`, "#5A4230", 34)}<circle cx={212 + b * 24} cy={-12} r={15} fill={da} />
      <path d="M-160 -30 Q-150 -96 -40 -98 Q80 -110 130 -84 Q150 -40 110 -16 H-130 Q-160 -14 -160 -30Z" fill="#6E5138" /><path d="M-60 -96 Q-70 -50 -50 -18 M40 -102 Q30 -50 50 -18" stroke="#4E3826" fill="none" /><path d="M-160 -30 Q-156 -70 -110 -90 L-96 -16 H-130 Q-160 -14 -160 -30Z" fill="#3A2E28" />
      {ong(`M-140 -34 Q-190 ${-60 + b * 30} -230 -14 L-310 -12`, "#4A3C32", 42)}<ellipse cx={-324} cy={-12} rx={28} ry={14} fill={da} />
      {ong(`M110 -60 Q190 -50 ${250 - b * 24} -10`, "#7E5E42", 34)}<circle cx={266 - b * 24} cy={-10} r={16} fill={da} />
      <g transform={`translate(186 -104) rotate(${6 + b * 2})`}><circle cx={-52} cy={-34} r={22} fill="#4A444A" /><circle r={56} fill={da} /><path d="M-56 4 Q-62 -60 4 -60 Q44 -58 52 -24 Q20 -38 -4 -30 Q-22 10 -40 30Z" fill="#4A444A" /><ellipse cx={-10} cy={6} rx={9} ry={14} fill={da} /><ellipse cx={30} cy={-6} rx={9} ry={10} fill="#FBF6EA" strokeWidth={4} /><circle cx={33} cy={-5} r={4.5} fill={L} stroke="none" /><path d="M20 -24 L42 -20" strokeWidth={7} stroke="#4A444A" /><path d="M54 -2 Q70 10 52 16" fill={da} />{nem ? <g><Nem x={50} y={32} r={70} s={0.42} /><Nem x={48} y={40} r={96} s={0.42} /><Nem x={42} y={46} r={120} s={0.42} /></g> : <path d="M28 34 L46 30" />}<path d="M10 40 l2 6 M22 44 l2 5 M0 34 l1 6" stroke="#5A5258" strokeWidth={4} /></g>
    </g>
  );
};
/** Sân đá: phiến lát phối cảnh từ y0 xuống */
export const SanDa: React.FC<{ y0?: number; c?: string; d?: string; l?: string }> = ({ y0 = 820, c = "#39415F", d = "#252B46", l = "#59618A" }) => (
  <g><rect y={y0} width={1080} height={1920 - y0} fill={c} />
    {Array.from({ length: 11 }).map((_, r) => { const y = y0 + (1920 - y0) * Math.pow(r / 11, 1.6), h = (1920 - y0) * (Math.pow((r + 1) / 11, 1.6) - Math.pow(r / 11, 1.6)), w = 90 + r * 34; return <g key={r}>{Array.from({ length: Math.ceil(1300 / w) }).map((_, k) => <path key={k} d={`M${k * w - (r % 2) * w * 0.5 - 60 + 5} ${y + 4} h${w - 10} l${4 - r} ${h - 8} h${-w + 12}Z`} fill={rnd(r * 31 + k) > 0.6 ? l : rnd(r * 17 + k) > 0.5 ? d : c} opacity={0.42} />)}<path d={`M0 ${y} H1080`} stroke={d} strokeWidth={3 + r * 0.5} opacity={0.75} /></g>; })}
  </g>
);
