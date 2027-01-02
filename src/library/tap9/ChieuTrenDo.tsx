import React from "react";
import type { DoTap } from "./kieu";
import { Cuon } from "./ChieuTrenChung";

/* Áo mũ, đồ cầm tay tập "chieu-tren-chieu-duoi". Mọi khóa có tiền tố chieuTren. Cách dùng: ./kieu.ts */
const L = "#2B2233", V = "#E9B949";
export const DO: Record<string, DoTap> = {
  /** túi đeo chéo của Hậu */
  chieuTrenTui: { than: ({ back }) => <g><path d={back ? "M136 136 L62 226" : "M64 136 L138 222"} stroke={L} strokeWidth={13} /><path d={back ? "M136 136 L62 226" : "M64 136 L138 222"} stroke="#3A3E4A" strokeWidth={8} />{!back && <g><rect x={104} y={206} width={46} height={40} rx={7} fill="#3A3E4A" stroke={L} strokeWidth={3} /><path d="M108 218 H146" stroke={V} strokeWidth={3.5} /></g>}</g> },
  /** micro cài áo của Hậu */
  chieuTrenMic: { truoc: ({ f }) => <g><path d="M112 156 Q120 190 112 216" stroke={L} strokeWidth={3} fill="none" /><rect x={105} y={138} width={13} height={24} rx={6} fill="#1A1C22" stroke={L} strokeWidth={2} /><circle cx={111} cy={141} r={8} fill="#6A6E7A" stroke={L} strokeWidth={2} />{[0, 1].map((i) => <path key={i} d={`M${126 + i * 9} ${132 - i * 3} q6 ${9 + i * 2} 0 ${18 + i * 5}`} stroke="#FFF2B0" strokeWidth={3} fill="none" opacity={(f + i * 6) % 18 < 11 ? 0.9 : 0.2} />)}</g> },
  /** xấp tiền xòe */
  chieuTrenTien: { tay: () => <g transform="translate(0 -6)">{[-24, -8, 8, 24].map((r, i) => <g key={r} transform={`rotate(${r})`}><rect x={-15} y={-58} width={30} height={60} rx={2} fill={["#7FC8D8", "#9AD0C0", "#7FC8D8", "#E8A8A0"][i]} stroke={L} strokeWidth={2.4} /><circle cy={-32} r={8} fill="#FFF6DC" opacity={0.7} /></g>)}</g> },
  /** phong bì trắng */
  chieuTrenPhongBi: { tay: () => <g transform="translate(0 -18)"><rect x={-34} y={-22} width={68} height={44} rx={3} fill="#FFFBEE" stroke={L} strokeWidth={3} /><path d="M-34 -22 L0 6 L34 -22" stroke={L} strokeWidth={2.6} fill="none" /></g> },
  /** túi lộc đỏ có quả cam */
  chieuTrenLoc: { tay: () => <g transform="translate(0 -6)"><path d="M-30 -30 H30 L36 34 H-36Z" fill="#E03A28" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-16 -30 Q0 -58 16 -30" stroke={L} strokeWidth={4} fill="none" /><circle cx={-10} cy={-34} r={13} fill="#F08A2C" stroke={L} strokeWidth={2.6} /><circle cx={13} cy={-33} r={12} fill="#F2C03A" stroke={L} strokeWidth={2.6} /><path d="M-31 -24 H31 L32 -8 H-32Z" fill="#E03A28" /><circle cy={8} r={11} fill={V} stroke={L} strokeWidth={2} /></g> },
  /** áo nâu bạc của bà cụ Vi: cúc, miếng vá */
  chieuTrenAoVi: { than: ({ back }) => (back ? <path d="M70 200 h30 v26 h-30Z" fill="#7E6A54" stroke={L} strokeWidth={2} strokeDasharray="5 4" /> : <g><path d="M84 130 L100 152 L116 130" stroke="#6E5A44" strokeWidth={5} fill="none" /><path d="M100 152 V260" stroke="#6E5A44" strokeWidth={2.6} />{[172, 196, 220, 244].map((y) => <circle key={y} cx={100} cy={y} r={3.2} fill="#5A4632" />)}<path d="M112 214 h26 v26 h-26Z" fill="#7E6A54" stroke={L} strokeWidth={2} strokeDasharray="5 4" /></g>) },
  /** áo khoác xám của bà cụ */
  chieuTrenKhoac: { than: ({ back }) => <path d={back ? "M54 136 Q100 122 146 136 L152 262 H48Z" : "M54 136 Q74 128 84 132 L78 262 H48Z M146 136 Q126 128 116 132 L122 262 H152Z"} fill="#6E7A86" stroke={L} strokeWidth={3} /> },
  /** kẹp cuộn chiếu bên nách */
  chieuTrenCuon: { truoc: () => <g><Cuon x={56} y={206} r={-14} s={0.27} dai={250} /><path d="M56 150 Q36 182 60 204" stroke={L} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M56 150 Q36 182 60 204" stroke="#9C8468" strokeWidth={18} fill="none" strokeLinecap="round" /><circle cx={67} cy={212} r={11} fill="#DDB08A" stroke={L} strokeWidth={2.6} /></g> },
  chieuTrenCuonK: { truoc: () => <g><Cuon x={56} y={206} r={-14} s={0.27} dai={250} /><path d="M56 150 Q36 182 60 204" stroke={L} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M56 150 Q36 182 60 204" stroke="#6E7A86" strokeWidth={18} fill="none" strokeLinecap="round" /><circle cx={67} cy={212} r={11} fill="#DDB08A" stroke={L} strokeWidth={2.6} /></g> },
  /** áo vá của cô Diệp hồi nghèo */
  chieuTrenAoVa: { than: ({ back }) => (back ? null : <g><path d="M62 190 h28 v24 h-28Z" fill="#C8A878" stroke={L} strokeWidth={2} strokeDasharray="5 4" /><path d="M100 152 V260" stroke="#7E8A70" strokeWidth={2.6} /></g>) },
  /** đồng phục công nhân: ve áo trắng, thẻ tên */
  chieuTrenCongNhan: { than: ({ back }) => (back ? null : <g><path d="M80 130 L100 158 L120 130 L112 128 L100 144 L88 128Z" fill="#F4F6F8" stroke={L} strokeWidth={2.4} /><path d="M100 158 V260" stroke="#2E6E9A" strokeWidth={3} /><path d="M54 190 H146" stroke="#F4F6F8" strokeWidth={8} /><rect x={112} y={168} width={26} height={34} rx={3} fill="#FFFFFF" stroke={L} strokeWidth={2.4} /><circle cx={125} cy={179} r={5} fill="#E2B48E" /><path d="M117 192 h16" stroke={L} strokeWidth={2.4} /></g>) },
  /** chuỗi ngọc của khách sang */
  chieuTrenNgoc: { than: ({ back }) => (back ? null : <g>{Array.from({ length: 9 }).map((_, i) => { const a = Math.PI * (0.12 + (i / 8) * 0.76); return <circle key={i} cx={100 + Math.cos(a) * 32} cy={134 + Math.sin(a) * 26} r={5.4} fill="#FFFDF4" stroke={L} strokeWidth={1.8} />; })}</g>) },
  /** đồng hồ, tay giơ lên xem */
  chieuTrenDongHo: { truoc: ({ f }) => <g transform={`translate(0 ${Math.sin(f / 14) * 1.5})`} strokeLinecap="round"><path d="M56 150 L44 214 L104 206" stroke={L} strokeWidth={27} fill="none" strokeLinejoin="round" /><path d="M56 150 L44 214 L104 206" stroke="#4A2E3E" strokeWidth={21} fill="none" strokeLinejoin="round" /><path d="M96 207 L112 204" stroke={L} strokeWidth={25} /><path d="M94 207 L114 204" stroke="#D8A47C" strokeWidth={19} /><rect x={84} y={192} width={26} height={27} rx={6} fill="#D8DEE4" stroke={L} strokeWidth={3} transform="rotate(-7 97 206)" /><circle cx={97} cy={205} r={8} fill="#1E2A56" stroke={L} strokeWidth={2} /><path d="M97 205 v-5 M97 205 h4" stroke="#fff" strokeWidth={2} /></g> },
  /** khăn phủ diện đã lật lên, vắt trên đầu ra sau */
  chieuTrenKhanLat: { dau: ({ back }) => <g><path d={back ? "M46 92 Q38 20 100 18 Q162 20 154 92 L164 190 Q100 208 36 190Z" : "M46 74 Q40 18 100 16 Q160 18 154 74 Q140 44 100 42 Q60 44 46 74Z"} fill="#E8281A" stroke={L} strokeWidth={3} strokeLinejoin="round" />{!back && <g><path d="M46 70 Q30 120 34 190 L52 186 Q46 120 56 66Z M154 70 Q170 120 166 190 L148 186 Q154 120 144 66Z" fill="#C41C12" stroke={L} strokeWidth={3} /><path d="M50 68 Q64 42 100 40 Q136 42 150 68" stroke={V} strokeWidth={5} fill="none" /><path d="M34 184 l18 -3 M148 181 l18 3" stroke={V} strokeWidth={5} /></g>}</g> },
  /** khăn vải trơn vừa bỏ ra, cầm ở tay */
  chieuTrenKhanTay: { tay: ({ f }) => <path d={`M-20 -8 Q0 -20 20 -6 L${28 + Math.sin(f / 15) * 3} 66 Q14 58 4 70 Q-10 58 -26 66Z`} fill="#CC3A2C" stroke={L} strokeWidth={3} strokeLinejoin="round" /> },
  /** chén nước gừng */
  chieuTrenChen: { tay: ({ f }) => <g transform="translate(0 -8)"><path d="M-17 -16 H17 L12 12 H-12Z" fill="#F4F6F8" stroke={L} strokeWidth={2.6} /><path d="M-15 -11 H15" stroke="#C88A3A" strokeWidth={5} /><path d={`M-4 -22 q${Math.sin(f / 9) * 7} -12 0 -24 M6 -22 q${Math.sin(f / 8 + 1) * 7} -12 0 -22`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} /></g> },
  /** gậy chống của bà cụ */
  chieuTrenGay: { tay: () => <g><path d="M0 -22 V128" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d="M0 -22 V128" stroke="#B88A4A" strokeWidth={6} strokeLinecap="round" /><path d="M0 -22 q-14 -14 -24 -2" stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M0 -22 q-14 -14 -24 -2" stroke="#B88A4A" strokeWidth={5.5} fill="none" strokeLinecap="round" /></g> },
  /** chăn mỏng quàng vai */
  chieuTrenChan: { than: ({ back }) => <path d={back ? "M46 142 Q100 118 154 142 L160 262 H40Z" : "M46 142 Q72 124 88 134 L78 262 H40Z M154 142 Q128 124 112 134 L122 262 H160Z"} fill="#C8785A" stroke={L} strokeWidth={3} /> },
  /** quạt nan của cô Diệp khi quạt than */
  chieuTrenQuatNan: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 3) * 16})`}><path d="M-5 0 H5 V-24 H-5Z" fill="#8A5A2A" stroke={L} strokeWidth={2.4} /><path d="M-30 -24 Q-36 -74 0 -78 Q36 -74 30 -24Z" fill="#E0C07A" stroke={L} strokeWidth={3} /><path d="M-20 -26 L-22 -68 M0 -26 V-76 M20 -26 L22 -68 M-32 -48 H32" stroke="#A8803E" strokeWidth={2.4} /></g> },
};
