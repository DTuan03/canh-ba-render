import React from "react";
import type { DoTap } from "./kieu";
import { MAN, ToMo } from "./NoThanhChung";

/* Áo mũ, đồ cầm tay tập no-thanh-cua-bo. Khóa bắt đầu bằng "noThanh". Cách dùng: ./kieu.ts */
const L = "#2B2233";
const Mu: React.FC<{ back?: boolean; c: string; d: string; sup?: boolean }> = ({ back, c, d, sup }) => <g transform={sup ? "translate(0 13)" : undefined} strokeLinejoin="round"><path d="M47 72 Q44 20 100 18 Q156 20 153 72 Q100 54 47 72Z" fill={c} stroke={L} strokeWidth={3} /><path d="M100 18 V58 M72 24 Q64 44 66 62 M128 24 Q136 44 134 62" stroke={d} strokeWidth={2.6} fill="none" /><circle cx={100} cy={18} r={5} fill={d} stroke={L} strokeWidth={2} />{!back && <path d="M46 70 Q100 44 154 70 Q166 82 160 90 Q100 62 40 90 Q34 82 46 70Z" fill={d} stroke={L} strokeWidth={3} />}</g>;
/** RÂU THẦY KÍNH (lớp truoc, vẽ sau miệng gốc nên che được nó): chòm dài dưới cằm, có sợi, tách hẳn khỏi miệng; hai mép ria mảnh rủ xuống. Miệng vẽ lại, khóe luôn cong xuống để không ra nụ cười. */
const Rau: React.FC<{ f: number; kieu?: "noi" | "khoc" }> = ({ f, kieu }) => { const m = kieu ? Math.max(0, Math.sin(f / 2.6)) : 0, a = m * 5, l = Math.sin(f / 22) * 3; return <g strokeLinejoin="round" strokeLinecap="round" transform={kieu === "khoc" ? "translate(0 6)" : undefined}><rect x={78} y={94} width={44} height={33} rx={11} fill="#E6C6A6" />
  <path d={`M84 ${129 + a} Q80 ${160 + a} ${90 + l * 0.5} ${182 + a} Q${96 + l} ${200 + a} ${102 + l} ${212 + a} Q${106 + l} ${196 + a} ${111 + l * 0.5} ${180 + a} Q120 ${158 + a} 116 ${129 + a} Q100 ${137 + a} 84 ${129 + a}Z`} fill="#EDE9E1" stroke={L} strokeWidth={2.6} /><path d={`M91 ${140 + a} Q90 ${164 + a} ${96 + l * 0.6} ${186 + a} M100 ${142 + a} Q99 ${170 + a} ${101 + l} ${198 + a} M109 ${140 + a} Q111 ${162 + a} ${106 + l * 0.6} ${184 + a}`} stroke="#A9A298" strokeWidth={2.4} fill="none" />
  {kieu === "noi" ? <path d={`M89 119 Q100 ${110 - m} 111 119 Q100 ${117 + m * 7} 89 119Z`} fill="#6A2430" stroke={L} strokeWidth={2.6} /> : kieu === "khoc" ? <path d={`M86 122 Q92 109 100 110 Q108 109 114 122 Q107 ${117 + m * 5} 100 ${118 + m * 5} Q93 ${117 + m * 5} 86 122Z`} fill="#6A2430" stroke={L} strokeWidth={2.6} /> : <path d="M89 120 Q100 112 111 120" stroke={L} strokeWidth={3.2} fill="none" />}
  <path d="M97 105 Q83 104 77 124 Q88 114 98 110Z M103 105 Q117 104 123 124 Q112 114 102 110Z" fill="#EDE9E1" stroke={L} strokeWidth={2} />{kieu === "khoc" && [0, 1].map((k) => { const t = ((f + k * 22) % 44) / 44; return <path key={k} d={`M${k ? 128 : 72} ${94 + t * 26} q-4 7 0 9 q4 -2 0 -9Z`} fill="#7FC4F0" stroke={L} strokeWidth={1.5} opacity={1 - t * 0.6} />; })}</g>; };
export const DO: Record<string, DoTap> = {
  /** râu thầy Kính: Rau = ngậm miệng, RauNoi = đang nói, RauKhoc = nói trong lúc vỡ lở */
  noThanhRau: { truoc: ({ f }) => <Rau f={f} /> },
  noThanhRauNoi: { truoc: ({ f }) => <Rau f={f} kieu="noi" /> },
  noThanhRauKhoc: { truoc: ({ f }) => <Rau f={f} kieu="khoc" /> },
  /** đốm sơn trên áo thợ sơn của Thiệp */
  noThanhSon: { than: ({ back }) => <g>{[[70, 168, 5, "#fff"], [84, 196, 7, "#5AA0D8"], [126, 180, 5, "#E86A5A"], [118, 224, 8, "#fff"], [68, 232, 5, "#6AB86A"], [134, 240, 5, "#5AA0D8"], [96, 246, 4, "#fff"]].map(([x, y, r, c]) => <ellipse key={`${x}${y}`} cx={x as number} cy={y as number} rx={r as number} ry={(r as number) * 0.8} fill={c as string} />)}{!back && <path d="M66 204 h22 v24 h-22Z" fill="none" stroke="#A87420" strokeWidth={2.4} />}</g> },
  /** mảnh vải đen cài ngực (để tang) */
  noThanhBang: { than: ({ back }) => back ? null : <path d="M112 162 h26 v12 h-26Z" fill="#17131A" stroke={L} strokeWidth={1.6} /> },
  /** áo sờn, vá vai và vạt của ông Viên */
  noThanhVa: { than: ({ back }) => <g><path d="M62 150 L84 146 L86 170 L64 174Z" fill="#C8BE94" stroke={L} strokeWidth={2} strokeDasharray="5 4" /><path d="M116 214 h24 v26 h-24Z" fill="#6E8A8E" stroke={L} strokeWidth={2} strokeDasharray="5 4" />{!back && <path d="M100 152 V260" stroke="#5E7A58" strokeWidth={2.6} />}<path d="M53 258 l8 -8 l8 8 l8 -7 l8 7" stroke="#5E7A58" strokeWidth={2.6} fill="none" /></g> },
  /** mũ lưỡi trai của gã đứng dưới cột loa; Sup = kéo sụp che mắt */
  noThanhMu: { dau: ({ back }) => <Mu back={back} c="#2E3E6E" d="#1C2748" /> },
  noThanhMuSup: { truoc: () => <Mu c="#2E3E6E" d="#1C2748" sup /> },
  /** mũ vải lưỡi trai năm xưa của ông Viên trẻ, cùng dáng */
  noThanhMuXua: { dau: ({ back }) => <Mu back={back} c="#8A8658" d="#5E5C38" /> },
  noThanhMuXuaSup: { truoc: () => <Mu c="#8A8658" d="#5E5C38" sup /> },
  /** sổ tay và bút, đang ghi */
  noThanhSoTay: { tay: ({ f }) => <g transform="translate(-14 -10) rotate(-8)"><rect x={-26} y={-18} width={52} height={36} rx={3} fill="#FFFBEA" stroke={L} strokeWidth={3} /><path d="M0 -18 V18" stroke={L} strokeWidth={2} /><path d="M-20 -8 h14 M-20 0 h14 M-20 8 h10 M6 -8 h12 M6 0 h8" stroke="#3A4A8E" strokeWidth={2.4} /><g transform={`translate(${14 + Math.sin(f / 4) * 4} ${4 + Math.cos(f / 3) * 2})`}><path d="M0 0 L16 -26" stroke={L} strokeWidth={8} strokeLinecap="round" /><path d="M1 -2 L16 -26" stroke="#F0B93A" strokeWidth={4} strokeLinecap="round" /></g></g> },
  /** cuốn sổ nợ khép, cầm tay */
  noThanhSo: { tay: () => <g transform="translate(0 -20) rotate(8)"><path d="M-30 -42 H34 V46 H-30Z" fill="#FFF6DC" stroke={L} strokeWidth={3} /><rect x={-36} y={-46} width={66} height={90} rx={4} fill={MAN} stroke={L} strokeWidth={3} /><rect x={-36} y={-46} width={13} height={90} fill="#D8A440" stroke={L} strokeWidth={2.4} /><rect x={-16} y={-30} width={40} height={28} fill="#FFF4D4" stroke={L} strokeWidth={2} /><path d="M-10 -21 h28 M-8 -11 h24" stroke={MAN} strokeWidth={4} /></g> },
  /** cuốn sổ nợ mở, bưng trước ngực */
  noThanhSoMo: { truoc: () => <g transform="translate(100 206)" strokeLinejoin="round"><path d="M-62 -34 L0 -22 L62 -34 V32 L0 46 L-62 32Z" fill={MAN} stroke={L} strokeWidth={3} /><path d="M-56 -40 Q-28 -46 0 -28 Q28 -46 56 -40 V24 Q28 20 0 38 Q-28 20 -56 24Z" fill="#FFF6DC" stroke={L} strokeWidth={3} /><path d="M0 -28 V38" stroke={L} strokeWidth={2.4} />{[-26, -12, 2].map((y) => <path key={y} d={`M-46 ${y} Q-26 ${y - 5} -8 ${y + 6} M46 ${y} Q26 ${y - 5} 8 ${y + 6}`} stroke="#26356E" strokeWidth={2.6} fill="none" />)}<circle cx={-62} cy={10} r={9} fill="#E6C6A6" stroke={L} strokeWidth={2.5} /><circle cx={62} cy={10} r={9} fill="#E6C6A6" stroke={L} strokeWidth={2.5} /></g> },
  /** tờ giấy gấp tư */
  noThanhToGap: { tay: () => <g transform="translate(0 -12) rotate(-10)"><path d="M-30 -21 H30 V21 H-30Z" fill="#F4E6BE" stroke={L} strokeWidth={3} /><path d="M-14 -10 L-3 12 L10 -12 Q15 -20 22 -13 Q26 -6 18 0 L14 -4" stroke="#26356E" strokeWidth={3.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> },
  /** tờ giấy đã mở, có chữ V móc câu */
  noThanhToMo: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 11) * 3})`}><ToMo s={0.46} y={4} /></g> },
  /** chén rượu nhỏ */
  noThanhChen: { tay: () => <g transform="translate(0 -4)"><path d="M-17 -18 H17 L11 8 H-11Z" fill="#F6FAFF" stroke={L} strokeWidth={3} strokeLinejoin="round" /><ellipse cy={-18} rx={17} ry={5} fill="#D8ECF8" stroke={L} strokeWidth={2.4} /><path d="M-12 -7 q6 -5 12 0 t12 0" stroke="#2F62B8" strokeWidth={2.4} fill="none" /></g> },
  /** chai rượu trắng đang rót */
  noThanhChai: { tay: () => <g transform="translate(4 -10) rotate(-64)"><path d="M-13 30 V-14 Q-13 -26 -5 -32 V-50 H5 V-32 Q13 -26 13 -14 V30Z" fill="#CFE6E0" stroke={L} strokeWidth={3} opacity={0.95} /><path d="M-11 28 V0 H11 V28Z" fill="#F0FAFA" /><path d="M-13 2 H13 V20 H-13Z" fill="#FFF4D4" stroke={L} strokeWidth={2} /></g> },
  /** gậy chống */
  noThanhGay: { tay: () => <g><path d="M0 -22 V132" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d="M0 -22 V132" stroke="#B0793E" strokeWidth={6} strokeLinecap="round" /><path d="M0 -20 q-2 -16 -18 -12" stroke={L} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M0 -20 q-2 -16 -18 -12" stroke="#B0793E" strokeWidth={6} fill="none" strokeLinecap="round" /></g> },
  /** bát cơm */
  noThanhBat: { tay: () => <g transform="translate(0 -6)"><path d="M-22 -12 H22 Q18 14 0 14 Q-18 14 -22 -12Z" fill="#F6FAFF" stroke={L} strokeWidth={3} /><path d="M-18 -13 Q-8 -28 2 -22 Q14 -26 18 -13Z" fill="#fff" stroke={L} strokeWidth={2.4} /><path d="M-14 -2 h28" stroke="#C8483A" strokeWidth={3} /></g> },
  /** rồng, mây vàng thêu trên áo lam giá Ông Bảy */
  noThanhRong: { than: ({ back }) => back ? null : <g fill="none" strokeLinecap="round"><path d="M66 250 Q56 226 78 218 Q104 212 100 194 Q94 180 112 180 Q132 184 124 202" stroke={L} strokeWidth={9} /><path d="M66 250 Q56 226 78 218 Q104 212 100 194 Q94 180 112 180 Q132 184 124 202" stroke="#FFD86A" strokeWidth={5.4} /><path d="M118 176 l8 -8 M126 180 l10 -4 M74 222 l-8 -6 M96 208 l10 6 M84 216 l2 10" stroke="#FFD86A" strokeWidth={3} /><circle cx={122} cy={188} r={2.4} fill={L} /></g> },
  /** xô sơn, chổi lăn */
  noThanhXo: { tay: () => <g transform="translate(0 8)"><path d="M-20 6 Q0 -26 20 6" stroke={L} strokeWidth={4} fill="none" /><path d="M-24 6 H24 L19 50 H-19Z" fill="#E8EDF2" stroke={L} strokeWidth={3} /><path d="M-24 6 H24 L22 20 Q12 34 6 20 Q-6 16 -12 26 Q-20 26 -22 20Z" fill="#5AA0D8" stroke={L} strokeWidth={2.4} /></g> },
};
