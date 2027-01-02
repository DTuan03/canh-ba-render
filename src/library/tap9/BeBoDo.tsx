import React from "react";
import type { DoTap } from "./kieu";
import { AoMua, Chan, Trung } from "./BeBoChung";

/* Áo mũ, đồ cầm tay tập be-bo-cong-den. Khóa bắt đầu bằng "beBo". Cách dùng: ./kieu.ts */
const L = "#2B2233";
export const DO: Record<string, DoTap> = {
  /** áo hoa nhí tím của cô Vóc */
  beBoHoaNhi: { than: () => <g>{[[74, 158], [92, 178], [118, 164], [70, 196], [104, 206], [130, 192], [82, 228], [116, 236], [66, 246], [136, 226]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((q) => <circle key={q} r={2.4} cx={Math.cos((q * Math.PI) / 180) * 3.6} cy={Math.sin((q * Math.PI) / 180) * 3.6} fill="#F6F0FF" />)}<circle r={1.8} fill="#F2CF5A" /></g>)}</g> },
  /** nón lá sụp che gần kín mặt */
  beBoNon: { truoc: () => <g strokeLinejoin="round"><path d="M100 -18 L186 92 Q100 122 14 92Z" fill="#EBD69A" stroke={L} strokeWidth={3} /><path d="M76 14 Q100 24 124 14 M50 46 Q100 66 150 46 M28 74 Q100 102 172 74" stroke="#C4A35A" strokeWidth={2.6} fill="none" /></g>, dau: ({ back }) => back ? <g strokeLinejoin="round"><path d="M100 -18 L186 92 Q100 122 14 92Z" fill="#EBD69A" stroke={L} strokeWidth={3} /><path d="M76 14 Q100 24 124 14 M50 46 Q100 66 150 46 M28 74 Q100 102 172 74" stroke="#C4A35A" strokeWidth={2.6} fill="none" /></g> : null },
  /** nón lá đội hất ra sau, thấy rõ mặt */
  beBoNonHat: { dau: ({ back }) => <g strokeLinejoin="round"><path d={back ? "M100 -18 L186 92 Q100 122 14 92Z" : "M100 -26 L184 62 Q152 40 100 42 Q48 40 16 62Z"} fill="#EBD69A" stroke={L} strokeWidth={3} /><path d={back ? "M50 46 Q100 66 150 46" : "M72 4 Q100 12 128 4 M44 32 Q100 44 156 32"} stroke="#C4A35A" strokeWidth={2.6} fill="none" /></g> },
  /** dây chuyền, hoa tai vàng to, môi son của bà Phấn */
  beBoVongVang: { than: ({ back }) => back ? null : <g><path d="M74 132 Q100 192 126 132" stroke={L} strokeWidth={12} fill="none" /><path d="M74 132 Q100 192 126 132" stroke="#F6C832" strokeWidth={8} fill="none" strokeDasharray="8 3" /><circle cx={100} cy={170} r={10} fill="#F6C832" stroke={L} strokeWidth={2.5} /><circle cx={100} cy={170} r={4} fill="#E03A4A" /></g>, dau: ({ back }) => back ? null : <g>{[50, 150].map((x) => <g key={x}><circle cx={x} cy={104} r={8} fill="none" stroke={L} strokeWidth={6.5} /><circle cx={x} cy={104} r={8} fill="none" stroke="#F6C832" strokeWidth={3.6} /></g>)}<path d="M74 78 l-7 -5 M126 78 l7 -5" stroke={L} strokeWidth={3} strokeLinecap="round" /></g> },
  /** áo vest, sơ mi trắng, cà vạt vàng của ông Tấu */
  beBoVest: { than: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M80 130 L100 206 L120 130Z" fill="#fff" stroke={L} strokeWidth={2.5} /><path d="M94 136 H106 L109 186 L100 198 L91 186Z" fill="#F0B02E" stroke={L} strokeWidth={2.5} /><path d="M80 129 L66 150 L76 160 L70 168 L100 210 M120 129 L134 150 L124 160 L130 168 L100 210" fill="none" stroke={L} strokeWidth={3} /><path d="M100 210 V262" stroke={L} strokeWidth={3} /><circle cx={106} cy={226} r={3.4} fill="#F0B02E" stroke={L} strokeWidth={1.6} /><path d="M118 188 l16 -4 l2 8 l-16 4Z" fill="#fff" stroke={L} strokeWidth={2} /></g> },
  /** ria mép, tóc vuốt bóng của ông Tấu */
  beBoRia: { dau: ({ back }) => back ? null : <g><path d="M50 82 Q44 34 78 22 Q122 6 146 34 Q156 52 150 82 Q146 62 134 54 Q96 60 72 44 Q56 56 50 82Z" fill="#1D1820" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M74 38 Q104 24 138 40" stroke="#6A6A8E" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M84 100 Q92 94 100 99 Q108 94 116 100 Q108 103 100 101 Q92 103 84 100Z" fill="#1D1820" /></g> },
  /** chăn hoa đỏ ôm giơ trước người */
  beBoChan: { truoc: () => <g transform="translate(100 206)"><Chan x={0} y={0} s={0.34} /></g> },
  /** áo mưa vá giơ trước người */
  beBoAoMua: { truoc: () => <AoMua x={100} y={172} s={0.235} /> },
  /** quả trứng gói lá trong tay */
  beBoTrung: { tay: () => <Trung x={0} y={-14} s={0.21} /> },
  /** loa cầm tay */
  beBoLoa: { tay: () => <g transform="translate(6 -8) rotate(-12)"><path d="M-10 6 V26" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M-24 -10 L30 -34 V28 L-24 8Z" fill="#F0B02E" stroke={L} strokeWidth={3} strokeLinejoin="round" /><ellipse cx={30} cy={-3} rx={9} ry={32} fill="#5A54A0" stroke={L} strokeWidth={3} /><rect x={-34} y={-11} width={12} height={20} rx={4} fill="#5A54A0" stroke={L} strokeWidth={3} /></g> },
  /** micrô phóng viên */
  beBoMic: { tay: () => <g transform="rotate(-24)"><rect x={-6} y={-34} width={12} height={50} rx={5} fill="#2A2D3C" stroke={L} strokeWidth={2.5} /><circle cy={-44} r={15} fill="#5A6478" stroke={L} strokeWidth={3} /><rect x={-13} y={-32} width={26} height={16} rx={3} fill="#2FA59A" stroke={L} strokeWidth={2.5} /></g> },
  /** khay nước ba cốc */
  beBoKhay: { truoc: () => <g transform="translate(100 228)">{[-30, 0, 30].map((x) => <g key={x}><path d={`M${x - 11} -40 L${x - 9} -8 H${x + 9} L${x + 11} -40Z`} fill="#E6F4F2" stroke={L} strokeWidth={2.5} /><path d={`M${x - 10} -30 L${x - 8} -9 H${x + 8} L${x + 10} -30Z`} fill="#B8B83E" /></g>)}<path d="M-56 -8 H56 L46 10 H-46Z" fill="#9A6A42" stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> },
  /** chổi tre dựng */
  beBoChoi: { tay: ({ f }) => <g transform={`translate(4 4) rotate(${10 + Math.sin(f / 11) * 5})`}><path d="M0 -96 V60" stroke={L} strokeWidth={10} strokeLinecap="round" /><path d="M0 -96 V60" stroke="#D8A85A" strokeWidth={5} strokeLinecap="round" /><path d="M-7 54 H7 L27 124 Q0 134 -27 124Z" fill="#B8A24A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-12 120 L-3 62 M0 126 V62 M12 120 L3 62" stroke="#7E6A24" strokeWidth={2.6} /><path d="M-9 66 H9" stroke="#5FB4AE" strokeWidth={6} /></g> },
  /** tay nải vải */
  beBoTayNai: { than: ({ back }) => back ? null : <g><path d="M70 132 L128 222" stroke={L} strokeWidth={12} /><path d="M70 132 L128 222" stroke="#6E8A9A" strokeWidth={7} /></g>, truoc: () => <g><path d="M112 214 Q106 256 134 262 Q164 258 156 214 Q134 200 112 214Z" fill="#6E8A9A" stroke={L} strokeWidth={3} /><path d="M118 214 q16 14 32 0" stroke={L} strokeWidth={2.5} fill="none" /></g> },
};
