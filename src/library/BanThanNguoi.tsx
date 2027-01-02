import React from "react";
import { Dau } from "./BanThanDo";

/* Vật ôm trước người cho tập "Người bán thần sông" (trường look.banThan, dáng hold, 15/12/2026). Hệ tọa độ 200x400 của Character. */
export type BanThanKieu = "dauVai" | "dauRong" | "dauThoc" | "dauCu" | "hu" | "boc" | "liem" | "ganhDat" | "rau";
const L = "#2B2233";
export const BanThanTruoc: React.FC<{ k: BanThanKieu }> = ({ k }) => {
  if (k === "hu") return <g transform="translate(100 214)" stroke={L} strokeWidth={3}><path d="M-22 -46 H22 L26 -34 Q52 -14 46 18 Q38 46 0 48 Q-38 46 -46 18 Q-52 -14 -26 -34Z" fill="#8A4E34" /><ellipse cy={-46} rx={24} ry={7} fill="#1E1418" /><path d="M-34 -8 Q0 4 34 -8" stroke="#C07A54" strokeWidth={4} fill="none" /></g>;
  if (k === "boc") return <g transform="translate(100 212)" stroke={L} strokeWidth={3} strokeLinejoin="round"><path d="M-46 -22 Q-30 -40 0 -38 Q32 -40 46 -22 L42 34 Q0 46 -42 34Z" fill="#9A8A74" /><path d="M-10 -36 Q-34 -62 -40 -40 Q-30 -28 -4 -34 Q22 -66 38 -44 Q32 -28 -4 -34Z" fill="#B4A48C" /><path d="M-20 -24 L-28 34 M16 -26 L24 36" stroke="#6E6050" /></g>;
  if (k === "liem") return <g transform="translate(122 210)" strokeLinecap="round" strokeLinejoin="round"><path d="M-6 8 L30 -22" stroke={L} strokeWidth={14} /><path d="M-6 8 L30 -22" stroke="#8A5A34" strokeWidth={8} /><path d="M28 -22 Q84 -60 62 -112 Q54 -66 22 -38Z" fill="#DDE4EC" stroke={L} strokeWidth={3.5} /></g>;
  if (k === "rau") return <path d="M76 110 Q84 119 100 118 Q116 119 124 110 Q126 146 100 176 Q74 146 76 110Z M92 124 Q94 144 98 158 M108 124 Q106 144 102 158" fill="#EDE8DE" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />;
  if (k === "ganhDat") return <g transform="translate(100 150)"><path d="M-112 -6 Q0 -26 112 -6" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-112 -6 Q0 -26 112 -6" stroke="#C9A860" strokeWidth={7} fill="none" strokeLinecap="round" />{[-104, 104].map((x) => <g key={x} stroke={L} strokeWidth={3}><path d={`M${x} -6 L${x - 30} 104 M${x} -6 L${x + 30} 104`} /><path d={`M${x - 36} 100 Q${x} 62 ${x + 36} 100Z`} fill="#6B4630" /><path d={`M${x - 40} 100 H${x + 40} L${x + 28} 138 H${x - 28}Z`} fill="#B8944E" /></g>)}</g>;
  return <g transform="translate(100 216)"><Dau s={0.46} trong={k === "dauVai" ? "vai" : k === "dauThoc" ? "thoc" : "rong"} cu={k === "dauCu"} /></g>;
};
