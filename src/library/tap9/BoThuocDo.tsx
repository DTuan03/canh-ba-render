import React from "react";
import type { DoTap } from "./kieu";
import { Bong, Coc, Goi, LN, Tui, Vi } from "./BoThuocChung";

/* Áo mũ, đồ cầm tay tập bo-thuoc. Khóa bắt đầu bằng "boThuoc". */
export const DO: Record<string, DoTap> = {
  /** thẻ đeo xưởng giày của chị Nết */
  boThuocThe: { than: ({ back }) => (back ? null : <g><path d="M78 138 L100 196 L122 138" stroke="#E8485A" strokeWidth={4.5} fill="none" /><rect x={84} y={194} width={32} height={40} rx={3} fill="#FFFDF4" stroke={LN} strokeWidth={2.6} /><circle cx={100} cy={208} r={7} fill="#E8BE98" stroke={LN} strokeWidth={1.8} /><path d="M90 222 h20 M92 228 h14" stroke="#5A6A88" strokeWidth={2.6} /></g>) },
  /** áo kẻ ngang của bé Tôm */
  boThuocSoc: { than: () => <g><path d="M57 176 H143 M56 206 H144" stroke="#E2503A" strokeWidth={10} opacity={0.9} /></g> },
  /** ria mép, nọng cằm thầy Hoạch */
  boThuocRia: { truoc: () => <g><path d="M82 101 Q92 94 100 100 Q108 94 118 101 Q109 105 100 103 Q91 105 82 101Z" fill="#2A2026" stroke={LN} strokeWidth={1.6} strokeLinejoin="round" /><path d="M80 130 Q100 142 120 130" stroke="#B8704E" strokeWidth={3} fill="none" strokeLinecap="round" /></g> },
  /** má đỏ bừng, môi khô nứt */
  boThuocKho: { truoc: () => <g>{[70, 130].map((x) => <g key={x}><ellipse cx={x} cy={102} rx={14} ry={9} fill="#E4503E" opacity={0.42} /></g>)}<path d="M90 121 l3 6 M100 122 v7 M109 121 l-3 6" stroke="#9A3A34" strokeWidth={2.2} strokeLinecap="round" /><path d="M66 62 q-3 8 1 11 q5 -3 -1 -11Z M136 56 q-3 8 1 11 q5 -3 -1 -11Z" fill="#BFE6F6" stroke={LN} strokeWidth={1.4} /></g> },
  /** băng một mắt, dây thở */
  /** tay kia giơ cốc nước (bé Tôm ngồi) */
  boThuocCocTay: { truoc: () => <g strokeLinecap="round" strokeLinejoin="round"><path d="M138 206 Q176 236 184 200" stroke={LN} strokeWidth={27} fill="none" /><path d="M138 206 Q176 236 184 200" stroke="#F2B632" strokeWidth={21} fill="none" /><Coc x={186} y={204} s={0.24} /><circle cx={184} cy={192} r={10.5} fill="#F2CDAC" stroke={LN} strokeWidth={3} /></g> },
  boThuocRau: { truoc: () => <g strokeLinejoin="round"><path d="M82 121 Q100 129 118 121 Q115 154 101 176 Q86 156 82 121Z" fill="#F0EDE8" stroke={LN} strokeWidth={3} /><path d="M93 132 Q95 148 99 160 M107 132 Q106 146 103 158" stroke="#C4BEB8" strokeWidth={2.5} fill="none" /></g> },
  boThuocMen: { truoc: () => <g strokeLinejoin="round"><path d="M-140 262 Q20 232 100 246 Q200 230 340 262 V620 H-140Z" fill="#8EC4E0" stroke={LN} strokeWidth={4} /><path d="M-140 280 Q20 250 100 264 Q200 248 340 280" stroke="#fff" strokeWidth={10} fill="none" /><path d="M10 270 Q30 350 8 440 M170 268 Q196 340 176 440" stroke="#5E9AC0" strokeWidth={4.5} fill="none" /></g> },
  boThuocBang: { truoc: () => <g strokeLinejoin="round"><path d="M52 66 Q100 44 149 78" stroke={LN} strokeWidth={9} fill="none" /><path d="M52 66 Q100 44 149 78" stroke="#FFFFFF" strokeWidth={5.5} fill="none" /><rect x={101} y={66} width={33} height={31} rx={7} fill="#fff" stroke={LN} strokeWidth={3} transform="rotate(6 117 82)" /><path d="M108 82 h19 M117 73 v18" stroke="#D8E0E4" strokeWidth={3} /><path d="M52 98 Q78 108 94 103 M148 98 Q122 108 106 103" stroke="#5EB0D0" strokeWidth={4} fill="none" /><path d="M95 104 v-5 M105 104 v-5" stroke="#5EB0D0" strokeWidth={4} /></g> },
  boThuocTui: { tay: () => <Tui x={0} y={62} s={0.27} r={3} /> },
  boThuocTuiTo: { tay: () => <Tui x={10} y={64} s={0.29} r={3} /> },
  boThuocGoi: { tay: () => <Goi x={2} y={-10} s={0.36} r={-6} /> },
  /** bóng kẹp nách */
  boThuocBong: { truoc: () => <Bong x={34} y={186} s={0.5} /> },
  boThuocBongTay: { tay: () => <Bong x={0} y={-22} s={0.5} /> },
  boThuocVi: { tay: () => <Vi x={2} y={-14} s={0.32} r={-10} /> },
  boThuocCoc: { tay: () => <Coc x={0} y={14} s={0.2} /> },
  boThuocCocTro: { tay: () => <Coc x={0} y={16} s={0.24} tro /> },
};
