import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { DoTap } from "./kieu";
import { AO_BONG, DA_CUONG, DA_HOE, DA_TAN, DA_THUAN, DONG, MamLe, OngCu, OngMoi, r01 } from "./OngTheChung";

/* Áo mũ, đồ cầm tay của tập "Ống thẻ ở đền mới thay, rút mười lần ra mười thẻ hạ". Khóa bắt đầu bằng "ongThe". Cách dùng: ./kieu.ts */
const L = "#2B2233";
/** Miệng NGHIÊM khi nói (miệng nói chung trông như cười ở câu buồn, giận). Người mang món này KHÔNG bật talk. to = độ há */
const Mieng: React.FC<{ da: string; to?: number }> = ({ da, to = 1 }) => { const f = useCurrentFrame(), { durationInFrames: n } = useVideoConfig(), o = f < 5 || f > n - 14 ? 0 : Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)); return <g><rect x={85} y={101} width={30} height={17} rx={7} fill={da} />{o < 0.05 ? <path d="M90 112 Q100 106 110 112" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" /> : <path d={`M88 112 Q100 ${103 - o * 3} 112 112 Q100 ${105 + o * 15 * to} 88 112Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" />}</g>; };
const mieng = (da: string, to?: number): DoTap => ({ truoc: () => <Mieng da={da} to={to} /> });
/** thẻ tre nhỏ cầm tay, dựng đứng, đầu đỏ ở trên */
const TheNho: React.FC<{ r?: number; thuong?: boolean }> = ({ r = 0, thuong }) => <g transform={`rotate(${r})`} strokeLinejoin="round"><rect x={-5} y={-78} width={10} height={96} fill={thuong ? "#C89A5A" : "#7A4A26"} stroke={L} strokeWidth={2.4} /><rect x={-5} y={-78} width={10} height={14} fill={thuong ? "#E8B83A" : "#C8281E"} stroke={L} strokeWidth={2.4} /><path d="M-2 -56 h4 M-2 -48 h4 M-2 -40 h4" stroke={thuong ? "#5A3A1A" : "#2A1608"} strokeWidth={2} /></g>;
/** ống thẻ dốc ngược, thẻ tuôn khỏi miệng ống rơi xuống */
const OngDoc: React.FC<{ f: number }> = ({ f }) => <g><g transform="rotate(150) translate(0 30)"><OngMoi x={0} y={0} s={0.2} n={5} /></g>{Array.from({ length: 9 }).map((_, i) => { const u = ((f + i * 7) % 26) / 26, x = 36 + r01(i, 1) * 30 + u * (r01(i, 2) * 40 - 20), y = 70 + u * 230; return <g key={i} transform={`translate(${x} ${y}) rotate(${r01(i, 3) * 160 + u * 200})`} opacity={u < 0.92 ? 1 : 0}><rect x={-4} y={-30} width={8} height={60} fill="#7A4A26" stroke={L} strokeWidth={1.8} /><rect x={-4} y={-30} width={8} height={10} fill="#C8281E" /></g>; })}</g>;
export const DO: Record<string, DoTap> = {
  /** miệng nghiêm theo màu da từng vai */
  ongTheMiengCuong: mieng(DA_CUONG, 1.2), ongTheMiengThuan: mieng(DA_THUAN, 0.7), ongTheMiengTan: mieng(DA_TAN, 1), ongTheMiengGia: mieng(DA_HOE, 0.7), ongTheMiengMen: mieng("#F3D7BE", 0.8),
  /** râu bạc thưa của ông Thuần, tách khỏi miệng */
  ongTheRau: { dau: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M90 124 Q100 128 110 124 Q108 140 100 146 Q92 140 90 124Z" fill="#F2EEE6" stroke={L} strokeWidth={2} /><path d="M98 100 Q88 98 81 105 Q90 106 98 103Z M102 100 Q112 98 119 105 Q110 106 102 103Z" fill="#F2EEE6" stroke={L} strokeWidth={1.6} /></g> },
  /** áo bông xanh rêu chần ô, túi áo ngực bên trái người mặc (phải khi nhìn thẳng) có nắp */
  ongTheAoBong: { than: ({ back }) => <g><path d="M57 136 Q100 124 143 136 L152 268 Q100 278 48 268Z" fill={AO_BONG} stroke={L} strokeWidth={3} />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M52 ${152 + j * 24} H148`} stroke="#4A583A" strokeWidth={1.8} />)}{[70, 100, 130].map((x) => <path key={x} d={`M${x} 140 V268`} stroke="#4A583A" strokeWidth={1.6} />)}{!back && <g><path d="M100 138 V270" stroke={L} strokeWidth={2.6} /><path d="M80 132 Q100 148 120 132 L117 144 Q100 156 83 144Z" fill="#4A583A" stroke={L} strokeWidth={2.4} /><path d="M108 164 h28 v30 h-28Z" fill="#6A7A56" stroke={L} strokeWidth={2.4} /><path d="M106 162 h32 l-2 10 h-28Z" fill="#4A583A" stroke={L} strokeWidth={2.2} />{[180, 214, 248].map((v) => <circle key={v} cx={96} cy={v} r={3.4} fill="#D8C8A0" stroke={L} strokeWidth={1.4} />)}</g>}</g> },
  /** khăn len quấn cổ (cảnh xe lăn) */
  ongTheKhanCo: { than: ({ back }) => <g strokeLinejoin="round"><path d="M64 132 Q100 150 136 132 L138 150 Q100 170 62 150Z" fill="#8A3A3A" stroke={L} strokeWidth={2.6} />{!back && <path d="M110 150 L118 206 L104 208 L98 156Z" fill="#8A3A3A" stroke={L} strokeWidth={2.4} />}</g> },
  /** trâm đồng cài khăn xếp giá Ông Hoàng */
  ongTheKhanXep: { dau: ({ back }) => back ? null : <g><circle cx={100} cy={46} r={6} fill={DONG} stroke={L} strokeWidth={2} /><path d="M70 56 Q100 48 130 56" stroke="#A89C80" strokeWidth={2} fill="none" /></g> },
  /** khăn đỏ trùm kín đầu, phủ xuống vai (thanh đồng ngồi chờ giá) */
  ongTheKhanTrum: { truoc: ({ f }) => { const l = Math.sin(f / 20) * 1.5; return <g strokeLinejoin="round"><path d={`M100 18 Q42 22 40 90 Q36 150 ${30 + l} 196 Q100 214 ${170 - l} 196 Q164 150 160 90 Q158 22 100 18Z`} fill="#C8281E" stroke={L} strokeWidth={3} /><path d={`M60 60 Q54 130 ${52 + l} 186 M140 60 Q146 130 ${148 - l} 186 M100 30 Q98 110 100 200`} stroke="#9A1A14" strokeWidth={3} fill="none" /><path d={`M${32 + l} 194 Q100 212 ${168 - l} 194`} stroke="#E8C15A" strokeWidth={4} fill="none" /></g>; } },
  /** ỐNG CŨ cầm tay (đen bóng, miệng đồng) */
  ongTheOngCuTay: { tay: () => <OngCu x={0} y={34} s={0.22} n={9} /> },
  /** ỐNG MỚI cầm tay (nâu vàng, chỉ đỏ) */
  ongTheOngMoiTay: { tay: () => <OngMoi x={0} y={34} s={0.22} n={9} /> },
  /** ống mới đang lắc (giá Ông Tư) */
  ongTheOngLac: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 2.2) * 10})`}><OngMoi x={0} y={34} s={0.22} n={9} /></g> },
  /** ống dốc ngược, thẻ tuôn ra */
  ongTheOngDoc: { tay: ({ f }) => <OngDoc f={f} /> },
  /** một thẻ hạ cầm tay; thẻ thượng mới khắc (đầu vàng) */
  ongTheTheTay: { tay: ({ f }) => <TheNho r={Math.sin(f / 3) * 3} /> },
  ongTheTheThuong: { tay: () => <TheNho thuong /> },
  /** tờ giấy hẹn mổ gấp đôi */
  ongTheGiayHen: { tay: () => <g transform="rotate(-8)"><rect x={-26} y={-40} width={52} height={66} fill="#F6F4EC" stroke={L} strokeWidth={2.6} /><path d="M-18 -28 h36 M-18 -18 h30 M-18 -8 h34 M-18 2 h24" stroke="#5A6A9A" strokeWidth={2.4} /><rect x={-18} y={10} width={14} height={8} fill="#D0281C" /></g> },
  /** sổ ghi tên, bút */
  ongTheSo: { tay: () => <g transform="rotate(-10)"><rect x={-30} y={-24} width={60} height={44} fill="#2E4A7A" stroke={L} strokeWidth={2.6} /><rect x={-26} y={-20} width={52} height={36} fill="#F4F0E2" stroke={L} strokeWidth={1.6} /><path d="M0 -20 V16 M-22 -10 h18 M-22 -2 h16 M4 -10 h18 M4 -2 h14" stroke="#5A6A9A" strokeWidth={1.8} /></g> },
  /** đèn pin của người buôn đồ cổ */
  ongThePin: { tay: () => <g transform="rotate(-70)"><rect x={-8} y={-12} width={16} height={46} rx={4} fill="#3A3A44" stroke={L} strokeWidth={2.4} /><path d="M-12 -26 H12 L8 -12 H-8Z" fill="#C8D0D8" stroke={L} strokeWidth={2.4} /><path d="M-10 -28 L-60 -150 H60 L10 -28Z" fill="#FFF6C8" opacity={0.28} /></g> },
  /** túi da đeo chéo của người buôn đồ cổ */
  ongTheTuiDa: { than: ({ back }) => <g strokeLinejoin="round"><path d="M60 136 L140 236" stroke={L} strokeWidth={8} /><path d="M60 136 L140 236" stroke="#6A3A1E" strokeWidth={5} />{!back && <g><path d="M112 222 H158 V262 Q135 270 112 262Z" fill="#7A4424" stroke={L} strokeWidth={2.6} /><path d="M112 222 H158 L156 238 H114Z" fill="#5A2E16" stroke={L} strokeWidth={2.2} /><circle cx={135} cy={238} r={3} fill={DONG} /></g>}</g> },
  /** gậy chống tre */
  ongTheGay: { tay: () => <g><path d="M0 -20 Q4 60 2 150" stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M0 -20 Q4 60 2 150" stroke="#C8A060" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-14 -22 Q0 -34 10 -20" stroke="#C8A060" strokeWidth={6} fill="none" /></g> },
  /** bà Tần ôm mâm lễ to trước bụng */
  ongTheMamOm: { truoc: () => <g transform="translate(100 222) scale(.32)"><MamLe x={0} y={0} i={1} /><circle cx={-150} cy={-10} r={28} fill={DA_TAN} stroke={L} strokeWidth={7} /><circle cx={150} cy={-10} r={28} fill={DA_TAN} stroke={L} strokeWidth={7} /></g> },
  /** xấp tiền mệnh giá lớn */
  ongTheTien: { tay: () => <g transform="rotate(-14)">{[0, 1, 2].map((i) => <rect key={i} x={-26 + i * 3} y={-12 - i * 4} width={52} height={24} rx={2} fill={i % 2 ? "#BFE0F0" : "#7FB8DC"} stroke={L} strokeWidth={2.2} />)}</g> },
  /** chổi tre quét lá ngoài cổng */
  ongTheChoi: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 9) * 8})`} strokeLinecap="round"><path d="M-6 -110 L10 74" stroke={L} strokeWidth={10} /><path d="M-6 -110 L10 74" stroke="#D8B45A" strokeWidth={5} /><path d="M2 66 Q-14 104 -22 128 H44 Q36 98 18 64Z" fill="#B88A4A" stroke={L} strokeWidth={3} /><path d="M2 96 L-6 126 M12 92 V126 M22 92 L30 126" stroke="#7A5A2A" strokeWidth={3} /></g> },
  /** quạt giấy ngà xếp mở của giá Ông Hoàng (màu trung tính) */
  ongTheQuat: { tay: ({ f }) => <g transform={`rotate(${-20 + Math.sin(f / 10) * 10})`}><path d="M0 0 L-46 -60 A76 76 0 0 1 46 -60Z" fill="#EFE6CC" stroke={L} strokeWidth={2.6} />{[-36, -18, 0, 18, 36].map((a) => <path key={a} d={`M0 0 L${a} -70`} stroke="#B8A47A" strokeWidth={1.8} />)}<path d="M-30 -52 A60 60 0 0 1 30 -52" stroke={DONG} strokeWidth={3} fill="none" /></g> },
  /** điện thoại giơ cao cho người ta xem ảnh ống thẻ cũ */
  ongTheDtAnh: { tay: () => <g transform="rotate(-6)"><rect x={-18} y={-64} width={36} height={66} rx={5} fill="#1E1E26" stroke={L} strokeWidth={2.6} /><rect x={-14} y={-58} width={28} height={52} fill="#DDE8EE" /><g transform="translate(0 -12) scale(.12)"><OngCu x={0} y={0} n={5} /></g></g> },
};
