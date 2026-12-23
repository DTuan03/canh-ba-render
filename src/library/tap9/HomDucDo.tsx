import React from "react";
import type { DoTap } from "./kieu";
import { Goi, Mau, VANG } from "./HomDucChung";
import { Choi } from "./TungLocChung";

/* Áo mũ, đồ cầm tay tập tam-trieu-hom-cong-duc. Khóa bắt đầu bằng "homDuc". Cách dùng: ./kieu.ts */
const L = "#2B2233";
/** Miệng NGHIÊM khi nói: miệng nói mặc định của Character trông như cười, sai cảnh buồn, giận. Vẽ trên cùng, che nét miệng cũ bằng màu da.
 * tu, den = khung bắt đầu, dứt lời trong cảnh. Người mang món này KHÔNG được bật talk (đổi "who" khác speaker, hoặc bỏ talk ở nền vẽ sẵn). */
const mieng = (tu: number, den: number, da: string, ngoeo?: number): DoTap => ({ truoc: ({ f }) => { const o = f < tu || f > den ? 0 : Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)); return o < 0.05 ? null : <g transform={ngoeo ? `rotate(${ngoeo + Math.sin(f / 19) * 2} 100 132)` : undefined}><rect x={87} y={103.5} width={26} height={9.5} rx={6} fill={da} /><path d={`M89 111 Q100 ${102 - o * 4} 111 111 Q100 ${104 + o * 15} 89 111Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" /></g>; } });
export const DO: Record<string, DoTap> = {
  homDucMieng1: mieng(5, 291, "#D59C70"), homDucMieng15: mieng(5, 188, "#D59C70"), homDucMieng41: mieng(5, 320, "#D59C70"), homDucMieng42: mieng(5, 149, "#D59C70"), homDucMieng50: mieng(5, 179, "#D59C70"),
  homDucMieng28: mieng(5, 257, "#E3B48E"), homDucMieng43: mieng(5, 87, "#E3B48E"), homDucMieng52: mieng(5, 239, "#E3B48E", 7), homDucMieng29: mieng(5, 112, "#EFC29A"), homDucMieng51: mieng(5, 298, "#F3D7BE"),
  /** bút chì thợ mộc đỏ giắt tai phải của Ninh */
  homDucButChi: { dau: ({ back }) => <g transform={back ? "translate(52 74) rotate(24)" : "translate(147 74) rotate(-24)"}><path d="M-5 -30 H5 V26 L0 38 L-5 26Z" fill="#E03A2A" stroke={L} strokeWidth={2.8} strokeLinejoin="round" /><path d="M-5 26 L0 38 L5 26Z" fill="#F2D8A8" stroke={L} strokeWidth={2} /><rect x={-5} y={-32} width={10} height={8} fill="#F4C430" stroke={L} strokeWidth={2} /></g> },
  /** ria mép muối tiêu của ông Lợi, kính gọng vàng */
  homDucRia: { dau: ({ back }) => back ? null : <g><path d="M80 101 Q90 92 100 98 Q110 92 120 101 Q110 104 100 101 Q90 104 80 101Z" fill="#8A868C" stroke={L} strokeWidth={2} /><g stroke="#C8922A" strokeWidth={3} fill="rgba(255,255,255,.16)"><rect x={71} y={76} width={26} height={19} rx={7} /><rect x={103} y={76} width={26} height={19} rx={7} /><path d="M97 83 H103 M71 82 L52 78 M129 82 L148 78" /></g></g> },
  /** hoa văn chữ thọ chìm trên áo the, cổ trong trắng */
  homDucAoThe: { than: ({ back }) => <g>{!back && <path d="M86 131 L100 152 L114 131" stroke="#F4F1EA" strokeWidth={6} fill="none" />}<g fill="none" stroke="#5E5674" strokeWidth={2.4}>{[[76, 178], [122, 178], [99, 206], [76, 236], [122, 236]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={9} /><path d={`M${x - 5} ${y} h10 M${x} ${y - 5} v10`} /></g>)}</g></g> },
  /** áo kẻ ngang lam của Sóc */
  homDucKe: { than: () => <g stroke="#2E8AA0" strokeWidth={9}><path d="M58 158 H143 M56 184 H144 M54 210 H146 M53 236 H147" /></g> },
  /** chỏm tóc dựng của Sóc */
  homDucChom: { dau: () => <path d="M88 36 Q84 8 104 -4 Q102 10 112 8 Q126 6 124 34Z" fill="#3A2620" stroke={L} strokeWidth={3} strokeLinejoin="round" /> },
  homDucCap: { than: ({ back }) => back ? <g><path d="M60 146 H140 V228 Q100 240 60 228Z" fill="#E8843A" stroke={L} strokeWidth={3} /><path d="M72 186 H128 V220 H72Z" fill="#F8B858" stroke={L} strokeWidth={2.5} /></g> : <g><path d="M72 131 Q66 170 72 204 M128 131 Q134 170 128 204" stroke={L} strokeWidth={14} fill="none" /><path d="M72 131 Q66 170 72 204 M128 131 Q134 170 128 204" stroke="#E8843A" strokeWidth={9} fill="none" /></g> },
  /** tờ giấy vay của Ninh */
  homDucGiay: { tay: ({ f }) => <g transform={`translate(4 -30) rotate(${-4 + Math.sin(f / 14) * 3})`}><Mau x={0} y={0} s={0.24} d1="Ninh vay Ông" d2="8 triệu" ky w1={336} w2={190} /></g> },
  /** mẩu giấy vuốt phẳng còn vết vò */
  homDucGiayTra: { tay: ({ f }) => <g transform={`translate(4 -28) rotate(${3 + Math.sin(f / 14) * 3})`}><Mau x={0} y={0} s={0.23} d1="Ninh trả Ông" d2="lần 1" nhau w1={336} w2={140} /></g> },
  homDucGoi: { tay: () => <g transform="translate(0 -8) rotate(-6)"><Goi x={0} y={0} s={0.3} /></g> },
  /** sổ quỹ đang mở */
  homDucSo: { tay: () => <g transform="translate(2 -24) rotate(-5)"><path d="M-46 -30 Q-22 -40 0 -30 Q22 -40 46 -30 V28 Q22 18 0 28 Q-22 18 -46 28Z" fill="#FBF6E4" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M0 -30 V28 M-38 -18 h28 M-38 -6 h28 M-38 6 h20 M10 -18 h28 M10 -6 h28 M10 6 h20" stroke="#3A6E8A" strokeWidth={2.4} /></g> },
  /** tờ giấy cam kết ông Lợi dúi cho Ninh */
  homDucCamKet: { tay: () => <g transform="translate(6 -30) rotate(6)"><rect x={-36} y={-46} width={72} height={92} fill="#FFFDF4" stroke={L} strokeWidth={3} /><path d="M-26 -34 H26" stroke="#B8281E" strokeWidth={6} /><path d="M-26 -18 H26 M-26 -6 H26 M-26 6 H16 M-26 18 H22" stroke="#6A7488" strokeWidth={2.6} /><path d="M2 36 h26" stroke="#1E3FA8" strokeWidth={3} /></g> },
  homDucChoi: { tay: ({ f }) => <g transform={`translate(2 6) rotate(${8 + Math.sin(f / 13) * 5})`}><Choi s={0.38} /></g> },
  homDucChoiCon: { tay: ({ f }) => <g transform={`translate(0 0) rotate(${-10 + Math.sin(f / 11) * 7})`}><Choi s={0.3} /></g> },
  /** con ngựa gỗ bố đẽo */
  homDucNgua: { tay: () => <g transform="translate(0 -16) scale(.62)"><NguaGo /></g> },
  /** ống hương cũ bà Dần ôm trước ngực, giấy nhàu thò ra */
  homDucOng: { truoc: () => <g transform="translate(100 206)"><path d="M-20 -52 L-28 -76 L-12 -68 L-4 -84 L8 -66 L24 -78 L20 -52Z" fill="#FBF4DC" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><rect x={-25} y={-54} width={50} height={92} rx={7} fill="#A8342A" stroke={L} strokeWidth={3} /><path d="M-25 -38 H25 M-25 22 H25" stroke={VANG} strokeWidth={6} /><path d="M-10 -8 q10 -14 20 0 q-10 14 -20 0Z" fill={VANG} stroke={L} strokeWidth={2} /><ellipse cx={-26} cy={6} rx={11} ry={9} fill="#C6946C" stroke={L} strokeWidth={2.6} /><ellipse cx={26} cy={-6} rx={11} ry={9} fill="#C6946C" stroke={L} strokeWidth={2.6} /></g> },
  /** chốt gỗ vừa rút */
  homDucChot: { tay: () => <g transform="translate(0 -14) rotate(20)"><path d="M-6 -30 H6 L8 30 H-8Z" fill="#C4862A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><rect x={-12} y={-42} width={24} height={14} rx={5} fill="#F6CC6E" stroke={L} strokeWidth={3} /></g> },
};
/** NGỰA GỖ mít nhỏ, có bánh xe. Gốc = giữa bụng, rộng ~170 */
export const NguaGo: React.FC = () => <g strokeLinejoin="round" stroke={L}><path d="M-62 -10 Q-86 -4 -80 30" strokeWidth={11} fill="none" /><path d="M-62 -10 Q-86 -4 -80 30" stroke="#94601C" strokeWidth={5} fill="none" /><path d="M-64 -18 Q-20 -30 26 -20 L42 -72 Q58 -92 74 -72 L98 -54 L88 -36 L66 -42 L56 8 L58 50 H40 L36 18 H-36 L-40 50 H-60Z" fill="#E2A83E" strokeWidth={6} /><path d="M44 -74 Q24 -50 24 -18" stroke="#94601C" strokeWidth={10} fill="none" /><circle cx={70} cy={-60} r={4} fill={L} strokeWidth={1} /><path d="M-76 54 H74" strokeWidth={12} strokeLinecap="round" />{[-50, 48].map((x) => <circle key={x} cx={x} cy={64} r={15} fill="#C8503A" strokeWidth={5} />)}</g>;
