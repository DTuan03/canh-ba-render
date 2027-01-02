import React from "react";
import type { DoTap } from "./kieu";
import { Chun, Vo } from "./RuMuoiChung";

/* Áo mũ, đồ cầm tay tập "ru-du-muoi-nguoi". Mọi khóa có tiền tố ruMuoi. Cách dùng: ./kieu.ts */
const L = "#2B2233", DO_ = "#C4261E";
export const DO: Record<string, DoTap> = {
  /** VỞ KẺ DÒNG bìa xanh cầm tay (dáng hold, sit, ngoiOm, point) */
  ruMuoiVo: { tay: () => <Vo x={6} y={-8} s={0.27} r={-5} /> },
  /** dây chun vàng ở cổ tay phải (dáng khác idle) */
  ruMuoiChun: { tay: () => <Chun x={0} y={-16} a={40} s={0.27} r={0} /> },
  /** bát cháo nghi ngút */
  ruMuoiChao: { tay: ({ f }) => <g transform="translate(8 0)"><path d="M-26 -14 H26 Q24 14 10 18 H-10 Q-24 14 -26 -14Z" fill="#F4F6F8" stroke={L} strokeWidth={3} /><ellipse cy={-14} rx={26} ry={7} fill="#F4E8C8" stroke={L} strokeWidth={2.6} /><path d="M-20 0 Q0 8 20 0" stroke="#3E7AC0" strokeWidth={3} fill="none" />{[-8, 8].map((a) => <path key={a} d={`M${a} -24 q${Math.sin(f / 9 + a) * 8} -14 0 -28`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />)}</g> },
  /** phong bì trả nợ, có chữ */
  ruMuoiPhongBi: { tay: () => <g transform="translate(8 -4) rotate(-6)"><rect x={-36} y={-22} width={72} height={46} fill="#F6EAC8" stroke={L} strokeWidth={3} /><path d="M-36 -22 L0 6 L36 -22" stroke={L} strokeWidth={2.6} fill="none" /><rect x={-26} y={-30} width={52} height={12} fill="#7CB88A" stroke={L} strokeWidth={2.2} /></g> },
  /** thùng các tông (kho hàng) */
  ruMuoiThung: { tay: () => <g transform="translate(8 -6)"><rect x={-50} y={-40} width={100} height={74} fill="#C99A5E" stroke={L} strokeWidth={3} /><path d="M-50 -18 H50 M0 -40 V-18" stroke="#8A6234" strokeWidth={5} /><path d="M20 6 h20 M20 16 h14" stroke="#6A4824" strokeWidth={3} /></g> },
  /** quạt giấy vàng kim giá Chầu */
  ruMuoiQuat: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 12) * 12})`}><path d="M0 4 L-46 -44 Q0 -86 46 -44Z" fill="#2FB878" stroke={L} strokeWidth={3} strokeLinejoin="round" />{[-30, -15, 0, 15, 30].map((a) => <path key={a} d={`M0 2 L${a * 1.3} ${-62 + Math.abs(a) * 0.4}`} stroke="#F2D060" strokeWidth={2.6} />)}<path d="M-44 -46 Q0 -84 44 -46" stroke="#F2D060" strokeWidth={6} fill="none" /></g> },
  /** hồ sơ nghỉ học */
  ruMuoiDon: { tay: () => <g transform="translate(8 -8)"><rect x={-28} y={-40} width={56} height={76} fill="#FBF8EC" stroke={L} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-20 ${-28 + i * 13} h${i % 2 ? 30 : 40}`} stroke="#7A8490" strokeWidth={2.6} />)}</g> },
  /** khăn phủ diện ĐÃ KÉO XUỐNG vắt quanh vai, hai đầu rủ trước ngực (vẽ dưới cánh tay) */
  ruMuoiKhanVai: { than: ({ back }) => (back ? <path d="M48 142 Q100 118 152 142 L156 226 Q100 246 44 226Z" fill={DO_} stroke={L} strokeWidth={3} /> : <g><path d="M46 146 Q60 122 100 126 Q140 122 154 146 L160 214 Q148 232 134 216 L122 164 Q100 184 78 164 L70 238 Q54 254 42 236Z" fill={DO_} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M56 150 Q100 176 144 150" stroke="#8E1812" strokeWidth={4} fill="none" /><path d="M43 230 Q56 246 70 232 M136 210 Q148 224 159 208" stroke="#E9B949" strokeWidth={5} fill="none" /></g>) },
  /** đầu khăn đỏ đang nắm trong tay, rủ xuống */
  ruMuoiKhanTay: { tay: ({ f }) => <g><path d={`M-16 -8 Q0 -20 18 -8 Q30 ${40} ${24 + Math.sin(f / 8) * 5} 96 Q0 108 ${-24 + Math.sin(f / 8) * 5} 92 Q-26 40 -16 -8Z`} fill={DO_} stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d={`M${-22 + Math.sin(f / 8) * 5} 84 Q0 100 ${24 + Math.sin(f / 8) * 5} 88`} stroke="#E9B949" strokeWidth={5} fill="none" /><path d="M-4 0 Q-10 40 -4 80 M10 4 Q12 40 10 82" stroke="#8E1812" strokeWidth={3} fill="none" /></g> },
  /** dây chuyền, vòng vàng của bà Điền */
  ruMuoiVong: { than: ({ back }) => (back ? null : <g fill="none"><path d="M80 134 Q100 192 120 134" stroke={L} strokeWidth={9} /><path d="M80 134 Q100 192 120 134" stroke="#F6C83A" strokeWidth={5.4} /><circle cx={100} cy={170} r={9} fill="#F6C83A" stroke={L} strokeWidth={2.4} /><path d="M58 196 q10 8 20 0 q10 8 20 0 q10 8 20 0 q10 8 22 0" stroke="#D86A9A" strokeWidth={3} /></g>) },
  /** mũ vải, băng tên công nhân */
  ruMuoiMu: { than: ({ back }) => (back ? null : <g><rect x={108} y={164} width={28} height={18} rx={2} fill="#F8F6EE" stroke={L} strokeWidth={2.2} /><path d="M112 171 h20 M112 177 h12" stroke="#C83A2E" strokeWidth={2.4} /><path d="M100 152 V258" stroke="#2E6E9A" strokeWidth={2.6} /></g>), dau: ({ back }) => <g><path d="M46 74 Q42 18 100 16 Q158 18 154 74 Q100 52 46 74Z" fill="#F4F6F8" stroke={L} strokeWidth={3} /><path d="M47 66 Q100 44 153 66" stroke="#3E8AC4" strokeWidth={7} fill="none" />{!back && <path d="M52 72 Q100 48 148 72 Q100 66 52 72Z" fill="#C8D6E0" stroke={L} strokeWidth={2.4} />}</g> },
  /** áo bảo vệ phản quang (chồng cô số bốn) */
  ruMuoiPhanQuang: { than: () => <g><path d="M55 190 H145 L146 206 H54Z" fill="#E8E04A" stroke={L} strokeWidth={2} /><path d="M55 198 H145" stroke="#F8F8E8" strokeWidth={4} /></g> },
  /** mũ điều dưỡng, bảng tên, ống nghe */
  ruMuoiDieuDuong: { than: ({ back }) => (back ? null : <g><path d="M76 134 Q72 190 98 196 M124 134 Q128 176 112 188" stroke={L} strokeWidth={7} fill="none" /><path d="M76 134 Q72 190 98 196 M124 134 Q128 176 112 188" stroke="#3E9AA8" strokeWidth={3.6} fill="none" /><circle cx={102} cy={198} r={8} fill="#C8D2DA" stroke={L} strokeWidth={2.4} /><rect x={116} y={204} width={26} height={17} fill="#fff" stroke={L} strokeWidth={2.2} /><path d="M120 212 h18" stroke="#2E7AA8" strokeWidth={3} /></g>), dau: ({ back }) => (back ? null : <g><path d="M64 44 Q100 14 136 44 L130 24 Q100 4 70 24Z" fill="#F8FAFC" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M95 20 h10 M100 15 v10" stroke="#D8322A" strokeWidth={4} /></g>) },
  /** ba lô vải (Thơm đi học) */
  ruMuoiBaLo: { than: ({ back }) => (back ? <g><rect x={58} y={144} width={84} height={98} rx={18} fill="#4AA8B8" stroke={L} strokeWidth={3.4} /><rect x={72} y={190} width={56} height={40} rx={8} fill="#7CCAD4" stroke={L} strokeWidth={2.6} /></g> : <path d="M74 134 Q66 180 72 226 M126 134 Q134 180 128 226" stroke="#2E7A8A" strokeWidth={9} fill="none" />) },
};
