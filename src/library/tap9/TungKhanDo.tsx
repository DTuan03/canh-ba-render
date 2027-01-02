import React from "react";
import type { DoTap } from "./kieu";

/* Áo mũ, đồ cầm tay tập tung-khan. Khóa bắt đầu bằng "tungKhan". Cách dùng: ./kieu.ts */
const L = "#2B2233", VANG = "#F2BF45", DO_ = "#D5272B";
/** miệng khóc khi nói: che miệng chung, vẽ miệng méo xuống */
const Mieng: React.FC<{ f: number; da: string }> = ({ f, da }) => { const a = 3 + Math.max(0, Math.sin(f / 2.6)) * 8; return <g><rect x={84} y={100} width={32} height={21} rx={9} fill={da} /><path d={`M88 113 Q100 ${102 - a * 0.2} 112 113 Q100 ${108 + a} 88 113Z`} fill="#6A2430" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>; };
/** râu cụ Đính: chòm dài và ria rủ, miệng mím nghiêm (râu chung của tool trông như nhe răng) */
const Rau: React.FC<{ noi?: boolean; f: number }> = ({ noi, f }) => { const a = noi ? Math.max(0, Math.sin(f / 2.6)) * 7 : 0; return <g strokeLinejoin="round" strokeLinecap="round"><rect x={80} y={99} width={40} height={24} rx={10} fill="#DDB08A" /><path d={`M80 ${117 + a} Q82 ${156 + a} 100 ${172 + a} Q118 ${156 + a} 120 ${117 + a} Q110 ${123 + a} 100 ${121 + a} Q90 ${123 + a} 80 ${117 + a}Z`} fill="#F6F3EC" stroke={L} strokeWidth={2.6} /><path d={`M92 ${134 + a} L95 ${156 + a} M107 ${132 + a} L104 ${156 + a}`} stroke="#CFC9BE" strokeWidth={2.4} />{noi ? <path d={`M90 114 Q100 111 110 114 Q100 ${117 + a * 1.4} 90 114Z`} fill="#6A2430" stroke={L} strokeWidth={2.6} /> : <path d="M90 115 Q100 111 110 115" stroke={L} strokeWidth={3} fill="none" />}<path d="M100 103 Q86 100 76 116 Q90 112 100 108 Q110 112 124 116 Q114 100 100 103Z" fill="#F6F3EC" stroke={L} strokeWidth={2.4} /></g>; };
export const DO: Record<string, DoTap> = {
  tungKhanRau: { dau: ({ back, f }) => back ? null : <Rau f={f} /> },
  tungKhanRauNoi: { dau: ({ back, f }) => back ? null : <Rau f={f} noi /> },
  /** áo lương the đen: cổ trắng lót trong, hàng khuy lệch, lằn the sáng */
  tungKhanAoLuong: { than: ({ back }) => back ? null : <g><path d="M84 130 L100 156 L116 130 L108 130 L100 144 L92 130Z" fill="#FBF6EA" stroke={L} strokeWidth={2.4} strokeLinejoin="round" /><path d="M100 154 Q126 164 132 190 V258" stroke="#8A80A8" strokeWidth={3} fill="none" />{[176, 200, 224].map((y) => <circle key={y} cx={133} cy={y} r={3.4} fill={VANG} stroke={L} strokeWidth={1.6} />)}<path d="M72 150 V256 M86 176 V258 M112 180 V258" stroke="#5A5276" strokeWidth={2.4} /></g> },
  /** nốt ruồi dưới mắt của Huyền: để nhận ra cô ở mọi tuổi */
  tungKhanNotRuoi: { dau: ({ back }) => back ? null : <circle cx={124} cy={97} r={3.2} fill="#5A2E24" /> },
  /** Ánh hôm mở phủ: băng vải đỏ chít trán */
  tungKhanBangDo: { dau: ({ back }) => <g><path d={back ? "M50 66 Q100 78 150 66" : "M51 70 Q100 48 149 70"} stroke={L} strokeWidth={15} fill="none" /><path d={back ? "M50 66 Q100 78 150 66" : "M51 70 Q100 48 149 70"} stroke={DO_} strokeWidth={10} fill="none" />{back && <path d="M98 74 L84 104 M102 74 L116 106" stroke={DO_} strokeWidth={8} strokeLinecap="round" />}</g> },
  /** mũ vải trắng của công nhân may và thẻ tên */
  tungKhanMuVai: { dau: ({ back }) => <g><path d={back ? "M46 92 Q42 20 100 22 Q158 20 154 92 Q100 112 46 92Z" : "M46 74 Q42 20 100 20 Q158 20 154 74 Q100 50 46 74Z"} fill="#FBF8EE" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d={back ? "M46 90 Q100 110 154 90" : "M46 72 Q100 48 154 72"} stroke="#F2909E" strokeWidth={6} fill="none" /></g>, than: ({ back }) => back ? null : <g><rect x={112} y={166} width={26} height={18} rx={2} fill="#fff" stroke={L} strokeWidth={2.4} /><path d="M116 173 h18 M116 179 h12" stroke="#4E90CC" strokeWidth={2.4} /></g> },
  /** Cường: bút cài túi ngực, túi tiền đeo bụng */
  tungKhanDongHo: { than: ({ back }) => <g><path d="M52 232 Q100 246 148 232" stroke={L} strokeWidth={9} fill="none" />{!back && <g><rect x={72} y={222} width={56} height={34} rx={8} fill="#6A4A34" stroke={L} strokeWidth={3} /><path d="M78 234 H122" stroke={VANG} strokeWidth={3.4} /><rect x={112} y={168} width={24} height={22} fill="#256E5E" stroke={L} strokeWidth={2.2} /><path d="M118 160 V178 M126 160 V178" stroke={VANG} strokeWidth={3.6} /></g>}</g> },
  /** mồ hôi, tóc bết sau khi tháo khăn */
  tungKhanUot: { truoc: ({ f }) => <g><path d="M62 62 Q56 92 66 112 M138 62 Q146 90 136 112 M82 50 Q76 66 80 76" stroke="#1D1820" strokeWidth={5} fill="none" strokeLinecap="round" />{[[72, 72], [128, 78], [100, 60]].map(([x, y], i) => { const t = ((f + i * 23) % 60) / 60; return <path key={i} d={`M${x} ${y + t * 22} q-4 7 0 10 q4 -3 0 -10Z`} fill="#A8DCF8" stroke={L} strokeWidth={1.4} opacity={1 - t * 0.7} />; })}</g> },
  tungKhanMieng: { truoc: ({ f }) => <Mieng f={f} da="#F2CFAE" /> },
  tungKhanMiengAnh: { truoc: ({ f }) => <Mieng f={f} da="#E0AC80" /> },
  tungKhanMiengCuong: { truoc: ({ f }) => <Mieng f={f} da="#D29E74" /> },
  /** quyển sổ nhận đàn */
  tungKhanSo: { tay: () => <g transform="translate(0 -14) rotate(-8)"><rect x={-26} y={-34} width={54} height={66} rx={4} fill="#A83A2A" stroke={L} strokeWidth={3} /><path d="M-18 -34 V32" stroke="#6A1E1A" strokeWidth={4} /><rect x={-8} y={-24} width={28} height={16} fill="#FFF4D0" stroke={L} strokeWidth={2} /><path d="M-4 -16 h20" stroke={L} strokeWidth={2.4} /></g> },
  /** túi thuốc của bố */
  tungKhanThuoc: { tay: () => <g transform="translate(0 6)"><path d="M-22 0 H22 L26 54 H-26Z" fill="#F6FAFF" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-10 0 Q0 -22 10 0" stroke={L} strokeWidth={3} fill="none" /><path d="M-4 16 h8 v9 h9 v8 h-9 v9 h-8 v-9 h-9 v-8 h9Z" fill="#3A9A5A" /></g> },
  /** thiệp mời đàn mở phủ */
  tungKhanThiep: { tay: () => <g transform="translate(2 -16) rotate(6)"><rect x={-30} y={-22} width={60} height={42} rx={3} fill="#E8433A" stroke={L} strokeWidth={3} /><rect x={-24} y={-16} width={48} height={30} fill="none" stroke={VANG} strokeWidth={2.4} /><path d="M0 8 q-9 -11 0 -20 q9 9 0 20Z" fill={VANG} /></g> },
  tungKhanXap: { tay: () => <g transform="translate(0 -10) rotate(-6)">{[6, 0, -6].map((y) => <rect key={y} x={-28} y={-14 + y} width={56} height={26} rx={2} fill="#A8D88C" stroke={L} strokeWidth={2.4} />)}<rect x={-8} y={-20} width={16} height={32} fill="#fff" stroke={L} strokeWidth={2} /></g> },
  /** khăn đỏ tuột xuống, dồn trên lòng (ngồi) */
  tungKhanTrongLong: { truoc: () => <g strokeLinejoin="round"><path d="M34 268 Q40 226 74 232 Q94 210 122 228 Q160 222 166 266 Q176 304 150 312 Q100 326 48 312 Q24 300 34 268Z" fill={DO_} stroke={L} strokeWidth={3} /><path d="M74 232 Q66 270 82 306 M122 228 Q136 262 124 308 M48 262 Q60 280 56 306" stroke="#8A1226" strokeWidth={3} fill="none" /><path d="M42 302 Q100 316 156 302" stroke={VANG} strokeWidth={4} fill="none" /><path d="M102 296 Q90 280 102 262 Q114 280 102 296Z M98 294 Q80 286 82 266 Q96 274 98 294Z M106 294 Q124 286 122 266 Q108 274 106 294Z" stroke={VANG} strokeWidth={2.4} fill={VANG} fillOpacity={0.4} /></g> },
  /** tờ giấy hai chữ của bố, cầm trước ngực */
  tungKhanGiay: { tay: () => <g transform="translate(-6 -22) rotate(-7)"><rect x={-44} y={-40} width={88} height={72} fill="#FFFDF4" stroke={L} strokeWidth={3} /><path d="M-32 -20 H32 M-32 -4 H32 M-32 12 H32" stroke="#BCD0E8" strokeWidth={2} /><g fontFamily="Be Vietnam Pro, sans-serif" fontWeight={800} fontSize={27} fill="#1E3FA8" textAnchor="middle"><text x={-2} y={-9} transform="rotate(-5)">BỐ</text><text x={0} y={20} transform="rotate(4)" fontSize={25}>GHEN</text></g></g> },
  /** dải khăn đỏ cụ vừa giật */
  tungKhanDai: { tay: ({ f }) => <g fill="none" strokeLinecap="round"><path d={`M0 -4 Q34 30 ${22 + Math.sin(f / 9) * 6} 84 Q${8 + Math.sin(f / 9) * 9} 120 ${30 + Math.sin(f / 8) * 9} 156`} stroke={L} strokeWidth={25} /><path d={`M0 -4 Q34 30 ${22 + Math.sin(f / 9) * 6} 84 Q${8 + Math.sin(f / 9) * 9} 120 ${30 + Math.sin(f / 8) * 9} 156`} stroke={DO_} strokeWidth={18} /><path d={`M0 -4 Q34 30 ${22 + Math.sin(f / 9) * 6} 84 Q${8 + Math.sin(f / 9) * 9} 120 ${30 + Math.sin(f / 8) * 9} 156`} stroke={VANG} strokeWidth={3} strokeDasharray="8 8" /></g> },
  /** bé Huyền trùm cái khăn tay đỏ lên đầu chơi (hở mặt) */
  tungKhanChoi: { dau: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M44 104 Q34 26 100 20 Q166 26 156 104 L166 142 L142 132 Q152 70 100 56 Q48 70 58 132 L34 142Z" fill={DO_} stroke={L} strokeWidth={3} /><path d="M56 122 Q46 66 100 50 Q154 66 144 122" stroke={VANG} strokeWidth={4} fill="none" /></g> },
  /** phong bì tiền trả lại */
  tungKhanPhongBi: { tay: () => <g transform="translate(2 -8) rotate(-6)"><rect x={-36} y={-24} width={72} height={46} rx={3} fill="#FFF6DC" stroke={L} strokeWidth={3} /><path d="M-36 -24 L0 4 L36 -24" stroke={L} strokeWidth={2.6} fill="none" /><path d="M-20 -30 h40" stroke="#A8D88C" strokeWidth={9} /></g> },
};
