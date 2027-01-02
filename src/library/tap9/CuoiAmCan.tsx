import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AoGap, DienThoai, GoiVideo, Oi, Quang, TinNhan, TuiNilon, useHas } from "./CuoiAmChung";
import { L, vach } from "./CuoiAmNguoi";

/* ẢNH CẬN của tập cưới âm: màn hình gọi video, nóc tủ túi ni lông có áo khoác, tin nhắn của thầy, hai điện thoại đặt cạnh nhau, chữ ngọng khoanh đỏ.
 * Giao diện điện thoại tự vẽ, không logo; chữ tiếng Việt Be Vietnam Pro. */
/** mặt bàn gỗ / chiếu làm nền cận */
const Ban: React.FC<{ mau?: string; toi?: boolean }> = ({ mau = "#8A5A34", toi }) => (
  <g><rect x={-300} y={-300} width={1680} height={2700} fill={mau} />{vach(14).map((_, i) => <path key={i} d={`M-300 ${i * 170} Q540 ${i * 170 + 30} 1380 ${i * 170}`} stroke="#000" strokeOpacity={0.12} strokeWidth={6} fill="none" />)}
    {toi && <rect x={-300} y={-300} width={1680} height={2700} fill="#0A0A18" opacity={0.45} />}</g>
);
const CanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 4b · điện thoại của mẹ đặt trên mâm cơm, màn hình gọi video: Ngấn cười, áo xanh công nhân */}
      {has("video") && <g><Ban mau="#C8A060" />
        <g transform="translate(220 1500)"><ellipse rx={200} ry={60} fill="#F2EEE2" stroke={L} strokeWidth={5} /><ellipse rx={150} ry={40} fill="#E8D8A0" /></g>
        <g transform="translate(880 1600)"><ellipse rx={110} ry={34} fill="#F2EEE2" stroke={L} strokeWidth={4} /><path d="M-50 -20 L60 -60" stroke="#C8A060" strokeWidth={8} /></g>
        <DienThoai x={540} y={980} s={1.45} r={-3} sang={0.4}><GoiVideo /></DienThoai>
        <Oi k={0.3} /></g>}
      {/* 7b · nóc tủ gỗ: túi ni lông buộc, bên trong áo khoác xanh gấp, bụi; ánh sáng từ dưới hắt lên */}
      {has("tu") && <g><rect x={-300} y={-300} width={1680} height={2700} fill="#C8C0AC" />
        <rect x={-300} y={1300} width={1680} height={1200} fill="#6A3A1A" stroke={L} strokeWidth={8} /><path d="M-300 1300 H1380" stroke="#8A5A2E" strokeWidth={20} />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1360 + i * 60} H1380`} stroke="#4A2410" strokeWidth={3} />)}
        <AoGap x={560} y={1300} s={2.2} /><TuiNilon x={560} y={1310} s={2.4} />
        <g transform="translate(180 1300)"><rect x={-80} y={-180} width={160} height={180} fill="#B8A07A" stroke={L} strokeWidth={5} /><path d="M-80 -120 H80" stroke="#8A7050" strokeWidth={4} /></g>
        {vach(30).map((_, i) => <circle key={i} cx={(i * 97) % 1100} cy={1280 + (i % 4) * 4} r={3} fill="#9A9080" opacity={0.6} />)}
        <Quang x={560} y={1500} r={700} k={0.25} c="#FFF0D0" />
        <Oi k={0.35} /></g>}
      {/* 10c · tối, tay mẹ... cận điện thoại trên chiếu: tin nhắn của thầy (bản nhà gái) */}
      {has("zalo") && <g><Ban mau="#C8A040" toi />
        <DienThoai x={540} y={940} s={1.5} sang={0.7}><TinNhan gai /></DienThoai>
        <Quang x={540} y={940} r={700} k={0.35} c="#BFD8FF" />
        <Oi k={0.4} /></g>}
      {/* 26 · hai điện thoại đặt cạnh nhau trên chiếu đỏ: trái bản nhà gái, phải bản nhà trai */}
      {has("haiDt") && <g><Ban mau="#A8242A" />{vach(16).map((_, i) => <path key={i} d={`M${-300 + i * 110} -300 V2400`} stroke="#D8A848" strokeWidth={4} opacity={0.5} />)}
        <DienThoai x={300} y={960} s={0.95} r={-4} sang={0.6}><TinNhan gai /></DienThoai>
        <DienThoai x={790} y={960} s={0.95} r={4} sang={0.6}><TinNhan gai={false} /></DienThoai>
        <Oi k={0.35} /></g>}
      {/* 26b · cận dòng chữ ngọng trong tin nhắn, khoanh đỏ */}
      {has("nay") && <g><Ban mau="#A8242A" />
        <DienThoai x={540} y={700} s={2.3} sang={0.8}><TinNhan gai sang={1} /></DienThoai>
        <Oi k={0.4} /></g>}
      {f < 0 && null}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  cuoiAmCan: {
    label: "Ảnh cận tập cưới âm: điện thoại gọi video trên mâm cơm, nóc tủ túi ni lông có áo khoác xanh, tin nhắn của thầy trên chiếu tối, hai điện thoại tin nhắn giống nhau đặt cạnh nhau, cận dòng chữ ngọng",
    variants: { video: "điện thoại gọi video trên mâm cơm", tu: "nóc tủ, túi ni lông có áo khoác", zalo: "tin nhắn thầy gửi, tối", haiDt: "hai điện thoại tin nhắn giống nhau", nay: "cận dòng chữ ngọng khoanh đỏ" },
    render: (v) => <CanBg variant={v} />,
  },
};
