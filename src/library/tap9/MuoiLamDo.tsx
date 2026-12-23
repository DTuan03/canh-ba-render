import React from "react";
import type { DoTap } from "./kieu";
import { CapLong, Gio, Moi, Quyt, To200, ToGan } from "./MuoiLamChung";
import VAI from "./MuoiLamVai.json";

/* Áo mũ, đồ cầm tay tập muoi-lam-nguoi-nhap. Khóa bắt đầu bằng "muoiLam". Cách dùng: ./kieu.ts
 * muoiLamM<cảnh> = MIỆNG NGHIÊM khi nói (miệng nói chung trông như cười). Mốc nói lấy từ timings, script dựng ghi vào MuoiLamVai.json. */
const L = "#2B2233";
type Mg = { da: string; c?: number[][]; khoc?: boolean };
const mieng = ({ da, c, khoc }: Mg): DoTap => ({ truoc: ({ f }) => { const noi = !c || c.some(([a, b]) => f >= a && f < b - 3), o = noi ? Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)) : 0; return <g transform={khoc ? "translate(0 6) rotate(0)" : undefined}><rect x={86} y={99.5} width={28} height={20} rx={8} fill={da} />{o < 0.06 ? <path d="M91 110 Q100 104 109 110" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" /> : <path d={`M89 111 Q100 ${102 - o * 3} 111 111 Q100 ${105 + o * 15} 89 111Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" />}</g>; } });
export const DO: Record<string, DoTap> = {
  ...Object.fromEntries(Object.entries(VAI as unknown as Record<string, Mg>).map(([k, v]) => [`muoiLamM${k}`, mieng(v)])),
  /** hoa nhí trắng trên áo tím của bà Chắt */
  muoiLamHoa: { than: ({ back }) => <g>{[[70, 170], [92, 188], [126, 176], [74, 212], [112, 214], [134, 206], [90, 240], [128, 242]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`} fill="#F6ECFF">{[0, 90, 180, 270].map((q) => <circle key={q} cx={Math.cos(q / 57.3) * 4} cy={Math.sin(q / 57.3) * 4} r={3} />)}<circle r={2} fill="#F0C040" /></g>)}{!back && <path d="M88 134 L100 152 L112 134 M100 152 V258" stroke="#7E5E92" strokeWidth={3} fill="none" />}</g> },
  /** túi áo bà Chắt có tờ giấy đất ép nhựa thò lên */
  muoiLamTui: { than: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M106 178 L136 174 L138 206 H108Z" fill="#E4F4FF" stroke={L} strokeWidth={2.4} /><path d="M111 183 L132 180 L133 204 H112Z" fill="#F6B8B4" stroke="#C8281E" strokeWidth={2} /><path d="M104 200 H140 V230 Q122 238 104 230Z" fill="#96749F" stroke={L} strokeWidth={2.6} /></g> },
  /** áo gấm thầy Phát: vân chữ thọ tròn, cổ đỏ */
  muoiLamGam: { than: ({ back }) => <g fill="none" stroke="#FFE08A" strokeWidth={2.4}>{[[76, 180], [124, 180], [100, 212], [76, 240], [124, 240]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={10} /><path d={`M${x - 5} ${y} h10 M${x} ${y - 5} v10`} /></g>)}{!back && <path d="M84 131 L100 156 L116 131" stroke="#8E1E1E" strokeWidth={7} />}</g> },
  /** ria mảnh vểnh của thầy Phát, kính râm gài cổ không có */
  muoiLamRia: { dau: ({ back }) => back ? null : <path d="M99 100 Q88 95 76 102 Q74 97 70 98 Q78 90 90 93 Q97 94 100 98 Q103 94 110 93 Q122 90 130 98 Q126 97 124 102 Q112 95 101 100Z" fill="#1D1820" /> },
  /** khăn xếp đỏ của thầy Phát */
  muoiLamKhanDo: { dau: () => <g><path d="M48 76 Q46 26 100 24 Q154 26 152 76 Q100 58 48 76Z" fill="#C8281E" stroke={L} strokeWidth={3} />{[40, 50, 60].map((y) => <path key={y} d={`M${56 - (60 - y) / 3} ${y + 12} Q100 ${y - 4} ${144 + (60 - y) / 3} ${y + 12}`} fill="none" stroke="#8E1E1E" strokeWidth={2.4} />)}</g> },
  /** áo sọc ngang của ông béo */
  muoiLamSoc: { than: ({ back }) => <g><path d="M56 166 H144 M54 194 H146 M54 222 H146 M54 250 H146" stroke="#B8562A" strokeWidth={9} />{!back && <path d="M70 236 Q100 256 130 236" stroke={L} strokeWidth={2.6} fill="none" />}</g> },
  /** băng khăn đỏ buộc trán của ông béo lúc xưng Quan */
  muoiLamBang: { dau: () => <g strokeLinejoin="round"><path d="M50 74 Q100 46 150 74 L149 58 Q100 30 51 58Z" fill="#C8281E" stroke={L} strokeWidth={3} /><path d="M148 62 L172 50 L166 66 L178 78 L150 74Z" fill="#C8281E" stroke={L} strokeWidth={3} /></g> },
  /** tóc xoăn tít của cô tóc xoăn */
  muoiLamXoan: { dau: ({ back }) => <g fill="#4A2A1E" stroke={L} strokeWidth={2.6}>{[[48, 116, 13], [44, 98, 14], [45, 78, 15], [52, 58, 16], [66, 42, 17], [84, 32, 17], [104, 29, 17], [124, 36, 17], [140, 50, 16], [152, 68, 15], [156, 88, 14], [152, 108, 13], ...(back ? [[80, 60, 26], [120, 60, 26], [70, 94, 24], [100, 90, 30], [130, 94, 24]] : [[76, 54, 13], [98, 50, 13], [120, 54, 13]])].map(([x, y, r]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={r} /><path d={`M${x - r * 0.4} ${y} a${r * 0.4} ${r * 0.4} 0 1 1 ${r * 0.5} ${r * 0.4}`} fill="none" stroke="#8A5638" strokeWidth={2.4} /></g>)}</g> },
  /** khăn len xanh cũ quấn cổ của bà Tý */
  muoiLamKhanCo: { than: ({ back }) => <g strokeLinejoin="round"><path d="M70 128 Q100 146 130 128 L136 146 Q100 168 64 146Z" fill="#3E9AA0" stroke={L} strokeWidth={3} />{!back && <path d="M76 152 L70 204 H88 L92 156Z" fill="#3E9AA0" stroke={L} strokeWidth={3} />}<path d="M72 138 Q100 156 128 138 M74 176 h14 M73 188 h14" stroke="#A8E0DC" strokeWidth={3} fill="none" /></g> },
  /** đệ tử của thầy: thẻ đỏ đeo cổ */
  muoiLamDe: { than: ({ back }) => back ? null : <g><path d="M84 132 L100 176 L116 132" stroke="#C8281E" strokeWidth={4} fill="none" /><rect x={86} y={176} width={28} height={36} rx={3} fill="#FFE9A8" stroke={L} strokeWidth={2.6} /><path d="M92 186 h16 M92 194 h16 M92 202 h10" stroke="#C8281E" strokeWidth={3} /></g> },
  /** mũ bảo hiểm của Lân */
  muoiLamMu: { dau: ({ back }) => <g strokeLinejoin="round"><path d="M46 78 Q42 18 100 16 Q158 18 154 78 Q128 62 100 62 Q72 62 46 78Z" fill="#E8604A" stroke={L} strokeWidth={3} /><path d="M100 16 V62 M70 24 Q62 44 64 68 M130 24 Q138 44 136 68" stroke="#FFF1D6" strokeWidth={5} fill="none" />{!back && <path d="M52 80 L64 128 L92 137 M148 80 L136 128 L108 137" stroke={L} strokeWidth={3.4} fill="none" />}</g> },
  /** ôm cặp lồng trước bụng */
  muoiLamOmCap: { truoc: () => <g transform="translate(100 250)"><CapLong x={0} y={0} s={0.46} /><circle cx={-32} cy={-32} r={10} fill="#DCAE88" stroke={L} strokeWidth={2.5} /><circle cx={32} cy={-32} r={10} fill="#DCAE88" stroke={L} strokeWidth={2.5} /></g> },
  muoiLamCapTay: { tay: () => <CapLong x={0} y={62} s={0.3} /> },
  /** ôm quả quýt ở hai tay trước ngực */
  muoiLamOmQuyt: { truoc: () => <g transform="translate(100 204)"><Quyt x={0} y={0} s={0.42} /><path d="M-34 6 Q-36 28 -4 30 M34 6 Q36 28 4 30" stroke={L} strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M-34 6 Q-36 28 -4 30 M34 6 Q36 28 4 30" stroke="#DCAE88" strokeWidth={11.5} fill="none" strokeLinecap="round" /></g> },
  muoiLamMoi: { tay: () => <Moi s={0.36} /> },
  muoiLamGio: { tay: () => <Gio s={0.44} y={-2} /> },
  muoiLamQuyt: { tay: () => <Quyt x={0} y={-16} s={0.34} /> },
  muoiLamTien: { tay: () => <To200 x={6} y={-14} s={0.36} r={-12} /> },
  muoiLamTo: { tay: () => <ToGan x={0} y={-34} s={0.17} r={6} /> },
  /** cuộn giấy gán đất vội vàng */
  muoiLamCuon: { tay: () => <g transform="translate(0 -6) rotate(-24)"><rect x={-44} y={-12} width={88} height={24} rx={11} fill="#FFFBEC" stroke={L} strokeWidth={3} /><path d="M-12 -12 V12 M4 -12 V12" stroke="#C8281E" strokeWidth={4} /><ellipse cx={44} rx={6} ry={12} fill="#E2D8B8" stroke={L} strokeWidth={2.5} /></g> },
  /** thuốc lá */
  muoiLamThuoc: { tay: ({ f }) => <g transform="translate(2 -10) rotate(20)"><rect x={-3} y={-24} width={7} height={26} fill="#fff" stroke={L} strokeWidth={2} /><rect x={-3} y={-30} width={7} height={7} fill="#F07A2E" stroke={L} strokeWidth={2} /><path d={`M0 -34 q${Math.sin(f / 9) * 12} -18 0 -36 t0 -34`} stroke="#E8EEF2" strokeWidth={4} fill="none" opacity={0.7} /></g> },
  /** chổi tre của ông từ */
  muoiLamChoi: { tay: () => <g transform="rotate(10)"><path d="M0 -90 V86" stroke={L} strokeWidth={10} strokeLinecap="round" /><path d="M0 -90 V86" stroke="#C8A060" strokeWidth={5} strokeLinecap="round" /><path d="M-8 70 L-30 136 H30 L8 70Z" fill="#A8864A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-10 92 L-16 132 M0 92 V132 M10 92 L16 132" stroke="#6E5228" strokeWidth={3} /></g> },
  /** bát canh */
  muoiLamCanh: { truoc: ({ f }) => <g transform="translate(100 216)"><path d={`M-12 -34 q${Math.sin(f / 9) * 8} -16 0 -32 M12 -34 q${Math.sin(f / 8 + 1) * 8} -16 0 -32`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} /><path d="M-46 -22 H46 Q40 18 0 20 Q-40 18 -46 -22Z" fill="#F8FBFF" stroke={L} strokeWidth={3} /><ellipse cy={-22} rx={46} ry={11} fill="#8ABF5A" stroke={L} strokeWidth={3} /><path d="M-20 -24 q10 -6 20 0 M8 -20 h16" stroke="#D8483A" strokeWidth={5} strokeLinecap="round" /><circle cx={-44} cy={-4} r={10} fill="#C48E66" stroke={L} strokeWidth={2.5} /><circle cx={44} cy={-4} r={10} fill="#C48E66" stroke={L} strokeWidth={2.5} /></g> },
};
