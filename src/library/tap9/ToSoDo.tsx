import React from "react";
import type { DoTap } from "./kieu";
import { AoLen } from "./ToSoChung";

/* Áo mũ, đồ cầm tay tập "to-so-chua-doc". Mọi khóa có tiền tố toSo. Cách dùng: ./kieu.ts */
const L = "#2B2233";
const Giay: React.FC<{ c: string; v: string; w: number; h: number; chu: string }> = ({ c, v, w, h, chu }) => <g><rect x={-w / 2} y={-h * 0.62} width={w} height={h} fill={c} stroke={L} strokeWidth={3} /><rect x={-w / 2 + 5} y={-h * 0.62 + 5} width={w - 10} height={h - 10} fill="none" stroke={v} strokeWidth={2} />{Array.from({ length: Math.floor((h - 22) / 12) }).map((_, i) => <path key={i} d={`M${-w / 2 + 12} ${-h * 0.62 + 18 + i * 12} q6 -4 12 0 t12 0 t12 0 ${w > 70 ? "t12 0 t12 0" : ""}`} stroke={chu} strokeWidth={2.4} fill="none" />)}</g>;
const den = (c: DoTap["than"]): DoTap => ({ than: c });
export const DO: Record<string, DoTap> = {
  /** áo cánh bạc màu của bà Cần: vai áo phai, miếng vá, khuy */
  toSoBac: den(({ back }) => (back ? <path d="M58 146 Q100 158 142 146 L140 176 Q100 188 60 176Z" fill="#E2DACE" opacity={0.75} /> : (
    <g><path d="M56 144 Q70 138 84 140 L78 182 Q64 184 55 176Z M144 144 Q130 138 116 140 L122 182 Q136 184 145 176Z" fill="#E6DED2" opacity={0.8} /><path d="M100 152 V258" stroke="#8A7E72" strokeWidth={2.4} />{[172, 196, 220, 244].map((y) => <circle key={y} cx={100} cy={y} r={3.2} fill="#8A7E72" stroke={L} strokeWidth={1.2} />)}<path d="M112 214 h24 v24 h-24Z" fill="#A89A88" stroke={L} strokeWidth={2} /><path d="M115 217 h18 v18 h-18Z" fill="none" stroke="#F0E8DC" strokeWidth={1.6} strokeDasharray="4 3" /></g>
  ))),
  /** áo len xanh đan dở ôm trước ngực (dáng hug, sit, hold). KHÔNG dùng với flip */
  toSoLen: { truoc: () => <AoLen x={100} y={206} s={0.33} cuon={false} /> },
  /** như trên, dùng khi nhân vật flip: tay áo dở vẫn đúng bên trái người mặc */
  toSoLenLat: { truoc: () => <g transform="translate(200 0) scale(-1 1)"><AoLen x={100} y={206} s={0.33} cuon={false} /></g> },
  /** nón lá kéo sụp che kín mặt (bà cụ đứng nép cửa, chưa cho thấy mặt) */
  toSoNonChe: { truoc: () => <g><path d="M14 128 Q100 162 186 128 L106 -18 Q100 -26 94 -18Z" fill="#EBD59A" stroke={L} strokeWidth={3.4} strokeLinejoin="round" /><path d="M36 110 Q100 138 164 110 M52 86 Q100 108 148 86 M70 60 Q100 74 130 60" stroke="#B8985A" strokeWidth={2.6} fill="none" /><path d="M100 -16 L56 140 M100 -16 V148 M100 -16 L144 140" stroke="#C8A868" strokeWidth={2} /><path d="M18 128 Q100 160 182 128" stroke="#FFF3CC" strokeWidth={3} fill="none" /></g> },
  /** cà vạt, thẻ đeo của anh Toản */
  toSoCaVat: den(({ back }) => (back ? null : <g><path d="M94 142 H106 L110 156 L104 208 L100 216 L96 208 L90 156Z" fill="#B8323A" stroke={L} strokeWidth={2.4} /><path d="M70 178 h20 v26 h-20Z" fill="#FFFFFF" stroke={L} strokeWidth={2} /><path d="M70 184 h20" stroke="#3E8AC8" strokeWidth={6} /><path d="M74 194 h12 M74 199 h9" stroke="#8A949C" strokeWidth={2} /></g>)),
  /** cặp da */
  toSoCap: { tay: () => <g transform="translate(0 6)"><path d="M-12 0 Q-12 -14 0 -14 Q12 -14 12 0" stroke={L} strokeWidth={6} fill="none" /><rect x={-40} y={0} width={80} height={56} rx={6} fill="#7A4A2A" stroke={L} strokeWidth={3} /><path d="M-40 6 Q0 34 40 6" stroke="#54301A" strokeWidth={3} fill="none" /><rect x={-7} y={20} width={14} height={12} rx={2} fill="#E3B04A" stroke={L} strokeWidth={2} /></g> },
  /** một lá sớ giấy vàng */
  toSoLa: { tay: () => <g transform="translate(-14 0)"><Giay c="#F2D680" v="#C0321E" w={74} h={94} chu="#4A5A8E" /></g> },
  /** tờ sớ đỏ dài, buông xuống quá gối */
  toSoDai: { tay: () => <g transform="translate(-14 34)"><Giay c="#CF3226" v="#F6D060" w={96} h={186} chu="#FFE8B0" /></g> },
  /** tờ sớ đỏ đã gập lại */
  toSoGap: { tay: () => <g transform="translate(-14 0)"><rect x={-30} y={-34} width={60} height={46} fill="#CF3226" stroke={L} strokeWidth={3} /><path d="M-30 -22 H30 M-30 -10 H30 M-30 2 H30" stroke="#8A1A12" strokeWidth={2.4} /></g> },
  /** chồng sớ ôm hai tay */
  toSoChong: { tay: () => <g transform="translate(-14 4)">{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><rect x={-46 + (i % 3) * 3} y={-i * 9 - 4} width={90} height={10} fill={["#F2D680", "#EBC86A", "#F6E09A"][i % 3]} stroke={L} strokeWidth={2.2} /><path d={`M${-44 + (i % 3) * 3} ${-i * 9 + 1} h86`} stroke="#C0321E" strokeWidth={1.8} /></g>)}</g> },
  /** quạt giấy hồng giá Chầu Chín */
  toSoQuat: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 9) * 10})`}><path d="M0 4 L-58 -44 Q0 -98 58 -44Z" fill="#FFC2D2" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-50 -46 Q0 -90 50 -46" stroke="#D8486E" strokeWidth={6} fill="none" />{[-34, -17, 0, 17, 34].map((a) => <path key={a} d={`M0 2 L${a * 1.2} ${-64 + Math.abs(a) * 0.5}`} stroke="#8A3A50" strokeWidth={2.2} />)}{[-22, 22].map((a) => <circle key={a} cx={a} cy={-48} r={6} fill="#fff" stroke="#D8486E" strokeWidth={2.4} />)}<path d="M0 4 V22" stroke={L} strokeWidth={6} /><path d="M0 22 v16 M-5 22 v13 M5 22 v13" stroke="#E3B04A" strokeWidth={2.6} /></g> },
  /** phích cắm loa đã rút, dây rủ */
  toSoPhich: { tay: () => <g transform="translate(0 -8)"><path d="M0 12 Q10 60 -20 96 Q-40 130 -10 170" stroke={L} strokeWidth={9} fill="none" /><path d="M0 12 Q10 60 -20 96 Q-40 130 -10 170" stroke="#3A3E48" strokeWidth={5} fill="none" /><rect x={-14} y={-18} width={28} height={30} rx={6} fill="#22252E" stroke={L} strokeWidth={3} /><path d="M-7 -18 v-18 M7 -18 v-18" stroke="#E8C048" strokeWidth={6} /></g> },
  /** cái bút */
  toSoBut: { tay: () => <g transform="rotate(24) translate(0 -8)"><rect x={-4} y={-40} width={8} height={48} rx={3} fill="#2A5EA8" stroke={L} strokeWidth={2.4} /><path d="M-4 8 L0 18 L4 8Z" fill="#E8D8B0" stroke={L} strokeWidth={2} /></g> },
  /** túi vải và lá sớ: đi hỏi thăm từng nhà */
  toSoTui: { than: ({ back }) => (back ? <path d="M66 140 L140 236" stroke="#8A6A3E" strokeWidth={8} /> : <path d="M134 140 L62 232" stroke="#8A6A3E" strokeWidth={8} />), truoc: () => <g><path d="M34 214 H80 L86 266 H28Z" fill="#B8925A" stroke={L} strokeWidth={3} /><path d="M40 214 v-10 h12 v10 M56 214 v-14 h12 v14" fill="#F2D680" stroke={L} strokeWidth={2.4} /></g> },
  /** giấy kỷ luật */
  toSoGiay: { tay: () => <g transform="translate(-14 0)"><Giay c="#FFFFFF" v="#C8D0D8" w={76} h={98} chu="#7A8490" /><circle cx={18} cy={22} r={11} fill="none" stroke="#D8322A" strokeWidth={3.4} /></g> },
  /** nước mắt lăn khi mặt vẫn bình thản */
  toSoLe: { dau: ({ f, back }) => (back ? null : <g fill="#8FCCF4" stroke={L} strokeWidth={1.6}>{[79, 121].map((x, k) => { const u = ((f + k * 40) % 96) / 96; return <path key={x} d={`M${x} ${94 + u * 34} q-5 9 0 12 q5 -3 0 -12Z`} opacity={1 - u * 0.7} />; })}</g>) },
};
