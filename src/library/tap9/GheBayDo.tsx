import React from "react";
import { LINE } from "../Character";
import type { DoTap } from "./kieu";
import { MayGhi } from "./GheBayChung";

/* Áo mũ, đồ cầm tay tập "ghe-muoi-bay". Mọi khóa có tiền tố gheBay. Cách dùng: ./kieu.ts */
const V = "#F2B92C", V2 = "#FFE79A", SON = "#C8281E";
const Dt: React.FC<{ sang?: boolean }> = ({ sang }) => <g><rect x={-19} y={-58} width={38} height={72} rx={7} fill="#1E222A" stroke={LINE} strokeWidth={2.5} /><rect x={-14} y={-51} width={28} height={56} rx={3} fill={sang ? "#D8F0FF" : "#7FB8D0"} />{[-42, -30, -18].map((y) => <path key={y} d={`M-9 ${y} h18`} stroke="#4A7A92" strokeWidth={4} />)}</g>;
export const DO: Record<string, DoTap> = {
  /** áo ghi lê túi hộp, thẻ nhà xe: Dũng bây giờ */
  gheBayAoLai: { than: ({ back }) => (<g><path d="M58 136 Q74 130 86 131 L92 262 L52 262Z M142 136 Q126 130 114 131 L108 262 L148 262Z" fill="#8A6A42" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />{back ? <path d="M86 131 H114 L108 262 H92Z" fill="#8A6A42" /> : <g><path d="M60 206 h25 v30 h-26Z M115 206 h25 l1 30 h-26Z" fill="#A8845A" stroke={LINE} strokeWidth={2.5} /><path d="M60 216 h25 M115 216 h25" stroke={LINE} strokeWidth={2} /><path d="M88 134 L100 178 L112 134" stroke="#D8402E" strokeWidth={3} fill="none" /><rect x={88} y={176} width={24} height={30} rx={3} fill="#F8F4E8" stroke={LINE} strokeWidth={2} /><circle cx={100} cy={186} r={5} fill="#D6A47C" /><path d="M92 198 h16" stroke="#3F7486" strokeWidth={3} /></g>}</g>) },
  /** áo gió đỏ gạch kéo khóa: Dũng bảy năm trước */
  gheBayAoGio: { than: ({ back }) => back ? null : (<g><path d="M80 128 L100 146 L120 128 L124 142 L100 160 L76 142Z" fill="#8E3626" stroke={LINE} strokeWidth={2.5} /><path d="M100 158 V262" stroke="#F2E2C0" strokeWidth={4} strokeDasharray="5 3" /><path d="M56 180 H144" stroke="#F2E2C0" strokeWidth={7} opacity={0.9} /></g>) },
  /** áo bông chần của mẹ Dũng */
  gheBayAoBong: { than: ({ back }) => (<g><path d="M70 134 L128 262 M94 130 L146 240 M130 134 L72 262 M106 130 L54 240 M56 170 L86 262 M144 170 L114 262" stroke="#2E4A6A" strokeWidth={2.4} fill="none" />{!back && <g><path d="M100 146 V262" stroke="#2E4A6A" strokeWidth={4} />{[172, 200, 228].map((y) => <g key={y}><path d={`M90 ${y} h20`} stroke="#E8D8B0" strokeWidth={4} /><circle cx={100} cy={y} r={4} fill="#E8D8B0" stroke={LINE} strokeWidth={1.4} /></g>)}</g>}</g>) },
  /** khăn len đỏ đô quàng cổ, thắt một đầu */
  gheBayKhanLen: { truoc: () => (<g fill="#A8384A" stroke={LINE} strokeWidth={2.8} strokeLinejoin="round"><path d="M110 146 L132 144 L138 208 L116 212Z" />{[0, 1, 2].map((i) => <path key={i} d={`M${119 + i * 7} ${211 - i} v10`} stroke="#A8384A" strokeWidth={4} />)}<path d="M62 126 Q100 148 138 126 L144 146 Q100 172 56 146Z" /><path d="M72 138 Q100 154 128 138" stroke="#D87A86" strokeWidth={3} fill="none" /></g>) },
  /** khăn vành vàng giá Chầu Mười của thầy Lộc, đính hạt lòe loẹt */
  gheBayKhanLoc: { dau: ({ f, back }) => (<g><path d="M40 74 Q22 4 100 -2 Q178 4 160 74 Q144 48 100 46 Q56 48 40 74Z" fill={V} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />{[0, 1, 2].map((i) => <path key={i} d={`M${43 + i * 5} ${60 - i} Q${40 + i * 9} ${14 + i * 9} 100 ${8 + i * 10} Q${160 - i * 9} ${14 + i * 9} ${157 - i * 5} ${60 - i}`} fill="none" stroke="#B87A12" strokeWidth={2.4} />)}{!back && <g>{[52, 68, 84, 116, 132, 148].map((x, i) => <circle key={x} cx={x} cy={30 - Math.sin((i + 1) / 2.2) * 9 + (i === 0 || i === 5 ? 14 : 0)} r={5} fill={["#FF4AA8", "#4AD8FF", "#7AFF6A"][(i + Math.floor(f / 8)) % 3]} stroke={LINE} strokeWidth={1.4} />)}<path d="M84 18 Q100 -14 116 18 Q100 36 84 18Z" fill={SON} stroke={LINE} strokeWidth={2} /><circle cx={100} cy={14} r={6} fill={V2} stroke={LINE} strokeWidth={1.4} /></g>}</g>) },
  /** ria mép mỏng của thầy Lộc */
  gheBayRia: { dau: ({ back }) => back ? null : <path d="M82 100 Q91 93 100 98 Q109 93 118 100 Q109 99 100 102 Q91 99 82 100Z" fill="#1A1418" stroke={LINE} strokeWidth={1} /> },
  /** sơ mi hoa, dây chuyền: thầy Lộc ở quán bia */
  gheBaySoMiHoa: { than: ({ back }) => back ? null : (<g>{[[68, 160], [132, 166], [74, 204], [126, 212], [66, 244], [110, 246], [92, 184]].map(([x, y], i) => <g key={i} fill={i % 2 ? "#FFD84A" : "#FF8AB8"}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={x} cy={y - 6} rx={4} ry={6} transform={`rotate(${r} ${x} ${y})`} />)}</g>)}<path d="M76 134 Q100 186 124 134" stroke={LINE} strokeWidth={8} fill="none" /><path d="M76 134 Q100 186 124 134" stroke={V} strokeWidth={5} fill="none" /></g>) },
  /** áo hoa của khách */
  gheBayHoaAo: { than: () => <g fill="#FFFFFF" opacity={0.55}>{[[70, 160], [94, 178], [128, 162], [74, 206], [118, 202], [136, 232], [92, 238], [62, 240]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={3.6} /><circle cx={x + 6} cy={y + 3} r={2.6} /><circle cx={x + 1} cy={y + 7} r={2.6} /></g>)}</g> },
  /** tai nghe dây của Dũng */
  gheBayTaiNghe: { dau: ({ back }) => back ? null : <g><path d="M50 92 Q44 150 82 178 M150 92 Q156 150 118 178" stroke="#F4F4F4" strokeWidth={4} fill="none" />{[49, 151].map((x) => <circle key={x} cx={x} cy={90} r={9} fill="#F4F4F4" stroke={LINE} strokeWidth={2.5} />)}</g> },
  /* ---- đồ cầm tay ---- */
  gheBayDt: { tay: () => <Dt /> },
  gheBayDtSang: { tay: () => <Dt sang /> },
  gheBayMay17: { tay: () => <MayGhi x={0} y={-4} s={0.4} so={17} quang={0.8} /> },
  gheBayMay11: { tay: () => <MayGhi x={0} y={-4} s={0.4} so={11} quang={0.8} /> },
  gheBayChai: { tay: () => <g transform="rotate(16)"><path d="M-12 -46 H12 L15 -30 V22 Q0 28 -15 22 V-30Z" fill="#BFE6F2" stroke={LINE} strokeWidth={2.5} /><rect x={-7} y={-58} width={14} height={12} fill="#3E8AC0" stroke={LINE} strokeWidth={2} /><rect x={-15} y={-18} width={30} height={20} fill="#4AA0D0" /></g> },
  gheBayBua: { tay: () => <g transform="rotate(-20)"><rect x={-5} y={-70} width={10} height={92} rx={3} fill="#A8703E" stroke={LINE} strokeWidth={2.5} /><path d="M-30 -92 H26 L34 -80 L26 -66 H-30Z" fill="#8A929C" stroke={LINE} strokeWidth={3} /></g> },
  gheBayTuiMe: { tay: () => <g><path d="M-18 22 Q-14 -8 0 -4 Q14 -8 18 22" stroke="#5A3A2A" strokeWidth={6} fill="none" /><path d="M-38 20 H38 L44 78 Q0 90 -44 78Z" fill="#B8703E" stroke={LINE} strokeWidth={3} /><path d="M-40 40 H41" stroke="#8A4E26" strokeWidth={4} /><path d="M-22 20 q4 -20 16 -16 q12 -8 20 16Z" fill="#7A9A4A" stroke={LINE} strokeWidth={2.4} /></g> },
  gheBayHuong: { tay: ({ f }) => <g>{[-6, 0, 6].map((x) => <g key={x}><path d={`M${x * 0.4} 12 L${x} -66`} stroke="#B8402E" strokeWidth={3} /><circle cx={x} cy={-68} r={3.4} fill="#FF9A3A" /></g>)}<path d={`M0 -74 q${Math.sin(f / 14) * 14} -30 0 -58 t${Math.sin(f / 17) * 18} -56`} stroke="#F4F0E8" strokeWidth={5} opacity={0.5} fill="none" /></g> },
  /** ôm sợi dây an toàn vào ngực */
  gheBayOmDay: { truoc: () => <g><path d="M-150 96 Q10 146 100 204 Q134 226 160 262" stroke={LINE} strokeWidth={22} fill="none" /><path d="M-150 96 Q10 146 100 204 Q134 226 160 262" stroke="#4A4F5C" strokeWidth={16} fill="none" /><path d="M-150 96 Q10 146 100 204 Q134 226 160 262" stroke="#7A8090" strokeWidth={3} fill="none" strokeDasharray="8 5" />{[[84, 200]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={11} fill="#D6A47C" stroke={LINE} strokeWidth={2.5} />)}</g> },
};
