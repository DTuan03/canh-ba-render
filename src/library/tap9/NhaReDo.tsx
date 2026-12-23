import React from "react";
import type { DoTap } from "./kieu";
import { AoCham, AoThuan, Bung, BungPhe, Khoa, KhanXanh, Kiem, Trau } from "./NhaReChung";

/* Áo mũ, đồ cầm tay tập nha-re-co-dien. Khóa bắt đầu bằng "nhaRe". Hình vẽ ở NhaReChung.tsx */
const L = "#2B2233";
export const DO: Record<string, DoTap> = {
  /** bụng bầu sáu tháng, váy bầu vàng chấm trắng, cổ trắng */
  nhaReBung: { than: ({ back }) => <Bung back={back} /> },
  /** áo phông cam, sọc kem ngang ngực */
  nhaReAoThuan: { than: ({ back }) => <AoThuan back={back} /> },
  /** áo chàm người Nùng, cúc bạc cài chéo, kiềng bạc */
  nhaReAoCham: { than: ({ back }) => <AoCham back={back} /> },
  /** khăn xanh giá Chầu Bé */
  nhaReKhanXanh: { dau: ({ f, back }) => <KhanXanh f={f} back={back} /> },
  nhaReBungPhe: { than: ({ back }) => <BungPhe back={back} /> },
  /** chuỗi hạt gỗ to của thầy Triệu, túi vải chéo vai */
  nhaReHatThay: { than: ({ back }) => <g><path d="M60 138 L140 236" stroke={L} strokeWidth={9} /><path d="M60 138 L140 236" stroke="#D8A63A" strokeWidth={5} />{!back && Array.from({ length: 13 }).map((_, i) => { const a = Math.PI * (i / 12); return <circle key={i} cx={100 - Math.cos(a) * 27} cy={134 + Math.sin(a) * 58} r={6} fill="#5A2E1A" stroke={L} strokeWidth={2} />; })}</g> },
  /** đồ cầm tay */
  nhaReKiem: { tay: ({ f }) => <g transform={`rotate(${34 + Math.sin(f / 7) * 5})`}><Kiem s={0.52} /></g> },
  nhaReKiemNgang: { tay: ({ f }) => <g transform={`rotate(${74 + Math.sin(f / 5) * 4})`}><Kiem s={0.62} /></g> },
  nhaReVali: { tay: () => <g transform="translate(0 4)" strokeLinejoin="round"><path d="M-14 10 V-2 H14 V10" stroke={L} strokeWidth={6} fill="none" /><rect x={-42} y={10} width={84} height={58} rx={7} fill="#5A3420" stroke={L} strokeWidth={3} /><path d="M-42 34 H42" stroke={L} strokeWidth={2.5} /><rect x={-7} y={28} width={14} height={12} fill="#E3B04A" stroke={L} strokeWidth={2} /></g> },
  nhaReChiaKhoa: { tay: () => <g transform="translate(0 6)"><circle r={12} fill="none" stroke={L} strokeWidth={7} /><circle r={12} fill="none" stroke="#C8CED4" strokeWidth={3.6} />{[-16, 6].map((r) => <g key={r} transform={`rotate(${r}) translate(0 12)`}><circle cy={7} r={8} fill="#E3B04A" stroke={L} strokeWidth={2.4} /><path d="M0 14 V38 M0 28 h8 M0 36 h7" stroke={L} strokeWidth={7} /><path d="M0 14 V38 M0 28 h8 M0 36 h7" stroke="#E3B04A" strokeWidth={3.4} /></g>)}</g> },
  nhaReXaBeng: { tay: () => <g transform="rotate(-14)"><path d="M0 40 V-90 q0 -16 16 -18" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M0 40 V-90 q0 -16 16 -18" stroke="#4A78B8" strokeWidth={7} fill="none" strokeLinecap="round" /></g> },
  nhaReKhanUot: { tay: ({ f }) => <g transform={`translate(${Math.sin(f / 6) * 3} 4)`}><path d="M-22 -8 Q0 -20 22 -8 L26 28 Q10 18 2 32 Q-12 18 -26 28Z" fill="#FFFDF4" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-22 14 Q0 4 24 14" stroke="#7FC4DC" strokeWidth={4} fill="none" /></g> },
  /** khăn xanh vắt trên tay cụ Lìn */
  nhaReKhanTay: { tay: ({ f }) => <g strokeLinejoin="round"><path d={`M-20 -10 Q4 -20 24 -8 L${28 + Math.sin(f / 14) * 2} 74 L8 70 L4 20 L-4 60 L${-26 + Math.sin(f / 14) * 2} 64Z`} fill="#2FA56C" stroke={L} strokeWidth={3} /><path d="M-22 54 L-4 50 M8 62 L27 66" stroke="#F0C24A" strokeWidth={4} /><path d="M-10 -6 L-14 48 M16 -8 L18 60" stroke="#1C6E48" strokeWidth={2.6} fill="none" /></g> },
  nhaReTrauTay: { tay: () => <Trau x={0} y={-8} s={0.2} /> },
  nhaRePhich: { tay: () => <g strokeLinejoin="round"><path d="M0 14 q-30 40 -6 80 t-20 74" stroke={L} strokeWidth={6} fill="none" /><rect x={-12} y={-20} width={24} height={34} rx={6} fill="#F6F2E8" stroke={L} strokeWidth={3} /><path d="M-6 -20 v-16 M6 -20 v-16" stroke={L} strokeWidth={7} /><path d="M-6 -21 v-14 M6 -21 v-14" stroke="#E3B04A" strokeWidth={3.4} /></g> },
  nhaReGia: { tay: () => <g transform="rotate(-6)"><rect x={-26} y={-52} width={52} height={66} fill="#FFFDF4" stroke={L} strokeWidth={3} /><path d="M-18 -42 h36" stroke="#C2342E" strokeWidth={5} /><path d="M-18 -30 h22 M-18 -20 h22 M-18 -10 h22 M-18 0 h22 M10 -30 h8 M10 -20 h8 M10 -10 h8 M10 0 h8" stroke="#5A6A8A" strokeWidth={3} /></g> },
  nhaReTayNai: { tay: () => <g strokeLinejoin="round"><path d="M0 0 L-14 24 M0 0 L16 24" stroke={L} strokeWidth={7} /><path d="M-34 30 Q0 8 36 30 Q48 72 0 78 Q-46 72 -34 30Z" fill="#B8483E" stroke={L} strokeWidth={3} /><path d="M-28 46 Q0 34 34 46 M-20 62 Q4 54 28 62" stroke="#F0C24A" strokeWidth={4} fill="none" /></g> },
  nhaReOKhoa: { tay: () => <Khoa x={0} y={34} s={0.17} /> },
};
