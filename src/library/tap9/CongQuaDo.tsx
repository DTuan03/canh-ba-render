import React from "react";
import { LINE as LN } from "../Character";
import { Canh, Moi, P } from "./CongQuaChung";
import type { DoTap } from "./kieu";

/* Áo mũ, đồ cầm tay tập ba-nam-cong-qua. Khóa bắt đầu bằng "congQua". */
const Bat: React.FC<{ y?: number }> = ({ y = 0 }) => <g transform={`translate(0 ${y})`}><path d="M-26 -14 H26 Q22 8 10 10 H-10 Q-22 8 -26 -14Z" fill="#F4F6F4" stroke={LN} strokeWidth={2.6} /><path d="M-23 -6 Q0 0 23 -6" stroke="#3E8A6A" strokeWidth={3} fill="none" /></g>;
export const DO: Record<string, DoTap> = {
  /** áo Mây: cổ tròn trắng, cúc */
  congQuaAoMay: { than: ({ back }) => back ? null : <g><path d="M80 131 Q100 158 120 131 L126 138 Q100 172 74 138Z" fill="#F4F8FA" stroke={LN} strokeWidth={2} /><path d="M100 164 V258" stroke="#3E7AA8" strokeWidth={2.6} />{[180, 204, 228].map((y) => <circle key={y} cx={100} cy={y} r={3.4} fill="#F4F8FA" stroke={LN} strokeWidth={1.4} />)}</g> },
  /** áo Gấm: hoa nhí */
  congQuaAoGam: { than: ({ back }) => <g>{[[68, 170], [90, 196], [120, 168], [134, 206], [66, 224], [104, 236], [132, 244]].map(([x, y], i) => <path key={i} d="M0 -5 L2 -1 L6 0 L2 2 L0 6 L-2 2 L-6 0 L-2 -1Z" transform={`translate(${x} ${y})`} fill="#F4C8DC" />)}{!back && <path d="M84 131 L100 150 L116 131" stroke="#7A3A5E" strokeWidth={5} fill="none" />}</g> },
  /** áo nâu bảy cô mặc hôm hầu */
  congQuaAoNau: { than: ({ back }) => back ? null : <g><path d="M84 130 L100 152 L116 130" stroke="#5E3E24" strokeWidth={5} fill="none" /><path d="M100 152 V258" stroke="#5E3E24" strokeWidth={2.6} />{[176, 202, 228].map((y) => <path key={y} d={`M92 ${y} h16`} stroke="#4A2E1A" strokeWidth={4} strokeLinecap="round" />)}</g> },
  /** vòng ngọc bà Thêu: chuỗi cổ, khuyên */
  congQuaVong: { than: ({ back }) => back ? null : <g>{Array.from({ length: 11 }).map((_, i) => { const a = Math.PI * (0.06 + (i / 10) * 0.88); return <circle key={i} cx={100 + Math.cos(a) * 32} cy={136 + Math.sin(a) * 34} r={6} fill="#A8EACB" stroke={LN} strokeWidth={2} />; })}<circle cx={100} cy={182} r={10} fill="#5FCB98" stroke={LN} strokeWidth={2.4} /></g>, dau: ({ back }) => back ? null : <g>{[50, 150].map((x) => <circle key={x} cx={x} cy={110} r={6} fill="#5FCB98" stroke={LN} strokeWidth={2} />)}</g> },
  /** quai đeo tay nải đi xa */
  congQuaTayNai: { truoc: () => <g><path d="M66 138 L132 236" stroke={LN} strokeWidth={14} /><path d="M66 138 L132 236" stroke="#C8644A" strokeWidth={8} /><path d="M112 226 Q104 276 134 284 Q172 282 164 236 Q140 214 112 226Z" fill="#D8784E" stroke={LN} strokeWidth={3} /><path d="M122 246 q14 8 32 0" stroke="#8A3E24" strokeWidth={3} fill="none" /></g> },
  congQuaPin: { tay: () => <g transform="rotate(-24)"><rect x={-9} y={-30} width={18} height={46} rx={4} fill="#4E5A66" stroke={LN} strokeWidth={2.6} /><path d="M-9 -30 L-17 -50 H17 L9 -30Z" fill="#8A98A4" stroke={LN} strokeWidth={2.6} /><ellipse cy={-50} rx={17} ry={5} fill="#FFF6C8" stroke={LN} strokeWidth={2.4} /></g> },
  congQuaThan: { tay: () => <path d="M-5 8 L-6 -24 L4 -30 L8 6Z" fill="#1C181E" stroke="#5A5460" strokeWidth={2} /> },
  congQuaLa: { tay: () => <Canh x={0} y={10} s={0.3} /> },
  congQuaMoi: { tay: () => <Moi x={0} y={0} s={0.52} q={false} /> },
  congQuaSo: { tay: () => <g transform="translate(0 -14) rotate(-6)"><rect x={-28} y={-34} width={58} height={74} rx={3} fill="#2F8A6E" stroke={LN} strokeWidth={3} /><rect x={-12} y={-20} width={34} height={24} fill="#FFF8E4" stroke={LN} strokeWidth={2} /><path d="M-7 -12 h24 M-7 -4 h16" stroke="#1C5A4A" strokeWidth={3} />{[-26, -12, 2, 16, 30].map((y) => <path key={y} d={`M-22 ${y} h-10`} stroke="#D8DEE2" strokeWidth={4} strokeLinecap="round" />)}</g> },
  congQuaOng: { tay: () => <g transform="rotate(12)"><path d="M-12 -34 Q14 -28 14 0 Q14 28 -12 34" stroke={LN} strokeWidth={19} fill="none" strokeLinecap="round" /><path d="M-12 -34 Q14 -28 14 0 Q14 28 -12 34" stroke="#D8483A" strokeWidth={13} fill="none" strokeLinecap="round" /></g> },
  /** mâm cơm bưng hai tay */
  congQuaMam: { truoc: () => <g transform="translate(100 226)"><ellipse rx={66} ry={13} fill="#C8D0D4" stroke={LN} strokeWidth={3} /><g transform="translate(-32 -4)"><Bat /></g><g transform="translate(34 -4)"><Bat /></g><g transform="translate(0 -8)"><Bat /></g></g> },
  /** mâm hoa quả dâng lễ */
  congQuaMamLe: { truoc: () => <g transform="translate(100 222)">{[[-30, -20, "#F08A2C"], [0, -18, "#D8402E"], [30, -20, "#8CBC4A"], [-15, -44, "#F2C03A"], [15, -44, "#D8402E"], [0, -66, "#8CBC4A"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={16} fill={c as string} stroke={LN} strokeWidth={2.6} />)}<P d="M-62 -6 H62 L46 12 H-46Z" f="#D9A640" w={3} /></g> },
  congQuaKhau: { truoc: () => <g transform="translate(100 226)"><path d="M-40 -16 Q0 -30 42 -14 L50 26 Q0 40 -48 24Z" fill="#6FB0DC" stroke={LN} strokeWidth={3} /><path d="M-22 2 l10 5 l10 -5 l10 5 l10 -5" stroke="#F4F8FA" strokeWidth={3} fill="none" /></g> },
  congQuaNang: { tay: () => <g><path d="M0 -62 V128" stroke={LN} strokeWidth={12} /><path d="M0 -62 V128" stroke="#C89A5E" strokeWidth={7} /><path d="M-22 -64 Q0 -74 22 -64" stroke={LN} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-22 -64 Q0 -74 22 -64" stroke="#8A5A3A" strokeWidth={9} fill="none" strokeLinecap="round" /></g> },
  /** chân mẹ Mây bó bột (dáng sit) */
  congQuaChanBot: { truoc: () => <g transform="translate(116 292)"><path d="M-12 -18 H40 Q54 -16 54 0 V14 H-12Z" fill="#F6F4EC" stroke={LN} strokeWidth={3} /><path d="M2 -18 V14 M18 -18 V14 M34 -17 V14" stroke="#C8C4B8" strokeWidth={3} /></g> },
  congQuaRau: { truoc: () => <g transform="translate(100 246)"><path d="M-50 0 Q-40 -40 -8 -24 Q10 -52 28 -24 Q54 -34 50 0Z" fill="#6AB84A" stroke={LN} strokeWidth={3} /><P d="M-58 0 H58 L44 28 H-44Z" f="#D8B46A" w={3} /><path d="M-50 12 H50" stroke="#94703A" strokeWidth={3} /></g> },
  congQuaKhanTay: { tay: () => <path d="M-14 -4 Q0 -12 14 -4 L20 34 Q0 44 -18 34Z" fill="#F4F0E0" stroke={LN} strokeWidth={3} /> },
  congQuaPhongBi: { tay: () => <g transform="rotate(-8)"><rect x={-28} y={-18} width={56} height={38} fill="#F4EAD0" stroke={LN} strokeWidth={3} /><path d="M-28 -18 L0 6 L28 -18" stroke={LN} strokeWidth={2.6} fill="none" /></g> },
};
