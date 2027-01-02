import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, DienThoai, ManApp, ManShop, ManVideo, Nen, Oi, Quang, useHas } from "./TranVuChung";
import { L, len, vach } from "./TranVuNguoi";

/* ẢNH CẬN của tập Trấn Vũ: vỉ thuốc và nhiệt kế, màn hình điện thoại (chuyển tiền, lưu tên, gõ số, trang bán hàng, gọi video). Màn hình tự vẽ, không logo, không tên ngân hàng thật. */
/** bàn tay cầm điện thoại từ dưới lên: gốc = giữa đáy máy, s cỡ */
const TayCam: React.FC<{ x: number; y: number; s?: number; da?: string }> = ({ x, y, s = 1, da = "#EEC6A4" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-120 420 Q-150 160 -190 40 Q-200 0 -170 -10 Q-140 -14 -130 30 L-100 120" fill={da} stroke={L} strokeWidth={8} /><path d="M120 420 Q150 200 180 120 Q194 80 172 60 L196 -60 Q200 -90 176 -94 Q152 -96 148 -66 L130 60" fill={da} stroke={L} strokeWidth={8} /><path d="M-130 420 Q-120 200 -60 140 H80 Q130 200 140 420Z" fill={da} stroke={L} strokeWidth={8} /></g>
);
const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 4c · cận bàn con dưới đèn ngủ: vỉ thuốc đã bóc hết, nhiệt kế vạch đỏ quá 39, khăn ướt vắt thành chậu */}
      {has("thuoc") && <g transform="translate(-140 -380) scale(1.26)"><Nen c={["#1A1418", "#2A2026", "#3A2C2A"]} y={1200} /><Quang x={800} y={500} r={900} k={0.6} c="#FFC070" /><path d="M-300 1000 H1380 V2300 H-300Z" fill="#8A5A32" /><path d="M-300 1000 H1380" stroke={L} strokeWidth={10} />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1080 + i * 160} Q540 ${1060 + i * 162} 1380 ${1090 + i * 160}`} stroke="#7A4A28" strokeWidth={5} fill="none" />)}
        <g transform="translate(330 1280) rotate(-10)"><rect x={-200} y={-90} width={400} height={180} rx={18} fill="#D8DCE0" stroke={L} strokeWidth={7} />{vach(10).map((_, i) => <g key={i}><circle cx={-150 + (i % 5) * 75} cy={-36 + Math.floor(i / 5) * 72} r={26} fill="#F6F8FA" stroke="#9AA0A8" strokeWidth={4} /><path d={`M${-166 + (i % 5) * 75} ${-46 + Math.floor(i / 5) * 72} l30 18`} stroke="#9AA0A8" strokeWidth={3} /></g>)}</g>
        <g transform="translate(560 1560) rotate(6)"><rect x={-260} y={-22} width={520} height={44} rx={22} fill="#F6F8FA" stroke={L} strokeWidth={6} /><rect x={-240} y={-8} width={len(f, 0, 50, 200, 330)} height={16} rx={8} fill="#E84A4A" />{vach(9).map((_, i) => <path key={i} d={`M${-150 + i * 40} -22 v14`} stroke="#5A5A62" strokeWidth={3} />)}<Chu x={110} y={-36} s={38} c="#F2F4F6" b={800}>39</Chu><path d={`M${90} -22 v-8`} stroke="#E84A4A" strokeWidth={4} /></g>
        <g transform="translate(800 1240)"><path d="M-150 0 Q-150 120 0 130 Q150 120 150 0Z" fill="#E8EEF2" stroke={L} strokeWidth={6} /><ellipse rx={150} ry={36} fill="#BFD8E4" stroke={L} strokeWidth={6} /><path d="M-60 -10 Q0 -60 60 -10 Q20 20 -60 -10Z" fill="#F6F2E6" stroke={L} strokeWidth={4} /></g>
        <Oi k={0.45} /></g>}
      {/* 5c · cận màn hình: chuyển 500.000đ lễ xem, gõ tên lưu người nhận "Cô Doan xem" */}
      {has("luu") && <g><Nen c={["#F2D8B0", "#E8C49A", "#D8A87A"]} y={1900} /><rect x={-300} y={-300} width={1680} height={2600} fill="#6A3A30" opacity={0.5} /><DienThoai x={540} y={980} s={1.62} sang={0.4}><ManApp kieu="luu" go={len(f, 40, 130, 0, 1)} /></DienThoai><TayCam x={540} y={1500} s={1.6} /><Oi k={0.3} /></g>}
      {/* 21b · cận màn hình: gõ số tài khoản 0139, đến số thứ tư thì hiện "Người nhận đã lưu: Cô Doan xem" */}
      {has("app") && (() => { const go = len(f, 6, 54, 0.25, 1), hien = f > 56 ? Math.min(1, (f - 56) / 8) : 0; return <g><Nen c={["#14181E", "#1E2228", "#2A2A30"]} y={1900} /><DienThoai x={540} y={980} s={1.62} sang={0.6}><ManApp kieu="go" go={go} nhay={hien} /></DienThoai><TayCam x={540} y={1500} s={1.6} />{hien > 0 && <Quang x={540} y={760} r={420} k={0.25 * hien} c="#FFE070" />}<Oi k={0.4} /></g>; })()}
      {/* 23b · cận màn hình: trang bán hàng, đúng thanh kiếm rắn quấn đế rùa, 420.000đ, miễn phí giao hàng */}
      {has("shop") && <g><Nen c={["#14181E", "#1E2228", "#2A2A30"]} y={1900} /><DienThoai x={540} y={980} s={1.62} sang={0.6}><ManShop /></DienThoai><TayCam x={540} y={1500} s={1.6} /><Oi k={0.4} /></g>}
      {/* 27b · cận màn hình gọi video: bố đội mũ bảo hộ, im lặng, nhìn xuống */}
      {has("bo") && <g><Nen c={["#0E0C14", "#1A1620", "#241E28"]} y={1900} /><DienThoai x={540} y={980} s={1.62} sang={0.5}><ManVideo im /></DienThoai><TayCam x={540} y={1500} s={1.6} da="#D6A47E" /><Oi k={0.5} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  tranVuCan: {
    label: "Ảnh cận: vỉ thuốc bóc hết và nhiệt kế; màn điện thoại tự vẽ (chuyển tiền lưu tên người nhận, gõ số tài khoản hiện người nhận đã lưu, trang bán kiếm trên mạng, gọi video với người bố đội mũ bảo hộ)",
    variants: { thuoc: "vỉ thuốc, nhiệt kế 39, chậu khăn", luu: "màn lưu tên người nhận", app: "màn gõ số, hiện người nhận đã lưu", shop: "trang bán kiếm 420.000đ", bo: "gọi video, bố im lặng" },
    render: (v) => <Can variant={v} />,
  },
};
