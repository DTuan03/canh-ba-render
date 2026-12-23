import React from "react";
import type { DoTap } from "./kieu";

/* Áo mũ, đồ cầm tay tập sang-nhuong-dien. Khóa bắt đầu bằng "sangNhuong". Cách dùng: ./kieu.ts */
const L = "#2B2233";
const Giay: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><rect x={-27} y={-60} width={54} height={68} fill="#FBE3DC" stroke={L} strokeWidth={3} /><path d="M-18 -46 H18" stroke="#B8322A" strokeWidth={6} /><path d="M-18 -33 H14 M-18 -23 H18" stroke="#22408E" strokeWidth={3} /><circle cx={12} cy={-8} r={8} fill="none" stroke="#2C62AE" strokeWidth={3} /></g>;
const SoNho: React.FC<{ mo?: boolean }> = ({ mo }) => mo ? <g strokeLinejoin="round"><path d="M-52 -34 L0 -26 L52 -34 V22 L0 32 L-52 22Z" fill="#2C62AE" stroke={L} strokeWidth={3} /><path d="M-46 -38 Q-20 -40 0 -28 Q20 -40 46 -38 V14 Q20 12 0 24 Q-20 12 -46 14Z" fill="#FFFBEE" stroke={L} strokeWidth={3} /><path d="M0 -28 V24" stroke={L} strokeWidth={2.6} /><path d="M-38 -26 h28 M-38 -16 h26 M-38 -6 h28 M10 -26 h28 M10 -16 h24 M10 -6 h28" stroke="#4A5A8E" strokeWidth={2.4} /></g> : <g strokeLinejoin="round"><rect x={-27} y={-42} width={60} height={78} rx={4} fill="#F2EAD0" stroke={L} strokeWidth={3} /><rect x={-32} y={-46} width={60} height={78} rx={4} fill="#2C62AE" stroke={L} strokeWidth={3} /><path d="M-22 -44 V30" stroke="#1C4480" strokeWidth={7} /><rect x={-13} y={-34} width={34} height={22} fill="#FFFBEE" stroke={L} strokeWidth={2.4} /><path d="M-7 -27 H15 M-7 -20 H15" stroke="#1C4480" strokeWidth={3} /></g>;
export const DO: Record<string, DoTap> = {
  /** rồng bạc và sóng nước thêu trên áo hầu Quan Đệ Tam */
  sangNhuongRong: { than: ({ back }) => back ? null : <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M76 206 Q66 186 84 182 Q104 180 100 196 Q96 210 114 208 Q134 204 126 186" stroke="#6E93AC" strokeWidth={7} /><path d="M76 206 Q66 186 84 182 Q104 180 100 196 Q96 210 114 208 Q134 204 126 186" stroke="#D6E6F0" strokeWidth={3} /><path d="M126 186 l-8 -6 l4 10 M126 186 l8 -8 l-1 10" stroke="#6E93AC" strokeWidth={3} /></g> },
  /** ria mép bạc của ông Khiết */
  sangNhuongRia: { truoc: () => <path d="M80 108 Q90 98 100 104 Q110 98 120 108 Q110 109 100 107 Q90 109 80 108Z" fill="#B8B0A8" stroke={L} strokeWidth={2.4} strokeLinejoin="round" /> },
  /** nốt ruồi bên cằm: chị Nhài và con gái đầu đều có */
  sangNhuongNotRuoi: { dau: ({ back }) => back ? null : <circle cx={118} cy={116} r={3.4} fill="#4A2A22" /> },
  /** mũ lá: mũ vành rộng đan lá cọ */
  sangNhuongMuLa: { dau: ({ back }) => <g strokeLinejoin="round"><path d="M56 60 Q58 14 100 12 Q142 14 144 60Z" fill="#E2CC92" stroke={L} strokeWidth={3} /><path d="M70 24 Q66 40 66 58 M88 16 V58 M112 16 V58 M130 24 Q134 40 134 58 M60 40 Q100 30 140 40" stroke="#B89858" strokeWidth={2.4} fill="none" /><path d={back ? "M22 70 Q100 40 178 70 Q100 96 22 70Z" : "M22 66 Q100 38 178 66 Q100 80 22 66Z"} fill="#EBD8A2" stroke={L} strokeWidth={3} /><path d="M56 57 Q100 46 144 57" stroke="#5E7A4A" strokeWidth={6} fill="none" /></g> },
  /** tờ biên nhận giơ thẳng */
  sangNhuongBien: { tay: () => <g transform="translate(0 -4)"><Giay s={1.12} /></g> },
  /** tờ biên nhận nắm trong tay, chỉ thò nửa trên */
  sangNhuongBienNam: { tay: () => <g transform="translate(0 6) rotate(9)"><Giay s={0.84} /></g> },
  sangNhuongSoGap: { tay: () => <g transform="translate(4 -10)"><SoNho /></g> },
  sangNhuongSoMo: { tay: () => <g transform="translate(-4 -14)"><SoNho mo /></g> },
  /** tờ giấy sang nhượng */
  sangNhuongGiayBan: { tay: () => <g transform="translate(0 -10)" strokeLinejoin="round"><rect x={-36} y={-50} width={72} height={92} fill="#FFFBEE" stroke={L} strokeWidth={3} /><path d="M-24 -36 H24" stroke="#B8322A" strokeWidth={7} /><path d="M-26 -20 H26 M-26 -8 H20 M-26 4 H26" stroke="#5A5460" strokeWidth={3} /><ellipse cx={16} cy={24} rx={7} ry={10} fill="#C8322A" /></g> },
  /** quạt giấy trắng của thầy Đăng, xòe che miệng khi thì thầm */
  sangNhuongQuat: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 14) * 5})`} strokeLinejoin="round"><path d="M0 8 L-58 -46 Q0 -92 58 -46Z" fill="#F4F8FA" stroke={L} strokeWidth={3} />{[-38, -19, 0, 19, 38].map((x) => <path key={x} d={`M0 8 L${x} ${-66 + Math.abs(x) * 0.2}`} stroke="#8FB0BE" strokeWidth={2.6} />)}<path d="M-46 -44 Q0 -78 46 -44" stroke="#2F8F8A" strokeWidth={5} fill="none" /></g> },
  /** nắm tiền lẻ */
  sangNhuongTien: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 2.4) * 2.4})`} strokeLinejoin="round">{[[-10, "#8EC08A"], [0, "#7FB4C8"], [10, "#E0A07A"]].map(([r, c]) => <g key={r} transform={`rotate(${r})`}><rect x={-34} y={-46} width={68} height={34} rx={3} fill={c as string} stroke={L} strokeWidth={3} /><circle cy={-29} r={8} fill="none" stroke="#fff" strokeWidth={3} /></g>)}</g> },
  /** túi xách da của ông Khiết */
  sangNhuongTui: { tay: () => <g strokeLinejoin="round"><path d="M-18 14 Q-16 -14 0 -14 Q16 -14 18 14" stroke={L} strokeWidth={7} fill="none" /><rect x={-48} y={12} width={96} height={64} rx={9} fill="#6E3E2A" stroke={L} strokeWidth={3.4} /><path d="M-46 36 H46" stroke="#4A281C" strokeWidth={4} /><rect x={-9} y={28} width={18} height={16} rx={3} fill="#E0B04A" stroke={L} strokeWidth={2.6} /></g> },
  /** gói quần áo buộc khăn, ôm trước bụng */
  sangNhuongGoiAo: { truoc: () => <g transform="translate(100 214)" strokeLinejoin="round"><path d="M-54 6 Q-56 -30 0 -32 Q56 -30 54 6 Q50 40 0 42 Q-50 40 -54 6Z" fill="#B8524A" stroke={L} strokeWidth={3.4} /><path d="M-8 -30 Q-34 -62 -42 -40 Q-36 -26 -8 -28 M8 -30 Q34 -62 42 -40 Q36 -26 8 -28" fill="#CE6A5E" stroke={L} strokeWidth={3} /><path d="M-36 0 Q0 16 38 -2 M-20 28 Q4 20 26 30" stroke="#8A342E" strokeWidth={4} fill="none" />{[[-28, 12], [26, 16], [2, -8]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={4} fill="#F6D8C0" />)}</g> },
  /** gấp áo hầu trắng ôm trước ngực */
  sangNhuongAoGap: { truoc: () => <g transform="translate(100 210)" strokeLinejoin="round"><path d="M-54 -20 H54 L58 32 H-58Z" fill="#F8FAFC" stroke={L} strokeWidth={3.4} /><path d="M-56 2 H56 M-57 18 H57" stroke="#B9CEDC" strokeWidth={4} /><path d="M-24 -20 L0 0 L24 -20" stroke="#93AFC2" strokeWidth={5} fill="none" /></g> },
  /** tảng đá vác trên hai tay */
  sangNhuongDa: { truoc: () => <path transform="translate(100 214)" d="M-56 20 L-46 -26 L-6 -42 L44 -30 L58 12 L30 38 L-34 38Z" fill="#A8AEAC" stroke={L} strokeWidth={4} strokeLinejoin="round" /> },
  /** ngực trần của thầy Đăng lúc làm cầu */
  sangNhuongTran: { than: ({ back }) => back ? null : <g><path d="M58 137 Q100 125 142 137 L147 246 L53 246Z" fill="#DDB28C" /><path d="M72 172 Q84 182 98 174 M128 172 Q116 182 102 174 M100 176 V228" stroke="#A87A58" strokeWidth={3} fill="none" strokeLinecap="round" /><circle cx={100} cy={234} r={2.6} fill="#A87A58" /></g> },
  /** mũ kê pi trơn, không phù hiệu */
  sangNhuongKepi: { dau: () => <g strokeLinejoin="round"><path d="M44 44 Q100 -2 156 44 L148 60 Q100 44 52 60Z" fill="#5E7E4E" stroke={L} strokeWidth={3} /><path d="M52 58 Q100 42 148 58 L146 72 Q100 58 54 72Z" fill="#B8382E" stroke={L} strokeWidth={3} /><path d="M54 70 Q100 56 146 70 Q100 88 54 70Z" fill="#26222B" stroke={L} strokeWidth={3} /></g> },
};
