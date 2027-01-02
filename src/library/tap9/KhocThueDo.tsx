import React from "react";
import type { DoTap } from "./kieu";
import { Banh, Hoa5, LE, Rau, Tien, TIMK, TIMU } from "./KhocThueChung";

/* Đồ cầm tay, nét riêng tập "khoc-thue". Mọi khóa có tiền tố khocThue. Cách dùng: ./kieu.ts */
const L = "#2B2233";
const Ngon: React.FC<{ f: number; k: number }> = ({ f, k }) => { const a = Math.sin(f / 2.6 + k) * 5; return <path d={`M-13 -58 Q${-22 + a} -84 ${-3 + a} -122 Q${2 + a * 0.4} -102 ${10 + a} -106 Q22 -80 13 -58 Q0 -50 -13 -58Z`} fill="#FF8A2A" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />; };
export const DO: Record<string, DoTap> = {
  /** BÓ MỒI lửa đang cháy (đặt cả prop lẫn propL cho giá múa mồi; dáng dance, spread, wave) */
  khocThueMoi: { tay: ({ f }) => <g><circle cy={-80} r={54} fill="#FFB84A" opacity={0.25 + 0.08 * Math.sin(f / 3)} /><path d="M-9 24 L-13 -56 H13 L9 24Z" fill="#D8A860" stroke={L} strokeWidth={3} /><path d="M-11 -16 H11 M-10 4 H10" stroke="#C8322A" strokeWidth={7} /><path d="M-5 -56 V20 M4 -56 V20" stroke="#8A6030" strokeWidth={2} /><Ngon f={f} k={0} /><path d={`M-6 -60 Q${-10 + Math.sin(f / 3) * 3} -78 ${Math.sin(f / 2.4) * 4} -96 Q10 -76 7 -60Z`} fill="#FFE27A" /></g> },
  /** NƯỚC MẮT giàn giụa: dùng khi nhân vật đang NÓI mà khóc (mặt sad) hoặc cười mà khóc */
  khocThueLe: { truoc: ({ f }) => <g>{[82, 118].map((x, i) => <g key={x}><path d={`M${x - 5} 92 Q${x - 8 + i * 4} 108 ${x - 4 + i * 4} 124 Q${x + 1} 131 ${x + 5} 123 Q${x + 5} 106 ${x + 5} 92Z`} fill={LE} stroke={L} strokeWidth={1.8} strokeLinejoin="round" /><path d={`M${x} 96 V118`} stroke="#fff" strokeWidth={2} opacity={0.9} strokeLinecap="round" />{[0, 1].map((k) => { const u = ((f + k * 17 + i * 9) % 34) / 34; return <path key={k} d={`M${x + 1} ${122 + u * 46} q-5 8 0 10 q5 -2 0 -10Z`} fill={LE} stroke={L} strokeWidth={1.4} opacity={1 - u * 0.7} />; })}</g>)}</g> },
  /** KHĂN TÍM khô cầm tay, rủ xuống, thêu hoa */
  khocThueKhan: { tay: ({ f }) => { const a = Math.sin(f / 13) * 3; return <g><path d={`M-20 -8 Q0 -18 22 -8 L${32 + a} 58 L${a} 50 L${-30 + a} 60Z`} fill={TIMK} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d={`M${32 + a} 58 L${a} 50 L${-30 + a} 60`} stroke="#F8F0FF" strokeWidth={5} fill="none" strokeDasharray="5 4" /><path d={`M-4 -8 L${-8 + a} 48`} stroke="#A67CCB" strokeWidth={2.6} /><Hoa5 x={12 + a * 0.6} y={24} s={0.34} /></g>; } },
  /** KHĂN TÍM ướt sũng, nhỏ giọt */
  khocThueKhanUot: { tay: ({ f }) => <g><path d="M-16 -8 Q0 -18 18 -8 L20 52 Q8 62 0 52 Q-10 64 -20 50Z" fill={TIMU} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-6 -6 Q-10 24 -6 50 M8 -6 Q12 24 8 50" stroke="#5E3A8C" strokeWidth={3} fill="none" />{[-10, 10].map((x, i) => { const u = ((f + i * 14) % 28) / 28; return <path key={x} d={`M${x} ${56 + u * 80} q-6 10 0 13 q6 -3 0 -13Z`} fill={LE} stroke={L} strokeWidth={1.8} opacity={1 - u * 0.5} />; })}</g> },
  /** nửa cái bánh mì */
  khocThueBanh: { tay: () => <Banh x={8} y={-4} s={0.2} r={-14} /> },
  /** ba tờ một trăm */
  khocThueTien: { tay: () => <g>{[-16, 0, 16].map((r, i) => <Tien key={r} x={4 + i * 5} y={-14} r={r - 60} s={0.21} />)}</g> },
  /** mớ rau */
  khocThueRau: { tay: () => <Rau x={0} y={0} s={0.34} r={62} /> },
  /** túi ni lông: hộp sữa, lọ thuốc xịt */
  khocThueTui: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 14) * 4})`}><path d="M-10 0 L-24 22 M10 0 L24 22" stroke={L} strokeWidth={4} /><rect x={-20} y={14} width={22} height={40} fill="#F4F8FC" stroke={L} strokeWidth={2.6} /><rect x={-20} y={26} width={22} height={14} fill="#3E8AD0" /><rect x={5} y={22} width={13} height={32} rx={3} fill="#58B8C8" stroke={L} strokeWidth={2.6} /><rect x={7} y={14} width={9} height={9} fill="#F8F8F8" stroke={L} strokeWidth={2.2} /><path d="M-28 20 H28 L32 66 H-32Z" fill="#FFD8E0" opacity={0.55} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g> },
  /** phong bì thăm người ốm */
  khocThuePhongBi: { tay: () => <g transform="translate(6 -4) rotate(-6)"><rect x={-36} y={-22} width={72} height={46} fill="#FBF6E8" stroke={L} strokeWidth={3} /><path d="M-36 -22 L0 6 L36 -22" stroke={L} strokeWidth={2.6} fill="none" /></g> },
  /** áo lụa bóng, dây chuyền vàng của cậu Tường */
  khocThueLua: { than: ({ back }) => (back ? null : <g fill="none"><path d="M66 156 Q80 200 68 252 M128 150 Q120 196 134 250" stroke="#fff" strokeWidth={6} opacity={0.75} strokeLinecap="round" /><path d="M100 140 V256" stroke="#A88CCB" strokeWidth={2.6} />{[166, 190, 214, 238].map((y) => <g key={y}><path d={`M88 ${y} H112`} stroke="#8E66B8" strokeWidth={4} /><circle cx={100} cy={y} r={3.4} fill="#8E66B8" /></g>)}<path d="M80 134 Q100 178 120 134" stroke={L} strokeWidth={7} /><path d="M80 134 Q100 178 120 134" stroke="#F6C83A" strokeWidth={4} /></g>) },
  /** tai nghe bộ đàm của người gõ lưng */
  khocThueTaiNghe: { truoc: () => <g fill="none"><path d="M150 84 Q160 118 144 146" stroke={L} strokeWidth={3} /><circle cx={150} cy={82} r={7} fill="#E8483A" stroke={L} strokeWidth={2.4} /></g> },
  /** cặp lồng cháo */
  khocThueChao: { tay: ({ f }) => <g transform="translate(6 -4)"><path d="M-26 -12 H26 Q24 16 8 18 H-8 Q-24 16 -26 -12Z" fill="#8CD0E8" stroke={L} strokeWidth={3} /><ellipse cy={-12} rx={26} ry={7} fill="#FBF2DC" stroke={L} strokeWidth={2.6} /><path d={`M0 -24 q${Math.sin(f / 9) * 8} -12 0 -26`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" /></g> },
};
