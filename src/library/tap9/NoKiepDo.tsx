import React from "react";
import type { DoTap } from "./kieu";

/* Áo mũ, đồ cầm tay tập "no-kiep-truoc". Mọi khóa có tiền tố noKiep. Cách dùng: ./kieu.ts */
const L = "#2B2233", DO_ = "#C8281E";
/** tờ kẻ 12 ô thu nhỏ; gốc = tay cầm ở mép dưới */
const To: React.FC<{ n?: number }> = ({ n = 7 }) => <g transform="translate(6 -34) rotate(4)"><rect x={-36} y={-50} width={72} height={98} fill="#FFF8E2" stroke={L} strokeWidth={3} /><path d="M-24 -40 H24" stroke={DO_} strokeWidth={6} />{Array.from({ length: 12 }).map((_, i) => { const a = -29 + (i % 3) * 20, b = -30 + Math.floor(i / 3) * 18; return <g key={i}><rect x={a} y={b} width={18} height={16} fill="#fff" stroke={L} strokeWidth={1.6} />{i < n && <circle cx={a + 9} cy={b + 8} r={5.6} fill="#F6B8A8" stroke={DO_} strokeWidth={2.4} />}</g>; })}</g>;
const Hoa: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => <g transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a / 57.3) * 7} cy={Math.sin(a / 57.3) * 7} r={6} fill={c} stroke={L} strokeWidth={1.8} />)}<circle r={4.5} fill="#E8703A" /></g>;
export const DO: Record<string, DoTap> = {
  /** tóc uốn của Sim (dùng với hair: "long") */
  noKiepUon: { dau: ({ back }) => <g fill="#4A2A22" stroke={L} strokeWidth={2.6}>{back ? [[56, 60], [48, 88], [50, 118], [58, 146], [80, 160], [102, 164], [124, 160], [142, 146], [150, 118], [152, 88], [144, 60], [100, 120], [76, 124], [124, 124]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={18} />) : <>{[[50, 70], [44, 94], [46, 120], [52, 144], [150, 70], [156, 94], [154, 120], [148, 144]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={14} />)}<path d="M50 78 Q46 26 100 28 Q154 26 150 78 Q144 60 128 60 Q116 68 104 54 Q86 72 72 60 Q56 62 50 78Z" />{[[66, 42], [88, 32], [112, 32], [134, 42]].map(([x, y]) => <path key={x} d={`M${x - 9} ${y + 6} q9 -14 18 0`} fill="none" stroke="#8A5A44" strokeWidth={3} />)}</>}</g> },
  /** chuỗi ngọc và khuyên ngọc của Sim */
  noKiepNgoc: { than: ({ back }) => (back ? null : <g>{Array.from({ length: 11 }).map((_, i) => { const a = Math.PI * (0.06 + (i / 10) * 0.88); return <circle key={i} cx={100 + Math.cos(a) * 32} cy={134 + Math.sin(a) * 28} r={5.4} fill="#4EC08E" stroke={L} strokeWidth={1.8} />; })}</g>), dau: ({ back }) => (back ? null : <g>{[60, 140].map((x) => <circle key={x} cx={x} cy={122} r={6} fill="#4EC08E" stroke={L} strokeWidth={2} />)}</g>) },
  /** khăn vành vàng nhạt, trâm hoa (giá Cô Tư) */
  noKiepTram: { dau: ({ back }) => <g strokeLinejoin="round"><path d="M44 72 Q34 14 100 12 Q166 14 156 72 Q142 46 100 46 Q58 46 44 72Z" fill="#FBEFB4" stroke={L} strokeWidth={3} /><path d="M50 56 Q52 26 100 24 Q148 26 150 56 M56 46 Q64 34 100 33 Q136 34 144 46" stroke="#D8A83A" strokeWidth={2.6} fill="none" />{!back && <g><path d="M136 30 L176 2" stroke={L} strokeWidth={7} /><path d="M136 30 L176 2" stroke="#F2C23A" strokeWidth={4} /><Hoa x={140} y={28} c="#FFF2F0" /><Hoa x={156} y={16} c="#FFD23A" /><Hoa x={122} y={20} c="#FFD23A" /><path d="M166 14 v26 M174 8 v24" stroke="#D8A83A" strokeWidth={2.4} strokeDasharray="4 3" /></g>}</g> },
  /** áo vàng trễ vai, khăn đã tháo */
  noKiepTre: { than: ({ back }) => (back ? null : <g><path d="M80 130 Q100 150 146 134 L150 176 Q120 168 100 176 Q84 160 80 130Z" fill="#FFFDF2" stroke={L} strokeWidth={2.6} /><path d="M142 158 Q172 176 166 214 L146 206Z" fill="#F6E28C" stroke={L} strokeWidth={2.6} /></g>) },
  /** trâm hoa cầm tay */
  noKiepTramTay: { tay: () => <g transform="rotate(-20)"><path d="M0 26 V-52" stroke={L} strokeWidth={8} strokeLinecap="round" /><path d="M0 26 V-52" stroke="#F2C23A" strokeWidth={4.4} strokeLinecap="round" /><Hoa x={-9} y={-52} c="#FFF2F0" /><Hoa x={9} y={-58} c="#FFD23A" /><Hoa x={0} y={-70} c="#FFD23A" /></g> },
  /** bó mồi lửa (dance: prop và propL) */
  noKiepMoi: { tay: ({ f }) => { const l = Math.sin(f / 4) * 5, m = Math.cos(f / 5) * 4; return <g><circle cy={-66} r={52} fill="#FFC040" opacity={0.28} /><path d="M-7 20 L-9 -40 H9 L7 20Z" fill="#E8C878" stroke={L} strokeWidth={2.8} /><path d="M-8 -8 H8 M-8 6 H8" stroke={DO_} strokeWidth={5} /><path d={`M0 ${-112 + m} Q${26 + l} -70 13 -42 H-13 Q${-26 + l} -72 0 ${-112 + m}Z`} fill="#FF8A2A" stroke={L} strokeWidth={2.6} /><path d={`M0 -86 Q${13 + l * 0.5} -60 6 -44 H-6 Q${-12 + l * 0.5} -60 0 -86Z`} fill="#FFE27A" /></g>; } },
  /** tờ kẻ 12 ô (đã đóng 10 dấu · 7 dấu · chưa đóng) */
  noKiepTo: { tay: () => <To /> },
  noKiepTo0: { tay: () => <To n={0} /> },
  /** bà Mến cầm cả hai tờ: biên nhận và tờ kẻ ô */
  noKiepHaiTo: { tay: () => <g><g transform="translate(-34 -34) rotate(-12)"><rect x={-46} y={-48} width={88} height={88} fill="#FFFDF2" stroke={L} strokeWidth={3} /><path d="M-34 -32 H22 M-34 -16 H10 M-34 -2 H16" stroke="#22336E" strokeWidth={4} /><circle cx={-20} cy={20} r={13} fill="#F6B8A8" stroke={DO_} strokeWidth={4} /></g><g transform="translate(22 0)"><To n={10} /></g></g> },
  noKiepTo10: { tay: () => <To n={10} /> },
  /** giấy biên nhận của Sim */
  noKiepBien: { tay: () => <g transform="translate(6 -30) rotate(-4)"><rect x={-50} y={-48} width={100} height={92} fill="#FFFDF2" stroke={L} strokeWidth={3} /><path d="M-34 -32 H34" stroke={L} strokeWidth={6} /><path d="M-38 -14 H20 M-38 0 H34 M-38 14 H8" stroke="#22336E" strokeWidth={4} /><circle cx={24} cy={22} r={15} fill="#F6B8A8" stroke={DO_} strokeWidth={4} /></g> },
  /** chùm chìa khóa xe */
  noKiepChia: { tay: () => <g transform="translate(2 2)"><circle cy={10} r={12} fill="none" stroke={L} strokeWidth={7} /><circle cy={10} r={12} fill="none" stroke="#E3B04A" strokeWidth={3.4} /><rect x={-12} y={20} width={24} height={36} rx={8} fill="#2A2E38" stroke={L} strokeWidth={2.6} /><circle cy={32} r={4} fill="#E8483A" /><path d="M0 56 V78 M0 68 h7" stroke="#C8D0D8" strokeWidth={6} /></g> },
  /** quyển sổ bìa vàng ôm trước người */
  noKiepSo: { truoc: () => <g transform="translate(100 214)"><rect x={-44} y={-40} width={88} height={78} rx={3} fill="#EDB92E" stroke={L} strokeWidth={3} /><rect x={-44} y={-40} width={13} height={78} fill="#B87E14" stroke={L} strokeWidth={2.4} /><rect x={-20} y={-22} width={52} height={34} fill="#FFF6D8" stroke={L} strokeWidth={2} /><path d="M-12 -10 H24 M-8 2 H20" stroke={DO_} strokeWidth={5} /></g> },
  /** nón lá đeo sau lưng, che bớt mặt khi cúi: lớp trước */
  noKiepNonCup: { truoc: () => <g transform="rotate(7 100 60)"><path d="M100 -4 L182 70 Q100 92 18 70Z" fill="#E8D09A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M62 34 Q100 44 138 34 M42 54 Q100 68 158 54" stroke="#C4A766" strokeWidth={2.4} fill="none" /></g> },
  /** cọc tiền trả lại */
  noKiepTien: { tay: () => <g transform="translate(4 -10)">{[-10, 0, 10].map((r, i) => <g key={r} transform={`rotate(${r}) translate(0 ${-i * 5})`}><rect x={-38} y={-20} width={76} height={36} rx={2} fill={["#7FC0D8", "#8CC08A", "#7FC0D8"][i]} stroke={L} strokeWidth={2.6} /><circle cy={-2} r={8} fill="#fff" opacity={0.7} /></g>)}</g> },
  /** quạt nan phẩy bếp */
  noKiepQuatNan: { tay: ({ f }) => <g transform={`rotate(${70 + Math.sin(f / 3) * 16})`}><path d="M0 14 V-14" stroke={L} strokeWidth={9} /><path d="M-38 -14 H38 L44 -74 Q0 -92 -44 -74Z" fill="#D8B46A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-20 -14 L-24 -80 M0 -14 V-84 M20 -14 L24 -80 M-40 -44 H40" stroke="#A8803A" strokeWidth={2.6} /></g> },
};
