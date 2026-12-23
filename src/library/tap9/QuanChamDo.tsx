import React from "react";
import type { DoTap } from "./kieu";
import { AoTrang, BaoXi, QuyetDinh } from "./QuanChamChung";

/* Áo mũ, đồ cầm tay tập quan-cham-bien-che. Khóa bắt đầu bằng "quanCham". Cách dùng: ./kieu.ts */
const L = "#2B2233";
const than = (c: DoTap["than"]): DoTap => ({ than: c });
export const DO: Record<string, DoTap> = {
  /** áo sơ mi trắng: cổ bẻ, hàng cúc, túi ngực có bút */
  quanChamSoMi: than(({ back }) => back ? <path d="M74 134 Q100 126 126 134 L122 148 Q100 140 78 148Z" fill="#fff" stroke={L} strokeWidth={2.4} /> : <g><path d="M80 130 L100 152 L86 166 L66 138Z M120 130 L100 152 L114 166 L134 138Z" fill="#fff" stroke={L} strokeWidth={2.5} strokeLinejoin="round" /><path d="M100 152 V260" stroke="#8A94A8" strokeWidth={2.4} />{[172, 194, 216, 238].map((y) => <circle key={y} cx={104} cy={y} r={2.4} fill="#C8D0DC" stroke={L} strokeWidth={1.2} />)}<path d="M112 176 h22 v22 l-11 6 l-11 -6Z" fill="#F0F3F8" stroke="#8A94A8" strokeWidth={2} /><path d="M120 186 v-18" stroke="#2A4EA8" strokeWidth={4} /></g>),
  /** áo ba lỗ xanh khi vác hàng (đặt shirt = màu da để tay trần) */
  quanChamBaLo: than(({ back }) => <g><path d="M74 134 Q76 164 58 178 L52 262 H148 L142 178 Q124 164 126 134 L116 132 Q100 172 84 132Z" fill="#5A8E9A" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />{!back && <g fill="#E8E4DC" opacity={0.8}><circle cx={76} cy={214} r={6} /><circle cx={116} cy={236} r={8} /><circle cx={120} cy={196} r={4} /><circle cx={92} cy={246} r={5} /><path d="M62 196 q14 -6 20 4 q-8 10 -20 -4Z" /></g>}</g>),
  /** áo bảo hộ xanh vá hai vai màu cam, là phẳng */
  quanChamBaoHo: than(({ back }) => <g><path d="M58 138 L84 131 L88 158 L55 170Z M142 138 L116 131 L112 158 L145 170Z" fill="#C8783A" stroke={L} strokeWidth={2.4} strokeLinejoin="round" /><path d="M62 143 L81 137 L84 154 L60 163Z M138 143 L119 137 L116 154 L140 163Z" fill="none" stroke="#FFF0C8" strokeWidth={1.8} strokeDasharray="4 3" />{!back && <g><path d="M84 130 L100 150 L90 160 L76 138Z M116 130 L100 150 L110 160 L124 138Z" fill="#6A9AC0" stroke={L} strokeWidth={2.2} /><path d="M100 150 V260" stroke="#2A4E70" strokeWidth={2.4} /><path d="M64 184 h24 v24 h-24Z M112 184 h24 v24 h-24Z" fill="#446F96" stroke={L} strokeWidth={2} /></g>}</g>),
  /** áo the mượn, cổ trắng, hàng khuy lệch */
  quanChamThe: than(({ back }) => back ? null : <g><path d="M84 131 L100 146 L116 131 L112 128 H88Z" fill="#fff" stroke={L} strokeWidth={2} /><path d="M100 146 Q124 160 136 178" stroke="#6A6478" strokeWidth={2.6} fill="none" />{[[112, 153], [126, 165], [136, 182], [138, 206]].map(([x, y]) => <circle key={y} cx={x} cy={y} r={3} fill="#D8B04A" stroke={L} strokeWidth={1.2} />)}</g>),
  /** gấm tím than hoa văn vòng vàng của thầy Chuyên ngày thường */
  quanChamGam: than(({ back }) => <g fill="none" stroke="#C8A04A" strokeWidth={1.8} opacity={0.8}>{[[70, 166], [128, 170], [98, 190], [72, 218], [128, 222], [100, 244]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={8.5} /><path d={`M${x - 4} ${y} h8 M${x} ${y - 4} v8`} /></g>)}{!back && <path d="M84 131 L100 148 L116 131" stroke="#F2C040" strokeWidth={4} />}</g>),
  /** kính gọng vàng */
  quanChamKinh: { dau: ({ back }) => back ? null : <g fill="#fff" fillOpacity={0.3}><g stroke="#8A5E10" strokeWidth={5.4}><rect x={68} y={72} width={28} height={25} rx={8} /><rect x={104} y={72} width={28} height={25} rx={8} /><path d="M96 82 h8 M68 80 L52 76 M132 80 L148 76" fill="none" /></g><g stroke="#FFD04A" strokeWidth={3}><rect x={68} y={72} width={28} height={25} rx={8} /><rect x={104} y={72} width={28} height={25} rx={8} /><path d="M96 82 h8 M68 80 L52 76 M132 80 L148 76" fill="none" /></g></g> },
  /** áo vest, cà vạt (khách trong ảnh treo tường) */
  quanChamVest: than(() => <g><path d="M82 131 L100 190 L118 131Z" fill="#fff" stroke={L} strokeWidth={2.4} /><path d="M96 142 h8 l5 34 l-9 14 l-9 -14Z" fill="#C8322A" stroke={L} strokeWidth={2} /><path d="M82 131 L70 160 L98 200 M118 131 L130 160 L102 200 M100 200 V260" stroke={L} strokeWidth={2.4} fill="none" /></g>),
  /** bao xi măng vác trên vai (đè cạnh đầu) */
  quanChamBao: { truoc: () => <g transform="translate(150 128) rotate(-7)"><BaoXi x={6} y={0} s={0.46} /></g> },
  quanChamCap: { tay: () => <g><path d="M-14 4 Q-14 -10 0 -10 Q14 -10 14 4" stroke={L} strokeWidth={6} fill="none" /><rect x={-36} y={2} width={72} height={50} rx={6} fill="#33303C" stroke={L} strokeWidth={3} /><path d="M-36 14 Q0 36 36 14" stroke="#6A6478" strokeWidth={3} fill="none" /><rect x={-7} y={22} width={14} height={10} fill="#D8B04A" stroke={L} strokeWidth={2} /></g> },
  /** túi vải đựng tiền, ôm trước bụng */
  quanChamTui: { tay: () => <g transform="translate(8 4)"><path d="M-22 -22 Q-26 -46 0 -46 Q26 -46 22 -22" stroke={L} strokeWidth={6} fill="none" /><path d="M-34 -24 H34 L42 36 Q0 50 -42 36Z" fill="#E4D2A8" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-36 -10 H36 M-40 22 H40" stroke="#B8483A" strokeWidth={5} /></g> },
  quanChamTuiDo: { tay: () => <g transform="translate(8 4)"><path d="M-10 -26 L-22 -46 L0 -34 L20 -48 L10 -26" fill="#E8504A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-12 -28 H12 Q44 -8 40 28 Q0 50 -40 28 Q-44 -8 -12 -28Z" fill="#D8382E" stroke={L} strokeWidth={3} /><path d="M-22 -4 Q-30 12 -24 26 M6 -14 Q16 6 10 30" stroke="#8E1A16" strokeWidth={3} fill="none" /></g> },
  /** mũ lá cũ cầm tay */
  quanChamMu: { tay: () => <g transform="translate(6 4)"><ellipse cy={8} rx={44} ry={13} fill="#C8A866" stroke={L} strokeWidth={3} /><path d="M-26 6 Q-26 -30 0 -32 Q26 -30 26 6 Q0 16 -26 6Z" fill="#DCC084" stroke={L} strokeWidth={3} /><path d="M-26 0 Q0 10 26 0" stroke="#6A4A2A" strokeWidth={5} fill="none" /></g> },
  quanChamBanLa: { tay: ({ f }) => <g transform={`translate(${Math.sin(f / 9) * 7} 8)`}><path d="M-34 16 Q-30 -8 10 -8 Q40 -6 46 16Z" fill="#4A90C8" stroke={L} strokeWidth={3} /><path d="M-38 16 H48 V24 H-38Z" fill="#D8DEE4" stroke={L} strokeWidth={3} /><path d="M-20 -8 Q-20 -24 0 -24 H18 Q30 -24 28 -6" stroke={L} strokeWidth={8} fill="none" /></g> },
  /** quạt giấy vàng gập */
  quanChamQuat: { tay: () => <g transform="rotate(34)"><path d="M-7 20 L-9 -56 H9 L7 20Z" fill="#F0C040" stroke={L} strokeWidth={3} /><path d="M-3 18 V-54 M3 18 V-54" stroke="#A8701A" strokeWidth={2} /><circle cy={14} r={4} fill={L} /></g> },
  quanChamGiay: { tay: () => <g transform="translate(10 -10)"><QuyetDinh x={0} y={0} s={0.13} bong={false} /></g> },
  /** tờ quyết định đã bạc, dấu gần mất */
  quanChamGiayBac: { tay: () => <g transform="translate(10 -10)"><QuyetDinh x={0} y={0} s={0.13} dau={0.12} bac bong={false} /></g> },
  /** bát nước vối */
  quanChamBat: { tay: () => <g transform="translate(8 0)"><path d="M-24 -10 Q-20 18 0 18 Q20 18 24 -10Z" fill="#F0F2F6" stroke={L} strokeWidth={3} /><ellipse cy={-10} rx={24} ry={7} fill="#A8782E" stroke={L} strokeWidth={3} /><path d="M-18 4 q18 8 36 0" stroke="#3E6EB0" strokeWidth={2.6} fill="none" /></g> },
  /** áo trắng cầm trên tay */
  quanChamAo: { tay: () => <g transform="translate(8 -26)"><AoTrang x={0} y={0} s={0.15} /></g> },
  /** áo bảo hộ vá vai cầm trên tay, đưa ra */
  quanChamAoBH: { tay: () => <g transform="translate(8 -30)"><AoTrang x={0} y={0} s={0.17} mau="#4E7FA8" va /></g> },
  quanChamCuoc: { tay: () => <g><path d="M0 146 V-110" stroke={L} strokeWidth={10} /><path d="M0 146 V-110" stroke="#B88A50" strokeWidth={5} /><path d="M-6 -112 H14 L48 -84 L40 -76 L8 -96Z" fill="#8E9AA2" stroke={L} strokeWidth={3} /></g> },
};
