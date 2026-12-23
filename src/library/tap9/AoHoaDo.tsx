import React from "react";
import type { DoTap } from "./kieu";
import { AoGap, NGHE, RiaTan, ToNho } from "./AoHoaChung";

/* Áo mũ, đồ cầm tay tập ao-da-hoa. Khóa bắt đầu bằng "aoHoa". Cách dùng: ./kieu.ts */
const L = "#2B2233";
const Tui: React.FC = () => <g fill="none" stroke={L} strokeWidth={2.4} strokeLinejoin="round"><path d="M84 131 L100 156 L116 131 L128 140 L108 168 L100 156 L92 168 L72 140Z" fill="#000" fillOpacity={0.1} /><path d="M100 158 V260" />{[178, 200, 222, 244].map((y) => <circle key={y} cx={100} cy={y} r={2.8} fill="#D8CFA8" strokeWidth={1.4} />)}<path d="M64 176 h26 v26 h-26Z M64 176 h26 v8 h-26Z M110 176 h26 v26 h-26Z M110 176 h26 v8 h-26Z" /></g>;
/** miệng nói mà vẫn buồn (miệng nói chung lúc há trông như cười), nói tới khung `den` thì khép. Đặt vào "tap" và để speaker của cảnh là mã khác (MIENG trong scripts/build-ao-da-hoa.py) */
const mieng = (den: number): DoTap => ({ truoc: ({ f }) => { const o = f < 6 || f > den ? 0 : Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)); return o < 0.05 ? null : <path d={`M89 111 Q100 ${102 - o * 3} 111 111 Q100 ${103 + o * 11} 89 111Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" />; } });
export const DO: Record<string, DoTap> = {
  aoHoaMieng94: mieng(94), aoHoaMieng120: mieng(120), aoHoaMieng107: mieng(107), aoHoaMieng131: mieng(131), aoHoaMieng150: mieng(150), aoHoaMieng154: mieng(154), aoHoaMieng244: mieng(244),
  /** cái cặp tóc chỉ lam của Quyên */
  aoHoaCai: { dau: ({ back }) => <g transform={back ? "translate(100 58)" : "translate(66 50) rotate(-28)"}><path d="M0 0 Q-20 -16 -20 2 Q-18 14 0 4 Q18 14 20 2 Q20 -16 0 0Z" fill="#2A6AD0" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><circle cy={2} r={4} fill="#DCEBFF" stroke={L} strokeWidth={1.6} /></g> },
  /** sơ mi vàng nghệ: cổ bẻ, hàng cúc */
  aoHoaSoMi: { than: ({ back }) => back ? null : <g stroke={L} strokeWidth={2.4} strokeLinejoin="round"><path d="M82 131 L100 152 L90 166 L70 142Z M118 131 L100 152 L110 166 L130 142Z" fill="#FFD878" /><path d="M100 154 V262" fill="none" />{[178, 202, 226, 250].map((y) => <circle key={y} cx={100} cy={y} r={3} fill="#fff" strokeWidth={1.5} />)}</g> },
  /** áo đồng phục cô nuôi dạy trẻ: cổ trắng, thẻ tên, bông hoa */
  aoHoaCoPolo: { than: ({ back }) => <g stroke={L} strokeWidth={2.4} strokeLinejoin="round">{!back && <g><path d="M80 131 L100 156 L88 168 L68 142Z M120 131 L100 156 L112 168 L132 142Z" fill="#fff" /><path d="M100 156 V190" /><rect x={112} y={184} width={26} height={17} rx={3} fill="#fff" /><path d="M116 190 h18 M116 196 h12" stroke="#7A8AA0" strokeWidth={2} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={72} cy={184} rx={3.6} ry={6} fill="#FFE27A" strokeWidth={1.3} transform={`rotate(${a} 72 191)`} />)}<circle cx={72} cy={191} r={3.4} fill="#fff" strokeWidth={1.3} /></g>}<path d="M52 250 H148" stroke="#fff" strokeWidth={6} /></g> },
  /** ba lô sinh viên */
  aoHoaBaLo: { than: ({ back }) => back ? <g><path d="M60 146 H140 V236 Q100 248 60 236Z" fill="#3E6EB0" stroke={L} strokeWidth={3} /><path d="M72 190 H128 V228 H72Z" fill="#6A98D8" stroke={L} strokeWidth={2.4} /></g> : <g><path d="M74 131 Q66 172 72 212 M126 131 Q134 172 128 212" stroke={L} strokeWidth={15} fill="none" /><path d="M74 131 Q66 172 72 212 M126 131 Q134 172 128 212" stroke="#3E6EB0" strokeWidth={10} fill="none" /></g> },
  /** mảnh vải tang nhỏ cài ngực */
  aoHoaTang: { than: ({ back }) => back ? null : <g><rect x={114} y={164} width={16} height={16} rx={2} fill="#2A242A" stroke={L} strokeWidth={2} /><path d="M118 172 h8" stroke="#8A848A" strokeWidth={2} /></g> },
  /** áo bộ đội cũ: túi ngực */
  aoHoaTuiAo: { than: ({ back }) => back ? null : <Tui /> },
  /** áo bộ đội cũ sờn, miếng vá vai, khuỷu */
  aoHoaVa: { than: ({ back }) => <g>{!back && <Tui />}<path d="M58 140 l22 -4 l3 22 l-22 4Z M112 220 l24 3 l-2 24 l-24 -3Z" fill="#A8A878" stroke={L} strokeWidth={2} strokeDasharray="5 4" /><path d="M54 256 l6 6 l6 -7 l7 7 l6 -7 M122 256 l7 6 l6 -7 l7 7" stroke="#565E36" strokeWidth={2.4} fill="none" /></g> },
  /** thầy Tấn: áo gấm mận, chuỗi hạt ngọc, ria tỉa */
  aoHoaTan: { than: ({ back }) => back ? null : <g>{[[74, 190], [126, 188], [80, 236], [120, 238]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={10} fill="none" stroke="#E8B84A" strokeWidth={2.4} /><path d={`M${x - 5} ${y} h10 M${x} ${y - 5} v10`} stroke="#E8B84A" strokeWidth={2} /></g>)}<path d="M80 132 Q100 204 120 132" stroke={L} strokeWidth={10} fill="none" /><path d="M80 132 Q100 204 120 132" stroke="#4FC4A0" strokeWidth={7} fill="none" strokeDasharray="7 2.4" /><circle cx={100} cy={172} r={7} fill="#FFF3C8" stroke={L} strokeWidth={2.2} /></g>, dau: ({ back }) => back ? null : <g><path d="M66 44 Q92 26 132 34 M74 52 Q100 36 140 46" stroke="#6A5E70" strokeWidth={3.4} fill="none" strokeLinecap="round" /><RiaTan /></g> },
  /** áo chị bế con: vá, bạc màu */
  aoHoaAoChi: { than: ({ back }) => back ? null : <g><path d="M62 222 h26 v24 h-26Z" fill="#C89A7A" stroke={L} strokeWidth={2} strokeDasharray="5 4" /><path d="M100 152 V262" stroke={L} strokeWidth={2.2} /></g> },
  aoHoaMic: { tay: () => <g transform="translate(0 -10)"><rect x={-6} y={-10} width={12} height={46} rx={5} fill="#2A2A36" stroke={L} strokeWidth={2.4} /><circle cy={-20} r={13} fill="#C8D0DA" stroke={L} strokeWidth={2.6} /><path d="M-9 -26 L9 -14 M-9 -14 L9 -26" stroke="#7E8896" strokeWidth={2} /></g> },
  /** tờ giấy bán áo gấp tư, ngả vàng */
  aoHoaGiay: { tay: ({ f }) => <g transform={`translate(0 -16) rotate(${Math.sin(f / 3) * 2.4})`}><path d="M-22 -26 L20 -30 L24 22 L-20 26Z" fill="#F0DCA6" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><path d="M-20 -2 L22 -4 M0 -28 L2 24" stroke="#B89A5A" strokeWidth={2} /><path d="M-14 -16 h10 M6 -17 h9 M-14 10 h11 M7 9 h9" stroke="#3A4A8E" strokeWidth={2} /></g> },
  aoHoaTien: { tay: () => <g transform="translate(2 -10)">{[-24, -6, 12].map((r, i) => <g key={r} transform={`rotate(${r}) scale(.52)`}><ToNho k={[3, 2, 0][i]} /></g>)}</g> },
  aoHoaTien100: { tay: () => <g transform="translate(2 -10)">{[-20, -4, 12].map((r) => <g key={r} transform={`rotate(${r}) scale(.6)`}><ToNho k={1} /></g>)}</g> },
  /** ôm gói áo gấp trước ngực, thấy miếng vá */
  aoHoaOmAo: { truoc: () => <g transform="translate(100 214)"><AoGap x={0} y={0} s={0.24} /></g> },
  /** nồi, chậu không: giỏ rau của bà Ngà */
  aoHoaNon: { truoc: ({ f }) => <g transform={`rotate(${Math.sin(f / 30)} 100 60)`}><path d="M26 66 L100 4 L174 66 Q100 88 26 66Z" fill="#F0D698" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M46 64 L100 10 M76 72 L100 10 M124 72 L100 10 M154 64 L100 10" stroke="#B8924A" strokeWidth={2} /></g> },
  aoHoaPhongBi: { tay: () => <g transform="translate(0 -12) rotate(-6)"><rect x={-28} y={-18} width={56} height={36} rx={3} fill={NGHE} stroke={L} strokeWidth={2.8} /><path d="M-28 -18 L0 4 L28 -18" fill="none" stroke={L} strokeWidth={2.4} /></g> },
};
