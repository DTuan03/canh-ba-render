import React from "react";
import type { DoTap } from "./kieu";
import { Choi, Heo, To } from "./TungLocChung";

/* Áo mũ, đồ cầm tay tập dem-tung-loc. Khóa bắt đầu bằng "tungLoc". Cách dùng: ./kieu.ts */
const L = "#2B2233";
export const DO: Record<string, DoTap> = {
  /** áo lao công: hai sọc phản quang ngang, hai sọc vai */
  tungLocPhanQuang: { than: ({ back }) => <g><path d="M72 131 L76 262 M128 131 L124 262" stroke={L} strokeWidth={15} /><path d="M72 131 L76 262 M128 131 L124 262" stroke="#E8F45A" strokeWidth={10} /><path d="M55 196 H145 M53 232 H147" stroke={L} strokeWidth={17} /><path d="M55 196 H145 M53 232 H147" stroke="#E8F45A" strokeWidth={12} /><path d="M56 196 H144 M54 232 H146" stroke="#FFFFF0" strokeWidth={4} />{!back && <path d="M100 150 V262" stroke={L} strokeWidth={2.6} />}</g> },
  /** mũ len xanh bạc hà, quả bông trắng */
  tungLocMuLen: { dau: ({ back }) => <g><circle cx={100} cy={18} r={14} fill="#FFFDF4" stroke={L} strokeWidth={3} /><path d={back ? "M46 88 Q42 24 100 24 Q158 24 154 88 Q100 104 46 88Z" : "M48 68 Q46 24 100 24 Q154 24 152 68 Q100 50 48 68Z"} fill="#6FD0B4" stroke={L} strokeWidth={3} /><path d={back ? "M45 84 Q100 100 155 84" : "M46 70 Q100 50 154 70"} stroke={L} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={back ? "M45 84 Q100 100 155 84" : "M46 70 Q100 50 154 70"} stroke="#F6F2D8" strokeWidth={11} fill="none" strokeLinecap="round" />{[70, 90, 110, 130].map((x) => <path key={x} d={`M${x} 48 L${100 + (x - 100) * 0.5} 30`} stroke="#3E9A80" strokeWidth={3} />)}</g> },
  /** tóc vuốt ngược bóng mượt của cậu Hoan */
  tungLocTocVuot: { dau: ({ back }) => back ? null : <g><path d="M50 82 Q46 40 66 24 Q104 2 138 20 Q158 36 150 82 Q146 60 134 50 Q100 58 66 48 Q54 60 50 82Z" fill="#1D1820" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M70 42 Q92 18 128 24 M82 46 Q104 28 138 36" stroke="#6A5E78" strokeWidth={3.5} fill="none" strokeLinecap="round" /></g> },
  tungLocDayBac: { than: ({ back }) => back ? null : <g><path d="M80 131 Q100 172 120 131" stroke={L} strokeWidth={7} fill="none" /><path d="M80 131 Q100 172 120 131" stroke="#E4EAF0" strokeWidth={4} fill="none" strokeDasharray="5 2" /><circle cx={100} cy={156} r={6} fill="#E4EAF0" stroke={L} strokeWidth={2} /></g> },
  tungLocDayVang: { than: ({ back }) => back ? null : <g><path d="M76 131 Q100 188 124 131" stroke={L} strokeWidth={11} fill="none" /><path d="M76 131 Q100 188 124 131" stroke="#F4C430" strokeWidth={7} fill="none" strokeDasharray="8 3" /></g> },
  /** mũ lưỡi trai đội ngược của Lực */
  tungLocMuNguoc: { dau: ({ back }) => <g><path d="M48 70 Q46 22 100 20 Q154 22 152 70 Q100 52 48 70Z" fill="#D8453A" stroke={L} strokeWidth={3} />{!back && <path d="M80 52 Q100 34 120 52" fill="#D7A27A" stroke={L} strokeWidth={3} />}<circle cx={100} cy={20} r={5} fill="#fff" stroke={L} strokeWidth={2} /><path d="M50 64 Q100 46 150 64" stroke="#fff" strokeWidth={4} fill="none" /></g> },
  tungLocKinhDen: { dau: ({ back }) => back ? null : <g><path d="M64 78 H96 L93 96 Q80 102 68 95Z M104 78 H136 L132 95 Q120 102 107 96Z" fill="#17151F" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M94 81 H106 M64 80 L51 76 M136 80 L149 76" stroke={L} strokeWidth={5} /><path d="M72 83 l10 0 M112 83 l10 0" stroke="#8A90A8" strokeWidth={3} /></g> },
  /** khăn xanh giá Cậu Đôi: khăn vấn chít đầu rìu, đầu khăn dựng lệch, ngọc vàng */
  tungLocKhanXanh: { dau: ({ back }) => <g>{!back && <path d="M112 40 Q118 -8 150 -14 Q152 14 134 44Z M104 38 Q92 2 70 -4 Q74 24 92 44Z" fill="#7FD65A" stroke={L} strokeWidth={3} strokeLinejoin="round" />}<path d="M47 78 Q44 22 100 20 Q156 22 153 78 Q100 54 47 78Z" fill="#58B83E" stroke={L} strokeWidth={3} /><path d="M50 66 Q100 40 150 66 M56 50 Q100 26 144 50" stroke="#FFF0A0" strokeWidth={4} fill="none" />{!back && <g><circle cx={103} cy={42} r={11} fill="#F4C430" stroke={L} strokeWidth={3} /><circle cx={103} cy={42} r={5} fill="#D8322A" /></g>}<path d="M150 72 Q170 104 160 146" stroke={L} strokeWidth={12} fill="none" /><path d="M150 72 Q170 104 160 146" stroke="#7FD65A" strokeWidth={7} fill="none" /></g> },
  /** cặp sách đeo vai, khăn quàng */
  tungLocCapSach: { than: ({ back }) => <g>{back ? <g><path d="M62 146 H138 V226 Q100 238 62 226Z" fill="#F2A030" stroke={L} strokeWidth={3} /><path d="M72 184 H128 V218 H72Z" fill="#FFC860" stroke={L} strokeWidth={2.5} /></g> : <g><path d="M72 131 Q66 170 72 204 M128 131 Q134 170 128 204" stroke={L} strokeWidth={14} fill="none" /><path d="M72 131 Q66 170 72 204 M128 131 Q134 170 128 204" stroke="#F2A030" strokeWidth={9} fill="none" /><path d="M82 130 L100 156 L118 130 L112 172 L100 160 L88 172Z" fill="#D8322A" stroke={L} strokeWidth={2.5} strokeLinejoin="round" /></g>}</g> },
  /** hai túi áo lộn trái, lòi ra ngoài (ông cụ) */
  tungLocTuiLon: { than: ({ back }) => back ? null : <g fill="#F4EEDC" stroke={L} strokeWidth={2.8} strokeLinejoin="round"><path d="M60 206 L84 208 L80 246 Q68 254 60 242Z M140 206 L116 208 L120 246 Q132 254 140 242Z" /><path d="M66 216 V238 M74 218 V240 M134 216 V238 M126 218 V240" strokeWidth={1.8} opacity={0.5} /></g> },
  /** tờ năm mươi nghìn có chữ của bà Vượt */
  tungLocToViet: { tay: ({ f }) => <g transform={`translate(0 -22) rotate(${Math.sin(f / 5) * 4})`}><To x={0} y={0} s={0.155} viet /></g> },
  tungLocTo: { tay: () => <g transform="translate(6 -14) rotate(-8)"><To x={0} y={0} s={0.13} k={1} /></g> },
  tungLocHeo: { tay: ({ f }) => <g transform={`rotate(${-34 + Math.sin(f / 10) * 5})`}><Heo L={66} w={8.5} /></g> },
  tungLocHeo2: { tay: ({ f }) => <g transform={`rotate(${34 - Math.sin(f / 10) * 5})`}><Heo L={66} w={8.5} /></g> },
  tungLocChoi: { tay: ({ f }) => <g transform={`translate(2 6) rotate(${8 + Math.sin(f / 13) * 4})`}><Choi s={0.38} /></g> },
  /** loa tay */
  tungLocLoa: { tay: () => <g transform="translate(6 -8) rotate(-12)"><path d="M-10 6 V26" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M-24 -10 L30 -34 V28 L-24 8Z" fill="#F6F2EA" stroke={L} strokeWidth={3} strokeLinejoin="round" /><ellipse cx={30} cy={-3} rx={9} ry={32} fill="#D8453A" stroke={L} strokeWidth={3} /><rect x={-34} y={-11} width={12} height={20} rx={4} fill="#D8453A" stroke={L} strokeWidth={3} /></g> },
  /** khay sơn đầy tiền lộc */
  tungLocKhay: { truoc: () => <g transform="translate(100 226)"><path d="M-52 -4 Q-40 -40 0 -44 Q42 -40 52 -4Z" fill="#F2A0B4" stroke={L} strokeWidth={3} />{[[-26, -18, -16], [4, -30, 10], [28, -16, 22], [-4, -12, -4]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-17} y={-9} width={34} height={18} fill="#FFDCE2" stroke="#B8456A" strokeWidth={2} /><circle r={5} fill="none" stroke="#B8456A" strokeWidth={2} /></g>)}<path d="M-66 -6 H66 L54 16 H-54Z" fill="#C8322A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-56 4 H56" stroke="#F4C430" strokeWidth={3.5} /></g> },
  /** máy quay nhỏ đeo trước ngực / ôm đi */
  tungLocMay: { truoc: () => <g transform="translate(100 196)"><path d="M-26 -62 L-20 -14 M26 -62 L20 -14" stroke={L} strokeWidth={6} /><rect x={-32} y={-18} width={64} height={42} rx={7} fill="#2A2D3C" stroke={L} strokeWidth={3} /><circle r={15} cy={3} fill="#6A7490" stroke={L} strokeWidth={3} /><circle r={7} cy={3} fill="#A8D8F0" /><circle cx={24} cy={-10} r={4} fill="#FF3A2E" /></g> },
};
