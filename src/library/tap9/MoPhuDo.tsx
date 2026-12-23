import React from "react";
import type { DoTap } from "./kieu";
import { CaVang, DO as DOK, GoiGiay, Keo, LN, VANG } from "./MoPhuChung";

/* Áo mũ, đồ cầm tay tập mo-phu-ba-lan. Khóa bắt đầu bằng "moPhu". */
/** khăn đỏ trùm kín đầu, rủ xuống ngực. ca = góc dưới có con cá; rach = chưa vá */
const Trum: React.FC<{ ca?: boolean }> = ({ ca = true }) => <g strokeLinejoin="round"><path d="M100 14 Q160 16 164 84 Q170 150 184 214 Q160 230 138 218 Q118 232 100 220 Q80 232 62 218 Q38 230 16 214 Q30 150 36 84 Q40 16 100 14Z" fill={DOK} stroke={LN} strokeWidth={3.4} /><path d="M60 40 Q46 90 40 190 M140 40 Q154 90 160 190 M100 128 Q94 170 98 206 M76 134 Q66 170 66 204 M124 134 Q134 170 134 204" stroke={"#8E120E"} strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round" /><path d="M66 48 Q82 30 104 28" stroke="#F4705A" strokeWidth={6} fill="none" strokeLinecap="round" />
  <path d="M20 202 Q40 216 62 205 Q80 218 100 207 Q118 218 138 205 Q160 216 180 202" stroke={VANG} strokeWidth={6} fill="none" />{[28, 48, 70, 90, 110, 130, 152, 172].map((x) => <path key={x} d={`M${x} 216 v12`} stroke={VANG} strokeWidth={3.4} />)}<circle cx={100} cy={72} r={15} fill="none" stroke={VANG} strokeWidth={4} /><path d="M92 72 h16 M100 64 v16" stroke={VANG} strokeWidth={4} />
  <CaVang x={54} y={176} s={0.33} ve={ca ? 1 : 0} /></g>;
/** khăn vắt trên tay, rủ xuống, con cá ở góc dưới */
const KhanTay: React.FC<{ f: number }> = ({ f }) => { const a = Math.sin(f / 11) * 3; return <g strokeLinejoin="round" transform={`rotate(${a})`}><path d="M-12 -10 Q-30 40 -38 116 Q-14 128 6 116 Q28 128 48 112 Q36 40 14 -10 Q0 -20 -12 -10Z" fill={DOK} stroke={LN} strokeWidth={3.2} /><path d="M-6 0 Q-14 50 -14 108 M6 0 Q20 50 24 106" stroke="#8E120E" strokeWidth={3} fill="none" /><path d="M-36 104 Q-14 116 6 104 Q28 116 46 101" stroke={VANG} strokeWidth={5} fill="none" /><CaVang x={-8} y={78} s={0.42} /></g>; };
export const DO: Record<string, DoTap> = {
  /** thước dây vàng vắt cổ thợ may */
  moPhuThuoc: { than: ({ back }) => (back ? <path d="M66 138 Q100 152 134 138" stroke="#F6D23A" strokeWidth={9} fill="none" /> : <g fill="none"><path d="M70 134 Q66 180 72 232 M130 134 Q136 170 130 206" stroke={LN} strokeWidth={13} strokeLinecap="round" /><path d="M70 134 Q66 180 72 232 M130 134 Q136 170 130 206" stroke="#F6D23A" strokeWidth={8} strokeLinecap="round" /><path d="M70 134 Q66 180 72 232 M130 134 Q136 170 130 206" stroke={LN} strokeWidth={6} strokeDasharray="1.6 8" /></g>) },
  /** ria, chuỗi hạt gỗ của thầy Khoan */
  moPhuRia: { truoc: () => <path d="M80 104 Q92 95 100 102 Q108 95 120 104 Q110 110 100 105 Q90 110 80 104Z" fill="#2A2026" stroke={LN} strokeWidth={2} strokeLinejoin="round" />, than: ({ back }) => (back ? null : <g>{Array.from({ length: 15 }).map((_, i) => { const t = (i / 14) * Math.PI; return <circle key={i} cx={100 - Math.cos(t) * 34} cy={138 + Math.sin(t) * 62} r={6} fill="#6E2A14" stroke={LN} strokeWidth={2} />; })}</g>) },
  /** chuỗi ngọc trai, khuyên tai, môi son của cô Thục */
  moPhuNgoc: { than: ({ back }) => (back ? null : <g>{Array.from({ length: 11 }).map((_, i) => { const t = (i / 10) * Math.PI; return <circle key={i} cx={100 - Math.cos(t) * 27} cy={138 + Math.sin(t) * 24} r={5} fill="#FFF9EC" stroke={LN} strokeWidth={1.8} />; })}</g>), dau: ({ back }) => (back ? null : <g>{[50, 150].map((x) => <g key={x}><circle cx={x} cy={104} r={5.4} fill="#F4C22C" stroke={LN} strokeWidth={2} /><circle cx={x} cy={115} r={6} fill="#FFF9EC" stroke={LN} strokeWidth={2} /></g>)}</g>) },
  /** nốt ruồi của người hầu dâng áo tím */
  moPhuNotRuoi: { truoc: () => <circle cx={118} cy={113} r={3.6} fill="#2B1A20" /> },
  moPhuTrum: { truoc: () => <Trum /> }, moPhuTrumMoi: { truoc: () => <Trum ca={false} /> },
  /** khăn đã kéo xuống, vắt trên tay */
  moPhuKhan: { tay: ({ f }) => <KhanTay f={f} /> },
  /** gói giấy mở, mẩu hương nguội / đỏ */
  moPhuGoi: { tay: () => <GoiGiay x={4} y={-8} s={0.24} r={-4} /> }, moPhuGoiDo: { tay: () => <GoiGiay x={4} y={-8} s={0.24} r={-4} do_={1} /> },
  /** gói giấy đã gấp kín */
  moPhuGoiKin: { tay: () => <g><path d="M-26 -22 H24 L28 12 H-24Z" fill="#EADFC2" stroke={LN} strokeWidth={3} strokeLinejoin="round" /><path d="M-26 -22 L4 -4 L24 -22" stroke="#BFAF88" strokeWidth={3} fill="none" /></g> },
  /** đốm đỏ hắt qua ngực áo (điềm, nhỏ) */
  moPhuDom: { than: () => <g><circle cx={76} cy={186} r={17} fill="#FF6A3A" opacity={0.35} /><circle cx={76} cy={186} r={6} fill="#FF3A1E" /></g> },
  /** kéo may cầm tay */
  moPhuKeo: { tay: () => <Keo x={0} y={-36} s={0.42} r={8} /> },
  /** ảnh đàn cũ in giấy */
  moPhuAnh: { tay: () => <g transform="translate(4 -18) rotate(-6)" strokeLinejoin="round"><rect x={-44} y={-34} width={88} height={66} fill="#FBF6EA" stroke={LN} strokeWidth={3.2} /><rect x={-37} y={-27} width={74} height={52} fill="#C8B674" /><path d="M-37 8 h74 v17 h-74Z" fill="#A8603E" />{["#D3241C", "#1F8F56", "#F6F3EA", "#F0B920"].map((c, i) => <circle key={c} cx={-24 + i * 16} cy={2} r={6} fill={c} stroke={LN} strokeWidth={1.6} />)}<path d="M-8 24 Q-10 6 0 6 Q10 6 8 24Z" fill="#D3241C" stroke={LN} strokeWidth={2} /></g> },
  /** tờ sớ gấp */
  moPhuSo: { tay: () => <g transform="translate(2 -14) rotate(-6)"><rect x={-26} y={-44} width={52} height={78} fill="#F8E6A4" stroke={LN} strokeWidth={3} /><rect x={-20} y={-38} width={40} height={66} fill="none" stroke="#C0321E" strokeWidth={2.6} /><path d="M-12 -26 V18 M0 -26 V10 M12 -26 V18" stroke="#3A2A2A" strokeWidth={3} strokeDasharray="7 4" /></g> },
  /** tờ giấy kê lễ */
  moPhuKe: { tay: () => <g transform="translate(2 -12) rotate(-5)"><rect x={-28} y={-40} width={56} height={74} fill="#FFFDF4" stroke={LN} strokeWidth={3} /><path d="M-18 -26 H18 M-18 -12 H12 M-18 2 H18 M-18 16 H8" stroke="#6A7690" strokeWidth={3.4} /></g> },
  /** ấm trà nhỏ */
  moPhuAm: { tay: () => <g strokeLinejoin="round"><path d="M-22 -30 Q-28 6 0 8 Q28 6 22 -30Z" fill="#8A4A2A" stroke={LN} strokeWidth={3} /><path d="M20 -20 L42 -32" stroke={LN} strokeWidth={9} /><path d="M20 -20 L42 -32" stroke="#8A4A2A" strokeWidth={4} /><path d="M-22 -30 H22 M0 -30 v-8" stroke={LN} strokeWidth={4} /></g> },
  /** quyển sổ của cô Thục */
  moPhuSoTay: { tay: () => <g transform="translate(0 -10) rotate(-5)">{["#3E6EA8", "#4E8A5E", "#B8443A"].map((c, i) => <rect key={c} x={-30 + i * 3} y={-40 + i * 9} width={60} height={62} rx={3} fill={c} stroke={LN} strokeWidth={3} />)}<rect x={-12} y={-10} width={36} height={18} fill="#FBF6EA" stroke={LN} strokeWidth={2} /></g> },
};
