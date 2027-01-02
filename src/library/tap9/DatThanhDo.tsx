import React from "react";
import type { DoTap } from "./kieu";
import { Bat, Gay, Khoi } from "./DatThanhChung";

/* Áo mũ, đồ cầm tay tập "dat-thanh-chon". Mọi khóa có tiền tố datThanh. Cách dùng: ./kieu.ts
 * Đứng dáng hold: bàn tay ở (92, 232), gót chân y=382 → gậy, xẻng chống đất dài thêm 150 dưới tay. */
const L = "#2B2233";
const than = (c: DoTap["than"]): DoTap => ({ than: c });
const XengTay: React.FC = () => <g><path d="M-4 -96 V96 H4 V-96Z" fill="#C08A50" stroke={L} strokeWidth={3} /><path d="M-18 -106 H18 V-94 H-18Z" fill="#9A6A38" stroke={L} strokeWidth={3} /><path d="M-21 92 H21 L19 132 Q0 154 -19 132Z" fill="#8E9AA2" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-10 100 V128" stroke="#D8E2E8" strokeWidth={3} /></g>;
export const DO: Record<string, DoTap> = {
  /** GẬY TRE ông nội, chống xuống đất (đứng, dáng hold hoặc point) */
  datThanhGay: { tay: () => <Gay x={0} y={148} s={0.345} /> },
  /** gậy giơ lên chỉ (dáng point): tay ở khoảng giữa gậy, đầu gậy chúc ra trước */
  datThanhGayChi: { tay: () => <g transform="rotate(-58)"><Gay x={0} y={112} s={0.36} /></g> },
  /** BÁT HƯƠNG sành: đầy tro, ba nén đang cháy, dính đất. Dáng ngoiOm, hold */
  datThanhBat: { tay: () => <g transform="translate(9 26)"><Bat x={0} y={0} s={0.2} tro huong={3} dat dai={0.44} net={1.3} khoi={false} />{[-9, 1, 13].map((a) => <Khoi key={a} x={a * 1.4} y={-96} h={70} o={0.22} w={2.6} />)}</g> },
  /** bát hương rỗng, sạch (lúc mua, lúc chôn) */
  datThanhBatRong: { tay: () => <g transform="translate(9 26)"><Bat x={0} y={0} s={0.2} net={1.3} /></g> },
  datThanhXeng: { tay: () => <XengTay /> },
  /** nải chuối */
  datThanhChuoi: { tay: () => <g transform="translate(6 6)">{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d="M-6 -18 Q-14 18 4 44 Q14 40 8 30 Q2 12 8 -16Z" transform={`rotate(${i * -13}) translate(${i * 3} 0)`} fill={i % 2 ? "#F2C83A" : "#DDB02C"} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />)}<path d="M-16 -22 Q0 -32 18 -22 L14 -10 H-12Z" fill="#7A6A2A" stroke={L} strokeWidth={2.6} /></g> },
  /** cặp da căng, tiền thò mép */
  datThanhCap: { tay: () => <g transform="translate(8 0)"><path d="M-30 -10 l10 -12 l12 10 l12 -13 l12 12 l12 -10 l8 14Z" fill="#8CC08A" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><path d="M-14 0 Q-14 -16 0 -16 Q14 -16 14 0" stroke={L} strokeWidth={5} fill="none" /><rect x={-44} y={-6} width={88} height={60} rx={7} fill="#4A2E22" stroke={L} strokeWidth={3} /><path d="M-44 2 Q0 30 44 2" stroke="#2A1812" strokeWidth={3} fill="none" /><rect x={-7} y={16} width={14} height={12} rx={2} fill="#E3B04A" stroke={L} strokeWidth={2} /></g> },
  /** bìa hồ sơ xanh ôm trước ngực */
  datThanhHoSo: { tay: () => <g transform="translate(8 -6) rotate(-4)"><rect x={-34} y={-42} width={68} height={86} rx={3} fill="#3E8AA0" stroke={L} strokeWidth={3} /><rect x={-24} y={-26} width={48} height={24} fill="#F4F0E0" stroke={L} strokeWidth={2} /><path d="M-18 -18 h36 M-18 -10 h24" stroke="#6A7480" strokeWidth={2.4} /></g> },
  /** tờ giấy (khai, nhận nợ, bán nhà) */
  datThanhGiay: { tay: () => <g transform="translate(8 -4)"><rect x={-30} y={-44} width={60} height={80} fill="#FBF6E6" stroke={L} strokeWidth={3} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-22 ${-32 + i * 12} h${i % 2 ? 34 : 44}`} stroke="#7A8490" strokeWidth={2.4} />)}<circle cx={14} cy={24} r={8} fill="none" stroke="#C8322A" strokeWidth={2.6} /></g> },
  /** ba toong gỗ đen móc cong của cụ già: khác hẳn gậy tre */
  datThanhBaToong: { tay: () => <g><path d="M0 146 V-2 Q0 -26 -18 -24 Q-32 -20 -28 -6" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M0 142 V-2 Q0 -26 -18 -24 Q-32 -20 -28 -6" stroke="#4A2C24" strokeWidth={7} fill="none" strokeLinecap="round" /></g> },
  /** chổi tre quét lá */
  datThanhChoi: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 13) * 9})`}><path d="M0 -90 V84" stroke={L} strokeWidth={11} /><path d="M0 -90 V84" stroke="#C8A058" strokeWidth={6} /><path d="M-7 76 H7 L34 146 Q0 160 -34 146Z" fill="#9A7436" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-3 90 L-20 146 M0 90 V150 M3 90 L20 146" stroke="#5E4420" strokeWidth={2.6} /></g> },
  /** bản đồ cuộn */
  datThanhCuon: { tay: () => <g transform="rotate(24)"><rect x={-10} y={-56} width={20} height={100} rx={4} fill="#F4ECD0" stroke={L} strokeWidth={3} /><path d="M-10 -20 h20 M-10 6 h20" stroke="#C8452E" strokeWidth={4} /></g> },
  /** quần xắn quá gối, ống chân lấm bùn (chỉ dùng khi đứng, chân đất) */
  datThanhXan: than(() => <g>{[72, 104].map((x) => <g key={x}><rect x={x + 1.5} y={306} width={21} height={60} fill="#C98F64" /><path d={`M${x} 306 V364 M${x + 24} 306 V364`} stroke={L} strokeWidth={3} /><path d={`M${x + 1.5} 340 q6 -6 11 0 t10 -2 V366 H${x + 1.5}Z`} fill="#7A5A34" /><rect x={x - 4} y={292} width={32} height={17} rx={5} fill="#5E5448" stroke={L} strokeWidth={3} /></g>)}</g>),
  /** áo phông cổ bẻ của Hưng: cổ, dây chuyền vàng, túi đeo chéo */
  datThanhPhong: than(({ back }) => (back ? <path d="M70 136 Q100 128 130 136 L126 148 Q100 140 74 148Z" fill="#F4E8D8" stroke={L} strokeWidth={2.4} /> : <g><path d="M80 130 L100 154 L84 164 L68 138Z M120 130 L100 154 L116 164 L132 138Z" fill="#F4E8D8" stroke={L} strokeWidth={2.4} strokeLinejoin="round" /><path d="M82 146 Q100 186 118 146" stroke={L} strokeWidth={6} fill="none" /><path d="M82 146 Q100 186 118 146" stroke="#F0C040" strokeWidth={3.4} fill="none" /><circle cx={100} cy={170} r={5} fill="#F0C040" stroke={L} strokeWidth={2} /><path d="M138 138 L62 226" stroke={L} strokeWidth={9} /><path d="M138 138 L62 226" stroke="#2E3440" strokeWidth={5} /><rect x={52} y={212} width={44} height={34} rx={6} fill="#2E3440" stroke={L} strokeWidth={2.6} /><path d="M58 222 h32" stroke="#8A94A4" strokeWidth={2.4} /></g>)),
  /** áo công nhân của anh Tâm: dải phản quang, túi ngực, bút */
  datThanhThoMay: than(({ back }) => <g><path d="M55 196 H145 L146 210 H54Z" fill="#E8E070" stroke={L} strokeWidth={2} /><path d="M55 203 H145" stroke="#F8F8E8" strokeWidth={4} />{!back && <g><rect x={112} y={162} width={24} height={26} rx={3} fill="#34669A" stroke={L} strokeWidth={2.2} /><path d="M118 162 v-9" stroke="#F4F0E0" strokeWidth={4} /><path d="M100 152 V256" stroke="#24486E" strokeWidth={2.4} /></g>}</g>),
  /** đất vàng bết trên trán sau khi vái */
  datThanhTran: { dau: ({ back }) => (back ? null : <g><path d="M72 58 Q80 46 100 48 Q122 44 130 58 Q126 74 112 70 Q104 78 94 71 Q80 76 72 58Z" fill="#C08A3E" stroke="#7A5220" strokeWidth={2.4} />{[[84, 58], [100, 62], [116, 56], [106, 54]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.8} fill="#8A5E26" />)}</g>) },
  /** đất dính tay áo, ngực */
  datThanhLam: than(({ back }) => (back ? null : <g fill="#8A5A2C" opacity={0.75}><path d="M66 236 q14 -14 26 0 q12 12 -8 16 q-22 2 -18 -16Z M112 226 q12 -10 20 2 q6 12 -8 14 q-16 0 -12 -16Z" />{[[72, 206], [126, 208], [104, 246]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} />)}</g>)),
  /** phong bì dày thò khỏi túi ngực */
  datThanhTui: than(({ back }) => (back ? null : <g><path d="M108 160 L134 154 L138 184 H112Z" fill="#F0D8A0" stroke={L} strokeWidth={2.4} /><path d="M106 176 H142 V214 H106Z" fill="#76583A" stroke={L} strokeWidth={2.6} /><path d="M106 184 H142" stroke="#54381F" strokeWidth={2.4} /></g>)),
};
