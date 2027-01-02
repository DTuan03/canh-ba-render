import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { DoTap } from "./kieu";
import { AoGap, Chia, DA_DIEM, DA_TIN, Duoc, Guom, Sac, SacCuon, Xoi } from "./GiaMaChung";

/* Áo mũ, đồ cầm tay tập gia-ma-doa-den. Khóa bắt đầu bằng "giaMa". Cách dùng: ./kieu.ts
 * ĐỒ MA là đồ hóa trang: tấm vải trắng khâu vụng, ghim băng, gấu rách lộ ống quần và dép; bộ tóc giả có lưới đính trán lộ mép. */
const L = "#2B2233", TOC = "#17131C";
/** Miệng NGHIÊM khi nói (miệng nói chung trông như cười). Nói suốt cảnh, tự dừng ở cuối cảnh. Người mang món này KHÔNG được bật talk. */
const Mieng: React.FC<{ da: string; to?: number }> = ({ da, to = 1 }) => { const f = useCurrentFrame(), { durationInFrames: n } = useVideoConfig(), o = f < 5 || f > n - 14 ? 0 : Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)); return <g><rect x={86} y={101} width={28} height={16} rx={7} fill={da} />{o < 0.05 ? <path d="M90 111 Q100 104 110 111" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" /> : <path d={`M88 112 Q100 ${102 - o * 4} 112 112 Q100 ${105 + o * 15 * to} 88 112Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" />}</g>; };
const mieng = (da: string, to?: number): DoTap => ({ truoc: () => <Mieng da={da} to={to} /> });
const Vai: React.FC<{ f: number; ngoi?: boolean; back: boolean }> = ({ f, ngoi, back }) => { const l = Math.sin(f / 14) * 3, y = ngoi ? 292 : 336; return <g strokeLinejoin="round"><path d={`M56 134 Q100 122 144 134 L${160 + l} ${y - 6} L${150 + l} ${y + 10} L${138 + l} ${y - 4} L${126 + l} ${y + 14} L${112 + l} ${y - 2} L${98 + l} ${y + 12} L${84 + l} ${y - 4} L${70 + l} ${y + 12} L${56 + l} ${y - 2} L${42 + l} ${y + 8}Z`} fill="#F4F2EA" stroke={L} strokeWidth={3} /><path d={`M74 170 Q70 240 ${64 + l} ${y - 14} M126 176 Q132 240 ${138 + l} ${y - 16} M100 190 Q98 250 ${100 + l} ${y - 12}`} stroke="#C2C6D2" strokeWidth={4} fill="none" />{!back && <g><path d="M100 146 V206" stroke="#B04A3A" strokeWidth={2.6} strokeDasharray="7 5" /><path d="M94 156 h12 M94 170 h12 M94 184 h12" stroke="#B04A3A" strokeWidth={2.6} /><path d="M116 164 h20 a5 5 0 0 1 0 10 h-18 a4 4 0 0 1 0 -6 h16" stroke="#6A7280" strokeWidth={2.8} fill="none" /><path d={`M${64 + l * 0.5} 244 h22 v20 h-22Z`} fill="#DCD6C2" stroke={L} strokeWidth={1.8} strokeDasharray="4 3" /></g>}</g>; };
const Toc: React.FC<{ f: number; kin?: boolean }> = ({ f, kin }) => { const l = Math.sin(f / 16) * 3; return <g strokeLinejoin="round"><path d={`M100 28 Q50 30 46 84 Q42 160 ${50 + l} 236 L${58 + l} 222 L${66 + l} 244 L${74 + l} 224 Q${kin ? 88 : 76} 160 ${kin ? 92 : 70} 100 Q74 66 100 44Z`} fill={TOC} stroke={L} strokeWidth={2.6} /><path d={`M100 28 Q150 30 154 84 Q158 160 ${150 + l} 236 L${142 + l} 220 L${134 + l} 244 L${126 + l} 224 Q${kin ? 110 : 124} 160 ${kin ? 106 : 130} 100 Q126 66 100 44Z`} fill={TOC} stroke={L} strokeWidth={2.6} /><path d={`M58 90 Q56 160 ${62 + l} 214 M142 90 Q144 160 ${138 + l} 214 M68 70 Q60 110 64 150 M132 70 Q140 110 136 150`} stroke="#4A4658" strokeWidth={2.6} fill="none" />{kin ? <path d={`M92 60 Q86 130 ${90 + l} 190 M104 58 Q112 130 ${106 + l} 196`} stroke={TOC} strokeWidth={9} fill="none" strokeLinecap="round" /> : <path d="M86 52 Q80 74 84 96 M112 50 Q120 66 118 80" stroke={TOC} strokeWidth={4} fill="none" strokeLinecap="round" />}
  {/* lưới đính tóc giả lộ mép */}<path d="M72 46 Q100 30 128 46" stroke={L} strokeWidth={8} fill="none" /><path d="M72 46 Q100 30 128 46" stroke="#D8B898" strokeWidth={4.6} fill="none" strokeDasharray="6 3" /></g>; };
export const DO: Record<string, DoTap> = {
  /** miệng nghiêm theo màu da từng vai */
  giaMaMiengTin: mieng("#D2A077", 1.15), giaMaMiengDiem: mieng("#CF9E78", 0.75), giaMaMiengThay: mieng("#E2B48C"), giaMaMiengLuc: mieng("#CD9468", 0.9), giaMaMiengMen: mieng("#F3D7BE", 0.8),
  /** tấm vải trắng khâu vụng (đứng) và bản ngồi, quỳ */
  giaMaVai: { than: ({ f, back }) => <Vai f={f} back={back} /> },
  giaMaVaiNgoi: { than: ({ f, back }) => <Vai f={f} back={back} ngoi /> },
  /** tóc giả rẽ hai bên, thấy mặt; Kin = phủ kín mặt */
  giaMaToc: { truoc: ({ f }) => <Toc f={f} /> },
  giaMaTocKin: { truoc: ({ f }) => <Toc f={f} kin /> },
  /** bộ tóc giả giật ra, xách tay: thấy mũ lưới bên trong */
  giaMaTocTay: { tay: ({ f }) => { const l = Math.sin(f / 8) * 5; return <g strokeLinejoin="round"><path d={`M-26 -4 Q-34 60 ${-30 + l} 116 L${-20 + l} 100 L${-10 + l} 124 L${l} 102 L${12 + l} 122 L${20 + l} 98 L${30 + l} 112 Q34 50 26 -4Z`} fill={TOC} stroke={L} strokeWidth={3} /><path d={`M-14 20 Q-18 60 ${-14 + l} 96 M8 20 Q10 60 ${8 + l} 98`} stroke="#4A4658" strokeWidth={3} fill="none" /><path d="M-28 0 Q0 -26 28 0 Q0 18 -28 0Z" fill="#D8B898" stroke={L} strokeWidth={3} /><path d="M-18 -4 L-6 8 M-6 -10 L8 8 M8 -10 L18 2" stroke="#A8866A" strokeWidth={2} /></g>; } },
  /** râu trắng cụ Điểm: ria và chòm ngắn, tách khỏi miệng */
  giaMaRauDiem: { dau: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M86 122 Q100 128 114 122 Q113 142 100 152 Q87 142 86 122Z" fill="#F4F1EA" stroke={L} strokeWidth={2.2} /><path d="M95 128 L97 142 M105 128 L103 142" stroke="#B8B2A8" strokeWidth={2} /><path d="M98 99 Q86 97 78 106 Q88 107 98 103Z M102 99 Q114 97 122 106 Q112 107 102 103Z" fill="#F4F1EA" stroke={L} strokeWidth={1.8} /></g> },
  /** râu dê, ria mảnh thầy Chuyển */
  giaMaRauThay: { dau: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M92 122 Q100 126 108 122 Q107 140 100 148 Q93 140 92 122Z" fill="#241A22" stroke={L} strokeWidth={1.8} /><path d="M98 99 Q86 96 76 104 L72 112 M102 99 Q114 96 124 104 L128 112" stroke="#241A22" strokeWidth={4} fill="none" strokeLinecap="round" /></g> },
  /** ÁO BÔNG nâu chần quả trám, mảnh vá xanh ở ngực, cổ đứng */
  giaMaAoBong: { than: ({ back }) => <g><path d="M57 136 Q100 124 143 136 L152 268 Q100 278 48 268Z" fill="#8A5A38" stroke={L} strokeWidth={3} />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M52 ${150 + j * 26} L${76 + j * 2} ${137 + j * 20} M${54 + j} ${170 + j * 22} L148 ${150 + j * 26} M56 ${150 + j * 26} L148 ${172 + j * 22}`} stroke="#6A4228" strokeWidth={1.8} />)}{!back && <g><path d="M100 138 V270" stroke={L} strokeWidth={2.6} /><path d="M78 132 Q100 150 122 132 L118 144 Q100 158 82 144Z" fill="#6E4428" stroke={L} strokeWidth={2.6} />{[172, 200, 228].map((v) => <g key={v}><path d={`M90 ${v} h18`} stroke={L} strokeWidth={4} strokeLinecap="round" /><circle cx={108} cy={v} r={3.6} fill="#E8D8B0" stroke={L} strokeWidth={1.6} /></g>)}<path d="M114 160 h24 v20 h-24Z" fill="#4E86A8" stroke={L} strokeWidth={2} strokeDasharray="4 3" /></g>}</g> },
  /** áo bông choàng hờ trên vai (Tín, cảnh cuối) */
  giaMaChoang: { than: ({ back }) => <g strokeLinejoin="round"><path d="M50 132 Q100 118 150 132 L160 276 Q132 284 124 276 L118 150 Q100 160 82 150 L76 276 Q66 284 40 276Z" fill="#8A5A38" stroke={L} strokeWidth={3} />{[160, 190, 220, 250].map((v) => <path key={v} d={`M46 ${v} L80 ${v - 12} M46 ${v - 14} L78 ${v} M122 ${v} L156 ${v - 12} M122 ${v - 14} L158 ${v}`} stroke="#6A4228" strokeWidth={1.8} />)}{!back && <path d="M126 164 h24 v20 h-24Z" fill="#4E86A8" stroke={L} strokeWidth={2} strokeDasharray="4 3" />}</g> },
  /** áo bông ôm trước ngực */
  giaMaOmAo: { truoc: () => <g transform="translate(100 246) scale(.27)"><AoGap x={0} y={0} /></g> },
  giaMaAoGapTay: { tay: () => <AoGap x={-24} y={30} s={0.24} /> },
  /** áo the đen của cụ Điểm: hoa văn tròn chìm */
  giaMaAoThe: { than: ({ back }) => <g fill="none" stroke="#545074" strokeWidth={2.2}>{[[74, 170], [124, 176], [84, 210], [122, 222], [70, 244], [104, 250]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={7} /><circle cx={x} cy={y} r={2.5} /></g>)}{!back && <path d="M100 150 Q120 158 132 150" stroke="#E9E4D8" strokeWidth={3} />}</g> },
  /** chùm chìa khóa đeo thắt lưng */
  giaMaChia: { than: () => <g><path d="M54 226 Q100 236 146 226" stroke={L} strokeWidth={6} fill="none" /><path d="M54 226 Q100 236 146 226" stroke="#C8503A" strokeWidth={3} fill="none" /><Chia x={66} y={228} s={0.24} /></g> },
  giaMaChiaTay: { tay: ({ f }) => <Chia x={0} y={-4} s={0.36} r={Math.sin(f / 9) * 6} /> },
  /** chuỗi hạt to, đai vàng, túi gấm thầy Chuyển */
  giaMaChuoi: { than: ({ back }) => <g>{!back && Array.from({ length: 13 }).map((_, i) => { const a = Math.PI * (i / 12); return <circle key={i} cx={100 + Math.cos(a) * 30} cy={142 + Math.sin(a) * 58} r={6} fill={i === 6 ? "#FFD25A" : "#3A2018"} stroke={L} strokeWidth={1.8} />; })}<path d="M54 224 H147 V238 H53Z" fill="#E8B03A" stroke={L} strokeWidth={2.5} /><path d="M118 238 h20 v28 h-20Z" fill="#5A3A8A" stroke={L} strokeWidth={2.2} /></g> },
  /** áo khoác đen hở cổ, dây chuyền vàng; mũ lưỡi trai đen của gã */
  giaMaKhoac: { than: ({ back }) => back ? null : <g><path d="M86 132 L100 206 L114 132 Q100 126 86 132Z" fill="#D8D4CC" stroke={L} strokeWidth={2.4} /><path d="M100 206 V262" stroke="#8A8A98" strokeWidth={3} strokeDasharray="4 2" /><path d="M86 136 Q100 172 114 136" stroke={L} strokeWidth={6} fill="none" /><path d="M86 136 Q100 172 114 136" stroke="#FFC83A" strokeWidth={3.4} fill="none" /></g> },
  giaMaMu: { dau: ({ back }) => <g strokeLinejoin="round"><path d="M47 74 Q44 22 100 20 Q156 22 153 74 Q100 56 47 74Z" fill="#17161E" stroke={L} strokeWidth={3} /><path d="M60 40 Q100 24 140 40" stroke="#4A4A5A" strokeWidth={3} fill="none" />{!back && <path d="M50 72 Q100 48 150 72 Q160 84 152 88 Q100 66 48 88 Q40 84 50 72Z" fill="#C8302A" stroke={L} strokeWidth={3} />}</g> },
  /** tráp sơn đen xách, bưng trước bụng */
  giaMaTrap: { truoc: () => <g transform="translate(100 214)" strokeLinejoin="round"><path d="M-46 -18 L-34 -38 H34 L46 -18Z" fill="#3A2438" stroke={L} strokeWidth={3} /><rect x={-46} y={-18} width={92} height={44} fill="#1E1424" stroke={L} strokeWidth={3} /><path d="M-38 -8 H38 V18 H-38Z" fill="none" stroke="#E8B03A" strokeWidth={2.6} /><rect x={-8} y={-24} width={16} height={14} fill="#E8B03A" stroke={L} strokeWidth={2} /><circle cx={-46} cy={8} r={9} fill="#C08A64" stroke={L} strokeWidth={2.5} /><circle cx={46} cy={8} r={9} fill="#C08A64" stroke={L} strokeWidth={2.5} /></g> },
  /** chổi tre dài */
  giaMaChoi: { tay: () => <g strokeLinecap="round"><path d="M-6 -110 L10 74" stroke={L} strokeWidth={11} /><path d="M-6 -110 L10 74" stroke="#D8B45A" strokeWidth={6} /><path d="M2 66 Q-14 104 -20 128 H44 Q36 98 18 64Z" fill="#B88A4A" stroke={L} strokeWidth={3} /><path d="M2 96 L-6 126 M12 92 V126 M22 92 L30 126" stroke="#7A5A2A" strokeWidth={3} /></g> },
  /** đèn bão xách tay */
  giaMaDenBao: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 12) * 5})`}><path d="M-15 24 Q0 -12 15 24" stroke={L} strokeWidth={4} fill="none" /><circle cy={48} r={70} fill="#FFC860" opacity={0.2 + Math.sin(f / 6) * 0.03} /><circle cy={48} r={42} fill="#FFD880" opacity={0.3} /><path d="M-13 24 H13 L18 34 H-18Z" fill="#4E7E8E" stroke={L} strokeWidth={2.6} /><path d="M-15 34 Q-22 52 -15 70 H15 Q22 52 15 34Z" fill="#FFF0C0" stroke={L} strokeWidth={2.6} /><path d="M0 66 Q-9 54 0 40 Q9 54 0 66Z" fill="#F47A1E" /><path d="M-19 70 H19 V80 H-19Z" fill="#4E7E8E" stroke={L} strokeWidth={2.6} /></g> },
  giaMaDuoc: { tay: () => <Duoc x={0} y={-10} s={0.34} quang={false} /> },
  /** gươm gỗ: chỉ theo hướng tay (Chi = chĩa ngang ra trước, dùng dáng point) và dựng đứng */
  giaMaGuomDung: { tay: () => <Guom x={0} y={-6} s={0.27} r={52} /> },
  giaMaGuomChi: { tay: () => <Guom x={0} y={0} s={0.23} r={100} /> },
  /** cuộn sắc giơ tay; tờ sắc mở */
  giaMaSacTay: { tay: () => <SacCuon x={0} y={-16} s={0.27} r={-78} /> },
  giaMaSacMo: { truoc: () => <g><Sac x={100} y={196} s={0.17} /><circle cx={30} cy={198} r={9} fill={DA_DIEM} stroke={L} strokeWidth={2.5} /><circle cx={170} cy={198} r={9} fill={DA_DIEM} stroke={L} strokeWidth={2.5} /></g> },
  /** hai tay dâng cuộn sắc (dùng với kneel) */
  giaMaSacDang: { truoc: () => <g strokeLinejoin="round"><path d="M66 178 L58 204 M134 178 L142 204" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M66 178 L58 204 M134 178 L142 204" stroke="#F1EFE6" strokeWidth={16} strokeLinecap="round" /><SacCuon x={100} y={196} s={0.27} /><circle cx={60} cy={210} r={10} fill={DA_TIN} stroke={L} strokeWidth={2.5} /><circle cx={140} cy={210} r={10} fill={DA_TIN} stroke={L} strokeWidth={2.5} /></g> },
  giaMaSacOm: { truoc: () => <g transform="translate(100 190) rotate(-14)"><SacCuon x={0} y={0} s={0.26} /></g> },
  giaMaXoiTay: { tay: () => <Xoi x={0} y={6} s={0.26} can /> },
  /** túi vải bố đựng đồ ma: tóc, vải thò ra */
  giaMaTui: { tay: () => <g strokeLinejoin="round"><path d="M-14 18 Q0 -14 14 18" stroke={L} strokeWidth={4} fill="none" /><path d="M-22 14 Q-30 40 -36 62 L-26 58 L-20 68 L-12 20Z" fill={TOC} stroke={L} strokeWidth={2} /><path d="M10 6 Q30 0 32 24 L14 24Z" fill="#F4F2EA" stroke={L} strokeWidth={2} /><path d="M-26 18 H26 L32 74 Q0 84 -32 74Z" fill="#6A7A4E" stroke={L} strokeWidth={3} /><path d="M-18 34 V68 M18 34 V68" stroke="#4E5C38" strokeWidth={3} /></g> },
  giaMaTien: { tay: () => <g transform="translate(0 -8) rotate(-12)">{[0, 1, 2].map((i) => <rect key={i} x={-28 + i * 4} y={-14 - i * 5} width={56} height={26} rx={2} fill={i % 2 ? "#BFE0F0" : "#7FB8DC"} stroke={L} strokeWidth={2.4} />)}<circle cx={8} cy={-11} r={7} fill="none" stroke="#2E6A9A" strokeWidth={2.4} /></g> },
  giaMaPin: { tay: () => <g transform="rotate(-30)"><rect x={-9} y={-10} width={18} height={46} rx={4} fill="#3A4A5A" stroke={L} strokeWidth={2.6} /><path d="M-13 -24 H13 L9 -10 H-9Z" fill="#C8D0D8" stroke={L} strokeWidth={2.6} /></g> },
};
