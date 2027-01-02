import React from "react";
import type { DoTap } from "./kieu";

/* Áo mũ, đồ cầm tay tập "hai-dong-xu". Mọi khóa có tiền tố dongXu. Cách dùng: ./kieu.ts */
const L = "#2B2233", V = "#E3B04A";
const xuNho = (x: number, y: number, m: "s" | "n", r = 17) => <g key={`${x}${m}`} transform={`translate(${x} ${y})`}><circle r={r} fill={m === "s" ? "#27304F" : "#F6BE2C"} stroke={L} strokeWidth={2.5} /><circle r={r * 0.76} fill="none" stroke={m === "s" ? "#8FA3CC" : "#C8281E"} strokeWidth={2.5} /><rect x={-r * 0.25} y={-r * 0.25} width={r * 0.5} height={r * 0.5} fill="#fff" stroke={L} strokeWidth={1.5} /></g>;
export const DO: Record<string, DoTap> = {
  /** hai đồng xu trong tay */
  dongXuXu: { tay: () => <g>{xuNho(-13, -16, "s")}{xuNho(15, -20, "n")}</g> },
  /** dây chuyền vàng của Tới */
  dongXuDay: { than: ({ back }) => (back ? null : <g><path d="M78 134 Q100 186 122 134" stroke={L} strokeWidth={8} fill="none" /><path d="M78 134 Q100 186 122 134" stroke="#F6C83A" strokeWidth={5} fill="none" strokeDasharray="5 2" /></g>) },
  /** áo dài của hầu dâng: khuy, hoa văn tròn */
  dongXuAoThe: { than: ({ back }) => (back ? null : <g>{[[78, 180], [122, 196], [84, 232], [118, 244]].map(([x, y]) => <g key={x} fill="none" stroke="#4E6296" strokeWidth={2.5}><circle cx={x} cy={y} r={10} /><path d={`M${x - 5} ${y} q5 -7 10 0`} /></g>)}<path d="M108 138 Q136 146 140 172" stroke={V} strokeWidth={3} fill="none" />{[[112, 141], [128, 150], [138, 166]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3.5} fill={V} />)}</g>) },
  /** mồ hôi trên trán, thái dương */
  dongXuMoHoi: { dau: ({ f, back }) => (back ? null : <g>{[[64, 62], [138, 66], [120, 50], [78, 52]].map(([x, y], i) => { const u = ((f + i * 19) % 76) / 76; return <path key={i} d={`M${x} ${y + u * 46} q-6 10 0 14 q6 -4 0 -14Z`} fill="#BFE0F4" stroke={L} strokeWidth={1.6} opacity={1 - u * 0.8} />; })}</g>) },
  /** nước mắt khi đang cười */
  dongXuNuocMat: { dau: ({ f }) => <g fill="#8FCCF4" stroke={L} strokeWidth={1.6}>{[80, 120].map((x, k) => { const u = ((f + k * 25) % 60) / 60; return <path key={x} d={`M${x} ${92 + u * 32} q-5 9 0 12 q5 -3 0 -12Z`} opacity={1 - u * 0.6} />; })}</g> },
  /** đồng phục quán ăn: tạp dề đỏ, mũ vải */
  dongXuQuanAn: {
    than: ({ back }) => (back ? null : <g><path d="M74 134 L70 172 H130 L126 134" fill="none" stroke="#B8281E" strokeWidth={9} /><path d="M66 170 H134 L140 262 H60Z" fill="#D8402E" stroke={L} strokeWidth={3} /><rect x={80} y={208} width={40} height={30} rx={4} fill="#B8281E" stroke={L} strokeWidth={2.5} /><circle cx={100} cy={188} r={9} fill="#FFE08A" stroke={L} strokeWidth={2} /></g>),
    dau: ({ back }) => <g><path d={back ? "M48 84 Q46 26 100 24 Q154 26 152 84Z" : "M50 70 Q46 24 100 22 Q154 24 150 70 Q100 48 50 70Z"} fill="#D8402E" stroke={L} strokeWidth={3} />{!back && <path d="M52 68 Q100 46 148 68 L150 78 Q100 56 50 78Z" fill="#FFE08A" stroke={L} strokeWidth={2.5} />}</g>,
  },
  /** ba lô sinh viên (quai) */
  dongXuBalo: { than: ({ back }) => (back ? <g><rect x={62} y={144} width={76} height={92} rx={16} fill="#3E6A8E" stroke={L} strokeWidth={3} /><rect x={76} y={186} width={48} height={36} rx={6} fill="#4E7EA4" stroke={L} strokeWidth={2.5} /></g> : <path d="M72 132 Q66 180 70 226 M128 132 Q134 180 130 226" stroke="#3E6A8E" strokeWidth={10} fill="none" />) },
  /** áo blouse trắng, ống nghe */
  dongXuBlouse: { than: ({ back }) => (back ? null : <g><path d="M100 152 V262" stroke="#A8B4BC" strokeWidth={3} /><path d="M82 132 L100 152 L118 132 M80 210 h22 v24 h-22Z" fill="none" stroke="#A8B4BC" strokeWidth={3} /><path d="M76 134 Q70 190 96 194 Q122 190 124 134" stroke="#3E5A7A" strokeWidth={5} fill="none" /><circle cx={96} cy={200} r={8} fill="#C8CCD2" stroke={L} strokeWidth={2.5} /></g>) },
  /** áo người khác khoác ngoài áo hầu */
  dongXuKhoac: { than: ({ back }) => <path d={back ? "M54 136 Q100 122 146 136 L152 262 H48Z" : "M54 136 Q74 128 84 132 L78 262 H48Z M146 136 Q126 128 116 132 L122 262 H152Z"} fill="#6A7A5E" stroke={L} strokeWidth={3} /> },
  /** bát hương phủ vải đỏ ôm trước người */
  dongXuBatHuong: { truoc: () => <g><path d="M62 178 H138 Q150 220 122 246 H78 Q50 220 62 178Z" fill="#3E68B4" stroke={L} strokeWidth={3} /><path d="M66 192 H134 M76 236 H124" stroke="#E8EEF6" strokeWidth={4} /><path d="M54 182 Q58 146 100 144 Q142 146 146 182 Q122 200 100 186 Q78 202 54 182Z" fill="#C8281E" stroke={L} strokeWidth={3} /><path d="M56 184 Q78 200 100 186 Q122 200 144 184" stroke={V} strokeWidth={4} fill="none" /></g> },
  /** cuốn sổ con mở trong tay */
  dongXuSo: { tay: () => <g transform="translate(-16 -10)"><path d="M-46 -44 Q-22 -54 0 -42 Q22 -54 46 -44 V16 Q22 8 0 18 Q-22 8 -46 16Z" fill="#FFFBEE" stroke={L} strokeWidth={3} /><path d="M0 -42 V18 M-36 -28 h26 M-36 -16 h26 M-36 -4 h20 M10 -28 h26 M10 -16 h26 M10 -4 h18" stroke="#6A7A9A" strokeWidth={2.5} /><path d="M-50 -40 V22 Q-22 12 0 24 Q22 12 50 22 V-40" fill="none" stroke="#4E7AA8" strokeWidth={5} /></g> },
  /** sổ đỏ cầm tay */
  dongXuSoDo: { tay: () => <g transform="translate(0 -14)"><rect x={-34} y={-46} width={68} height={88} rx={3} fill="#D8354A" stroke={L} strokeWidth={3} /><rect x={-27} y={-39} width={54} height={74} fill="none" stroke="#FFD060" strokeWidth={2.5} /><circle cy={-14} r={12} fill="none" stroke="#FFD060" strokeWidth={3} /><path d="M-18 14 H18 M-14 23 H14" stroke="#FFD060" strokeWidth={3} /></g> },
  /** xấp tiền buộc dây */
  dongXuTien: { tay: () => <g transform="translate(0 -4)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 3 - 3} ${-i * 13})`}><rect x={-36} y={-8} width={72} height={15} rx={2} fill={i % 2 ? "#E0A0B0" : "#7FA8D8"} stroke={L} strokeWidth={2.4} /><rect x={-8} y={-9} width={16} height={17} fill="#F6E8B0" stroke={L} strokeWidth={1.8} /></g>)}</g> },
  /** chồng gạch ôm */
  dongXuGach: { truoc: () => <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={54 + (i % 2) * 6} y={222 - i * 18} width={86} height={19} rx={2} fill={i % 2 ? "#C8643E" : "#D87A4E"} stroke={L} strokeWidth={3} />)}</g> },
  /** đồng hồ đeo tay, tay giơ lên xem (ông chủ xưởng) */
  dongXuDongHo: { truoc: ({ f }) => <g transform={`translate(0 ${Math.sin(f / 14) * 1.5})`} strokeLinecap="round"><path d="M56 150 L44 214 L104 206" stroke={L} strokeWidth={27} fill="none" strokeLinejoin="round" /><path d="M56 150 L44 214 L104 206" stroke="#E4E0D2" strokeWidth={21} fill="none" strokeLinejoin="round" /><path d="M96 207 L112 204" stroke={L} strokeWidth={25} /><path d="M94 207 L114 204" stroke="#D8A880" strokeWidth={19} /><rect x={84} y={192} width={26} height={27} rx={6} fill="#F6C83A" stroke={L} strokeWidth={3} transform="rotate(-7 97 206)" /><circle cx={97} cy={205} r={8} fill="#fff" stroke={L} strokeWidth={2} /><path d="M97 205 v-5 M97 205 h4" stroke={L} strokeWidth={2} /></g> },
};
