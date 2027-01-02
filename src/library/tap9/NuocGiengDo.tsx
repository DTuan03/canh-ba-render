import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { DoTap } from "./kieu";
import { Bat, Chai, DA_KHOI, DA_MEN, DA_NGAT, DA_NHAN, DA_PHON } from "./NuocGiengChung";

/** Áo mũ, đồ cầm tay của tập "Nước giếng Chầu năm mươi nghìn một chai". Khóa bắt đầu bằng "nuocGieng". Cách dùng: ./kieu.ts */
const L = "#2B2233";
/** Miệng NGHIÊM khi nói (miệng nói chung trông như cười). Nói suốt cảnh, tự dừng cuối cảnh. Người mang món này KHÔNG bật talk. */
const Mieng: React.FC<{ da: string; to?: number; buon?: boolean }> = ({ da, to = 1, buon }) => {
  const f = useCurrentFrame(), { durationInFrames: n } = useVideoConfig(), o = f < 5 || f > n - 14 ? 0 : Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7));
  return <g><rect x={86} y={101} width={28} height={16} rx={7} fill={da} />{o < 0.05 ? <path d={buon ? "M90 112 Q100 105 110 112" : "M90 110 H110"} stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" /> : <path d={`M88 112 Q100 ${102 - o * 4} 112 112 Q100 ${105 + o * 15 * to} 88 112Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" />}</g>;
};
const mieng = (da: string, to?: number, buon?: boolean): DoTap => ({ truoc: () => <Mieng da={da} to={to} buon={buon} /> });
/** râu bạc lún phún, ria mỏng của ông Khởi */
const Rau: React.FC = () => <g strokeLinejoin="round"><path d="M88 124 Q100 130 112 124 Q110 140 100 146 Q90 140 88 124Z" fill="#F2EEE6" stroke={L} strokeWidth={2} /><path d="M97 98 Q88 97 82 104 M103 98 Q112 97 118 104" stroke="#F2EEE6" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
/** áo vest sẫm mở cúc của ông Phồn: ve áo, sơ mi trắng, cà vạt đỏ sẫm, bút cài túi */
const Vest: React.FC<{ back: boolean }> = ({ back }) => back ? <path d="M54 138 Q100 126 146 138 L154 266 Q100 276 46 266Z" fill="#2C3346" stroke={L} strokeWidth={3} /> : <g strokeLinejoin="round">
  <path d="M54 138 Q100 126 146 138 L154 266 Q100 276 46 266Z" fill="#2C3346" stroke={L} strokeWidth={3} /><path d="M82 136 L100 196 L118 136Z" fill="#F4F4F0" stroke={L} strokeWidth={2.4} /><path d="M96 146 L104 146 L106 190 L100 200 L94 190Z" fill="#8A1E2E" stroke={L} strokeWidth={2} />
  <path d="M80 134 L72 168 L90 176 L100 200 L84 190 Z M120 134 L128 168 L110 176 L100 200 L116 190Z" fill="#3A4258" stroke={L} strokeWidth={2.4} /><path d="M100 200 V262" stroke={L} strokeWidth={2} /><circle cx={104} cy={222} r={3} fill="#C8C8D0" /><circle cx={104} cy={246} r={3} fill="#C8C8D0" /><path d="M122 186 h18" stroke={L} strokeWidth={2.4} /><path d="M128 176 v12" stroke="#D8B45A" strokeWidth={3} /></g>;
/** khay inox bốn chai nhãn viền vàng, bưng trước bụng */
const Khay: React.FC<{ nghieng?: boolean }> = ({ nghieng }) => { const f = useCurrentFrame(); const r = nghieng ? Math.min(18, f / 2) : 0; return <g transform={`rotate(${r} 100 214)`}><g transform="translate(100 214)">{[-36, -12, 12, 36].map((a, i) => <Chai key={a} x={a} y={0} s={0.2} nhan="vang" r={nghieng && i === 3 ? Math.min(70, f * 2) : 0} />)}</g><path d="M40 214 H160 L152 226 H48Z" fill="#D8DEE4" stroke={L} strokeWidth={2.6} strokeLinejoin="round" /></g>; };
/** điện thoại giơ lên (Ngát, cảnh 31): màn hình sáng */
const DT: React.FC = () => <g><rect x={-14} y={-52} width={30} height={56} rx={5} fill="#1C1E26" stroke={L} strokeWidth={2} /><rect x={-11} y={-48} width={24} height={44} fill="#F4F0E0" /><path d="M-8 -42 h18 M-8 -34 h14 M-8 -26 h18 M-8 -18 h10" stroke="#3A3A5A" strokeWidth={2} /><path d="M-8 -26 h18" stroke="#D8281E" strokeWidth={2.4} /></g>;
export const DO: Record<string, DoTap> = {
  nuocGiengRau: { dau: ({ back }) => back ? null : <Rau /> },
  nuocGiengVest: { than: ({ back }) => <Vest back={back} /> },
  /** tóc Ngát buộc vội: mấy sợi rơi hai bên má */
  nuocGiengToc: { dau: ({ back, f }) => back ? null : <g stroke="#2A1E1C" strokeWidth={3.4} fill="none" strokeLinecap="round"><path d={`M58 70 Q52 100 ${56 + Math.sin(f / 15) * 2} 128`} /><path d={`M142 66 Q150 96 ${146 + Math.sin(f / 17) * 2} 122`} /></g> },
  /** miệng nghiêm theo màu da từng vai */
  nuocGiengMiengPhon: mieng(DA_PHON, 1.2), nuocGiengMiengKhoi: mieng(DA_KHOI, 0.7, true), nuocGiengMiengNgat: mieng(DA_NGAT, 0.85, true), nuocGiengMiengNhan: mieng(DA_NHAN, 0.6), nuocGiengMiengMen: mieng(DA_MEN, 0.8),
  /** cái bát sứt trong tay (dáng hold): rỗng · có nước */
  nuocGiengBatTay: { tay: () => <Bat x={-6} y={8} s={0.28} /> },
  nuocGiengBatNuoc: { tay: () => <Bat x={-6} y={8} s={0.28} nuoc /> },
  /** bát ôm trước ngực (dáng hug) */
  nuocGiengBatOm: { truoc: () => <Bat x={100} y={226} s={0.3} r={-6} /> },
  /** máy tính bỏ túi */
  nuocGiengMayTinh: { tay: ({ f }) => <g><rect x={-18} y={-50} width={36} height={52} rx={4} fill="#3A3E4A" stroke={L} strokeWidth={2} /><rect x={-13} y={-45} width={26} height={11} fill="#B8D8A8" />{[0, 1, 2].map((j) => [0, 1, 2].map((i) => <rect key={`${i}${j}`} x={-13 + i * 9} y={-30 + j * 9} width={7} height={6} fill={(i + j + Math.floor(f / 6)) % 4 === 0 ? "#F2C230" : "#D8DCE4"} />))}</g> },
  /** khay bốn chai nhãn viền vàng; Nghieng = khay nghiêng, chai lăn */
  nuocGiengKhay: { truoc: () => <Khay /> },
  nuocGiengKhayNghieng: { truoc: () => <Khay nghieng /> },
  /** một chai nhãn hồng trong tay */
  nuocGiengChaiTay: { tay: () => <Chai x={0} y={20} s={0.22} /> },
  nuocGiengChaiVang: { tay: () => <Chai x={0} y={20} s={0.22} nhan="vang" /> },
  nuocGiengDT: { tay: () => <DT /> },
};
