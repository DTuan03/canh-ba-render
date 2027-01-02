import React from "react";

/** Dàn nhân vật Ngăn Kéo Nhà Mình, vẽ cả người, có khớp tay chân (30/12/2026): Nam (đi làm về), Hà (vợ, đồ bộ hoa), bác bảo vệ.
 *  Gốc (0,0) giữa hai bàn chân, cao khoảng 850. Chỉ cần cho biết bàn tay, bàn chân ở đâu. */
export type P = [number, number];
export const N = "#241C2B", V = { stroke: N, strokeWidth: 9, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export type Ve = "thuong" | "vui" | "ngac" | "lang" | "nghi" | "gian" | "guong";
export type Mat = { nhin?: number; doc?: number; ve?: Ve; nham?: number; mom?: number; hoi?: boolean; toc?: string; kinh?: boolean };
const khop = (a: P, b: P, l1: number, l2: number, dau: number): [P, P] => {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = l1 + l2 - 1;
  if (d > m) { dx *= m / d; dy *= m / d; d = m; }
  const c = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - c * c));
  return [[a[0] + (dx * c) / d - (dau * h * dy) / d, a[1] + (dy * c) / d + (dau * h * dx) / d], [a[0] + dx, a[1] + dy]];
};
const Ong: React.FC<{ p: P[]; w: number; c: string }> = ({ p, w, c }) => { const d = `M${p.map((q) => q.join(" ")).join(" L")}`; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={N} strokeWidth={w + 17} /><path d={d} stroke={c} strokeWidth={w} /></g>; };
const BO = {
  nam: { da: "#F2C096", daT: "#D9996F", ao: "#8EC3E6", aoT: "#5E97C2", quan: "#39415E", giay: "#5A3A2A", dai: 58 },
  ha: { da: "#F7CDA8", daT: "#E0A27C", ao: "#F0708A", aoT: "#C94C69", quan: "#F0708A", giay: "#3FA79A", dai: 54 },
  bac: { da: "#DDA27A", daT: "#B97B55", ao: "#6FA7C9", aoT: "#4A7E9F", quan: "#27344A", giay: "#20222C", dai: 60 },
  hung: { da: "#E9B48C", daT: "#C78A62", ao: "#5FB08A", aoT: "#3C8263", quan: "#6B5A48", giay: "#3A2A22", dai: 62 },
  tay: { da: "#F9CDB8", daT: "#E59C84", ao: "#F2B632", aoT: "#C4891A", quan: "#3E6FA3", giay: "#2B2B33", dai: 62 },
  con: { da: "#F9D2AE", daT: "#E3A67F", ao: "#FFFFFF", aoT: "#B9CBDD", quan: "#2F5FA8", giay: "#E4572E", dai: 54 },
  bi: { da: "#3B2340", daT: "#3B2340", ao: "#3B2340", aoT: "#3B2340", quan: "#3B2340", giay: "#3B2340", dai: 56 },
} as const;
export type Ai = keyof typeof BO;
const Hoa: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} fill="#FFF3D8">{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={10 * Math.cos(q / 57.3)} cy={10 * Math.sin(q / 57.3)} r={8} />)}<circle r={6} fill="#F5B83D" /></g>;

/** Mặt: gốc giữa đầu, đầu cao khoảng 270 */
export const Dau: React.FC<{ ai: Ai } & Mat> = ({ ai, nhin = 0, doc = 0, ve = "thuong", nham = 0, mom = 0, hoi, toc, kinh }) => {
  const c = BO[ai], u = nhin * 20, w = doc * 14, to = ve === "ngac" ? 1.22 : ve === "nghi" ? 0.62 : ve === "lang" ? 0.8 : 1;
  const may: Record<Ve, [number, number]> = { thuong: [-6, 0], vui: [-12, -2], ngac: [-26, -4], lang: [-4, -6], nghi: [6, 8], gian: [2, 16], guong: [-14, -12] };
  const [my, mq] = may[ve];
  if (ai === "bi") return <g><path d="M-128 60 Q-170 -160 0 -166 Q170 -160 132 70 Q150 190 96 214 L-96 214 Q-150 190 -128 60Z" fill={c.da} /></g>;
  return <g>
    {ai === "ha" && <g><circle cx={-14 - u * 0.5} cy={-168} r={58} fill="#3A2530" {...V} /><path d={`M${-52 - u * 0.5} -178 q34 -26 70 -4`} fill="none" stroke="#6B4656" strokeWidth={9} strokeLinecap="round" /><path d="M-128 20 Q-152 -150 0 -152 Q152 -150 128 20 L118 84 H-118Z" fill="#3A2530" {...V} /></g>}
    {ai === "con" && <g>{[-1, 1].map((k) => <g key={k}><path d={`M${k * 104} -40 Q${k * 190} -70 ${k * 184} 30 Q${k * 170} 74 ${k * 142} 40 Q${k * 150} -10 ${k * 104} -10Z`} fill="#2E2029" {...V} /><circle cx={k * 116} cy={-30} r={17} fill="#FFD94F" {...V} strokeWidth={6} /></g>)}</g>}
    <ellipse cx={-116 - u * 0.3} cy={22} rx={25} ry={31} fill={c.da} {...V} /><ellipse cx={116 - u * 0.3} cy={22} rx={25} ry={31} fill={c.da} {...V} />
    <path d="M-114 -30 Q-120 66 -74 110 Q-34 140 0 140 Q34 140 74 110 Q120 66 114 -30 Q92 -126 0 -126 Q-92 -126 -114 -30Z" fill={c.da} {...V} />
    <path d="M70 -90 Q112 -40 106 26 Q100 78 66 108 Q36 130 4 134 Q92 100 84 -10 Q82 -60 70 -90Z" fill={c.daT} opacity={0.4} />
    <g transform={`translate(${u} ${w})`}>
      <ellipse cx={-70} cy={58} rx={22} ry={13} fill="#F07A6A" opacity={0.38} /><ellipse cx={70} cy={58} rx={22} ry={13} fill="#F07A6A" opacity={0.38} />
      {[-45, 45].map((x) => nham > 0.6 ? <path key={x} d={`M${x - 25} 14 Q${x} 28 ${x + 25} 14`} fill="none" {...V} /> : <g key={x}><ellipse cx={x} cy={10} rx={26 * (ve === "ngac" ? 1.1 : 1)} ry={29 * to * (1 - nham)} fill="#fff" stroke={N} strokeWidth={6} /><g transform={`translate(${x + nhin * 11} ${11 + doc * 9})`}><circle r={ve === "ngac" ? 10 : 14.5} fill="#5A3324" /><circle r={7.5} fill={N} /><circle cx={-5} cy={-6} r={5} fill="#fff" /></g><path d={`M${x - 28} ${8 - 14 * to} Q${x} ${-10 - 26 * to} ${x + 28} ${8 - 14 * to}`} fill={to < 0.9 ? c.da : "none"} {...V} strokeWidth={10} />{ai === "ha" && <path d={x < 0 ? `M${x - 27} ${6 - 14 * to} l-13 -10` : `M${x + 27} ${6 - 14 * to} l13 -10`} {...V} strokeWidth={8} />}</g>)}
      {ai === "nam" && <path d="M-64 46 Q-46 55 -28 46 M28 46 Q46 55 64 46" stroke={c.daT} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {[-1, 1].map((k) => <path key={k} d={`M${k * 74} ${-44 + my - mq * 0.7} Q${k * 48} ${-58 + my} ${k * 22} ${-44 + my + mq}`} fill="none" stroke={ai === "bac" ? "#8C8A90" : N} strokeWidth={ai === "ha" ? 9 : 14} strokeLinecap="round" />)}
      <path d={`M${-2 + nhin * 5} 40 q${nhin < 0 ? -15 : 15} 13 0 20`} fill="none" stroke={c.daT} strokeWidth={8} strokeLinecap="round" />
      {ai === "tay" && <path d="M-92 34 Q-84 74 -40 72 Q0 52 40 72 Q84 74 92 34 Q104 150 0 160 Q-104 150 -92 34Z" fill="#D9762E" {...V} strokeWidth={7} />}
      {kinh && <g fill="#DDF3FB" fillOpacity={0.35} {...V} strokeWidth={7}><rect x={-80} y={-22} width={70} height={62} rx={20} /><rect x={10} y={-22} width={70} height={62} rx={20} /><path d="M-10 2 H10" /></g>}
      {ai === "bac" && <path d="M-50 86 Q-26 56 0 72 Q26 56 50 86 Q24 92 0 84 Q-24 92 -50 86Z" fill="#B9B6BA" {...V} strokeWidth={7} />}
      <g transform={ai === "bac" ? "translate(0 14)" : undefined}>{mom > 0.08 || ve === "ngac" ? <g><ellipse cx={0} cy={94} rx={ve === "ngac" ? 17 : 23} ry={ve === "ngac" ? 22 : 5 + 17 * mom} fill="#7A2A2C" {...V} strokeWidth={7} />{(mom > 0.4 || ve === "ngac") && <ellipse cx={0} cy={ve === "ngac" ? 107 : 95 + 12 * mom} rx={11} ry={6} fill="#F0868A" />}</g>
        : ve === "guong" ? <g><path d="M-36 82 Q0 88 38 78 Q30 114 0 114 Q-30 112 -36 82Z" fill="#fff" {...V} strokeWidth={7} /><path d="M-26 98 H28" stroke={N} strokeWidth={4} /></g>
        : <path d={ve === "vui" ? "M-32 84 Q0 116 34 84" : ve === "nghi" ? "M-24 96 Q6 86 28 100" : ve === "gian" ? "M-26 102 Q0 80 28 102" : ve === "lang" ? "M-20 94 H22" : "M-22 92 Q0 100 24 90"} fill="none" {...V} />}</g>
      {hoi && <path d="M98 -58 q-20 34 0 46 q20 -12 0 -46Z" fill="#9BDCF5" {...V} strokeWidth={6} />}
    </g>
    {ai === "hung" && <g transform={`translate(${u * 0.35} 0)`}><path d="M-118 20 Q-136 -40 -106 -72 Q-96 -30 -104 14Z M118 20 Q136 -40 106 -72 Q96 -30 104 14Z" fill="#4A3B3B" {...V} /><path d="M-40 -124 q20 -34 44 -6 M-4 -128 q22 -30 40 0" fill="none" {...V} strokeWidth={7} /><path d="M-52 -100 Q-20 -114 10 -106" stroke="#fff" strokeWidth={12} opacity={0.6} strokeLinecap="round" fill="none" /></g>}
    {ai === "tay" && <g transform={`translate(${u * 0.35} 0)`}><path d="M-126 -44 Q-130 -160 0 -164 Q130 -160 126 -44Z" fill="#3E6FA3" {...V} /><path d="M-60 -56 Q40 -92 176 -44 Q160 -20 100 -34 Q20 -52 -60 -30Z" fill="#2B4F78" {...V} /></g>}
    {ai === "con" && <g transform={`translate(${u * 0.35} 0)`}><path d="M-120 14 Q-146 -146 0 -148 Q146 -146 120 14 Q112 -30 96 -44 Q0 -66 -96 -44 Q-112 -30 -120 14Z" fill="#2E2029" {...V} /><path d="M-60 -112 Q-20 -130 30 -122" fill="none" stroke="#6A5060" strokeWidth={10} strokeLinecap="round" /></g>}
    {ai === "nam" && <g transform={`translate(${u * 0.35} 0)`}><path d="M-124 -4 Q-146 -118 -66 -140 Q-40 -176 14 -158 Q92 -168 116 -104 Q138 -60 122 -2 Q104 -26 98 -62 Q52 -50 16 -84 Q-14 -52 -84 -62 Q-104 -40 -124 -4Z" fill={toc ?? "#30232B"} {...V} /><path d="M-58 -118 Q-20 -146 34 -134" fill="none" stroke="#6A5060" strokeWidth={10} strokeLinecap="round" /></g>}
    {ai === "ha" && <g transform={`translate(${u * 0.35} 0)`}><path d="M-118 26 Q-140 -96 -40 -132 Q40 -158 104 -96 Q132 -54 118 26 Q104 -34 60 -66 Q10 -78 -22 -104 Q-40 -50 -92 -30 Q-112 -8 -118 26Z" fill="#3A2530" {...V} /><path d="M-116 18 q-14 40 -2 74 M116 18 q12 36 0 66" fill="none" stroke="#3A2530" strokeWidth={13} strokeLinecap="round" /><path d="M10 -126 Q62 -126 90 -88" fill="none" stroke="#7A5264" strokeWidth={10} strokeLinecap="round" /></g>}
    {ai === "bac" && <g transform={`translate(${u * 0.35} 0)`}><path d="M-116 -4 q-6 -40 4 -62 M116 -4 q6 -40 -4 -62" stroke="#B9B6BA" strokeWidth={17} strokeLinecap="round" /><path d="M-128 -62 Q-150 -168 0 -172 Q150 -168 128 -62Z" fill="#27344A" {...V} /><path d="M-128 -66 Q0 -104 128 -66 Q134 -40 118 -34 Q0 -76 -118 -34 Q-134 -40 -128 -66Z" fill="#1A2334" {...V} /><path d="M-22 -132 L0 -146 L22 -132 L14 -106 H-14Z" fill="#F5C343" {...V} strokeWidth={6} /></g>}
  </g>;
};
export type Dang = { ai: Ai; x?: number; y?: number; s?: number; mat?: Mat; tT?: P; tP?: P; cT?: P; cP?: P; vT?: React.ReactNode; vP?: React.ReactNode; nga?: number; dau?: number; ao?: string; vun?: number; tho?: number; sauTay?: boolean; lat?: boolean };
/** tT, tP bàn tay trái phải (bên trái, phải màn hình); vT, vP vật cầm; nga nghiêng người, dau nghiêng đầu (độ); vun = số vụn bánh mì trên áo */
export const Ng: React.FC<Dang> = ({ ai, x = 0, y = 0, s = 1, mat, tT = [-146, -246], tP = [146, -246], cT = [-52, 0], cP = [52, 0], vT, vP, nga = 0, dau = 0, ao, vun = 0, tho = 0, sauTay }) => {
  const c = BO[ai], a = ao ?? c.ao, th = Math.sin(tho / 14) * 3;
  const tay = (v: P, b: P, k: number) => { const h = ([e]: [P, P]) => e[0] * k + e[1] * 0.7, p = khop(v, b, 122, 118, 1), q = khop(v, b, 122, 118, -1); return h(p) >= h(q) ? p : q; };
  const chan = (h: P, b: P, k: number) => { const p = khop(h, [b[0], b[1] - 24], 120, 120, k); return p; };
  const Tay: React.FC<{ v: P; b: P; k: number; vat?: React.ReactNode }> = ({ v, b, k, vat }) => { const [e, h] = tay(v, b, k); const g: P = [(v[0] + e[0] * 2) / 3, (v[1] + e[1] * 2) / 3]; return <g><Ong p={[v, e, h]} w={36} c={c.da} /><Ong p={ai === "nam" || ai === "bac" ? [v, e, [(e[0] + h[0]) / 2, (e[1] + h[1]) / 2]] : [v, g]} w={48} c={a} />{vat && <g transform={`translate(${h[0]} ${h[1]})`}>{vat}</g>}<circle cx={h[0]} cy={h[1]} r={27} fill={c.da} {...V} />{ai !== "bi" && <path d={`M${h[0] - 8} ${h[1] + 6} q8 10 18 2`} fill="none" stroke={c.daT} strokeWidth={5} strokeLinecap="round" />}</g>; };
  const [kT, hT] = chan([-44, -262], cT, 1), [kP, hP] = chan([44, -262], cP, -1);
  const tays = <><Tay v={[-96, -478]} b={tT} k={-1} vat={vT} /><Tay v={[96, -478]} b={tP} k={1} vat={vP} /></>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={150} ry={22} fill="#0C0912" opacity={0.35} />
    {[[kT, hT, -1], [kP, hP, 1]].map(([k, h, z], i) => { const K = k as P, H = h as P; return <g key={i}><Ong p={[[i ? 44 : -44, -262], K, H]} w={c.dai} c={c.quan} />{ai === "ha" && <><Hoa x={K[0]} y={K[1]} /><Hoa x={(K[0] + H[0]) / 2} y={(K[1] + H[1]) / 2 + 8} /></>}<path d={`M${H[0] - 34} ${H[1] + 26} Q${H[0] - 34} ${H[1] - 10} ${H[0]} ${H[1] - 8} Q${H[0] + 40} ${H[1] - 8} ${H[0] + 42 + (z as number) * 6} ${H[1] + 26}Z`} fill={c.giay} {...V} /></g>; })}
    <g transform={`rotate(${nga} 0 -262) translate(0 ${th})`}>
      {sauTay && tays}
      <path d="M-34 -560 H34 V-480 H-34Z" fill={c.daT} {...V} />
      <path d="M-114 -470 Q-108 -520 -52 -526 Q0 -506 52 -526 Q108 -520 114 -470 L104 -250 Q0 -226 -104 -250Z" fill={a} {...V} />
      <path d="M60 -520 Q106 -514 109 -470 L100 -254 Q70 -246 40 -243 Q84 -380 60 -520Z" fill={ao ? N : c.aoT} opacity={ao ? 0.16 : 0.5} />
      {(ai === "nam" || ai === "bac" || ai === "hung" || ai === "con") && <g><path d="M-46 -526 L0 -468 L-34 -452 L-66 -512Z M46 -526 L0 -468 L34 -452 L66 -512Z" fill="#fff" opacity={0.96} {...V} strokeWidth={7} /><path d="M0 -462 V-240" stroke={N} strokeWidth={5} opacity={0.5} />{[-420, -370, -320].map((q) => <circle key={q} cx={0} cy={q} r={6} fill="#fff" stroke={N} strokeWidth={3} />)}</g>}
      {ai === "nam" && <g><path d="M-36 -508 L10 -372 L42 -508" fill="none" stroke="#E4572E" strokeWidth={9} /><rect x={-20} y={-376} width={62} height={80} rx={8} fill="#FFFDF5" {...V} strokeWidth={6} /><circle cx={11} cy={-348} r={13} fill="#8EC3E6" /><path d="M-6 -320 H28" stroke={N} strokeWidth={6} /></g>}
      {ai === "tay" && <path d="M-70 -520 V-400 H70 V-520 M-70 -400 L-92 -250 Q0 -232 92 -250 L70 -400Z" fill="#3E6FA3" {...V} />}
      {ai === "con" && <path d="M-84 -512 Q-96 -400 -78 -300 M84 -512 Q96 -400 78 -300" stroke="#E4572E" strokeWidth={26} fill="none" strokeLinecap="round" />}
      {ai === "bac" && <g><path d="M-86 -430 h52 v44 h-52Z M34 -430 h52 v44 h-52Z" fill={c.ao} {...V} strokeWidth={6} /><path d="M-104 -272 Q0 -248 104 -272" stroke="#1A2334" strokeWidth={24} fill="none" /><rect x={-20} y={-278} width={40} height={30} rx={5} fill="#F5C343" {...V} strokeWidth={6} /></g>}
      {ai === "ha" && <g>{[[-66, -450], [30, -420], [-30, -350], [70, -330], [-74, -290], [16, -280]].map(([p, q], i) => <Hoa key={i} x={p} y={q} />)}<path d="M-46 -528 Q0 -462 46 -528" fill={c.da} {...V} /></g>}
      {vun > 0 && [[-60, -470], [-28, -430], [44, -446], [-70, -400], [62, -404], [-40, -380], [-12, -480], [80, -470], [-84, -440]].slice(0, vun).map(([p, q], i) => <path key={i} d={`M${p - 9} ${q} l7 -9 l12 3 l1 10 l-12 5Z`} fill="#E9A84C" stroke="#8A4B1D" strokeWidth={3.5} />)}
      <g transform={`translate(0 ${-656 + th * 0.6}) rotate(${dau} 0 110)`}><Dau ai={ai} {...mat} /></g>
      {!sauTay && tays}
    </g></g>;
};
/** ổ bánh mì cầm tay, gốc giữa ổ */
export const BanhMi: React.FC<{ s?: number; r?: number; can?: boolean }> = ({ s = 1, r = 0, can }) => <g transform={`rotate(${r}) scale(${s})`}><path d="M-150 6 Q-146 -50 -60 -54 Q20 -66 100 -48 Q152 -34 150 4 Q148 44 60 50 Q-40 60 -110 44 Q-150 34 -150 6Z" fill="#E3963E" {...V} /><path d="M-120 -14 Q-40 -44 110 -24" stroke="#FFD08A" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M-84 -34 l26 38 M-30 -40 l26 42 M26 -42 l26 42 M80 -36 l22 34" stroke="#9A5420" strokeWidth={9} strokeLinecap="round" /><path d="M-136 20 Q0 48 140 18 Q100 44 20 46 Q-90 48 -136 20Z" fill="#7DB65A" stroke={N} strokeWidth={5} /><path d="M-90 34 l20 12 M-20 40 l24 8 M60 38 l26 2" stroke="#E4572E" strokeWidth={9} strokeLinecap="round" />{can && <path d="M152 -40 q-34 8 -22 24 q-30 6 -14 26 q-20 14 6 34 L170 60 V-50Z" fill="#fff" opacity={0} />}</g>;
