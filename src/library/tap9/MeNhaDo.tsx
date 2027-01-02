import React from "react";
import type { DoTap } from "./kieu";
import { Chia, PhongBi, Tui } from "./MeNhaChung";

/* Áo mũ, đồ cầm tay tập me-de-nha-co-dong. Khóa bắt đầu bằng "meNha". Cách dùng: ./kieu.ts */
const L = "#2B2233";
const mieng = (d: string): React.FC => () => <g><ellipse cx={100} cy={108} rx={17} ry={9} fill="#DDB594" /><path d={d} stroke={L} strokeWidth={3.2} fill="none" strokeLinecap="round" /></g>;
export const DO: Record<string, DoTap> = {
  /** áo hoa nhí của cô Ngoan */
  meNhaHoa: { than: ({ back }) => <g>{[[68, 156], [90, 172], [116, 160], [134, 178], [70, 200], [98, 212], [126, 206], [76, 238], [106, 246], [134, 236]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>{[0, 90, 180, 270].map((a) => <circle key={a} r={3} cy={-3.6} fill="#FFF3D0" transform={`rotate(${a})`} />)}<circle r={2} fill="#F2A030" /></g>)}{!back && <path d="M100 150 V262" stroke={L} strokeWidth={2.4} />}</g> },
  /** áo khoác da của anh Thiết: ve áo, khóa kéo */
  meNhaKhoac: { than: ({ back }) => back ? <path d="M58 170 H142" stroke={L} strokeWidth={2.4} /> : <g><path d="M84 131 L100 156 L116 131 L112 262 H88Z" fill="#E8DCC4" stroke={L} strokeWidth={2.4} /><path d="M84 131 L72 138 L80 172 L98 158Z M116 131 L128 138 L120 172 L102 158Z" fill="#6A2A20" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><path d="M62 214 l18 6 M138 214 l-18 6" stroke={L} strokeWidth={3} /></g> },
  /** chuỗi ngọc trai, khăn lụa */
  meNhaNgoc: { than: ({ back }) => back ? null : <g>{Array.from({ length: 11 }).map((_, i) => { const a = Math.PI * (0.1 + i * 0.08); return <circle key={i} cx={100 - Math.cos(a) * 25} cy={134 + Math.sin(a) * 24} r={4.4} fill="#FFFDF6" stroke={L} strokeWidth={1.6} />; })}<path d="M64 250 H136" stroke="#F4C8DE" strokeWidth={4} strokeDasharray="6 5" /></g>, dau: ({ back }) => back ? null : <g><circle cx={52} cy={104} r={5} fill="#FFFDF6" stroke={L} strokeWidth={2} /><circle cx={148} cy={104} r={5} fill="#FFFDF6" stroke={L} strokeWidth={2} /></g> },
  /** áo nỉ có mũ của Dương */
  meNhaMu: { than: ({ back }) => <g><path d={back ? "M64 132 Q100 196 136 132 Q100 120 64 132Z" : "M66 136 Q76 160 100 162 Q124 160 134 136 L118 128 Q100 146 82 128Z"} fill="#C8622A" stroke={L} strokeWidth={2.6} />{!back && <g><path d="M90 158 V190 M110 158 V186" stroke="#FFF3E0" strokeWidth={4} strokeLinecap="round" /><path d="M70 214 H130 L138 248 H62Z" fill="#C8622A" stroke={L} strokeWidth={2.4} /></g>}</g> },
  /** miệng méo sau tai biến, che miệng thường */
  meNhaMeo: { truoc: mieng("M88 108 Q98 116 112 103") },
  /** chuỗi hạt gỗ của thầy Kha */
  meNhaChuoi: { than: ({ back }) => back ? null : <g>{Array.from({ length: 15 }).map((_, i) => { const a = Math.PI * (0.06 + i * 0.063); return <circle key={i} cx={100 - Math.cos(a) * 32} cy={136 + Math.sin(a) * 66} r={6} fill="#B8461E" stroke={L} strokeWidth={2} />; })}<circle cx={100} cy={206} r={10} fill="#E9B949" stroke={L} strokeWidth={2.5} /></g> },
  /** khăn vàng giá Chầu Đệ Tứ: vấn dày, ngọc đỏ, tua hai bên */
  meNhaKhanVang: { dau: ({ f, back }) => <g strokeLinejoin="round"><path d="M44 78 Q34 14 100 10 Q166 14 156 78 Q130 50 100 50 Q70 50 44 78Z" fill="#F4C22E" stroke={L} strokeWidth={3} /><path d="M50 58 Q100 24 150 58 M58 40 Q100 12 142 40" stroke="#C8901A" strokeWidth={3} fill="none" /><path d="M46 72 Q100 40 154 72" stroke="#D8452E" strokeWidth={5} fill="none" />{!back && <g><circle cx={100} cy={34} r={10} fill="#D8322A" stroke={L} strokeWidth={2.6} /><circle cx={97} cy={31} r={3} fill="#FFB0A0" />{[74, 126].map((x) => <circle key={x} cx={x} cy={42} r={5} fill="#FFF6D8" stroke={L} strokeWidth={2} />)}</g>}{[-1, 1].map((k) => <g key={k}><path d={`M${100 + k * 52} 74 q${k * (6 + Math.sin(f / 12) * 3)} 26 ${k * 3} 52`} stroke={L} strokeWidth={8} fill="none" /><path d={`M${100 + k * 52} 74 q${k * (6 + Math.sin(f / 12) * 3)} 26 ${k * 3} 52`} stroke="#F4C22E" strokeWidth={4.5} fill="none" /><circle cx={100 + k * 55} cy={130} r={6} fill="#D8322A" stroke={L} strokeWidth={2} /></g>)}</g> },
  /** miệng run, mếu: che miệng nói cho câu đau (Dương, Luyến, Thiết) */
  meNhaMieng: { truoc: ({ f }) => <g><ellipse cx={100} cy={109} rx={17} ry={13} fill="#E3B48E" /><path d={`M88 ${113 + Math.sin(f / 3) * 1.2} Q100 ${100 + Math.sin(f / 4) * 2} 112 113`} stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" /></g> },
  meNhaTui: { tay: () => <g transform="translate(0 4)"><Tui x={0} y={0} s={0.2} r={-6} /></g> },
  meNhaChia: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 5) * 10})`}><Chia x={0} y={2} s={0.3} /></g> },
  meNhaPhongBi: { tay: () => <PhongBi x={4} y={-4} s={0.22} r={-10} trang /> },
  meNhaGiay: { tay: () => <g transform="translate(4 -8) rotate(6)"><rect x={-24} y={-32} width={48} height={62} fill="#FFFDF2" stroke={L} strokeWidth={3} /><path d="M-16 -22 H16 M-16 -12 H16 M-16 -2 H10 M-16 8 H14" stroke="#7A8AA8" strokeWidth={2.6} /><circle cx={12} cy={20} r={5} fill="#D8322A" /></g> },
  meNhaKeo: { tay: ({ f }) => <g transform={`rotate(${-20 + Math.sin(f / 2.2) * 5})`}><path d="M-5 -46 L6 0 M9 -46 L-2 0" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M-5 -46 L6 0 M9 -46 L-2 0" stroke="#D4DCE4" strokeWidth={4.5} strokeLinecap="round" /><circle cx={-8} cy={9} r={9} fill="none" stroke="#D8322A" strokeWidth={5} /><circle cx={12} cy={9} r={9} fill="none" stroke="#D8322A" strokeWidth={5} /></g> },
  meNhaHuong: { tay: ({ f }) => <g><path d="M-5 8 L-9 -66 M0 8 V-70 M5 8 L9 -66" stroke="#B8322A" strokeWidth={3.4} />{[-9, 0, 9].map((x, i) => <circle key={x} cx={x} cy={-68 - (i === 1 ? 4 : 0)} r={3.6} fill={f % 20 < 12 ? "#FF7A2A" : "#FFC060"} />)}</g> },
  meNhaChau: { tay: () => <g transform="translate(-28 4)"><path d="M-46 -12 H46 L34 24 H-34Z" fill="#5AB0D8" stroke={L} strokeWidth={3} strokeLinejoin="round" /><ellipse cy={-12} rx={46} ry={9} fill="#CFEFFA" stroke={L} strokeWidth={3} /><path d="M20 -16 Q34 -20 48 -2 L42 14 Q30 0 18 -6Z" fill="#fff" stroke={L} strokeWidth={2.5} /></g> },
  meNhaChoi: { tay: ({ f }) => <g transform={`rotate(${10 + Math.sin(f / 9) * 9})`}><path d="M0 -70 V76" stroke={L} strokeWidth={8} strokeLinecap="round" /><path d="M0 -70 V76" stroke="#D8A85A" strokeWidth={4.5} strokeLinecap="round" /><path d="M-7 70 H7 L25 124 Q0 134 -25 124Z" fill="#C8B04A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-9 80 H9" stroke="#C8322A" strokeWidth={5} /></g> },
};
