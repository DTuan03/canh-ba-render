import React from "react";
import type { DoTap } from "./kieu";

/* Đồ cầm tay, nét riêng tập "dam-may-hinh-mau". Mọi khóa có tiền tố damMay. Cách dùng: ./kieu.ts */
const L = "#2B2233";
const MayAnh: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M-12 -22 L-7 -32 H9 L14 -22Z" fill="#3A3E4A" stroke={L} strokeWidth={3} /><rect x={-34} y={-23} width={68} height={46} rx={7} fill="#23262F" stroke={L} strokeWidth={3} /><rect x={-34} y={-10} width={68} height={8} fill="#D8483A" /><circle r={18} fill="#4A5060" stroke={L} strokeWidth={3} /><circle r={11} fill="#7EC4E8" stroke={L} strokeWidth={2.4} /><circle cx={-4} cy={-4} r={3.4} fill="#fff" /><rect x={20} y={-19} width={9} height={6} fill="#F6E8A8" /></g>;
/** đôi mắt vẽ lại, nhìn lên (k=-1) hoặc xuống (k=1) */
const Mat: React.FC<{ k: number }> = ({ k }) => <g><path d="M71 74 Q100 66 129 74 L129 97 Q100 102 71 97Z" fill="#CF9E76" /><g stroke={L} strokeWidth={3} fill="none" strokeLinecap="round"><path d={k < 0 ? "M75 68 Q85 60 94 66 M106 66 Q115 60 125 68" : "M76 74 Q85 70 94 75 M106 75 Q115 70 124 74"} /></g>
  {k < 0 ? <g>{[85, 115].map((x) => <g key={x}><ellipse cx={x} cy={84} rx={9} ry={8} fill="#FFFDF6" stroke={L} strokeWidth={2.4} /><circle cx={x} cy={79.5} r={4.4} fill={L} /></g>)}</g> : <path d="M77 88 Q85 95 93 88 M107 88 Q115 95 123 88" stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" />}</g>;
export const DO: Record<string, DoTap> = {
  /** khăn vải xanh ngọc quàng cổ bà Ngần (nhận ra bà ở góc ảnh nhỏ) */
  damMayKhan: { than: ({ back }) => (back ? <path d="M68 138 Q100 156 132 138 L128 128 H72Z" fill="#8ED0C8" stroke={L} strokeWidth={3} /> : <g strokeLinejoin="round"><path d="M112 146 L122 196 L104 192 L102 150Z" fill="#8ED0C8" stroke={L} strokeWidth={3} /><path d="M106 180 L118 184" stroke="#fff" strokeWidth={3} /><path d="M66 136 Q100 166 134 136 L128 126 H72Z" fill="#8ED0C8" stroke={L} strokeWidth={3} /></g>) },
  damMayNhinLen: { truoc: () => <Mat k={-1} /> }, damMayNhinXuong: { truoc: () => <Mat k={1} /> },
  /** ria mép muối tiêu, dây chuyền thẻ thủ nhang của ông Bách */
  damMayRia: { truoc: () => <path d="M84 107 Q92 100 100 105 Q108 100 116 107 Q108 111 100 108 Q92 111 84 107Z" fill="#8A848A" stroke={L} strokeWidth={2} strokeLinejoin="round" />, than: ({ back }) => (back ? null : <g fill="none"><path d="M100 146 L128 176 V320" stroke="#2A2140" strokeWidth={3} />{[180, 206, 232].map((y) => <circle key={y} cx={128} cy={y} r={4} fill="#F2C94C" stroke={L} strokeWidth={2} />)}</g>) },
  /** máy ảnh đeo trước ngực */
  damMayDeoMay: { than: ({ back }) => <path d={back ? "M72 136 Q100 150 128 136" : "M72 138 L94 200 M128 138 L106 200"} stroke="#23262F" strokeWidth={6} fill="none" strokeLinecap="round" />, truoc: () => <g transform="translate(100 206)"><MayAnh s={0.72} /></g> },
  /** dây đeo máy, máy ở tay */
  damMayDay: { than: ({ back }) => <path d={back ? "M72 136 Q100 150 128 136" : "M72 138 Q100 176 128 138"} stroke="#23262F" strokeWidth={6} fill="none" strokeLinecap="round" /> },
  /** đang chụp: máy ảnh che ngang mắt, hai tay áo xanh đỡ hai bên (dùng với dáng scared) */
  damMayChup: { truoc: () => <g transform="translate(100 86)"><MayAnh s={1.02} /></g> },
  /** chổi tre cán dài */
  damMayChoi: { tay: ({ f }) => <g transform={`rotate(${8 + Math.sin(f / 9) * 9})`} strokeLinejoin="round"><path d="M0 -72 V84" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d="M0 -72 V84" stroke="#D8AC5A" strokeWidth={6} strokeLinecap="round" /><path d="M-9 74 H9 L26 142 Q0 152 -26 142Z" fill="#A8743A" stroke={L} strokeWidth={3} /><path d="M-4 84 L-14 142 M0 84 V146 M4 84 L14 142" stroke="#6E4420" strokeWidth={3} /><path d="M-10 82 H10" stroke="#D8483A" strokeWidth={6} /></g> },
  /** bao tải nhặt vỏ chai */
  damMayBao: { tay: () => <g strokeLinejoin="round"><path d="M-14 -6 Q-34 30 -28 66 Q0 78 30 64 Q36 28 14 -6Z" fill="#E8E0C8" stroke={L} strokeWidth={3} /><path d="M-16 -4 H16" stroke="#3E84C8" strokeWidth={6} /><path d="M-6 -8 l4 -22 h10 l2 22Z" fill="#A8E0F0" stroke={L} strokeWidth={2.4} /></g> },
  /** loa cầm tay */
  damMayLoa: { tay: ({ f }) => <g transform={`rotate(${-8 + Math.sin(f / 4) * 2})`} strokeLinejoin="round"><path d="M-8 -6 V26 H8 V-6Z" fill="#33363F" stroke={L} strokeWidth={3} /><path d="M-26 -30 H4 L52 -58 V26 L4 0 H-26Z" fill="#F2F0E8" stroke={L} strokeWidth={3.4} /><path d="M4 -30 V0" stroke="#D8382E" strokeWidth={7} /><ellipse cx={52} cy={-16} rx={10} ry={42} fill="#D8382E" stroke={L} strokeWidth={3.4} />{[0, 1].map((i) => { const u = ((f + i * 11) % 22) / 22; return <path key={i} d={`M${70 + u * 30} ${-46 - u * 14} Q${88 + u * 38} -16 ${70 + u * 30} ${14 + u * 14}`} stroke="#FFE08A" strokeWidth={6 - u * 3} fill="none" opacity={1 - u} strokeLinecap="round" />; })}</g> },
  /** micro */
  damMayMic: { tay: () => <g transform="rotate(-14)"><path d="M-7 34 L-10 -26 H10 L7 34Z" fill="#33363F" stroke={L} strokeWidth={3} /><circle cy={-40} r={17} fill="#A8AEBC" stroke={L} strokeWidth={3} /><path d="M-15 -44 H15 M-15 -36 H15 M-6 -56 V-26 M6 -56 V-26" stroke="#5E6474" strokeWidth={2.4} /></g> },
  /** tấm ảnh ép nhựa: mây dáng người trùm khăn, cây hương, không có người ở góc */
  damMayAnhEp: { tay: () => <g transform="translate(4 -18) rotate(-5)" strokeLinejoin="round"><rect x={-40} y={-52} width={80} height={100} rx={6} fill="#EAF6FC" stroke={L} strokeWidth={3.4} /><rect x={-33} y={-45} width={66} height={86} fill="#7EC0E4" /><path d="M-6 -36 q12 -6 14 8 q14 8 14 22 h-46 q2 -16 12 -20Z" fill="#fff" /><path d="M-33 20 H33 V41 H-33Z" fill="#C87E5A" /><path d="M-30 20 v-12 h26 v12Z" fill="#B8482E" /><path d="M12 28 V-2" stroke="#8E8A7C" strokeWidth={6} /><path d="M-28 -30 L-10 -44" stroke="#fff" strokeWidth={5} opacity={0.8} strokeLinecap="round" /></g> },
  /** chăn cứu thương đắp tới ngực, hai tay đặt trên chăn che kín (nằm cáng nhìn từ trên) */
  damMayChan: { truoc: () => <g strokeLinejoin="round"><path d="M28 176 Q100 160 172 176 L186 400 H14Z" fill="#8AB8D0" stroke={L} strokeWidth={3.4} /><path d="M28 176 Q100 160 172 176 L174 198 Q100 182 26 198Z" fill="#F6F4EC" stroke={L} strokeWidth={3} /></g> },
  /** ngồi ghế đắp chăn mỏng, chân trái bó nẹp: phủ nửa người dưới bà Ngần (dùng với dáng idle, point; người đặt cao hơn mặt ghế) */
  damMayGhe: { truoc: () => <g strokeLinejoin="round" strokeLinecap="round"><path d="M50 238 Q100 226 150 238 L160 330 Q100 344 40 330Z" fill="#D8744A" stroke={L} strokeWidth={3.4} /><path d="M58 262 H146 M54 292 H150" stroke="#F6D890" strokeWidth={6} /><path d="M72 330 V372" stroke={L} strokeWidth={24} /><path d="M72 330 V370" stroke="#2F2A2C" strokeWidth={17} /><path d="M58 376 H80" stroke={L} strokeWidth={14} /><path d="M126 328 L140 376" stroke={L} strokeWidth={34} /><path d="M126 328 L140 376" stroke="#F6F4EE" strokeWidth={27} /><path d="M116 340 l24 -6 M120 354 l24 -6" stroke="#8AA8C0" strokeWidth={4} /><path d="M36 214 V376 M164 214 V376 M30 246 H52 M148 246 H170" stroke={L} strokeWidth={13} /><path d="M36 214 V376 M164 214 V376 M30 246 H52 M148 246 H170" stroke="#A8743A" strokeWidth={7} /></g> },
};
