import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanDo, DienThoai, Gach, GiayTay, ManSo, ManTin, MamGach, Nen, Oi, Quang, r01, SoTK, TEN, useHas, XeMay } from "./DatVuongChung";
import { Dien } from "./DatVuongDien";
import { DA_MAC, DA_THUYEN, L, len, vach } from "./DatVuongNguoi";

/* ẢNH CẬN tập "Thầy phán đất ấy vượng": màn điện thoại ảnh sổ của Mạc · bàn bếp giấy tờ gom tiền · viên gạch bọc vải điều · bản đồ địa chính trên máy tính
 * · nhật ký cuộc gọi và tin nhắn bố · viên gạch "LÔ 7 · TIỀM" dưới gầm ban. Mọi giao diện tự vẽ, không logo. */
/** bàn tay cầm điện thoại từ dưới lên (gốc = tâm điện thoại) */
const TayCam: React.FC<{ x: number; y: number; s: number; da: string; ao: string }> = ({ x, y, s, da, ao }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-120 700 Q-140 420 -60 300 L80 300 Q150 420 150 700Z" fill={ao} stroke={L} strokeWidth={8} /><path d="M-150 260 Q-190 120 -140 40 Q-100 0 -80 60 L-60 300 Z" fill={da} stroke={L} strokeWidth={7} /><path d="M140 300 Q200 200 190 60 Q170 20 150 60 L120 300Z" fill={da} stroke={L} strokeWidth={7} /><path d="M-80 300 Q0 360 120 300 L110 260 H-70Z" fill={da} stroke={L} strokeWidth={7} /></g>;
const CanCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const Z = (x: number, y: number, s: number, c: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`}>{c}</g>;
  return <g>
    {/* 7 · màn điện thoại Mạc: ảnh sổ đỏ chụp xa, chữ không đọc được; sơ đồ quả đồi chia ô, ô số 7 tô vàng; nền điện mờ */}
    {has("so") && <g>{Z(-300, -400, 1.5, <Dien gio="ngay" />)}<rect x={-300} y={-300} width={1680} height={2600} fill="#2A1E14" opacity={0.55} /><TayCam x={560} y={1300} s={1.6} da={DA_MAC} ao="#F2F2EE" /><DienThoai x={560} y={900} s={1.75} r={-3} sang={0.3}><ManSo /></DienThoai><Oi k={0.5} /></g>}
    {/* 8b · bàn bếp nhìn từ trên: sổ tiết kiệm, giấy chuyển nhượng ruộng, giấy vay viết tay ba trăm triệu, xấp tiền buộc chun dưới bóng đèn */}
    {has("giay") && <g><Nen c={["#5A3A22", "#6A4428", "#5A3A22"]} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${i * 260 - 100} Q540 ${i * 260 - 140} 1380 ${i * 260 - 90}`} stroke="#4A2E1A" strokeWidth={6} fill="none" opacity={0.6} />)}<Quang x={540} y={700} r={900} k={0.5} c="#FFC070" />
      <SoTK x={300} y={620} s={1.4} r={-12} /><GiayTay x={760} y={700} s={1.3} r={8} kieu="ruong" /><GiayTay x={480} y={1280} s={1.4} r={-3} kieu="vay" />
      <g transform="translate(830 1320) rotate(12)">{vach(5).map((_, i) => <g key={i}><rect x={-140 + i * 4} y={-60 - i * 10} width={280} height={120} rx={6} fill={i % 2 ? "#BFE0F0" : "#7FB8DC"} stroke={L} strokeWidth={4} /></g>)}<path d="M-40 -110 V30 M40 -110 V30" stroke="#E8B83A" strokeWidth={8} /></g><Oi k={0.6} /></g>}
    {/* 10b · cận viên gạch đầu móng bọc vải điều, tên sơn trắng, trên mâm đồng giữa những viên khác */}
    {has("gach") && <g><Nen c={["#2A140C", "#3A1C10", "#2A140C"]} /><Quang x={540} y={900} r={800} k={0.55} c="#FFB060" /><MamGach x={540} y={1300} s={2.2} n={12} bo={[0, 1, 2, 3]} /><Gach x={540} y={1330} s={2.3} ten={TEN[3]} boc /><Oi k={0.6} /></g>}
    {/* 14b · màn hình máy tính: bản đồ địa chính, cả quả đồi một thửa tô xanh, "RSX · THỬA 214 · 1 SỔ" */}
    {has("bando") && <g><Nen c={["#2A2A30", "#3A3A42", "#2A2A30"]} /><rect x={20} y={360} width={1040} height={1060} rx={24} fill="#141418" stroke={L} strokeWidth={10} /><g transform="translate(60 400)"><BanDo w={960} h={980} /></g><g transform={`translate(${720 + Math.sin(f / 20) * 30} ${980 + Math.cos(f / 24) * 20})`}><path d="M0 0 L0 56 L14 42 L26 66 L36 60 L24 38 L44 36Z" fill="#FFF" stroke={L} strokeWidth={3} /></g><Quang x={540} y={900} r={700} k={0.25} c="#CDE6FF" /><Oi k={0.5} /></g>}
    {/* 17 · nhá nhem, lề đường quê: tay Thuyên cầm điện thoại, bảy cuộc gọi đi không trả lời, tin nhắn bố "đang ở điện thầy, tối nói"; xe máy dựng */}
    {has("tin") && <g><Nen c={["#2A1E44", "#6A3E5E", "#C0705A"]} y={1100} /><path d="M-300 1000 Q300 960 1380 990 V2300 H-300Z" fill="#2A3A30" /><path d="M-300 1500 L1380 1350 V1700 L-300 1900Z" fill="#3A3A40" /><XeMay x={820} y={1600} s={0.9} mau="#C8C4BC" toi /><TayCam x={480} y={1260} s={1.5} da={DA_THUYEN} ao="#2E3E5A" /><DienThoai x={480} y={880} s={1.6} r={-4} sang={0.45}><ManTin hien={len(f, 0, 150, 0, 1)} /></DienThoai><Oi k={0.55} /></g>}
    {/* 25b · cận dưới gầm ban: viên gạch "LÔ 7 · TIỀM" nằm giữa những viên khác, ánh nến hắt qua mép yếm đỏ */}
    {has("gam2") && <g><Nen c={["#100806", "#1A0C08", "#100806"]} /><path d="M-300 1500 H1380 V2300 H-300Z" fill="#3A2418" />{vach(8).map((_, i) => <Gach key={i} x={-60 + (i % 4) * 340} y={1520 - Math.floor(i / 4) * 200 + (i % 2) * 20} s={1.4} ten={TEN[(i % 10) + 1]} boc toi={0.45} />)}<Gach x={540} y={1640} s={2.1} ten={TEN[0]} boc toi={0.05} /><path d="M-300 -300 H1380 V520 Q540 600 -300 520Z" fill="#B8221A" stroke={L} strokeWidth={8} /><path d="M-300 500 Q540 580 1380 500" stroke="#E8B83A" strokeWidth={14} fill="none" /><Quang x={540} y={700} r={700} k={0.4} c="#FFB060" />{vach(6).map((_, i) => <circle key={i} cx={(r01(i, 2) * 1080 + f * 0.4) % 1080} cy={800 + r01(i, 3) * 600} r={3} fill="#FFD8A0" opacity={0.4} />)}<Oi k={0.6} /></g>}
  </g>;
};
export const CAN_BG: Record<string, BgTap> = {
  datVuongCan: {
    label: "Ảnh cận tập Thầy phán đất ấy vượng: màn điện thoại ảnh sổ đỏ chụp xa, bàn bếp giấy tờ gom tiền, viên gạch đầu móng bọc vải điều, bản đồ địa chính một thửa, tin nhắn bố, gạch dưới gầm ban",
    variants: { so: "điện thoại ảnh sổ + sơ đồ lô", giay: "bàn bếp: sổ tiết kiệm, giấy ruộng, giấy vay", gach: "cận viên gạch bọc vải điều", bando: "màn hình bản đồ một thửa", tin: "cuộc gọi đi, tin nhắn bố", gam2: "gạch LÔ 7 dưới gầm ban" },
    render: (v) => <CanCanh variant={v} />,
  },
};
