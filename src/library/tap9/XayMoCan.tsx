import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bao, Chieu, Chu, DienThoai, FONT, KhungTin, MoOng, Nen, Oi, Quang, r01, Ruong, ThanhSat, ThongBao, Troi, useHas } from "./XayMoChung";
import { DA_AT, DA_MEN, DA_VUNG, DA_CHIEU, L, Roi, vach } from "./XayMoNguoi";

/* ẢNH CẬN tập xây lại mộ ông. Tên, số trên giấy tờ đều dựng: cửa hàng "VLXD Hải Lý", người nhận ký "Ất".
 * Thanh sắt ướt (trò của thầy) · tờ giấy viết tay "Trọn gói: 200.000.000" · nắm đất vàng khô vỡ vụn · thông báo tin nhắn bị cắt "Phiếu…" ·
 * ảnh trong máy thím (thầy ngồi uống nước ở sân nhà chú đầu tháng Bảy) · đĩa hoa nải chuối, bàn tay bà Mến đẩy trả phong bì · ảnh chụp phiếu nhập trả 70 bao. */
const Tay: React.FC<{ x: number; y: number; s?: number; r?: number; da: string; ao?: string; nam?: boolean }> = ({ x, y, s = 1, r = 0, da, ao = "#5A6E80", nam }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-60 0 L-80 400 H80 L60 0Z" fill={ao} stroke={L} strokeWidth={6} />
    {nam ? <g><ellipse cx={0} cy={-40} rx={80} ry={66} fill={da} stroke={L} strokeWidth={6} />{[-48, -16, 16, 48].map((c) => <path key={c} d={`M${c} -96 q8 30 0 60`} stroke={L} strokeWidth={4} fill="none" opacity={0.6} />)}<path d="M-80 -30 q-30 -20 -20 -60 q30 -10 40 30" fill={da} stroke={L} strokeWidth={5} /></g>
      : <g><path d="M-62 0 Q-70 -70 -40 -100 L50 -110 Q80 -90 66 0Z" fill={da} stroke={L} strokeWidth={6} />{[-36, -10, 16, 42].map((c, i) => <rect key={c} x={c - 13} y={-200 + Math.abs(i - 1.5) * 10} width={26} height={110} rx={13} fill={da} stroke={L} strokeWidth={5} />)}<path d="M-62 -30 q-40 -30 -30 -80 q20 -6 40 40" fill={da} stroke={L} strokeWidth={5} /></g>}
  </g>
);
/** chữ viết tay nghiêng */
const Viet: React.FC<{ x: number; y: number; s: number; c?: string; b?: number; a?: "start" | "middle"; children: React.ReactNode }> = ({ x, y, s, c = "#1E2A6A", b = 600, a = "start", children }) => <text x={x} y={y} fontFamily={FONT} fontSize={s} fontWeight={b} fill={c} fontStyle="italic" textAnchor={a}>{children}</text>;

const CanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), id = `xayMo-${React.useId().replace(/:/g, "")}`;
  return (
    <g>
      {/* 7 · thanh sắt vừa rút lên khỏi chân mộ: đầu dưới ướt nhẹp, nhỏ giọt xuống cỏ; tay thầy áo nâu cầm */}
      {has("sat") && <g><Troi g="ngay" y={700} /><Ruong y0={640} mua="xanh" /><MoOng x={250} y={1540} s={1.7} kieu="cu" />
        <rect x={-300} y={1500} width={1680} height={900} fill="#6A8A3A" />{vach(60).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1200 - 60} ${1560 + r01(i, 3) * 400} l${-6 + r01(i, 4) * 12} -50`} stroke="#9AC05A" strokeWidth={5} />)}
        <ThanhSat a={[700, 200]} b={[560, 1480]} uot w={34} />
        <Tay x={760} y={420} s={1.5} r={-160} da={DA_CHIEU} ao="#7A5232" />
        <Oi k={0.35} /></g>}
      {/* 10b · tờ giấy viết tay của thầy giữa chiếu cói: dòng cuối "Trọn gói: 200.000.000" */}
      {has("giay") && <g><Chieu q={[[-300, -300], [1380, -300], [1380, 2300], [-300, 2300]]} n={40} v="#B8302A" c="#D8C084" />
        <Quang x={540} y={900} r={800} k={0.45} c="#FFD27A" />
        <g transform="translate(540 940) rotate(-4)"><rect x={-370} y={-520} width={740} height={1040} fill="#000" opacity={0.25} transform="translate(16 18)" /><rect x={-370} y={-520} width={740} height={1040} fill="#F6F2E2" stroke={L} strokeWidth={7} />
          {vach(14).map((_, i) => <path key={i} d={`M-370 ${-420 + i * 70} H370`} stroke="#B8CCE0" strokeWidth={2.4} />)}
          <Viet x={0} y={-440} s={48} b={800} a="middle">Xây lại mộ cụ</Viet>
          {["Đập mộ cũ, xoay hướng", "Đổ móng cao 1m2", "Ốp đá xanh, mái hai tầng", "Lễ động thổ, lễ tạ", "Thợ: anh Ất"].map((t, i) => <Viet key={i} x={-320} y={-330 + i * 78} s={40}>{`- ${t}`}</Viet>)}
          <path d="M-330 120 H330" stroke="#1E2A6A" strokeWidth={3} />
          <rect x={-340} y={170} width={680} height={130} rx={10} fill="#FFE27A" opacity={0.55} />
          <Viet x={-310} y={262} s={64} c="#B8141C" b={800}>Trọn gói: 200.000.000</Viet>
          <Viet x={190} y={420} s={38} a="middle">Chiểu</Viet><path d="M120 450 q30 -40 60 -4 q20 26 50 -10 q20 -20 40 6" stroke="#1E2A6A" strokeWidth={4} fill="none" />
        </g>
        <Oi k={0.4} /></g>}
      {/* 14b · nắm đất vàng khô nứt trong tay Vững, vỡ vụn như bột; dưới là lòng móng đất nứt chân chim */}
      {has("dat") && (() => { const u = (f % 90) / 90; return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#D8B05A" />
        {vach(40).map((_, i) => { const x0 = r01(i, 2) * 1200 - 60, y0 = r01(i, 3) * 1920; return <path key={i} d={`M${x0} ${y0} l${30 + r01(i, 4) * 60} ${-20} l${-10} ${-40} M${x0 + 30} ${y0 - 20} l${40} ${16}`} stroke="#8A6A2A" strokeWidth={5} fill="none" />; })}
        <Quang x={540} y={700} r={900} k={0.3} c="#FFF2C8" />
        <Tay x={540} y={1380} s={2.2} da={DA_VUNG} nam />
        {vach(30).map((_, i) => { const t = (u + r01(i, 5)) % 1; return <circle key={i} cx={400 + r01(i, 6) * 280 + Math.sin(i) * t * 60} cy={1300 + t * 700} r={4 + r01(i, 7) * 10} fill="#C89A42" stroke={L} strokeWidth={1.4} opacity={1 - t * 0.6} />; })}
        <path d="M380 1240 Q540 1180 700 1240 L680 1300 Q540 1260 400 1300Z" fill="#D8B05A" stroke={L} strokeWidth={4} />
        <Oi k={0.35} /></g>; })()}
      {/* 15 · điện thoại trên bờ ruộng sáng lên: thông báo tin nhắn của cửa hàng vật liệu, dòng chữ "Phiếu…" bị cắt */}
      {has("zalo") && <g><Troi g="ngay" y={900} /><Ruong y0={880} mua="ra" />
        <DienThoai x={540} y={1050} s={1.6} r={-6}>
          <rect x={-160} y={-330} width={320} height={660} rx={20} fill="#2A3A5A" /><text x={0} y={-200} fontFamily={FONT} fontSize={74} fontWeight={300} fill="#FFF" textAnchor="middle">10:42</text>
          <ThongBao x={0} y={-60} ten="VLXD Hải Lý" noi="Phiếu…" />
        </DienThoai>
        <Oi k={0.35} /></g>}
      {/* 20 · ảnh trong máy thím: sân nhà chú Ất đầu tháng Bảy, chú ngồi uống nước với ông áo nâu, túi vải */}
      {has("anh") && <g><Troi g="som" y={1200} /><Ruong y0={1100} mua="ra" />
        <DienThoai x={540} y={980} s={2.3} r={4}>
          <defs><clipPath id={id}><rect x={-160} y={-330} width={320} height={660} rx={20} /></clipPath></defs>
          <g clipPath={`url(#${id})`}><rect x={-160} y={-330} width={320} height={660} fill="#1A1A1E" />
            <g transform="translate(-160 -150) scale(0.2963)"><rect x={0} y={0} width={1080} height={1000} fill="#D8D0C0" /><rect x={0} y={0} width={1080} height={420} fill="#C8C0AC" /><rect x={600} y={60} width={320} height={360} fill="#5A4A3A" stroke={L} strokeWidth={6} />
              <rect x={0} y={700} width={1080} height={300} fill="#A8A08E" />
              <rect x={300} y={620} width={480} height={30} fill="#7A5A3A" stroke={L} strokeWidth={5} /><path d="M330 650 V760 M750 650 V760" stroke="#5A3A22" strokeWidth={14} />
              <path d="M480 620 q-6 -40 30 -40 q36 0 30 40Z" fill="#E8E4DA" stroke={L} strokeWidth={4} />
              <Roi who="at" x={230} y={820} s={1.6} ngoi e="happy" mieng="happy" nhin={6} />
              <Roi who="chieu" x={850} y={820} s={1.6} ngoi flip e="happy" mieng="neutral" nhin={-6} />
            </g>
            <rect x={-160} y={-330} width={320} height={60} fill="#000" opacity={0.6} /><text x={-140} y={-292} fontFamily={FONT} fontSize={18} fill="#FFF">‹  Ảnh · 16/8</text>
          </g>
        </DienThoai>
        <Tay x={900} y={1900} s={1.4} r={-30} da="#E4BC98" ao="#C27A8A" />
        <Oi k={0.4} /></g>}
      {/* 22 · trên chiếu: một đĩa hoa, một nải chuối; bàn tay bà Mến đẩy trả phong bì dày */}
      {has("hoa") && <g><Chieu q={[[-300, -300], [1380, -300], [1380, 2300], [-300, 2300]]} n={30} v="#E8B84A" c="#C83A2A" />
        <Quang x={540} y={900} r={800} k={0.45} c="#FFD890" />
        <g transform="translate(330 900) scale(1.6)"><ellipse rx={120} ry={30} fill="#F2F2EE" stroke={L} strokeWidth={4} />{vach(9).map((_, i) => <circle key={i} cx={-80 + (i % 5) * 40} cy={-24 - Math.floor(i / 5) * 30} r={22} fill={i % 2 ? "#FBFBF6" : "#F2E89A"} stroke={L} strokeWidth={2.4} />)}</g>
        <g transform="translate(760 960) scale(1.6)"><ellipse rx={130} ry={30} fill="#C8962E" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M-70 -10 Q${-70 + i * 26} ${-100 - (i % 2) * 12} ${24 + i * 16} -70`} stroke={L} strokeWidth={26} fill="none" strokeLinecap="round" />)}{vach(6).map((_, i) => <path key={i} d={`M-70 -10 Q${-70 + i * 26} ${-100 - (i % 2) * 12} ${24 + i * 16} -70`} stroke="#E8D04A" strokeWidth={19} fill="none" strokeLinecap="round" />)}</g>
        <g transform={`translate(${560 - Math.min(1, f / 50) * 160} 1420) rotate(-8)`}><rect x={-170} y={-90} width={340} height={180} fill="#F6F2E8" stroke={L} strokeWidth={6} /><path d="M-170 -90 L0 10 L170 -90" stroke={L} strokeWidth={4} fill="none" /><rect x={-150} y={-70} width={300} height={10} fill="#3A8A5A" opacity={0.4} /><rect x={-176} y={-40} width={30} height={120} fill="#3A8A5A" opacity={0.5} /></g>
        <Tay x={860 - Math.min(1, f / 50) * 160} y={1560} s={1.5} r={-100} da={DA_MEN} ao="#7A5234" />
        <Oi k={0.4} /></g>}
      {/* 26b · màn hình: ảnh chụp tờ phiếu nhập trả 70 bao xi măng, hoàn tiền mặt, người nhận ký tên Ất */}
      {has("phieu") && <g><Nen c={["#1A1C28", "#24283A", "#1A1C28"]} y={2000} />
        <DienThoai x={540} y={820} s={2.25}>
          <KhungTin ten="VLXD Hải Lý">
            <rect x={-150} y={-230} width={300} height={520} rx={10} fill="#F6F2E2" stroke="#C8CCD4" strokeWidth={2} />
            <text x={0} y={-198} fontFamily={FONT} fontSize={21} fontWeight={900} fill="#1A1C22" textAnchor="middle">PHIẾU NHẬP TRẢ HÀNG</text>
            <text x={0} y={-176} fontFamily={FONT} fontSize={12} fill="#5A5E66" textAnchor="middle">VLXD Hải Lý · ngày 05/11</text>
            <path d="M-136 -164 H136" stroke="#9AA0A8" strokeWidth={1.6} />
            {[["Hàng trả:", "Xi măng PCB40"], ["Số lượng:", "70 bao"], ["Thanh toán:", "Hoàn tiền mặt"]].map(([a, b], i) => <g key={i}><text x={-136} y={-130 + i * 44} fontFamily={FONT} fontSize={15} fill="#3A3E48">{a}</text><text x={136} y={-130 + i * 44} fontFamily={FONT} fontSize={i === 1 ? 22 : 16} fontWeight={800} fill={i === 1 ? "#B8141C" : "#1A1C22"} textAnchor="end">{b}</text></g>)}
            <rect x={-140} y={-62} width={280} height={34} fill="#FFE27A" opacity={0.5} />
            <path d="M-136 10 H136" stroke="#9AA0A8" strokeWidth={1.6} />
            <text x={-136} y={50} fontFamily={FONT} fontSize={15} fill="#3A3E48">Người nhận tiền:</text>
            <text x={60} y={110} fontFamily={FONT} fontSize={40} fontStyle="italic" fontWeight={700} fill="#1E3A8A" textAnchor="middle">Ất</text>
            <path d="M10 124 q20 -30 40 0 q20 26 44 -14 q10 -14 26 4" stroke="#1E3A8A" strokeWidth={3} fill="none" />
            <text x={-136} y={200} fontFamily={FONT} fontSize={13} fill="#5A5E66">Người lập phiếu</text><path d="M-130 240 q20 -20 40 0 q14 14 30 -6" stroke="#1E3A8A" strokeWidth={3} fill="none" />
            <text x={-140} y={315} fontFamily={FONT} fontSize={14} fill="#8A8E96">Đã gửi · chưa xem</text>
          </KhungTin>
        </DienThoai>
        <Oi k={0.4} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  xayMoCan: {
    label: "Ảnh cận tập xây lại mộ ông: thanh sắt ướt nhỏ giọt, tờ giấy trọn gói 200 triệu, nắm đất vàng vỡ vụn, thông báo tin nhắn 'Phiếu…', ảnh trong điện thoại, đĩa hoa nải chuối và tay đẩy trả phong bì, ảnh phiếu nhập trả 70 bao xi măng",
    variants: { sat: "thanh sắt rút lên ướt", giay: "tờ giấy viết tay trọn gói", dat: "nắm đất vỡ vụn", zalo: "thông báo tin nhắn bị cắt", anh: "ảnh thầy ngồi nhà chú trong máy thím", noi: "người chính mở miệng theo giọng cảnh", hoa: "đĩa hoa, nải chuối, đẩy trả phong bì", phieu: "ảnh phiếu nhập trả 70 bao" },
    render: (v) => <CanBg variant={v} />,
  },
};
export { Bao, DA_AT };
