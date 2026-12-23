import React from "react";
import type { DoTap } from "./kieu";
import { AoNgu, BupBe, Dui, VongLac } from "./RuocCauChung";

/* Áo mũ, đồ cầm tay tập "ruoc-cau-ve-nuoi". Mọi khóa có tiền tố ruocCau. Cách dùng: ./kieu.ts */
const L = "#2B2233";
export const DO: Record<string, DoTap> = {
  /** áo ngủ rộng xanh nhạt chấm sao của bé Ốc (giống trong đoạn phim) */
  ruocCauAoNgu: { than: ({ back }) => <AoNgu back={back} /> },
  /** ria mép và chòm râu nhỏ của thầy Quảng */
  ruocCauRia: { dau: ({ back }) => (back ? null : <g fill="#17131A"><path d="M80 103 Q90 94 100 100 Q110 94 120 103 Q110 105 100 103 Q90 105 80 103Z" /><path d="M93 122 Q100 118 107 122 L100 138Z" /></g>) },
  /** khăn mỏ rìu trắng viền xanh nhạt (giá Cậu Bơ) */
  ruocCauKhanRiu: { dau: ({ f, back }) => { const s = Math.sin(f / 9) * 6; return <g strokeLinejoin="round"><path d={`M146 62 Q170 ${66 + s} 180 ${90 + s} L166 ${98 + s} Q158 80 142 76Z`} fill="#FFFFFF" stroke={L} strokeWidth={2.5} /><path d={back ? "M48 84 Q42 22 100 16 Q158 22 152 84 Q128 98 100 98 Q72 98 48 84Z" : "M48 74 Q42 22 100 16 Q158 22 152 74 Q128 50 100 50 Q72 50 48 74Z"} fill="#FFFFFF" stroke={L} strokeWidth={3} /><path d="M54 52 Q76 29 100 29 Q124 29 146 52" stroke="#A8C4E0" strokeWidth={3} fill="none" />{!back && <g><path d="M48 74 Q72 50 100 50 Q128 50 152 74" stroke="#7FA8D8" strokeWidth={4.5} fill="none" /><path d="M94 46 Q66 34 62 -2 Q84 2 100 24 Q116 2 138 -2 Q134 34 106 46Z" fill="#F0F6FF" stroke={L} strokeWidth={3} /><path d="M96 40 Q76 26 70 8 M104 40 Q124 26 130 8" stroke="#7FA8D8" strokeWidth={2.6} fill="none" /><circle cx={100} cy={40} r={8} fill="#3E8AD0" stroke="#D8E4F0" strokeWidth={3.5} /></g>}</g>; } },
  /** hèo sơn đỏ bịt bạc, cổ tay đeo lục lạc bạc (dance, point, spread; tay trái: propL) */
  ruocCauHeo: { tay: ({ f }) => <g><g transform={`rotate(${Math.sin(f / 9) * 14})`}><path d="M0 -84 V60" stroke={L} strokeWidth={13} strokeLinecap="round" /><path d="M0 -84 V60" stroke="#D8342A" strokeWidth={7.5} strokeLinecap="round" /><path d="M0 -86 V-70 M0 46 V62" stroke="#E4EAF2" strokeWidth={9} />{[-6, 0, 6].map((a, i) => <path key={a} d={`M0 60 q${a} 14 ${a * 1.6} 34`} stroke={["#F2C23A", "#3E8AD0", "#4EB06A"][i]} strokeWidth={4} fill="none" />)}</g><VongLac x={0} y={-10} s={0.21} lac={f / 3} /></g> },
  /** chỉ có vòng lục lạc ở cổ tay */
  ruocCauLac: { tay: ({ f }) => <VongLac x={0} y={-10} s={0.21} lac={f / 6} /> },
  /** bế búp bê như bế trẻ (dáng hug, hold): trước người */
  ruocCauBe: { truoc: () => <BupBe x={100} y={262} s={0.27} r={-6} /> },
  /** búp bê đặt trong lòng (dáng sit) */
  ruocCauLong: { truoc: () => <BupBe x={100} y={272} s={0.27} /> },
  /** cặp sách ôm trước ngực */
  ruocCauCap: { truoc: () => <g strokeLinejoin="round"><path d="M62 178 H138 V244 H62Z" fill="#3E6EB8" stroke={L} strokeWidth={3} /><path d="M58 176 H142 V208 Q100 220 58 208Z" fill="#5A8CD8" stroke={L} strokeWidth={3} /><rect x={92} y={204} width={16} height={14} fill="#F2C23A" stroke={L} strokeWidth={2.4} /><path d="M84 176 Q100 160 116 176" stroke={L} strokeWidth={4} fill="none" />{[50, 134].map((x) => <circle key={x} cx={x + 8} cy={214} r={10} fill="#F0CDAC" stroke={L} strokeWidth={2.5} />)}</g> },
  /** đĩa đùi gà bưng bằng tay phải */
  ruocCauGa: { tay: () => <g transform="translate(6 -4)"><ellipse cy={8} rx={44} ry={10} fill="#F6F9FC" stroke={L} strokeWidth={3} /><Dui x={-4} y={-8} s={0.34} /></g> },
  /** xấp tiền */
  ruocCauTien: { tay: () => <g transform="translate(8 -8)">{[-20, 0, 20].map((r) => <g key={r} transform={`rotate(${r})`}><rect x={-20} y={-46} width={34} height={56} rx={2} fill={r ? "#6EAA6E" : "#E8A070"} stroke={L} strokeWidth={2.6} /><circle cx={-3} cy={-22} r={7} fill="#F4F6E4" /></g>)}</g> },
  /** quyển vở học sinh bìa xanh lá */
  ruocCauVo: { tay: () => <g transform="translate(8 -8) rotate(-8)"><rect x={-26} y={-34} width={52} height={66} rx={2} fill="#4EA06A" stroke={L} strokeWidth={3} /><rect x={-16} y={-24} width={32} height={20} fill="#FDFBF2" stroke={L} strokeWidth={2} /><path d="M-11 -17 h22 M-11 -11 h14" stroke="#5A6A8A" strokeWidth={2.4} /></g> },
  /** áo gấm trắng bé tí cũ của búp bê */
  ruocCauAoGam: { tay: () => <g transform="translate(0 6)" strokeLinejoin="round"><path d="M-14 -18 L-40 6 L-30 18 L-18 8 V40 H18 V8 L30 18 L40 6 L14 -18 Q0 -8 -14 -18Z" fill="#FBF7EC" stroke={L} strokeWidth={3} /><path d="M0 -12 V40 M-18 26 H18" stroke="#D8A840" strokeWidth={4} /></g> },
  /** cặp lồng cơm */
  ruocCauCapLong: { tay: () => <g transform="translate(0 8)"><path d="M-24 0 Q0 -40 24 0" stroke={L} strokeWidth={5} fill="none" />{[0, 22, 44].map((y) => <rect key={y} x={-28} y={y} width={56} height={22} rx={4} fill={y === 22 ? "#D8E4EC" : "#EEF4F8"} stroke={L} strokeWidth={3} />)}<path d="M-32 0 V66 M32 0 V66" stroke="#8A98A8" strokeWidth={4} /></g> },
  /** thìa cơm có con tôm bóc, đút cho búp bê (dáng point) */
  ruocCauThia: { tay: () => <g transform="translate(6 -4) rotate(-14)" strokeLinejoin="round"><path d="M-10 6 L40 -8" stroke={L} strokeWidth={8} strokeLinecap="round" /><path d="M-10 6 L40 -8" stroke="#D8E2EA" strokeWidth={4} strokeLinecap="round" /><ellipse cx={54} cy={-12} rx={20} ry={10} fill="#D8E2EA" stroke={L} strokeWidth={3} /><path d="M38 -16 Q54 -40 70 -16Z" fill="#FFFDF4" stroke={L} strokeWidth={3} /></g> },
  /** micro không dây */
  ruocCauMic: { tay: () => <g transform="translate(0 -10) rotate(-12)"><path d="M0 24 V-22" stroke={L} strokeWidth={15} strokeLinecap="round" /><path d="M0 24 V-22" stroke="#4A4E5A" strokeWidth={9} strokeLinecap="round" /><circle cy={-34} r={14} fill="#B8C0CC" stroke={L} strokeWidth={3} /><path d="M-12 -38 H12 M-13 -31 H13 M0 -47 V-21" stroke="#6A7280" strokeWidth={2} /></g> },
  /** đĩa bánh kẹo lộc */
  ruocCauLoc: { tay: () => <g transform="translate(14 -4)"><ellipse cy={8} rx={54} ry={12} fill="#F2C23A" stroke={L} strokeWidth={3} />{[[-30, 0, "#E8483A"], [-10, -4, "#4EB06A"], [12, -2, "#F6A8C0"], [32, 0, "#6AB0E8"], [-18, -18, "#FFD84A"], [4, -20, "#E8483A"], [22, -16, "#A87AD8"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-15 -5 L-8 0 L-15 5Z M15 -5 L8 0 L15 5Z" fill={c as string} stroke={L} strokeWidth={1.6} /><circle r={9} fill={c as string} stroke={L} strokeWidth={2.2} /></g>)}</g> },
};
