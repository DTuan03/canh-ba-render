import React from "react";
import type { DoTap } from "./kieu";
import { Chen, Chi, Coi, Hinh, Keo, Vai } from "./CatDuyenChung";

/* Áo mũ, đồ cầm tay tập "cat-duyen-am". Mọi khóa có tiền tố catDuyen. Cách dùng: ./kieu.ts */
const L = "#2B2233", V = "#F2C84A";
const Quat: React.FC<{ r?: number }> = ({ r = 0 }) => <g transform={`rotate(${r})`}><path d="M0 6 L-70 -48 Q-46 -94 0 -98 Q46 -94 70 -48Z" fill="#E0301E" stroke={L} strokeWidth={3} strokeLinejoin="round" />{[-46, -28, -9, 9, 28, 46].map((a) => <path key={a} d={`M0 4 L${a * 1.2} ${-88 + Math.abs(a) * 0.5}`} stroke="#8E1A14" strokeWidth={2.6} />)}<path d="M-61 -50 Q-40 -86 0 -89 Q40 -86 61 -50" stroke={V} strokeWidth={6} fill="none" /><circle cy={-58} r={9} fill={V} /><circle cy={2} r={6} fill={V} stroke={L} strokeWidth={2.4} /><path d="M0 8 q-8 16 -2 34 M0 8 q6 16 6 30" stroke={V} strokeWidth={3.6} fill="none" /></g>;
export const DO: Record<string, DoTap> = {
  /** râu dê mỏng, ria của thầy Tịnh */
  catDuyenRau: { dau: ({ back }) => (back ? null : <g><path d="M83 100 Q91 94 99 99 Q109 94 117 100 Q108 103 100 101 Q92 103 83 100Z" fill="#1D1820" /><path d="M94 118 Q100 122 106 118 L101 146Z" fill="#1D1820" stroke={L} strokeWidth={1.6} /></g>) },
  /** khăn đóng đỏ giá Cô Cả */
  catDuyenKhanDo: { dau: () => <g><path d="M46 78 Q42 22 100 18 Q158 22 154 78 Q100 56 46 78Z" fill="#C8281E" stroke={L} strokeWidth={3} />{[38, 49, 60].map((y, i) => <path key={y} d={`M${57 - i * 4} ${y + 12} Q100 ${y - 7} ${143 + i * 4} ${y + 12}`} fill="none" stroke={V} strokeWidth={3} />)}<path d="M100 14 l9 14 l-9 14 l-9 -14Z" fill={V} stroke={L} strokeWidth={2.2} /></g> },
  /** phượng thêu vàng trên áo đỏ */
  catDuyenPhuong: { than: ({ back }) => <g transform={back ? undefined : "translate(0 4)"} fill="none" stroke={V} strokeLinecap="round" strokeLinejoin="round"><path d="M74 276 Q60 244 84 226 Q104 214 112 196" strokeWidth={5} /><path d="M112 196 q9 -8 15 2 l-9 5Z" fill={V} strokeWidth={2.4} /><path d="M92 226 Q124 214 138 236 Q116 236 100 244Z" fill="#F08A2E" strokeWidth={3} /><path d="M78 262 Q60 300 52 330 M80 266 Q78 306 76 342 M84 262 Q104 296 104 336" strokeWidth={4.5} />{[[52, 332], [76, 344], [104, 338]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={7} fill="#3E9A6E" strokeWidth={3} /></g>)}</g> },
  /** kéo bạc · kéo giơ cao (point, wave) · kéo sắt đen */
  catDuyenKeo: { tay: ({ f }) => <Keo x={0} y={-24} s={0.21} r={10} mo={0.4 + 0.3 * Math.sin(f / 10)} /> },
  catDuyenKeoDen: { tay: () => <Keo x={0} y={-24} s={0.21} r={-14} mo={0.3} den /> },
  catDuyenQuat: { tay: () => <Quat /> },
  /** hình nhân cầm tay: mặt trước / lưng có giấy */
  catDuyenHinh: { tay: () => <Hinh x={0} y={-10} s={0.24} r={6} /> },
  catDuyenHinhSau: { tay: () => <Hinh x={-6} y={44} s={0.3} r={-7} sau /> },
  /** sợi chỉ đỏ buộc cổ tay, đầu chỉ thả xuống */
  catDuyenChiTay: { tay: ({ f }) => <g><Chi d="M-12 -14 Q0 -6 12 -14" w={4.5} /><Chi d={`M8 -12 Q${22 + Math.sin(f / 14) * 5} 30 ${10 + Math.sin(f / 12) * 6} 84`} w={3.6} /></g> },
  /** cầm sợi chỉ dài thả xuống hai bên */
  catDuyenChiDai: { tay: ({ f }) => <Chi d={`M-60 ${70 + Math.sin(f / 13) * 4} Q-44 -10 0 -6 Q46 -10 ${58 + Math.sin(f / 15) * 5} 92`} w={4.4} sang={0.6} /> },
  catDuyenCoi: { tay: () => <Coi x={0} y={24} s={0.3} /> },
  catDuyenVai: { tay: () => <Vai x={0} y={4} s={0.42} /> },
  /** lược gỗ chải ngang sang trái */
  catDuyenLuoc: { tay: ({ f }) => <g transform={`translate(${-14 + Math.sin(f / 16) * 3} ${Math.sin(f / 16) * 12})`}><path d="M10 -26 Q22 0 10 26 L0 26 V-26Z" fill="#C8803E" stroke={L} strokeWidth={3} />{[-22, -15, -8, -1, 6, 13, 20].map((y) => <path key={y} d={`M0 ${y + 1} h-18`} stroke={L} strokeWidth={3} />)}</g> },
  catDuyenChen: { tay: () => <Chen x={0} y={12} s={0.26} /> },
  /** cúi vặn bóng đèn: một bóng trong tay */
  catDuyenBong: { tay: () => <g><path d="M-8 -8 h16 v-16 h-16Z" fill="#3A3440" stroke={L} strokeWidth={2.4} /><path d="M-8 -24 Q-24 -40 -18 -56 Q-10 -66 0 -66 Q10 -66 18 -56 Q24 -40 8 -24Z" fill="#FFF0A8" stroke={L} strokeWidth={3} /></g> },
  /** dây đồ nghề thợ điện: kìm, tuốc nơ vít bên hông */
  catDuyenDoNghe: { than: ({ back }) => <g><path d="M53 226 L147 226 L148 238 L52 238Z" fill="#7A4E2A" stroke={L} strokeWidth={2.6} />{!back && <g><rect x={60} y={234} width={26} height={30} rx={4} fill="#9A6434" stroke={L} strokeWidth={2.6} /><path d="M66 236 V216 M78 236 V212" stroke="#E8483A" strokeWidth={6} strokeLinecap="round" /><path d="M120 238 q-6 14 0 26 M130 238 q6 14 0 26" stroke="#B8C4CC" strokeWidth={5} fill="none" strokeLinecap="round" /></g>}</g> },
  /** áo khoác nâu mẹ choàng lên vai */
  catDuyenChoang: { than: ({ back }) => <g><path d={back ? "M52 134 Q100 120 148 134 L158 266 H42Z" : "M56 134 L88 130 L82 264 H42Z M144 134 L112 130 L118 264 H158Z"} fill="#9A7A4A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M60 150 L56 250 M140 150 L144 250" stroke="#6E5430" strokeWidth={3} /></g> },
  /** hoa cài áo đi đám cưới */
  catDuyenTuiDo: { tay: () => <g transform="translate(0 6)"><path d="M-14 0 Q0 -28 14 0" stroke="#7A3A2A" strokeWidth={5} fill="none" /><path d="M-34 0 H34 L40 50 Q0 60 -40 50Z" fill="#D8783E" stroke={L} strokeWidth={3} /><circle cy={24} r={8} fill={V} /></g> },
};
