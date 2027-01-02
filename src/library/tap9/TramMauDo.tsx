import React from "react";
import type { DoTap } from "./kieu";
import { GayTre, KhucGo, KhucTram, ManhTram } from "./TramMauChung";

/* Áo mũ, đồ cầm tay của tập "Khúc trầm Mẫu trôi về". Khóa bắt đầu bằng "tramMau". Cách dùng: ./kieu.ts */
const L = "#2B2233";
/** Miệng NGHIÊM khi nói (miệng nói mặc định của Character trông như cười, sai ở câu buồn, giận). Vẽ trên cùng, che nét miệng cũ bằng màu da.
 *  Người mang món này KHÔNG bật talk; miệng tự mấp máy suốt cảnh (cảnh thoại chỉ có lời của người ấy). */
const mieng = (da: string): DoTap => ({ truoc: ({ f }) => { const o = f < 4 ? 0 : Math.max(0, Math.sin(f / 2.6)) * (0.6 + 0.4 * Math.sin(f / 7)); return <g><rect x={86} y={102} width={28} height={11} rx={6} fill={da} />{o < 0.05 ? <path d="M90 109 Q100 105 110 109" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" /> : <path d={`M89 109 Q100 ${103 - o * 3} 111 109 Q100 ${106 + o * 13} 89 109Z`} fill="#4A1E24" stroke={L} strokeWidth={2.5} strokeLinejoin="round" />}</g>; } });
/** ĐẦU QUAY LƯNG: tai hai bên, gáy lộ da dưới chân tóc, nếp tóc chải, búi có dây buộc (Character chỉ vẽ một khối tròn màu tóc) */
const sau = (da: string): DoTap => ({ dau: ({ back }) => back ? <g strokeLinejoin="round" strokeLinecap="round">
  <ellipse cx={49} cy={92} rx={9} ry={15} fill={da} stroke={L} strokeWidth={2.6} /><ellipse cx={151} cy={92} rx={9} ry={15} fill={da} stroke={L} strokeWidth={2.6} /><path d="M50 84 q4 8 0 16 M150 84 q-4 8 0 16" stroke="#B07A5A" strokeWidth={2} fill="none" />
  <path d="M72 126 Q86 116 92 124 Q100 114 108 124 Q114 116 128 126 Q118 140 100 141 Q82 140 72 126Z" fill={da} stroke={L} strokeWidth={2.6} />
  <path d="M100 141 V150" stroke={L} strokeWidth={2} />
  <g stroke="#FFFFFF" strokeOpacity={0.22} strokeWidth={2.6} fill="none">{[64, 78, 92, 108, 122, 136].map((x) => <path key={x} d={`M${x} 46 Q${x + (x - 100) * 0.25} 84 ${x + (x - 100) * 0.1} 118`} />)}</g>
  <g stroke="#000" strokeOpacity={0.18} strokeWidth={2.6} fill="none">{[71, 85, 100, 115, 129].map((x) => <path key={x} d={`M${x} 42 Q${x + (x - 100) * 0.28} 84 ${x + (x - 100) * 0.12} 120`} />)}</g>
</g> : null });
export const DO: Record<string, DoTap> = {
  tramMauMiengCau: mieng("#D2A07A"), tramMauMiengThan: mieng("#C8946C"), tramMauMiengKhe: mieng("#D8AE8E"), tramMauMiengMen: mieng("#F3D7BE"),
  tramMauSauD2A07A: sau("#D2A07A"), tramMauSauC8946C: sau("#C8946C"), tramMauSauD8AE8E: sau("#D8AE8E"), tramMauSauF3D7BE: sau("#F3D7BE"), tramMauSauE6BE9A: sau("#E6BE9A"), tramMauSauEBC6A4: sau("#EBC6A4"),
  tramMauSauCE9C74: sau("#CE9C74"), tramMauSauE8C09C: sau("#E8C09C"), tramMauSauD8AC88: sau("#D8AC88"), tramMauSauD8A880: sau("#D8A880"), tramMauSauEFCBAC: sau("#EFCBAC"), tramMauSauC48E64: sau("#C48E64"), tramMauSauDDB088: sau("#DDB088"),
  tramMauSauD6A880: sau("#D6A880"), tramMauSauC8936A: sau("#C8936A"), tramMauSauB98058: sau("#B98058"),
  /** quai nón lụa tím nhạt của nón lá Huế (Cau) */
  tramMauNonHue: { dau: ({ back }) => back ? null : <path d="M56 70 Q60 122 100 132 Q140 122 144 70" stroke="#B89AD0" strokeWidth={4} fill="none" /> },
  /** cổ đứng, hàng khuy áo dài cũ của mệ Khế */
  tramMauKhanKhe: { than: ({ back }) => back ? null : <g><path d="M88 128 V142 H112 V128" fill="#3E3050" stroke={L} strokeWidth={2.5} /><path d="M112 146 Q124 160 132 176" stroke="#2E2440" strokeWidth={3} fill="none" />{[154, 166, 178].map((y) => <circle key={y} cx={118 + (y - 150) * 0.5} cy={y} r={3} fill="#D8C8A0" stroke={L} strokeWidth={1} />)}</g> },
  /** gậy tre (mệ Khế đứng, dáng hold) */
  tramMauGay: { tay: () => <GayTre x={0} y={0} s={0.42} /> },
  /** khúc trầm ôm trước ngực (thầy Thân lên bậc điện) */
  tramMauOmTram: { truoc: ({ f }) => <g transform={`translate(100 214) rotate(${-6 + Math.sin(f / 20) * 1.5}) scale(.36)`}><KhucTram x={0} y={0} chu={1} uot={false} /></g> },
  /** khúc gỗ dó bọc bao tải ôm trước người */
  tramMauOmBao: { truoc: () => <g transform="translate(100 216) rotate(-4) scale(.34)"><KhucGo x={0} y={0} bao /></g> },
  /** khúc trầm đen ôm (Cau nhận từ tay bố) */
  tramMauOmDen: { truoc: () => <g transform="translate(100 214) rotate(4) scale(.34)"><KhucTram x={0} y={0} chu={0} uot={false} /></g> },
  /** mảnh trầm năm ngoái cầm tay */
  tramMauManh: { tay: () => <g transform="translate(0 -10) scale(.22)"><ManhTram x={0} y={0} /></g> },
  /** dao cau cán gỗ */
  tramMauDao: { tay: () => <g transform="translate(0 -6) rotate(-30)"><path d="M-4 0 V-44 Q14 -50 16 -30 L6 0Z" fill="#D8DEE4" stroke={L} strokeWidth={2.5} strokeLinejoin="round" /><rect x={-6} y={0} width={12} height={34} rx={4} fill="#7A4A2A" stroke={L} strokeWidth={2.5} /></g> },
  /** phong bì trả tiền */
  tramMauPhongBi: { tay: () => <g transform="translate(0 -18) rotate(-8)"><rect x={-30} y={-18} width={60} height={38} fill="#F6F0DC" stroke={L} strokeWidth={2.5} /><path d="M-30 -18 L0 4 L30 -18" stroke={L} strokeWidth={2} fill="none" /><path d="M-18 10 H8" stroke="#B8281E" strokeWidth={3} /></g> },
  /** ba nén nhang cầm tay */
  tramMauNhang: { tay: () => <g>{[-6, 0, 6].map((k) => <g key={k}><path d={`M${k * 0.4} 6 L${k} -60`} stroke="#B83A2A" strokeWidth={3} /><circle cx={k} cy={-61} r={3} fill="#FF7A3A" /></g>)}</g> },
};
