import React from "react";
import type { DoTap } from "./kieu";
import { Bua, ButLong, DIEU, KIM, MUC, Net, PhongBi, SoDong } from "./BaoDoChung";

/* Áo mũ, đồ cầm tay, BÀN trước mặt của tập "le-bao-do". Mọi khóa có tiền tố baoDo. Cách dùng: ./kieu.ts
 * Bàn (baoDoAn…, baoDoBan…) là lớp "truoc": người đứng dáng hold mà trông như ngồi sau bàn; đừng flip (chữ sẽ ngược). */
const L = "#2B2233";
const chuHoa = (x: number, y: number, s: number, t: string, c: string, n = false, a: "middle" | "start" = "middle") => <text x={x} y={y} fontFamily="Be Vietnam Pro, sans-serif" fontWeight={900} fontSize={s} fill={c} textAnchor={a} fontStyle={n ? "italic" : undefined}>{t}</text>;
/** ÁN THƯ sơn son: mặt án y 236–262, thân tới 392; giấy điều rủ xuống trước mặt án */
const An: React.FC<{ chu?: "NAM" | "do"; do_?: number }> = ({ chu, do_ = 99 }) => (
  <g strokeLinejoin="round"><path d="M-54 236 H254 L276 262 H-76Z" fill="#B8301F" stroke={L} strokeWidth={4} /><path d="M-76 262 H276 V282 H-76Z" fill="#8E1C14" stroke={L} strokeWidth={4} /><path d="M-60 282 H260 V330 Q100 300 -60 330Z" fill="#A8261A" stroke={L} strokeWidth={4} /><path d="M-66 282 H-40 L-46 398 H-72Z M240 282 H266 L272 398 H246Z" fill="#8E1C14" stroke={L} strokeWidth={4} /><path d="M-52 292 q15 14 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" stroke={KIM} strokeWidth={3} fill="none" />
    {/* nghiên mực, giá bút */}
    <path d="M206 250 H246 L240 236 H212Z" fill="#3A3440" stroke={L} strokeWidth={3} /><ellipse cx={226} cy={238} rx={13} ry={4} fill="#0E0A12" /><path d="M-40 250 V206 M-10 250 V206 M-46 208 H-4" stroke="#6E3A1E" strokeWidth={5} fill="none" /><path d="M-32 210 V238 M-20 210 V234" stroke="#C88A5A" strokeWidth={4} />
    <path d="M46 238 H154 L160 262 V372 H40 V262Z" fill={DIEU} stroke={L} strokeWidth={3.4} /><path d="M46 268 H154 V364 H46Z" fill="none" stroke={KIM} strokeWidth={2.4} />
    {chu === "NAM" && <Net chu="NAM" x={54} y={288} s={0.176} u={do_} b={30} />}{chu === "do" && <Net chu="ĐỖ" x={64} y={302} s={0.215} b={26} />}</g>
);
/** BÀN GHI SỔ gỗ: sổ mở trên mặt bàn */
const Ban: React.FC<{ kieu: "ghi" | "tinh" | "dong" | "cu" }> = ({ kieu }) => (
  <g strokeLinejoin="round"><path d="M-60 238 H260 L284 268 H-84Z" fill="#C98E50" stroke={L} strokeWidth={4} /><path d="M-84 268 H284 V286 H-84Z" fill="#8E5A2C" stroke={L} strokeWidth={4} /><path d="M-70 286 H270 V398 H-70Z" fill="#A86E38" stroke={L} strokeWidth={4} /><path d="M-54 300 H86 V384 H-54Z M114 300 H254 V384 H114Z" fill="none" stroke="#6E421E" strokeWidth={3.4} /><circle cx={16} cy={342} r={5} fill={KIM} stroke={L} strokeWidth={2} /><circle cx={184} cy={342} r={5} fill={KIM} stroke={L} strokeWidth={2} />
    {kieu === "dong" ? <g transform="translate(100 246) scale(1 .3)"><SoDong x={0} y={0} s={0.27} r={90} /></g> : <g><path d="M36 260 L46 240 H98 L100 260Z M100 260 L102 240 H154 L164 260Z" fill={kieu === "cu" ? "#E6D4A6" : "#FBF5E2"} stroke={L} strokeWidth={3} /><path d="M52 246 H92 M50 252 H92 M108 246 H148 M108 252 H150" stroke="#8A7A9A" strokeWidth={1.8} /><path d="M34 264 H166" stroke="#B3261C" strokeWidth={5} /></g>}
    {kieu === "tinh" && <g><path d="M184 262 L190 238 H220 L222 262Z" fill="#3A424C" stroke={L} strokeWidth={3} /><path d="M193 246 L194 241 H216 L217 246Z" fill="#BFE8C8" stroke={L} strokeWidth={1.6} />{[0, 1, 2].map((i) => <path key={i} d={`M${192 + i * 10} 252 h6 M${191 + i * 10} 258 h6`} stroke="#F2F4F6" strokeWidth={3} />)}</g>}
    {kieu === "dong" && <g>{[["#2F6FD0", 186, 8], ["#D8322A", 200, -14], ["#2B2A34", 214, 20]].map(([c, x, r], i) => <g key={i} transform={`translate(${x} ${250 + i * 4}) rotate(${70 + (r as number)})`}><path d="M0 -22 V18" stroke={L} strokeWidth={7} strokeLinecap="round" /><path d="M0 -22 V18" stroke={c as string} strokeWidth={4} strokeLinecap="round" /></g>)}</g>}
    {/* đèn bàn chao xanh */}
    <g transform="translate(-30 250)"><ellipse rx={20} ry={5} fill="#C89A3A" stroke={L} strokeWidth={3} /><path d="M0 -2 V-44" stroke={L} strokeWidth={6} /><path d="M-30 -40 Q-26 -70 0 -72 Q26 -70 30 -40Z" fill="#2F9A6A" stroke={L} strokeWidth={3.4} /></g></g>
);
export const DO: Record<string, DoTap> = {
  /** ria và chòm râu cằm của thầy Nghi */
  baoDoRia: { dau: ({ back }) => (back ? null : <g><path d="M82 101 Q91 94 99 99 Q109 94 118 101 Q109 104 100 101 Q91 104 82 101Z" fill="#3E383C" /><path d="M91 121 Q100 126 109 121 Q107 142 100 148 Q93 142 91 121Z" fill="#3E383C" stroke={L} strokeWidth={1.8} /><path d="M52 78 Q54 64 60 58 M148 78 Q146 64 140 58" stroke="#B8B0AC" strokeWidth={5} fill="none" strokeLinecap="round" /></g>) },
  /** rồng vàng thêu trước ngực áo Ông Hoàng Cả */
  baoDoRong: { than: ({ back }) => (back ? <path d="M70 250 q14 -60 34 -40 q24 26 6 44 q-20 8 -10 -20" stroke={KIM} strokeWidth={6} fill="none" /> : <g fill="none" strokeLinecap="round"><path d="M74 300 Q60 262 92 254 Q132 250 128 280 Q120 306 96 296 M92 254 Q80 236 100 230" stroke={L} strokeWidth={9} /><path d="M74 300 Q60 262 92 254 Q132 250 128 280 Q120 306 96 296 M92 254 Q80 236 100 230" stroke={KIM} strokeWidth={5.5} /><path d="M80 262 l-8 -7 M92 254 l-3 -10 M108 253 l3 -10 M122 262 l9 -6 M127 280 l10 2" stroke={KIM} strokeWidth={3.4} /><path d="M70 330 q10 -14 20 0 t20 0 t20 0" stroke={KIM} strokeWidth={4} /></g>) },
  /** thắt lét đỏ, ngọc trên khăn xếp */
  baoDoThat: { dau: ({ back }) => <g><path d="M49 70 Q100 46 151 70 L152 78 Q100 56 48 78Z" fill={DIEU} stroke={L} strokeWidth={2.4} />{!back && <g><circle cx={100} cy={56} r={8} fill={KIM} stroke={L} strokeWidth={2.4} /><circle cx={100} cy={56} r={3.6} fill="#3AA88A" /></g>}<path d="M150 74 Q164 100 156 132 M146 78 Q156 104 146 130" stroke={DIEU} strokeWidth={6} fill="none" strokeLinecap="round" /></g> },
  /** vữa bám trên áo thợ xây */
  baoDoVua: { than: ({ back }) => <g fill="#D8D4CA" stroke="#A8A498" strokeWidth={1.4}>{[[70, 178, 8], [122, 164, 6], [112, 214, 10], [76, 232, 7], [136, 236, 6], [92, 196, 4]].map(([x, y, r], i) => <path key={i} d={`M${x - r} ${y} q${r * 0.4} ${-r} ${r} ${-r * 0.7} q${r} 0 ${r * 0.9} ${r * 0.8} q${-r * 0.3} ${r} ${-r} ${r * 0.8} q${-r} 0 ${-r * 0.9} ${-r * 0.9}Z`} />)}{!back && <path d="M100 142 V258 M94 160 h12 M94 186 h12 M94 212 h12" stroke="#3E5060" strokeWidth={2.4} />}</g> },
  /** kính cận của Nam, gọng dán băng dính trắng */
  baoDoKinh: { dau: ({ back }) => (back ? null : <g><g fill="#DDF0FA" fillOpacity={0.32} stroke={L} strokeWidth={3.6}><rect x={68} y={72} width={29} height={27} rx={9} /><rect x={103} y={72} width={29} height={27} rx={9} /></g><path d="M68 82 L51 78 M132 82 L149 78" stroke={L} strokeWidth={3.6} /><rect x={94} y={77} width={12} height={14} rx={2} fill="#FDFDF8" stroke={L} strokeWidth={2} /><path d="M126 72 l13 5 l-2 9 l-10 -3Z" fill="#FDFDF8" stroke={L} strokeWidth={2} /></g>) },
  /** cổ bẻ áo phông */
  baoDoPolo: { than: ({ back }) => (back ? null : <g><path d="M78 136 L100 158 L122 136 L130 148 L108 172 L100 160 L92 172 L70 148Z" fill="#F2F4F6" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /><path d="M100 160 V188" stroke={L} strokeWidth={2.4} /><path d="M56 236 H144" stroke={L} strokeWidth={9} /><rect x={90} y={229} width={20} height={14} fill={KIM} stroke={L} strokeWidth={2.4} /></g>) },
  /** quai ba lô, cặp sách */
  baoDoCap: { than: ({ back }) => (back ? <rect x={58} y={146} width={84} height={96} rx={16} fill="#D8703A" stroke={L} strokeWidth={3.4} /> : <path d="M72 136 Q64 184 72 232 M128 136 Q136 184 128 232" stroke="#D8703A" strokeWidth={9} fill="none" />) },
  baoDoAn: { truoc: () => <An /> }, baoDoAnDo: { truoc: () => <An chu="do" /> }, baoDoAnNam: { truoc: () => <An chu="NAM" /> }, baoDoAnDo2: { truoc: ({ f }) => <An chu="NAM" do_={Math.min(8.4, 4 + f / 26)} /> },
  baoDoBan: { truoc: () => <Ban kieu="ghi" /> }, baoDoBanTinh: { truoc: () => <Ban kieu="tinh" /> }, baoDoBanDong: { truoc: () => <Ban kieu="dong" /> }, baoDoBanCu: { truoc: () => <Ban kieu="cu" /> },
  /* đồ cầm tay */
  baoDoButLong: { tay: ({ f }) => <ButLong x={-14} y={36} s={0.21} r={16 + Math.sin(f / 2.4) * 2.4} /> },
  baoDoBut: { tay: ({ f }) => <g transform={`rotate(${20 + Math.sin(f / 5) * 5})`}><path d="M0 26 V-34" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M0 20 V-34" stroke="#2F6FD0" strokeWidth={5.4} strokeLinecap="round" /></g> },
  baoDoPhongBi: { tay: () => <g><PhongBi x={8} y={-6} s={0.24} r={-6} /></g> }, baoDoPhongBiNhau: { tay: () => <PhongBi x={8} y={-6} s={0.24} r={-5} nhau /> },
  baoDoBua: { tay: () => <Bua x={4} y={-22} s={0.27} r={4} /> },
  /** phong bì dày và chai rượu */
  baoDoRuou: { tay: () => <g><path d="M-9 34 V-26 Q-9 -34 -5 -38 V-58 H7 V-38 Q11 -34 11 -26 V34Z" fill="#7A2A1E" stroke={L} strokeWidth={3} /><rect x={-9} y={-18} width={20} height={30} fill="#F6E6BE" stroke={L} strokeWidth={2.2} /><rect x={-6} y={-64} width={14} height={9} fill={KIM} stroke={L} strokeWidth={2.2} /></g> },
  /** ảnh thẻ của con */
  baoDoAnhThe: { tay: () => <g transform="translate(6 -14) rotate(5)"><rect x={-19} y={-26} width={38} height={52} fill="#fff" stroke={L} strokeWidth={3} /><rect x={-15} y={-22} width={30} height={44} fill="#5AA8E0" /><circle cy={-4} r={9} fill="#F0CDAE" /><path d="M-14 22 Q0 0 14 22Z" fill="#fff" /><path d="M-10 -5 Q0 -20 10 -5Z" fill="#1D1820" /></g> },
  /** mũ vải của ông Tạo cầm tay */
  baoDoMu: { tay: ({ f }) => <g transform={`translate(-4 4) rotate(${Math.sin(f / 9) * 5})`}><path d="M-34 6 Q-32 -30 0 -32 Q32 -30 34 6Z" fill="#8A7A4E" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-36 4 Q0 -10 36 4 L52 14 Q10 6 -36 14Z" fill="#6E603A" stroke={L} strokeWidth={3} strokeLinejoin="round" /><path d="M-14 -26 L-10 0 M12 -28 L8 -2" stroke="#6E603A" strokeWidth={2.6} /></g> },
  baoDoVo: { tay: () => <g transform="translate(6 -8) rotate(-6)"><rect x={-26} y={-34} width={52} height={68} fill="#4E9A5A" stroke={L} strokeWidth={3} /><rect x={-14} y={-24} width={32} height={20} fill="#FDFBF2" stroke={L} strokeWidth={2} />{chuHoa(2, -9, 13, "TOÁN", MUC)}</g> },
  baoDoThu: { tay: () => <g transform="translate(4 -14) rotate(3)"><rect x={-30} y={-38} width={60} height={72} fill="#FBFAF0" stroke={L} strokeWidth={3} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-22 ${-26 + i * 13} h${i % 2 ? 34 : 44}`} stroke={MUC} strokeWidth={2.6} />)}</g> },
  baoDoCoc: { tay: () => <g transform="translate(6 -8)"><path d="M-14 -22 H14 L10 22 H-10Z" fill="#DDF2FA" stroke={L} strokeWidth={3} /><path d="M-12 -8 H12 L9 18 H-9Z" fill="#8ACCE8" /></g> },
  /** bao tải ve chai vác vai */
  baoDoBao: { than: ({ back }) => (back ? null : <g><path d="M120 120 Q190 70 206 130 Q222 210 176 246 Q140 250 128 206Z" fill="#D8C08A" stroke={L} strokeWidth={3.4} /><path d="M150 130 q10 40 0 90 M180 120 q10 50 -4 104" stroke="#A88E54" strokeWidth={3} fill="none" /><path d="M168 96 V66 h14 V94 M190 104 l12 -30 l12 5 l-10 30" fill="#9AD8C0" stroke={L} strokeWidth={3} /></g>) },
  /** khăn mặt thấm mồ hôi */
  baoDoKhanMat: { tay: () => <path d="M-20 -10 Q0 -24 22 -8 L28 34 Q4 44 -24 34Z" fill="#F4F6F8" stroke={L} strokeWidth={3} strokeLinejoin="round" /> },
};
