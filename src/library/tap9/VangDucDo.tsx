import React from "react";
import type { DoTap } from "./kieu";
import { Day, DongVang, Gao, Khay, May, Nhan } from "./VangDucChung";

/* Áo mũ, đồ cầm tay tập vang-duc-tuong. Khóa bắt đầu bằng "vangDuc". Cách dùng: ./kieu.ts */
const L = "#2B2233";
/** đồng hồ vàng to ở cổ tay phải; a = góc tay của dáng (hold 28, point -62, wave -125, sit 14) */
const DongHo: React.FC<{ a: number; r?: number }> = ({ a, r = 11 }) => <g transform={`rotate(${a})`}><rect x={-12.5} y={-27} width={25} height={10} rx={2} fill="#E8B030" stroke={L} strokeWidth={2.4} /><circle cy={-22} r={r} fill="#F4C430" stroke={L} strokeWidth={2.6} /><circle cy={-22} r={r * 0.62} fill="#FFFDF0" stroke="#A8741A" strokeWidth={1.4} /><path d={`M0 -22 V-27 M0 -22 L4 -20`} stroke={L} strokeWidth={1.8} /></g>;
export const DO: Record<string, DoTap> = {
  vangDucDongHo: { tay: () => <DongHo a={28} /> },
  vangDucDongHoSit: { tay: () => <DongHo a={14} /> },
  vangDucDongHoP: { tay: () => <DongHo a={-62} /> },
  /** nhón chiếc nhẫn đen bằng hai ngón, giơ lên (dáng point) */
  vangDucNhanGio: { tay: () => <g><DongHo a={-62} /><path d="M-10 -14 L-12 -28 M-2 -14 L0 -28" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M-10 -14 L-12 -28 M-2 -14 L0 -28" stroke="#D8A47C" strokeWidth={5} strokeLinecap="round" /><g transform="translate(-6 -40)"><Nhan s={0.24} /></g></g> },
  /** giơ sợi dây chuyền con sò, dây rủ xuống */
  vangDucDayGio: { tay: () => <g transform="translate(0 2)"><Day x={0} y={0} L={190} s={0.3} so={1.9} /></g> },
  vangDucDayCo: { than: ({ back }) => back ? null : <g><path d="M82 131 Q92 168 100 176 Q108 168 118 131" stroke={L} strokeWidth={5.5} fill="none" /><path d="M82 131 Q92 168 100 176 Q108 168 118 131" stroke="#F4C430" strokeWidth={3} fill="none" /><g transform="translate(100 174)"><path d="M-5 0 H5 L8 4 Q20 8 17 19 Q13 28 0 28 Q-13 28 -17 19 Q-20 8 -8 4Z" fill="#F4C430" stroke={L} strokeWidth={2.4} strokeLinejoin="round" /><path d="M0 5 V26 M-3 5 Q-9 14 -8 25 M3 5 Q9 14 8 25" stroke="#A8741A" strokeWidth={1.6} fill="none" /></g></g> },
  vangDucHoaTai: { dau: ({ back }) => back ? null : <g>{[50, 150].map((x) => <g key={x}><path d={`M${x} 98 Q${x + 8} 112 ${x} 118 Q${x - 8} 112 ${x} 98Z`} fill="#F4C430" stroke={L} strokeWidth={2.2} /><circle cx={x} cy={111} r={2.4} fill="#D8322A" /></g>)}</g> },
  /** kính thợ đúc đẩy lên trán (cậu cháu) */
  vangDucKinh: { dau: ({ back }) => <g><path d={back ? "M50 66 Q100 80 150 66" : "M50 66 Q100 46 150 66"} stroke={L} strokeWidth={11} fill="none" /><path d={back ? "M50 66 Q100 80 150 66" : "M50 66 Q100 46 150 66"} stroke="#5A4A3A" strokeWidth={6} fill="none" />{!back && [83, 117].map((x) => <circle key={x} cx={x} cy={53} r={13} fill="#4A8A9A" stroke={L} strokeWidth={4} />)}</g> },
  /** máy đo cầm tay, mũi chĩa ra ngoài */
  vangDucMay: { tay: () => <g transform="translate(-34 -32)"><May x={0} y={0} s={0.145} /></g> },
  vangDucGaoBo: { tay: () => <g transform="translate(20 34) rotate(8)"><Gao x={0} y={0} s={0.23} cat can={420} /></g> },
  vangDucGao: { tay: () => <g transform="translate(-46 26) rotate(-14)"><Gao x={0} y={0} s={0.2} can={520} /></g> },
  /** khay nhung đỏ đầy vàng bưng trước bụng */
  vangDucKhay: { truoc: () => <Khay x={100} y={224} s={0.17}><DongVang x={0} y={70} w={460} h={130} n={22} s={1.5} /></Khay> },
  vangDucKhayKhong: { truoc: () => <Khay x={100} y={224} s={0.17} /> },
  /** rổ cá ôm trước bụng */
  vangDucRoCa: { truoc: () => <g transform="translate(100 222)">{[[-30, -20, -24], [-6, -30, 8], [22, -24, 28], [4, -14, -8]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-24 0 Q0 -15 20 0 L34 -10 V10 L20 0 Q0 15 -24 0Z" fill={i % 2 ? "#9AC4D8" : "#C8DCE4"} stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><circle cx={-14} cy={-2} r={2.4} fill={L} /></g>)}<path d="M-54 -10 H54 L42 34 H-42Z" fill="#C99A5B" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-51 2 H51 M-48 14 H48 M-45 25 H45 M-30 -10 L-24 34 M0 -10 V34 M30 -10 L24 34" stroke="#8A6230" strokeWidth={2.4} /></g> },
  vangDucHoaDon: { tay: () => <g transform="translate(0 -20) rotate(-6)"><rect x={-22} y={-32} width={44} height={56} fill="#FFFDF4" stroke={L} strokeWidth={2.6} /><path d="M-15 -22 H15" stroke="#D8322A" strokeWidth={4} /><path d="M-15 -11 H12 M-15 -2 H15 M-15 7 H6" stroke="#5A6A8A" strokeWidth={2.4} /><circle cx={9} cy={14} r={6} fill="none" stroke="#D8322A" strokeWidth={2} /></g> },
  vangDucGie: { tay: ({ f }) => <path transform={`translate(${Math.sin(f / 4) * 5} 2)`} d="M-20 -8 Q-6 -18 10 -10 Q26 -6 18 10 Q0 20 -18 10Z" fill="#F2E4B8" stroke={L} strokeWidth={2.8} /> },
  /** xâu cá nhỏ */
  vangDucCa: { tay: () => <g transform="translate(0 6)"><path d="M0 -6 V20" stroke={L} strokeWidth={3} /><path d="M0 14 Q17 36 0 58 L12 74 H-12 L0 58 Q-17 36 0 14Z" fill="#9AC4D8" stroke={L} strokeWidth={2.8} strokeLinejoin="round" /><circle cx={-3} cy={25} r={2.4} fill={L} /></g> },
};
