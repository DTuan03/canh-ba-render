import React from "react";
import type { DoTap } from "./kieu";
import { AO_CHAT, Dan, type Day, DA_CHAT, HaiMuoi, Phach, ToVan, VANG } from "./BaiVanChung";

/* Áo mũ, đồ cầm tay tập ten-trong-bai-van. Khóa bắt đầu bằng "baiVan". Cách dùng: ./kieu.ts
 * Đàn đặt trên lòng: CHỈ dùng với dáng "sit" (tay phải khung giữ cần, tay trái khung vẽ đè lên thùng đàn để gảy). */
const L = "#2B2233";
/** đàn trên lòng; ao = màu áo người đàn, gay = đang gảy */
const danLong = (day: Day, ao: string, gay = true, da = DA_CHAT): DoTap => ({ truoc: ({ f }) => { const q = gay ? Math.sin(f / 3.4) * 5 : 0; return (
  <g><Dan x={62} y={240} s={0.235} r={-9} day={day} rung={gay ? 16 : 0} nu={1} />
    <g transform={`rotate(${-14 - Math.sin(f / 16) * 3} 62 146)`}><rect x={50} y={140} width={20} height={80} rx={9} fill={ao} stroke={L} strokeWidth={3} /><path d={`M60 206 L${60 + q} 236`} stroke={L} strokeWidth={19} strokeLinecap="round" /><path d={`M60 206 L${60 + q} 236`} stroke={da} strokeWidth={13} strokeLinecap="round" /><path d="M51 204 H69" stroke="#F1ECE0" strokeWidth={6} /><path d={`M${60 + q} 238 l-4 8 M${62 + q} 238 l4 7`} stroke={L} strokeWidth={6} strokeLinecap="round" /><path d={`M${60 + q} 238 l-4 8 M${62 + q} 238 l4 7`} stroke={da} strokeWidth={3.4} strokeLinecap="round" /></g></g>); } });
export const DO: Record<string, DoTap> = {
  /** ria mép lưa thưa và hai túm tóc mai bạc của ông Chất */
  baiVanRia: { dau: ({ back }) => back ? null : <g strokeLinecap="round"><path d="M80 104 Q90 97 99 103 M101 103 Q110 97 120 104" stroke="#5E585E" strokeWidth={4.4} fill="none" /><path d="M54 74 q-3 14 1 24 M146 74 q3 14 -1 24" stroke="#A8A2A6" strokeWidth={7} fill="none" /></g> },
  baiVanDanHai: danLong("hai", AO_CHAT), baiVanDanNghi: danLong("hai", AO_CHAT, false), baiVanDanDut: danLong("dut", AO_CHAT, false), baiVanDanMot: danLong("mot", AO_CHAT), baiVanDanMotNghi: danLong("mot", AO_CHAT, false),
  /** thay dây xong đàn lại, tới khung 144 thì đứt (cảnh 17b) */
  baiVanDanLai: { truoc: (a) => (a.f < 144 ? danLong("hai", AO_CHAT) : danLong("dut", AO_CHAT, false)).truoc!(a) },
  baiVanDanNha: danLong("hai", "#B98A5A"), baiVanDanNhaNghi: danLong("hai", "#B98A5A", false), baiVanDanTre: danLong("hai", "#5C86A8"), baiVanDanBe: danLong("hai", "#C9573E"),
  /** vest bóng, cà vạt vàng, đồng hồ to ở cổ tay */
  baiVanVest: { than: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M80 130 L100 186 L120 130 Q100 126 80 130Z" fill="#FBFBF6" stroke={L} strokeWidth={2.5} /><path d="M95 138 h10 l5 34 l-10 14 l-10 -14Z" fill="#F0BC44" stroke={L} strokeWidth={2.5} /><path d="M80 130 L64 158 L82 162 L100 194 M120 130 L136 158 L118 162 L100 194" fill="none" stroke={L} strokeWidth={3} /><path d="M70 176 L66 250 M78 200 L76 250" stroke="#fff" strokeOpacity={0.35} strokeWidth={5} /><circle cx={100} cy={214} r={3.4} fill={L} /><circle cx={100} cy={236} r={3.4} fill={L} /></g> },
  baiVanChuoi: { than: ({ back }) => back ? null : <g>{Array.from({ length: 9 }).map((_, i) => { const a = Math.PI * (0.1 + 0.8 * (i / 8)); return <circle key={i} cx={100 + Math.cos(a) * 27} cy={134 + Math.sin(a) * 26} r={5} fill="#FFFDF2" stroke={L} strokeWidth={1.8} />; })}</g> },
  /** túi ngực áo bộ đội, đầu đôi phách tre thò ra, dây đỏ */
  baiVanTuiPhach: { than: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M108 182 L110 146 L118 145 L119 182Z M119 182 L123 143 L131 145 L129 182Z" fill="#E3C878" stroke={L} strokeWidth={2.6} /><path d="M110 156 h9 M122 154 h9" stroke="#8E7430" strokeWidth={2} /><path d="M108 164 Q120 170 132 163" stroke="#D8322A" strokeWidth={4} fill="none" /><path d="M130 164 q10 6 6 18" stroke="#D8322A" strokeWidth={3} fill="none" /><rect x={103} y={176} width={32} height={30} rx={3} fill="#7E8C64" stroke={L} strokeWidth={2.6} /><path d="M103 184 H135" stroke={L} strokeWidth={2} /></g> },
  baiVanTuiKhong: { than: ({ back }) => back ? null : <g><rect x={103} y={176} width={32} height={30} rx={3} fill="#7E8C64" stroke={L} strokeWidth={2.6} /><path d="M103 184 H135" stroke={L} strokeWidth={2} /></g> },
  /** áo rộng thùng thình của Sao: vạt dài gần gối, hai miếng vá, cổ trễ */
  baiVanAoRong: { than: ({ back }) => <g strokeLinejoin="round"><path d="M50 134 Q100 122 150 134 L164 296 Q100 308 36 296Z" fill="#F4E9C8" stroke={L} strokeWidth={3} />{!back && <path d="M80 130 Q100 158 120 130" fill="#D8A478" stroke={L} strokeWidth={3} />}<path d="M64 160 Q58 230 62 290 M138 170 Q144 230 136 292 M100 210 Q96 250 102 296" stroke="#C8B88A" strokeWidth={3} fill="none" /><path d="M112 232 h26 v26 h-26Z" fill="#8AB4C8" stroke={L} strokeWidth={2.4} strokeDasharray="5 3" /><path d="M58 188 h20 v20 h-20Z" fill="#E8A878" stroke={L} strokeWidth={2.4} strokeDasharray="5 3" /></g> },
  baiVanPhach: { tay: () => <g transform="translate(10 -16) rotate(-58)"><Phach s={0.17} /></g> },
  baiVanPhachCam: { tay: () => <g transform="translate(-2 -10) rotate(-80)"><Phach s={0.17} mo={7} /></g> },
  baiVanPhachMoi: { tay: () => <g transform="translate(6 -12) rotate(-64)"><Phach s={0.17} moi /></g> },
  baiVanHaiMuoi: { tay: () => <HaiMuoi x={0} y={-16} s={0.24} r={-6} /> },
  baiVanToVan: { tay: ({ f }) => <g transform={`translate(-34 -84) rotate(${Math.sin(f / 15) * 2})`}><ToVan x={0} y={0} s={0.105} /></g> },
  baiVanTapVan: { tay: ({ f }) => <g transform={`translate(-36 -96) rotate(${-4 + Math.sin(f / 15) * 2})`}><ToVan x={14} y={-8} s={0.115} /><ToVan x={7} y={-4} s={0.115} r={2} /><ToVan x={0} y={0} s={0.115} kieu="kin" /></g> },
  /** xâu cá diếc bác Thôn đem biếu */
  baiVanCa: { tay: ({ f }) => <g transform={`rotate(${Math.sin(f / 12) * 5})`} strokeLinejoin="round"><path d="M0 -6 V24" stroke="#8A6226" strokeWidth={4} />{[[-7, 24, 8], [9, 34, -7]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 0 Q20 22 6 58 L16 78 L0 70 L-14 80 L-6 58 Q-20 22 0 0Z" fill="#C8D4DC" stroke={L} strokeWidth={3} /><circle cx={3} cy={13} r={3} fill={L} /><path d="M-8 30 q8 6 16 0 M-7 42 q7 6 14 0" stroke="#7A8A98" strokeWidth={2} fill="none" /></g>)}</g> },
  /** xấp tiền trong tay */
  baiVanXapTien: { tay: () => <g transform="translate(0 -14) rotate(-10)">{[0, 1, 2, 3].map((i) => <g key={i} transform={`rotate(${(i - 1.5) * 13})`}><rect x={-25} y={-16} width={50} height={25} rx={2} fill={["#8AD0D8", "#F2C27A", "#8AD0D8", "#A8D88C"][i]} stroke={L} strokeWidth={2.6} /><circle cy={-4} r={5} fill="none" stroke={L} strokeWidth={1.8} /></g>)}</g> },
  /** đồng hồ vàng to của ông khách giàu (đeo cùng xấp tiền) */
  baiVanDongHo: { tay: () => <g><rect x={-14} y={-24} width={28} height={10} fill={VANG} stroke={L} strokeWidth={2.4} /><circle cy={-19} r={10} fill="#FFF8E0" stroke={L} strokeWidth={3} /><path d="M0 -25 V-19 L5 -17" stroke={L} strokeWidth={2} fill="none" /><g transform="translate(4 6) rotate(-10)">{[0, 1, 2].map((i) => <g key={i} transform={`rotate(${(i - 1) * 14})`}><rect x={-25} y={-4} width={50} height={25} rx={2} fill={["#8AD0D8", "#F2C27A", "#8AD0D8"][i]} stroke={L} strokeWidth={2.6} /></g>)}</g></g> },
  baiVanDuc: { tay: () => <g transform="rotate(24)"><path d="M0 -26 V30" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M0 -26 V6" stroke="#A8623A" strokeWidth={7} strokeLinecap="round" /><path d="M0 6 V30" stroke="#D8E0E8" strokeWidth={6} /></g> },
  baiVanCap: { than: ({ back }) => <g>{!back && <path d="M66 134 L134 244" stroke={L} strokeWidth={11} />}{!back && <path d="M66 134 L134 244" stroke="#4A7A5A" strokeWidth={6} />}<rect x={116} y={230} width={42} height={38} rx={5} fill="#5A8A6A" stroke={L} strokeWidth={3} /></g> },
};
