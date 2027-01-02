import React from "react";
import type { DoTap } from "./kieu";
import { DanNguyet, MIENG, NapAm, Tien } from "./CungVanChung";

/** Áo mũ, đồ cầm tay của tập "Cung văn hay nhất vùng hát nhép". Khóa bắt đầu bằng "cungVan". Cách dùng: ./kieu.ts
 *  cungVanMieng<số cảnh story>: miệng nghiêm, tự khớp nhịp giọng của cảnh ấy; script dựng tự gắn. */
const L = "#2B2233";
export const DO: Record<string, DoTap> = {
  ...MIENG,
  /** chòm râu bạc thưa của ông Cử, tách khỏi miệng */
  cungVanRauCu: { dau: ({ back }) => back ? null : <g strokeLinejoin="round"><path d="M92 124 Q100 128 108 124 Q107 146 100 158 Q93 146 92 124Z" fill="#F2EFE8" stroke={L} strokeWidth={2} /><path d="M98 130 L99 150 M102 130 L101 148" stroke="#B8B2A8" strokeWidth={1.6} /></g> },
  /** túi tiền da đen đeo chéo của chị Hảo */
  cungVanTui: { than: ({ back }) => <g strokeLinejoin="round"><path d="M64 136 L140 236" stroke={L} strokeWidth={7} /><path d="M64 136 L140 236" stroke="#C8A050" strokeWidth={3.4} />{!back && <g><path d="M120 222 H162 Q166 250 158 262 H124 Q116 250 120 222Z" fill="#1E1A22" stroke={L} strokeWidth={2.6} /><path d="M120 234 H162" stroke="#C8A050" strokeWidth={2.4} /><circle cx={141} cy={240} r={3} fill="#E8C060" /></g>}</g> },
  /** đàn nguyệt ôm trước ngực: thùng đàn ở bụng phải, cần đàn chéo lên vai trái */
  cungVanDanOm: { truoc: () => <g transform="translate(126 238) rotate(-62)"><DanNguyet s={0.3} /></g> },
  /** tai nghe nhỏ màu trắng ở tai phải, dây luồn vào khăn (thấy rõ ở cận) */
  cungVanTai: { dau: ({ back }) => back ? null : <g><circle cx={150} cy={96} r={7} fill="#F4F4F8" stroke={L} strokeWidth={2} /><path d="M150 103 Q156 120 150 140" stroke="#F4F4F8" strokeWidth={2.4} fill="none" /></g> },
  /** mũ lưỡi trai xám đậm */
  cungVanMu: { dau: ({ back }) => <g strokeLinejoin="round"><path d="M47 74 Q44 22 100 20 Q156 22 153 74 Q100 56 47 74Z" fill="#3A3E48" stroke={L} strokeWidth={3} /><path d="M100 22 V60" stroke="#2A2E36" strokeWidth={2.4} />{!back && <path d="M50 72 Q100 50 150 72 Q160 84 152 90 Q100 66 48 90 Q40 84 50 72Z" fill="#2A2E36" stroke={L} strokeWidth={3} />}</g> },
  /** nắp ấm cầm tay */
  cungVanNap: { tay: () => <NapAm x={0} y={14} s={0.36} /> },
  /** tờ tiền thưởng cầm tay */
  cungVanTien: { tay: () => <Tien x={0} y={-6} s={0.22} r={-70} n={2} /> },
  /** cây bút lông của giá Ông Mười: quản trúc vàng, ngòi đen */
  cungVanBut: { tay: () => <g transform="rotate(-12)" strokeLinejoin="round"><path d="M-4 -64 H4 V40 H-4Z" fill="#E8C048" stroke={L} strokeWidth={2.4} /><path d="M-4 -40 H4 M-4 0 H4" stroke="#A8782A" strokeWidth={2} /><path d="M-5 40 Q-6 56 0 70 Q6 56 5 40Z" fill="#1E1A22" stroke={L} strokeWidth={2} /><path d="M0 -64 q-8 -10 0 -16" stroke="#C8281E" strokeWidth={2.6} fill="none" /></g> },
  /** USB dán băng dính MỘT MÙA, giơ lên */
  cungVanUsb: { tay: () => <g transform="translate(0 -20) rotate(-80)" strokeLinejoin="round"><rect x={-26} y={-10} width={52} height={20} rx={4} fill="#C8CCD4" stroke={L} strokeWidth={2.4} /><rect x={-34} y={-6} width={10} height={12} fill="#8A8E98" stroke={L} strokeWidth={2} /><rect x={-16} y={-12} width={40} height={24} fill="#F4F2EA" stroke={L} strokeWidth={1.6} /><path d="M-12 -2 h30 M-12 4 h22" stroke="#1E2A6A" strokeWidth={2.4} /></g> },
  /** tai nghe chụp đen to (nghe lại băng trong xe) */
  cungVanTaiNghe: { dau: ({ back }) => <g strokeLinejoin="round"><path d="M44 96 Q40 20 100 16 Q160 20 156 96" stroke="#2B2233" strokeWidth={12} fill="none" /><path d="M44 96 Q40 20 100 16 Q160 20 156 96" stroke="#3A3E48" strokeWidth={7} fill="none" />{!back && [40, 160].map((x) => <rect key={x} x={x - 14} y={78} width={28} height={44} rx={10} fill="#22242C" stroke={L} strokeWidth={2.6} />)}</g> },
  /** cặp phách tre cầm tay */
  cungVanPhach: { tay: () => <g transform="rotate(-20)"><rect x={-40} y={-10} width={80} height={20} rx={5} fill="#D8B45A" stroke={L} strokeWidth={2.4} /><path d="M-30 14 L34 28" stroke={L} strokeWidth={6} strokeLinecap="round" /><path d="M-30 14 L34 28" stroke="#C89A4A" strokeWidth={3} strokeLinecap="round" /></g> },
  /** cuốn vở chép văn cầm tay */
  cungVanVo: { tay: () => <g transform="rotate(-8)" strokeLinejoin="round"><rect x={-30} y={-40} width={56} height={74} rx={3} fill="#E8EEF6" stroke={L} strokeWidth={2.6} /><path d="M-22 -26 h40 M-22 -14 h40 M-22 -2 h34 M-22 10 h40 M-22 22 h28" stroke="#3E62B0" strokeWidth={2} /></g> },
};
