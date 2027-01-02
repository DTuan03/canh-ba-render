import React from "react";
import type { DoTap } from "./kieu";
import { AO_CHAU, KIM, MIENG } from "./HoiThiChung";

/** Áo mũ, đồ cầm tay của tập "Hội thi hầu đồng, giải nhất đã có tên trước ngày thi". Khóa bắt đầu bằng "hoiThi". Cách dùng: ./kieu.ts
 *  hoiThiMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
const L = "#2B2233";
const F = "Be Vietnam Pro, sans-serif";
/** tờ giấy chữ nhật cầm tay: rộng w, cao h, nền c */
const To: React.FC<{ w: number; h: number; c: string; r?: number; children?: React.ReactNode }> = ({ w, h, c, r = 0, children }) => <g transform={`rotate(${r})`} strokeLinejoin="round"><rect x={-w / 2} y={-h} width={w} height={h} fill={c} stroke={L} strokeWidth={2.4} />{children}</g>;
export const DO: Record<string, DoTap> = {
  ...MIENG,
  /** khăn xanh tuột, cầm thõng trong tay */
  hoiThiKhanTay: { tay: () => <g strokeLinejoin="round"><path d="M-14 -6 Q-30 30 -18 70 Q0 84 16 70 Q26 30 12 -6Z" fill="#1E5A9A" stroke={L} strokeWidth={2.4} /><path d="M-10 20 Q0 26 12 20" stroke={KIM} strokeWidth={2} fill="none" /></g> },
  /** giấy khen khuyến khích + phong bì mỏng */
  hoiThiGiayKhen: { tay: () => <g transform="scale(1.5)"><To w={50} h={36} c="#FFF6DC" r={-8}><rect x={-21} y={-32} width={42} height={28} fill="none" stroke="#D8A030" strokeWidth={2} /><text x={0} y={-17} fontFamily={F} fontWeight={800} fontSize={6} fill="#C8281E" textAnchor="middle">GIẤY KHEN</text><text x={0} y={-9} fontFamily={F} fontWeight={600} fontSize={4.4} fill="#3A2A1A" textAnchor="middle">Khuyến khích</text></To></g> },
  /** tờ bằng giải nhất cầm tay (dòng tên nhòe) */
  hoiThiBangTay: { tay: () => <To w={58} h={42} c="#FFF6DC" r={-6}><rect x={-25} y={-38} width={50} height={34} fill="none" stroke="#D8A030" strokeWidth={2.4} /><text x={0} y={-26} fontFamily={F} fontWeight={900} fontSize={7} fill="#C8281E" textAnchor="middle">GIẢI NHẤT</text><ellipse cx={0} cy={-16} rx={18} ry={4} fill="#1A1A3A" opacity={0.7} /></To> },
  /** tờ bằng giải nhất rõ tên (Uyên đặt lại lên bàn) */
  hoiThiBangRo: { tay: () => <To w={58} h={42} c="#FFF6DC" r={-6}><rect x={-25} y={-38} width={50} height={34} fill="none" stroke="#D8A030" strokeWidth={2.4} /><text x={0} y={-26} fontFamily={F} fontWeight={900} fontSize={7} fill="#C8281E" textAnchor="middle">GIẢI NHẤT</text><text x={0} y={-15} fontFamily={F} fontWeight={800} fontSize={4.6} fill="#1A1A3A" textAnchor="middle">NGUYỄN THỊ UYÊN</text></To> },
  /** phiếu chấm điền sẵn cầm tay */
  hoiThiPhieuTay: { tay: () => <To w={40} h={54} c="#FBFAF4" r={-10}>{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M-16 ${-44 + i * 8} h20`} stroke="#5A5A6A" strokeWidth={1.4} /><text x={12} y={-42 + i * 8} fontFamily={F} fontWeight={800} fontSize={5.4} fill="#D81E28">9</text></g>)}</To> },
  /** thư mời đỏ */
  hoiThiThiep: { tay: () => <To w={40} h={52} c="#B8141E" r={-8}><rect x={-17} y={-48} width={34} height={44} fill="none" stroke={KIM} strokeWidth={1.6} /><text x={0} y={-32} fontFamily={F} fontWeight={900} fontSize={6} fill={KIM} textAnchor="middle">THƯ MỜI</text></To> },
  /** bà Mến giơ tập: phiếu điền sẵn trên, tập bằng in sẵn dưới */
  hoiThiTapBang: { tay: () => <g><To w={60} h={44} c="#FFF6DC" r={8}><rect x={-26} y={-40} width={52} height={36} fill="none" stroke="#D8A030" strokeWidth={2.4} /><text x={0} y={-26} fontFamily={F} fontWeight={900} fontSize={7} fill="#C8281E" textAnchor="middle">GIẢI NHẤT</text></To><g transform="translate(-14 -20)"><To w={40} h={52} c="#FBFAF4" r={-12}>{[0, 1, 2, 3].map((i) => <text key={i} x={6} y={-38 + i * 9} fontFamily={F} fontWeight={800} fontSize={6} fill="#D81E28">9,5</text>)}</To></g></g> },
  /** hòm áo gỗ ôm trước ngực */
  hoiThiHom: { truoc: () => <g strokeLinejoin="round"><rect x={52} y={188} width={96} height={64} fill="#7A4A2A" stroke={L} strokeWidth={3} /><path d="M52 206 H148" stroke="#5A3218" strokeWidth={2.4} /><rect x={94} y={196} width={12} height={12} fill="#C8A04A" stroke={L} strokeWidth={1.6} /><path d="M56 188 Q100 176 144 188" fill={AO_CHAU} stroke={L} strokeWidth={2} /></g> },
};
