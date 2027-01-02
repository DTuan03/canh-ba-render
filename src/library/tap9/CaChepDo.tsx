import React from "react";
import type { DoTap } from "./kieu";
import { CA_CUT, Chau, Com } from "./CaChepChung";

/* Áo mũ, đồ cầm tay tập "ca-chep-tha-ba-lan". Mọi khóa có tiền tố caChep. Cách dùng: ./kieu.ts */
const L = "#2B2233";
/** nan quạt xòe, gốc = tay cầm */
const Quat: React.FC<{ r?: number }> = ({ r = 0 }) => <g transform={`rotate(${r})`}><path d="M0 6 L-66 -50 Q-44 -92 0 -96 Q44 -92 66 -50Z" fill="#FFFFFF" stroke={L} strokeWidth={3} strokeLinejoin="round" />{[-44, -27, -9, 9, 27, 44].map((a) => <path key={a} d={`M0 4 L${a * 1.2} ${-88 + Math.abs(a) * 0.5}`} stroke="#A8BCD4" strokeWidth={2.4} />)}<path d="M-58 -52 Q-38 -84 0 -87 Q38 -84 58 -52" stroke="#8CC0E4" strokeWidth={5} fill="none" /><circle cy={2} r={6} fill="#C8D4E0" stroke={L} strokeWidth={2.4} /><path d="M0 8 q-8 16 -2 30 M0 8 q6 16 6 28" stroke="#8CC0E4" strokeWidth={3.4} fill="none" /></g>;
export const DO: Record<string, DoTap> = {
  /** ria mép mỏng của thầy Cảnh */
  caChepRia: { dau: ({ back }) => (back ? null : <path d="M84 101 Q92 95 99 100 Q108 95 116 101 Q108 104 100 102 Q92 104 84 101Z" fill="#1D1820" />) },
  /** áo ướt loang, nước nhỏ ở gấu */
  caChepUot: { than: ({ f, back }) => <g><path d="M53 240 Q66 216 84 234 Q100 210 118 232 Q134 214 147 238 L148 262 H52Z" fill="#6E2A22" opacity={0.55} />{!back && <path d="M70 142 Q84 170 78 200 Q96 186 104 156 Q112 176 126 190 Q124 160 130 140Z" fill="#6E2A22" opacity={0.4} />}{[62, 88, 112, 138].map((x, i) => { const u = ((f + i * 11) % 34) / 34; return <path key={x} d={`M${x} ${264 + u * 80} q-4 8 0 11 q4 -3 0 -11Z`} fill="#9FD0E8" stroke={L} strokeWidth={1.4} opacity={1 - u} />; })}</g> },
  /** đôi hoa tai vàng ngày cưới của bà Nhâm */
  caChepHoaTai: { dau: ({ back }) => (back ? null : <g>{[52, 148].map((x) => <g key={x}><circle cx={x} cy={104} r={5} fill="#F6C83A" stroke={L} strokeWidth={2} /><circle cx={x} cy={115} r={7} fill="#F6C83A" stroke={L} strokeWidth={2.2} /></g>)}</g>) },
  /** chậu nhôm có con chép cụt vây (dáng hold) */
  caChepChau: { tay: () => <Chau x={8} y={44} s={0.33} ca={CA_CUT} net={1.2} /> },
  /** quạt trắng xòe (hold, dance, point) · quạt rủ xuống */
  caChepQuat: { tay: () => <Quat /> },
  caChepQuatRu: { tay: () => <g transform="translate(4 4)"><Quat r={168} /></g> },
  /** hai tờ một trăm nghìn */
  caChepTien: { tay: () => <g transform="translate(10 -10)">{[-12, 8].map((r) => <g key={r} transform={`rotate(${r})`}><rect x={-36} y={-20} width={72} height={34} rx={2} fill="#6EAA6E" stroke={L} strokeWidth={2.6} /><rect x={-28} y={-13} width={56} height={20} fill="none" stroke="#DCF0D0" strokeWidth={2} /><circle cy={-3} r={7} fill="#DCF0D0" /></g>)}</g> },
  caChepComCan: { tay: () => <g transform="translate(8 -2)"><Com x={0} y={0} s={0.13} can la={false} /><path d="M-32 12 Q0 26 32 12 L24 24 Q0 32 -24 24Z" fill="#5CB04E" stroke={L} strokeWidth={2.4} /></g> },
  caChepComCa: { tay: () => <g transform="translate(8 -2)"><Com x={0} y={0} s={0.15} ca la={false} /><path d="M-36 14 Q0 30 36 14 L28 27 Q0 36 -28 27Z" fill="#5CB04E" stroke={L} strokeWidth={2.4} /></g> },
  /** sào tre chống thuyền */
  caChepSao: { tay: ({ f }) => <g transform={`rotate(${-12 + Math.sin(f / 16) * 6})`}><path d="M0 -270 V190" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d="M0 -270 V190" stroke="#C8A050" strokeWidth={6} strokeLinecap="round" />{[-200, -110, -20, 70, 150].map((y) => <path key={y} d={`M-5 ${y} h10`} stroke="#7E5E22" strokeWidth={3} />)}</g> },
  /** khăn trắng đã tuột, vắt trên vai */
  caChepKhanTuot: { than: () => <g><path d="M58 138 Q100 170 142 138 L146 156 Q100 192 54 156Z" fill="#FFFFFF" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M60 156 L48 236 L70 240 L78 168Z" fill="#FFFFFF" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M72 160 Q100 178 130 158 M58 190 l-4 40" stroke="#A8BCD4" strokeWidth={3} fill="none" /></g> },
  /** xô vữa */
  caChepXo: { tay: () => <g transform="translate(8 6)"><path d="M-26 0 Q0 -34 26 0" stroke={L} strokeWidth={4} fill="none" /><path d="M-30 0 H30 L22 56 H-22Z" fill="#3A4048" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-32 0 Q-10 -14 6 -6 Q24 -12 32 0Z" fill="#B4B0A8" stroke={L} strokeWidth={3} /></g> },
  /** chổi tre dài */
  caChepChoi: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 13) * 9})`}><path d="M0 -90 V84" stroke={L} strokeWidth={11} /><path d="M0 -90 V84" stroke="#C8A058" strokeWidth={6} /><path d="M-7 76 H7 L36 146 Q0 160 -36 146Z" fill="#8A9A4A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-3 90 L-20 146 M0 90 V150 M3 90 L20 146" stroke="#4E5A24" strokeWidth={2.6} /></g> },
};
