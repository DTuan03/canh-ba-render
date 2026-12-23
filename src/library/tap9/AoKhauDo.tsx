import React from "react";
import { LINE } from "../Character";
import type { DoTap } from "./kieu";
import { AoBe, AoBeRach, AoCu, AoLot, AoNau, AoPhong, KhanXanh, TheuAo, TocBac, X } from "./AoKhauNguoi";

/* Áo mũ, đồ cầm tay tập "ao-khau-do". Mọi khóa có tiền tố aoKhau. Cách dùng: ./kieu.ts
 * Áo hầu của cụ Hợi trong K.CAST: hauDong + shirt/robe X.xanh + belt X.do + "tap": "aoKhauAo aoKhauKhan" (ngồi, quỳ: aoKhauAoQuy). */

const truoc = (C: React.FC): DoTap => ({ than: ({ back }) => (back ? null : <C />) });
export const DO: Record<string, DoTap> = {
  aoKhauAo: { truoc: () => <TheuAo /> }, aoKhauAoQuy: { truoc: () => <TheuAo quy /> }, aoKhauKhan: { dau: ({ f, back }) => <KhanXanh f={f} back={back} /> },
  aoKhauAoCu: truoc(() => <AoCu />), aoKhauLot: truoc(() => <AoLot />), aoKhauAoNau: truoc(() => <AoNau />), aoKhauAoPhong: truoc(() => <AoPhong />), aoKhauAoBeRach: truoc(() => <AoBeRach />),
  aoKhauToc: { dau: ({ back }) => <TocBac back={back} /> }, aoKhauTocDen: { dau: ({ back }) => <TocBac back={back} den /> },
  /** chìa khóa hòm đeo cổ */
  aoKhauChia: { than: ({ back }) => back ? null : <g><path d="M84 130 L100 150 L116 130" stroke="#5A4A7A" strokeWidth={5} fill="none" /><path d="M100 150 V260" stroke="#5A4A7A" strokeWidth={2.6} /><path d="M80 134 Q92 170 100 184 Q108 170 120 134" stroke="#D8402E" strokeWidth={3} fill="none" /><circle cx={100} cy={190} r={7} fill="none" stroke={LINE} strokeWidth={7} /><circle cx={100} cy={190} r={7} fill="none" stroke={X.vang} strokeWidth={4} /><path d="M100 197 V222 M100 212 h8 M100 220 h8" stroke={LINE} strokeWidth={7} /><path d="M100 197 V222 M100 212 h8 M100 220 h8" stroke={X.vang} strokeWidth={4} /></g> },
  /** com lê, cà vạt của Khang */
  aoKhauComLe: { than: ({ back }) => back ? null : <g><path d="M80 130 L100 200 L120 130 Q100 124 80 130Z" fill="#F6F6F4" stroke={LINE} strokeWidth={2} /><path d="M95 140 h10 l3 12 l5 44 l-13 14 l-13 -14 l5 -44Z" fill="#8E2A3E" stroke={LINE} strokeWidth={2} /><path d="M78 131 L62 168 L84 176 L98 212 M122 131 L138 168 L116 176 L102 212" fill="none" stroke="#1A2440" strokeWidth={4} strokeLinejoin="round" /><path d="M100 212 V260" stroke="#1A2440" strokeWidth={3} /><circle cx={106} cy={226} r={3.4} fill={X.vang} /><path d="M122 182 h16" stroke="#F6F6F4" strokeWidth={5} /></g>, dau: ({ back }) => back ? null : <path d="M66 48 Q92 30 128 42 M76 58 Q100 44 136 56" stroke="#5E6484" strokeWidth={3} fill="none" strokeLinecap="round" /> },
  /** áo kẻ của thằng cu trong xóm */
  aoKhauKe: { than: () => <g><path d="M57 160 H143 M55 186 H145 M54 212 H146 M52 238 H148" stroke="#FFF0D0" strokeWidth={9} /></g> },
  /** băng đỏ ban tổ chức đeo chéo */
  aoKhauBang: { truoc: () => <g><path d="M58 150 L74 136 L148 238 L146 260Z" fill="#C8281E" stroke={LINE} strokeWidth={2.6} /><path d="M66 146 L145 252" stroke={X.vang} strokeWidth={2.6} strokeDasharray="8 6" /></g> },
  aoKhauDanNguyet: { truoc: () => <g transform="translate(104 222) rotate(-62)"><rect x={-6} y={-150} width={12} height={132} fill="#6E3E22" stroke={LINE} strokeWidth={2.5} /><path d="M-9 -150 Q-14 -176 4 -182 L10 -150Z" fill="#4A2814" stroke={LINE} strokeWidth={2.5} />{[-120, -102, -84, -66, -50].map((y) => <rect key={y} x={-8} y={y} width={16} height={5} fill="#E8D8B0" stroke={LINE} strokeWidth={1.2} />)}<circle r={36} fill="#C88A48" stroke={LINE} strokeWidth={3} /><circle r={28} fill="none" stroke="#7A4622" strokeWidth={2} /><path d="M-2 -148 V20 M2 -148 V20" stroke="#FFF4D8" strokeWidth={1.4} /></g> },
  /* ---- cầm tay ---- */
  aoKhauHuong: { tay: ({ f }) => <g><rect x={-9} y={-10} width={18} height={26} rx={4} fill={X.do} stroke={LINE} strokeWidth={2.4} />{[-7, 0, 7].map((x) => <g key={x}><path d={`M${x * 0.6} -8 L${x * 1.6} -76`} stroke="#B8602E" strokeWidth={3.6} /><circle cx={x * 1.6} cy={-78} r={3.4} fill="#FF8A3A" /></g>)}<path d={`M0 -84 q${Math.sin(f / 9) * 12} -26 0 -50 q${-Math.sin(f / 9) * 14} -26 4 -50`} stroke="#FFF" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" /></g> },
  aoKhauMic: { tay: () => <g transform="rotate(-14) translate(0 -8)"><rect x={-6} y={-24} width={12} height={46} rx={5} fill="#3A3E4A" stroke={LINE} strokeWidth={2.4} /><circle cy={-32} r={12} fill="#9AA2AE" stroke={LINE} strokeWidth={2.4} /><path d="M-9 -36 H9 M-10 -29 H10" stroke="#5E6672" strokeWidth={2} /></g> },
  aoKhauDt: { tay: () => <g><rect x={-15} y={-42} width={30} height={56} rx={6} fill="#1E222A" stroke={LINE} strokeWidth={2.5} /><rect x={-11} y={-36} width={22} height={42} fill="#A8E0C0" /></g> },
  aoKhauChaoTay: { tay: ({ f }) => <g><path d="M-34 -14 Q-32 22 0 22 Q32 22 34 -14Z" fill="#F4F4EC" stroke={LINE} strokeWidth={2.8} /><ellipse cy={-14} rx={34} ry={9} fill="#FBF3D8" stroke={LINE} strokeWidth={2.4} /><path d="M-26 0 q12 8 26 0 t26 0" stroke="#3E6E9A" strokeWidth={3} fill="none" /><path d="M10 -18 L40 -40" stroke="#C8CED4" strokeWidth={5} strokeLinecap="round" />{[-10, 8].map((x, i) => <path key={x} d={`M${x} -24 q${Math.sin(f / 8 + i) * 8} -14 0 -28`} stroke="#FFF" strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />)}</g> },
  aoKhauSo: { tay: () => <g><path d="M-40 -30 L0 -22 L40 -30 V26 L0 34 L-40 26Z" fill="#F6ECD0" stroke={LINE} strokeWidth={2.8} strokeLinejoin="round" /><path d="M0 -22 V34 M-32 -16 l24 5 M-32 -4 l24 5 M-32 8 l24 5 M32 -16 l-24 5 M32 -4 l-24 5" stroke="#6E5A4A" strokeWidth={2.4} /></g> },
  aoKhauChiaTay: { tay: () => <g><circle r={10} fill="none" stroke={LINE} strokeWidth={9} /><circle r={10} fill="none" stroke={X.vang} strokeWidth={5} /><path d="M0 10 V46 M0 30 h11 M0 42 h11" stroke={LINE} strokeWidth={9} /><path d="M0 10 V46 M0 30 h11 M0 42 h11" stroke={X.vang} strokeWidth={5} /><path d="M-8 -6 q-14 -14 -4 -26" stroke="#D8402E" strokeWidth={4} fill="none" /></g> },
  aoKhauCuoc: { tay: () => <g><rect x={-4} y={-120} width={8} height={190} rx={3} fill="#A8743E" stroke={LINE} strokeWidth={2.4} /><path d="M-6 -118 H30 L52 -92 L44 -84 L18 -102 H-6Z" fill="#8A929A" stroke={LINE} strokeWidth={2.6} /></g> },
  aoKhauAoBeTay: { tay: () => <AoBe x={0} y={-6} s={0.42} nhau /> },
  aoKhauVali: { tay: () => <g><path d="M-12 0 V54 M12 0 V54 M-13 0 H13" stroke="#5A6270" strokeWidth={5} /><rect x={-38} y={50} width={76} height={90} rx={9} fill="#3E7A9A" stroke={LINE} strokeWidth={3} />{[-20, 0, 20].map((x) => <path key={x} d={`M${x} 58 V132`} stroke="#2A5870" strokeWidth={4} />)}<circle cx={-26} cy={144} r={7} fill={LINE} /><circle cx={26} cy={144} r={7} fill={LINE} /></g> },
};
