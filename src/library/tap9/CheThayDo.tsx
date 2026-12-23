import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { DoTap } from "./kieu";
import { Da } from "./CheThayChung";

/* Áo mũ, đồ cầm tay của tập "Tôi chê thầy một câu trên mạng". Khóa bắt đầu bằng "cheThay". Cách dùng: ./kieu.ts */
const L = "#2B2233";
/** Miệng NGHIÊM khi nói (miệng nói chung trông như cười). buon = khóe trễ xuống. Nói suốt cảnh, tự dừng ở cuối cảnh. Người mang món này KHÔNG được bật talk. */
const Mieng: React.FC<{ da: string; to?: number; buon?: boolean }> = ({ da, to = 1, buon }) => { const f = useCurrentFrame(), { durationInFrames: n } = useVideoConfig(), o = f < 5 || f > n - 14 ? 0 : Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7));
  return <g><rect x={84} y={100} width={32} height={18} rx={8} fill={da} />{o < 0.05 ? <path d={buon ? "M89 113 Q100 105 111 113" : "M90 111 Q100 107 110 111"} stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" /> : <path d={`M88 ${buon ? 113 : 112} Q100 ${103 - o * 3} 112 ${buon ? 113 : 112} Q100 ${105 + o * 14 * to} 88 ${buon ? 113 : 112}Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" />}</g>; };
const mieng = (da: string, to?: number, buon?: boolean): DoTap => ({ truoc: () => <Mieng da={da} to={to} buon={buon} /> });
const DtSang: React.FC<{ f: number }> = ({ f }) => <g transform="rotate(-8)"><circle cx={0} cy={-30} r={60} fill="#BFE4FF" opacity={0.18 + 0.03 * Math.sin(f / 8)} /><rect x={-16} y={-62} width={32} height={60} rx={5} fill="#15171C" stroke={L} strokeWidth={2.5} /><rect x={-12} y={-56} width={24} height={46} rx={2} fill="#DDEFFF" /><path d="M-8 -48 h16 M-8 -40 h12 M-8 -32 h16 M-8 -24 h10" stroke="#5A7AA8" strokeWidth={2} /></g>;
export const DO: Record<string, DoTap> = {
  cheThayMiengMo: mieng("#E2B48E", 1.1, true), cheThayMiengSinh: mieng("#E8BC96", 1), cheThayMiengKien: mieng("#C89470", 1.15, true), cheThayMiengMen: mieng("#F3D7BE", 0.8),
  /** dây chuyền vàng to, nhẫn: thầy Sính */
  cheThayDayChuyen: { than: ({ back }) => back ? null : <g><path d="M78 136 Q100 176 122 136" stroke={L} strokeWidth={7} fill="none" /><path d="M78 136 Q100 176 122 136" stroke="#F2C14A" strokeWidth={4} fill="none" strokeDasharray="5 2" /><rect x={93} y={156} width={14} height={18} rx={3} fill="#F2C14A" stroke={L} strokeWidth={2} /></g> },
  /** mũ lưỡi trai đen đội sụp */
  cheThayMu: { dau: ({ back }) => <g strokeLinejoin="round"><path d="M47 78 Q44 24 100 22 Q156 24 153 78 Q100 60 47 78Z" fill="#17161E" stroke={L} strokeWidth={3} />{!back && <path d="M50 76 Q100 52 150 76 Q162 92 152 96 Q100 74 48 96 Q38 92 50 76Z" fill="#17161E" stroke={L} strokeWidth={3} />}</g> },
  cheThayMuTay: { tay: () => <g transform="rotate(-20)" strokeLinejoin="round"><path d="M-26 6 Q-28 -30 0 -32 Q28 -30 26 6Z" fill="#17161E" stroke={L} strokeWidth={3} /><path d="M-26 6 Q0 -4 30 10 Q36 20 26 22 Q0 10 -28 18Z" fill="#26252E" stroke={L} strokeWidth={3} /></g> },
  cheThayChay: { tay: () => <g transform="rotate(30)"><rect x={-11} y={-90} width={22} height={170} rx={10} fill="#C8A060" stroke={L} strokeWidth={3} /><path d="M-6 -70 V60" stroke="#E8C890" strokeWidth={3} /></g> },
  cheThayGiayOm: { truoc: () => <g transform="translate(100 196) rotate(-8)"><path d="M-34 -30 H34 L30 32 H-30Z" fill="#D8281E" stroke={L} strokeWidth={3} /><path d="M-22 -14 h40 M-22 0 h36 M-22 14 h40" stroke="#2A1010" strokeWidth={3} /></g> },
  cheThayMic: { tay: () => <g transform="rotate(-24)"><rect x={-7} y={-18} width={14} height={66} rx={6} fill="#2A2C32" stroke={L} strokeWidth={2.5} /><circle cx={0} cy={-26} r={14} fill="#6A6E76" stroke={L} strokeWidth={2.5} /><path d="M-10 -30 h20 M-10 -22 h20" stroke="#3A3E44" strokeWidth={2} /></g> },
  cheThayChoi: { tay: () => <g strokeLinecap="round"><path d="M-6 -110 L10 74" stroke={L} strokeWidth={11} /><path d="M-6 -110 L10 74" stroke="#D8B45A" strokeWidth={6} /><path d="M2 66 Q-14 104 -20 128 H44 Q36 98 18 64Z" fill="#B88A4A" stroke={L} strokeWidth={3} /></g> },
  cheThayAnhIn: { tay: () => <g transform="rotate(-10)"><rect x={-30} y={-46} width={60} height={46} fill="#F4F4F0" stroke={L} strokeWidth={2.5} /><rect x={-25} y={-41} width={50} height={36} fill="#6E7274" /><path d="M2 -10 v-18 l6 -6 l6 6" stroke="#2E3032" strokeWidth={3} fill="none" /></g> },
  cheThayGau: { truoc: () => <g transform="translate(100 210)"><circle r={30} fill="#C8986A" stroke={L} strokeWidth={3} /><circle cx={-20} cy={-22} r={11} fill="#C8986A" stroke={L} strokeWidth={3} /><circle cx={20} cy={-22} r={11} fill="#C8986A" stroke={L} strokeWidth={3} /><circle cx={-9} cy={-6} r={3} fill={L} /><circle cx={9} cy={-6} r={3} fill={L} /><ellipse cy={6} rx={8} ry={6} fill="#E8C8A0" /></g> },
  cheThayGay: { tay: () => <path d="M0 -20 V150 M0 -20 q-16 -14 -26 2" stroke="#6A4A2A" strokeWidth={8} fill="none" strokeLinecap="round" /> },
  cheThayTienLe: { tay: () => <g transform="rotate(-12)">{[0, 1, 2].map((i) => <rect key={i} x={-28 + i * 4} y={-14 - i * 5} width={56} height={26} rx={2} fill={i % 2 ? "#BFE0F0" : "#7FB8DC"} stroke={L} strokeWidth={2.4} />)}</g> },
  cheThayGiayKham: { tay: () => <g transform="rotate(-8)"><rect x={-26} y={-60} width={52} height={70} fill="#F8F8F4" stroke={L} strokeWidth={2.5} /><path d="M-18 -46 h36 M-18 -36 h30 M-18 -26 h36 M-18 -16 h20" stroke="#5A6A8A" strokeWidth={2.4} /><rect x={-18} y={-58} width={36} height={6} fill="#2A6AB0" /></g> },
  /** hai tay nâng đĩa ba hòn đá (dáng hold) */
  cheThayDiaDa: { truoc: () => <g transform="translate(100 186)"><ellipse rx={54} ry={14} fill="#F4F4EE" stroke={L} strokeWidth={3} /><g transform="scale(.28)"><Da x={-90} y={-30} k={0} /><Da x={0} y={-50} k={1} /><Da x={90} y={-26} k={2} day /></g><circle cx={-56} cy={6} r={10} fill="#E8BC96" stroke={L} strokeWidth={2.5} /><circle cx={56} cy={6} r={10} fill="#E8BC96" stroke={L} strokeWidth={2.5} /></g> },
  /** ôm hòn đá trước ngực (quỳ) */
  cheThayDaOm: { truoc: () => <g transform="translate(100 206)"><g transform="scale(.34)"><Da x={0} y={0} k={2} day /></g><circle cx={-22} cy={4} r={10} fill="#C89470" stroke={L} strokeWidth={2.5} /><circle cx={22} cy={4} r={10} fill="#C89470" stroke={L} strokeWidth={2.5} /></g> },
  cheThayDaTay: { tay: () => <g transform="scale(.3)"><Da x={0} y={-10} k={2} day /></g> },
  cheThayDtKien: { tay: ({ f }) => <DtSang f={f} /> },
  cheThayThuocTay: { tay: ({ f }) => <g transform="rotate(-30)"><path d="M0 0 L0 -40" stroke="#F4F2EA" strokeWidth={5} strokeLinecap="round" /><circle cx={0} cy={-41} r={3} fill="#FF6A2A" /><path d={`M0 -46 q${Math.sin(f / 9) * 6} -20 0 -40 t0 -40`} stroke="#DDE4EA" strokeWidth={3} fill="none" opacity={0.6} /></g> },
  cheThayBatLua: { tay: ({ f }) => <g><rect x={-8} y={-26} width={16} height={34} rx={3} fill="#C8281E" stroke={L} strokeWidth={2.5} />{f % 20 < 9 && <path d="M0 -28 Q-7 -40 0 -54 Q7 -40 0 -28Z" fill="#FFB040" />}</g> },
  cheThayTuiDo: { tay: () => <g strokeLinejoin="round"><path d="M-14 18 Q0 -14 14 18" stroke={L} strokeWidth={4} fill="none" /><path d="M-30 18 H30 L36 84 Q0 94 -36 84Z" fill="#4A5A7A" stroke={L} strokeWidth={3} /><path d="M-20 40 h40" stroke="#2A3450" strokeWidth={3} /></g> },
  cheThayBut: { tay: () => <path d="M0 -24 L4 20" stroke="#2A4A9A" strokeWidth={6} strokeLinecap="round" /> },
};
