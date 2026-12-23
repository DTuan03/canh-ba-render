import React from "react";
import { LINE as LN } from "../Character";
import type { DoTap } from "./kieu";
import { GayMoc, Long, Ran, Trung } from "./ConRanChung";

/* Áo mũ, đồ cầm tay tập con-ran-tren-xa. Khóa bắt đầu bằng "conRan". */
/** hai tay khoanh trước ngực lễ phép (vẽ đè, dùng với dáng sit), theo màu áo: conRanKhoanh0…3 */
const KHOANH: Record<string, DoTap> = Object.fromEntries(["#5E9AD0", "#E8764E", "#8AC47A", "#F4C63E"].map((c, i) => [`conRanKhoanh${i}`, { truoc: () => <g strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M60 156 L62 206 L120 198 M140 156 L138 212 L80 216" stroke={LN} strokeWidth={24} /><path d="M60 156 L62 206 L116 199 M140 156 L138 212 L84 216" stroke={c} strokeWidth={18} /><circle cx={124} cy={197} r={10} fill="#F0CBA6" stroke={LN} strokeWidth={2.5} /><circle cx={76} cy={216} r={10} fill="#F0CBA6" stroke={LN} strokeWidth={2.5} /></g> }]));
export const DO: Record<string, DoTap> = {
  /** áo phông cổ bẻ của anh Chung, kẻ ngang ngực */
  conRanPolo: { than: ({ back }) => <g><path d="M55 178 H145 M54 190 H146" stroke="#BFE0DC" strokeWidth={6} />{!back && <path d="M78 130 L100 146 L122 130 L116 158 L100 148 L84 158Z" fill="#1E5A60" stroke={LN} strokeWidth={2.5} />}</g> },
  /** áo phông thằng Còm: ngôi sao */
  conRanAoCom: { than: ({ back }) => back ? null : <path d="M100 176 l8 17 l19 2 l-14 13 l4 19 l-17 -10 l-17 10 l4 -19 l-14 -13 l19 -2Z" fill="#E8543A" stroke={LN} strokeWidth={2.5} /> },
  conRanAoKe: { than: () => <path d="M56 160 H144 M55 182 H145 M54 204 H146 M53 226 H147 M52 246 H148" stroke="#FFFFFF" strokeWidth={8} opacity={0.75} /> },
  ...KHOANH,
  conRanAoThao: { than: ({ back }) => back ? null : <g><path d="M100 150 V260" stroke="#A83A5A" strokeWidth={3} />{[172, 198, 224].map((y) => <circle key={y} cx={100} cy={y} r={3.6} fill="#FFE8EE" stroke={LN} strokeWidth={1.6} />)}{[[70, 180], [82, 226], [126, 176], [122, 232], [68, 246], [134, 206]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#FFD0DC" />)}</g> },
  conRanRia: { dau: ({ back }) => back ? null : <path d="M82 100 Q92 92 100 98 Q108 92 118 100 Q108 105 100 101 Q92 105 82 100Z" fill="#8A847E" stroke={LN} strokeWidth={2} /> },
  conRanMuLuoi: { dau: ({ back }) => <g><path d="M48 70 Q46 24 100 22 Q154 24 152 70 Q100 54 48 70Z" fill="#E8763E" stroke={LN} strokeWidth={3} />{!back && <path d="M96 58 Q140 50 178 72 Q150 80 100 72Z" fill="#B8502A" stroke={LN} strokeWidth={3} />}</g> },
  conRanKepi: { than: ({ back }) => back ? null : <g><path d="M84 132 L100 148 L116 132" stroke="#2A4A34" strokeWidth={6} fill="none" /><path d="M66 172 h26 v24 h-26Z M108 172 h26 v24 h-26Z" fill="none" stroke="#2A4A34" strokeWidth={3} /><path d="M52 214 H148" stroke="#3A2A20" strokeWidth={9} /></g>, dau: () => <g><path d="M44 60 Q40 26 100 18 Q160 26 156 60 Q100 44 44 60Z" fill="#4E7A54" stroke={LN} strokeWidth={3} /><path d="M50 58 Q100 42 150 58 L150 70 Q100 54 50 70Z" fill="#2E5238" stroke={LN} strokeWidth={2.5} /><path d="M62 70 Q100 56 138 70 Q100 82 62 70Z" fill="#22262E" stroke={LN} strokeWidth={2.5} /></g> },
  /** má hằn đỏ sau cái tát */
  conRanMaDo: { than: ({ back }) => <g><path d="M55 178 H145 M54 190 H146" stroke="#BFE0DC" strokeWidth={6} />{!back && <path d="M78 130 L100 146 L122 130 L116 158 L100 148 L84 158Z" fill="#1E5A60" stroke={LN} strokeWidth={2.5} />}</g>, dau: ({ back }) => back ? null : <g><ellipse cx={129} cy={100} rx={15} ry={13} fill="#D83A32" opacity={0.42} /><path d="M120 95 h16 M119 102 h18" stroke="#C83A32" strokeWidth={2.6} strokeLinecap="round" opacity={0.7} /></g> },
  /** đồ cầm tay */
  conRanCamRan: { tay: ({ f }) => <g><Ran k="soc" w={13} p={[[-30, 118], [-6, 96], [16, 76], [4, 48], [-14, 26], [0, 0], [20, -22], [14, -48], [34, -62]]} lac={2} /><g transform={`rotate(${Math.sin(f / 14) * 2})`}><circle r={11} fill="#B57C52" stroke={LN} strokeWidth={2.5} /><path d="M-9 -4 H9 M-9 2 H9" stroke={LN} strokeWidth={1.6} /></g></g> },
  conRanCamLong: { truoc: () => <g transform="translate(96 268) scale(.24)"><Long x={0} y={0} vai="phu" /></g> },
  conRanMoc: { tay: () => <g transform="translate(0 -30) scale(.34)"><GayMoc x={0} y={0} /></g> },
  conRanTrungTay: { tay: () => <Trung x={0} y={2} s={0.3} /> },
  conRanChoi: { tay: ({ f }) => <g transform={`rotate(${14 + Math.sin(f / 8) * 12})`}><path d="M0 -70 V70" stroke={LN} strokeWidth={9} /><path d="M0 -70 V70" stroke="#C8A05A" strokeWidth={5} /><path d="M-6 66 L-30 128 Q0 140 30 128 L6 66Z" fill="#D8B46A" stroke={LN} strokeWidth={3} /><path d="M-12 84 L-20 128 M0 80 V132 M12 84 L20 128" stroke="#94703A" strokeWidth={2.5} /></g> },
  conRanTuiQuanAo: { tay: () => <g><path d="M-16 0 Q0 -22 16 0" stroke={LN} strokeWidth={6} fill="none" /><path d="M-38 0 H38 L44 62 Q0 74 -44 62Z" fill="#4E6EA8" stroke={LN} strokeWidth={3} /><path d="M-40 24 H40" stroke="#A8C0E0" strokeWidth={5} /></g> },
  conRanNon: { tay: () => <g transform="translate(4 20)"><path d="M-46 14 Q0 -58 46 14 Q0 28 -46 14Z" fill="#E1C68A" stroke={LN} strokeWidth={3} /><path d="M-30 0 Q0 12 30 0 M-18 -16 Q0 -8 18 -16" stroke="#B8924E" strokeWidth={2.4} fill="none" /></g> },
  conRanQue: { tay: () => <g><path d="M0 0 V92" stroke={LN} strokeWidth={9} /><path d="M0 -4 V92" stroke="#8A5A3A" strokeWidth={5} /><path d="M0 0 Q-20 -18 -26 0" stroke="#8A5A3A" strokeWidth={6} fill="none" /></g> },
  conRanTienTay: { tay: () => <g transform="translate(0 6)">{[[-14, "#7FB08A"], [4, "#C88A9A"], [20, "#7FA6C8"]].map(([r, c]) => <g key={r} transform={`rotate(${r})`}><rect x={-16} y={-46} width={32} height={58} fill={c as string} stroke={LN} strokeWidth={2.5} /><circle cy={-26} r={6} fill="none" stroke="#fff" strokeWidth={2} /></g>)}</g> },
  conRanKhanLau: { tay: ({ f }) => <path d={`M-16 -4 Q0 -14 18 -4 L${24 + Math.sin(f / 6) * 5} 40 Q0 50 ${-20 + Math.sin(f / 6) * 5} 38Z`} fill="#F4F0E0" stroke={LN} strokeWidth={3} /> },
  conRanGiayBut: { truoc: () => <g transform="translate(100 214) rotate(-4)"><rect x={-34} y={-28} width={68} height={52} fill="#FFFBEE" stroke={LN} strokeWidth={3} /><path d="M-24 -14 H24 M-24 -4 H16 M-24 6 H20" stroke="#8A8478" strokeWidth={3} /></g> },
};
