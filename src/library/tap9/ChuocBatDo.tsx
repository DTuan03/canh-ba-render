import React from "react";
import type { DoTap } from "./kieu";
import { Bat, BatTo, ChumPin, DA_THUAN, Day, Moi, PhongBi } from "./ChuocBatChung";

/* Áo mũ, đồ cầm tay tập "chuoc-bat-huong". Mọi khóa có tiền tố chuocBat. Cách dùng: ./kieu.ts
 * Không nhập hằng màu của ChuocBatChung ở cấp mô-đun: hai file nhập vòng nhau qua Character.tsx. */
const L = "#2B2233";
const Ngon: React.FC<{ x: number; da: string; k: number }> = ({ x, da, k }) => <g transform={`translate(${x} 4) scale(${k} 1)`}><ellipse rx={12} ry={14} fill={da} stroke={L} strokeWidth={2.6} /><path d="M2 -6 h8 M3 0 h9 M2 6 h8" stroke={L} strokeWidth={1.8} /></g>;
export const DO: Record<string, DoTap> = {
  /** ria và chòm râu cằm lốm đốm bạc của thầy Vượng */
  chuocBatRau: { dau: ({ back }) => (back ? null : <g><path d="M84 101 Q92 96 99 100 Q108 96 116 101 Q108 104 100 102 Q92 104 84 101Z" fill="#6A6268" /><path d="M91 118 Q100 124 109 118 Q109 140 100 152 Q91 140 91 118Z" fill="#7A7278" stroke={L} strokeWidth={2} /><path d="M97 124 L99 144 M104 124 L101 144" stroke="#C8C2C4" strokeWidth={1.8} /></g>) },
  /** ôm bát hương trước ngực (dáng hold) */
  chuocBatOm: { tay: () => <g transform="translate(6 -20)"><Bat x={0} y={26} s={0.56} i={5} net={6} /><Ngon x={-40} da={DA_THUAN} k={1} /><Ngon x={40} da={DA_THUAN} k={-1} /></g> },
  /** thầy Vượng bưng bát hương (dáng hold) */
  chuocBatBung: { tay: () => <g transform="translate(6 -20)"><Bat x={0} y={26} s={0.56} i={5} net={6} /><Ngon x={-40} da="#D9AE88" k={1} /><Ngon x={40} da="#D9AE88" k={-1} /></g> },
  /** lật ngửa bát hương, thấy đáy có mảnh giấy (dáng hold) */
  chuocBatLat: { tay: () => <g transform="translate(6 -30)"><Day x={0} y={0} s={0.2} i={5} ten="Lương Thị Dậu" nhoe={0.5} /><Ngon x={-60} da={DA_THUAN} k={1} /><Ngon x={60} da={DA_THUAN} k={-1} /></g> },
  /** người trong đám: bát lật, bát ôm */
  chuocBatLatDam: { tay: () => <g transform="translate(6 -14)"><Day x={0} y={0} s={0.13} i={3} ten="?" /></g> },
  /** bát to men xanh trong tay Vượng hồi trẻ */
  chuocBatToOm: { tay: () => <g transform="translate(6 34)"><BatTo x={0} y={0} s={0.2} net={14} /><Ngon x={-44} da="#DDB28C" k={1} /><Ngon x={44} da="#DDB28C" k={-1} /></g> },
  /** khăn lau */
  chuocBatLau: { tay: ({ f }) => <g transform={`translate(${Math.sin(f / 7) * 7} 0)`}><path d="M-22 -8 Q0 -20 24 -6 L30 24 Q8 34 -4 26 Q-20 34 -28 20Z" fill="#F2F0EA" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><path d="M-10 0 L-8 22 M8 -4 L12 22" stroke="#B8B0A8" strokeWidth={2} /></g> },
  /** thầy lau bát hương: bát trên tay trái, khăn đưa qua lại */
  chuocBatLauBat: { tay: ({ f }) => <g transform="translate(4 24)"><Bat x={0} y={0} s={0.56} i={5} net={6} /><g transform={`translate(${Math.sin(f / 7) * 16} -34)`}><path d="M-20 -8 Q0 -18 20 -6 L24 16 Q4 24 -20 16Z" fill="#F2F0EA" stroke={L} strokeWidth={2.4} strokeLinejoin="round" /><circle r={10} fill="#D9AE88" stroke={L} strokeWidth={2.4} /></g></g> },
  /** túi vải kẻ đựng tiền, ôm trước ngực */
  chuocBatTui: { tay: () => <g transform="translate(6 -4)"><path d="M-44 -28 Q0 -44 44 -28 L52 32 Q0 46 -52 32Z" fill="#E8DCC4" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-26 -34 L-30 36 M0 -38 V40 M26 -34 L30 36 M-48 -6 Q0 6 48 -6 M-50 16 Q0 28 50 16" stroke="#C8483A" strokeWidth={3.4} fill="none" /><path d="M-18 -34 Q0 -62 18 -34" stroke={L} strokeWidth={5} fill="none" /><Ngon x={-44} da={DA_THUAN} k={1} /><Ngon x={44} da={DA_THUAN} k={-1} /></g> },
  chuocBatMoi: { tay: () => <Moi x={0} y={0} s={0.46} /> },
  chuocBatMoiTat: { tay: () => <Moi x={0} y={0} s={0.46} tat /> },
  chuocBatPhongBi: { tay: () => <PhongBi x={14} y={-8} s={0.22} r={-8} /> },
  /** đèn pin cầm tay */
  chuocBatDen: { tay: () => <g><ChumPin x={0} y={20} r={14} d={150} /><rect x={-8} y={-22} width={16} height={34} rx={4} fill="#3A4656" stroke={L} strokeWidth={2.6} /><path d="M-13 10 H13 V24 H-13Z" fill="#C8D0D8" stroke={L} strokeWidth={2.6} /></g> },
  /** khăn chầu đã tuột, vắt trên vai */
  chuocBatKhanTuot: { than: () => <g><path d="M58 138 Q100 170 142 138 L146 156 Q100 192 54 156Z" fill="#C0302A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M60 156 L48 236 L70 240 L78 168Z" fill="#C0302A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M48 228 L70 232" stroke="#E8B84A" strokeWidth={5} /></g> },
};
