import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanThoDien, Khoi, L, Oi, Quang, San, useHas, vach } from "./BayDauChung";
import { Roi, useNoi } from "./BayDauNguoi";

/* GIAN ĐIỆN NHỎ đèn đỏ (cảnh 1 và bìa): thầy áo gấm đỏ rượu ngồi ghế cao bên phải, cô gái quỳ chắp tay bên trái. Điện tư nhân dựng: ban thờ son, rèm khám kín, đèn lồng, trần gỗ. */
const Den: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 26 + x) * 2}) scale(${s})`} strokeLinejoin="round"><path d="M0 -500 V0" stroke={L} strokeWidth={5} /><Quang x={0} y={80} r={300} k={0.75} c="#FF5A3A" /><path d="M-34 0 H34 V18 H-34Z M-34 150 H34 V168 H-34Z" fill="#E8C24A" stroke={L} strokeWidth={4} /><path d="M-34 18 Q-92 84 -34 150 H34 Q92 84 34 18Z" fill="#E83A2A" stroke={L} strokeWidth={5} /><path d="M-14 18 Q-40 84 -14 150 M14 18 Q40 84 14 150" stroke="#FFB07A" strokeWidth={4} fill="none" />{[-16, 0, 16].map((c) => <path key={c} d={`M${c} 168 v46`} stroke="#E8C24A" strokeWidth={5} />)}</g>; };
/** ghế cao lưng tựa chạm: gốc = giữa chân, mặt ghế y −86·s·… khớp Roi ghe cùng x, y, s */
export const GheCao: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = "#6A2A1C" }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-78 0 V-300 Q-78 -350 -40 -352 Q0 -380 40 -352 Q78 -350 78 -300 V0" fill={c} stroke={L} strokeWidth={5} /><path d="M-58 -120 V-290 Q-56 -326 0 -332 Q56 -326 58 -290 V-120Z" fill="#B8302A" stroke="#E8C24A" strokeWidth={4} /><path d="M-92 -86 H92 V-60 H-92Z" fill={c} stroke={L} strokeWidth={5} /><path d="M-84 -60 V0 H-64 V-60 M84 -60 V0 H64 V-60" fill={c} stroke={L} strokeWidth={4} /></g>;
const DienBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), noi = useNoi("Dien", variant), dy = has("bia") ? -150 : 150;
  return <g>
    <rect x={-300} y={-300} width={1680} height={1700} fill="#5A1A1E" />{vach(13).map((_, i) => <path key={i} d={`M${-280 + i * 130} -300 V1300`} stroke="#3E1014" strokeWidth={6} opacity={0.6} />)}
    <rect x={-300} y={-300} width={1680} height={330} fill="#34100F" />{vach(6).map((_, i) => <rect key={i} x={-200 + i * 270} y={-300} width={54} height={340} fill="#4A1A14" stroke={L} strokeWidth={5} />)}<rect x={-300} y={20} width={1680} height={46} fill="#7A2A1C" stroke={L} strokeWidth={6} />
    <Quang x={540} y={760} r={900} k={0.8} c="#FF6A3A" />
    <g transform={`translate(0 ${dy})`}><San y={1060} c="#7A2A20" /></g>
    <BanThoDien x={540} y={1110 + dy} s={0.92} />
    <Den x={110} y={330} /><Den x={970} y={330} />
    <g transform={`translate(0 ${dy})`}>
      <path d="M-60 1230 H700 L780 1460 H-160Z" fill="#D8B878" stroke={L} strokeWidth={6} /><path d="M-90 1260 H712 M-140 1430 H766" stroke="#B8302A" strokeWidth={14} />
      <GheCao x={800} y={1290} s={2} /><Roi who="thayMo" x={800} y={1290} s={2} ghe e="neutral" mat="mo" nhin={-6} dau={-3} o={noi} t={[545, 900]} p={[900, 1116]} gt={1} gp={-1} />
      <Roi who="coMo" x={270} y={1400} s={1.72} quy chap e="sad" mat="mo" nhin={7} dau={4} />
      <Khoi x={560} y={960} h={420} n={3} w={7} o={0.25} />
    </g>
    <path d="M-300 -300 H-60 Q40 500 -40 2300 H-300Z M1380 -300 H1130 Q1050 500 1120 2300 H1380Z" fill="#8A1A1E" stroke={L} strokeWidth={6} /><path d="M-160 -300 Q-70 600 -150 2300 M1240 -300 Q1150 600 1230 2300" stroke="#5E0E12" strokeWidth={14} fill="none" />
    <Oi k={0.5} c="#1A0408" />
  </g>;
};
export const DIEN_BG: Record<string, BgTap> = { bayDauDien: { label: "Gian điện nhỏ đèn đỏ (dựng): ban thờ son, thầy ghế cao phải, cô gái quỳ trái", variants: { mo: "cảnh 1", bia: "nền bìa (người đứng cao hơn để lộ mặt)", noi: "thầy mở miệng theo giọng" }, render: (v) => <DienBg variant={v} /> } };
