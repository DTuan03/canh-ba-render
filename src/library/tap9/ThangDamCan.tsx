import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanTay, CaiBay, Chu, DA, DA_D, MuoiTieu, Nen, Oi, PhongBi, Quang, ThuocLoBan, To, useHas, XM, XM_D, XM_UOT } from "./ThangDamChung";
import { DA_ME, DA_KIEM, DO_ONG, KIM, L, len, Roi, RongThangDam, vach } from "./ThangDamNguoi";

/* ẢNH CẬN tập "Cầu thang đâm ban thờ": vẽ to, chiếm giữa khung (y 500–1450), để trống dải phụ đề dưới y 1640. */
/** một bàn tay người lớn nhìn từ trên (gốc = cổ tay, ngón hướng lên), có ống tay áo */
const Tay: React.FC<{ x: number; y: number; s?: number; r?: number; da: string; ao: string; vien?: string }> = ({ x, y, s = 1, r = 0, da, ao, vien }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-70 0 Q-80 -70 -60 -120 L-62 -210 Q-62 -230 -44 -230 Q-28 -230 -28 -210 L-26 -150 L-22 -250 Q-22 -270 -4 -270 Q14 -270 14 -250 L14 -150 L22 -240 Q24 -258 40 -256 Q56 -254 54 -236 L50 -140 L66 -200 Q72 -214 86 -210 Q98 -204 94 -188 L72 -90 Q100 -110 120 -100 Q134 -90 124 -74 L70 -10 Q60 10 40 20 H-60Z" fill={da} stroke={L} strokeWidth={7} />
    <path d="M-80 10 H60 L70 200 H-90Z" fill={ao} stroke={L} strokeWidth={7} />{vien && <path d="M-80 10 H60 L62 34 H-82Z" fill={vien} stroke={L} strokeWidth={4} />}
  </g>
);
const Can: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const nenXm = (uot?: boolean) => <g><rect x={-300} y={-300} width={1680} height={2700} fill={uot ? XM_UOT : XM} />{vach(30).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={(i * 251) % 1920} r={3 + (i % 3)} fill={XM_D} opacity={0.5} />)}</g>;
  const nenDa = <g><rect x={-300} y={-300} width={1680} height={2700} fill={DA} />{[0, 1].map((i) => <path key={i} d={`M${-300} ${560 + i * 900} H1380`} stroke={DA_D} strokeWidth={10} />)}<path d="M540 -300 V2400" stroke={DA_D} strokeWidth={10} /><MuoiTieu x={0} y={0} w={1080} h={1920} n={140} i={9} /><path d="M100 300 L500 300 L200 1300Z" fill="#FFF" opacity={0.25} /></g>;
  return (
    <g>
      {/* 6d · cận thước Lỗ Ban kéo dài trên mặt bậc: cung đỏ chữ to đứng đúng mép bậc trên cùng */}
      {has("thuoc") && (() => { const keo = len(f, 0, 90, 60, 240); return <g>{nenXm()}{/* mép bậc */}<path d="M-300 1100 H1380 V1180 H-300Z" fill={XM_D} stroke={L} strokeWidth={6} /><path d="M-300 1180 H1380 V2400 H-300Z" fill={XM} />
        <ThuocLoBan x={-40} y={1050} s={5} r={0} dai={keo} chu /><Oi k={0.45} /></g>; })()}
      {/* 8b · cận: cái bay viết ngày tháng cạnh dấu bàn tay nhỏ trên xi măng ướt */}
      {has("bay") && (() => { const n = len(f, 10, 110, 0, 1); return <g>{nenXm(true)}<BanTay x={430} y={820} s={3.0} uot ngay={n} />{n < 1 && <g transform={`translate(${380 + n * 420} 1260)`}><CaiBay x={0} y={0} s={2.6} r={150} /><Tay x={30} y={-210} s={1.3} r={160} da={DA_KIEM} ao="#4A5A3A" /></g>}<Oi k={0.45} /></g>; })()}
      {/* 22b · cận: bàn tay giá Ông (ống tay áo đỏ thêu kim tuyến) đặt lên ô đá góc, giữ yên */}
      {has("tayDa") && <g>{nenDa}<Tay x={700} y={1280} s={2.4} r={-12} da={DA_ME} ao={DO_ONG} vien={KIM} /><g transform="translate(560 1720) scale(2)"><RongThangDam /></g><Oi k={0.5} /></g>}
      {/* 23b · cận: dưới tấm đá, lớp xi măng còn nguyên một bàn tay trẻ con và hàng chữ ngày tháng */}
      {has("tayNgay") && <g>{nenXm()}<path d="M-300 -300 H1380 V180 H-300Z M-300 1500 H1380 V2400 H-300Z" fill={DA} /><path d="M-300 180 H1380 M-300 1500 H1380" stroke={L} strokeWidth={8} /><MuoiTieu x={0} y={0} w={1080} h={180} n={20} i={3} /><BanTay x={430} y={760} s={3.0} ngay={1} /><Quang x={540} y={850} r={600} k={0.25} c="#FFF2D0" /><Oi k={0.5} /></g>}
      {/* 13b · cận: ví vải của mẹ mở trống, cạnh mảnh giấy ghi chín mươi triệu */}
      {has("vi") && <g>{nenXm()}<g transform="translate(400 900) rotate(-8)" strokeLinejoin="round"><path d="M-260 -160 H260 V160 H-260Z" fill="#7A2E3A" stroke={L} strokeWidth={8} /><path d="M-240 -140 H240 V-20 H-240Z" fill="#4A1A24" /><path d="M-260 -160 Q0 -230 260 -160" fill="none" stroke={L} strokeWidth={6} /></g>
        <g transform="translate(720 1300) rotate(10)"><rect x={-220} y={-140} width={440} height={280} fill="#F6F2E4" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M-190 ${-90 + i * 60} H190`} stroke="#B8C4D8" strokeWidth={3} />)}<Chu x={0} y={20} s={74} c="#1E2A6A" a="middle" b={800}>90.000.000</Chu></g><Oi k={0.45} /></g>}
      {/* 24 · cận: phong bì đặt trên bậc đá, chữ viết tay "Trả bà Khuyến" */}
      {has("phongBi") && <g>{nenDa}<g transform="translate(540 1000) scale(3.2) rotate(-6)"><PhongBi x={0} y={0} s={1} chu="" /></g><Chu x={540} y={1040} s={60} c="#1E2A6A" a="middle" b={700}>Trả bà Khuyến</Chu><Oi k={0.45} /></g>}
      {/* 24c · ông Kiệm ngồi bệt trên chiếu nghỉ, hai tay ôm đầu */}
      {has("omDau") && <g><Nen c={["#B8B4AA", "#C8C4BA", "#D8D4CA"]} y={1300} />{nenDa}<Roi who="kiemTran" x={540} y={1500} s={2.8} ngoi e="sad" mieng="sad" mat="nham" cui={10} t={[470, 1080]} p={[610, 1080]} gt={-1} gp={1} /><Oi k={0.5} /></g>}
      {/* 10b gần: lịch tờ khoanh ngày 16 tháng Chạp */}
      {has("lich") && <g><Nen c={["#C8B888", "#D8C898", "#E0D0A0"]} y={1900} /><g transform="translate(540 900) scale(2.6)"><rect x={-130} y={-170} width={260} height={340} fill="#FFF" stroke={L} strokeWidth={4} /><rect x={-130} y={-170} width={260} height={60} fill="#C82A26" /><Chu x={0} y={-128} s={26} c="#FFF" a="middle" b={800}>THÁNG 1</Chu><Chu x={0} y={50} s={130} c="#1E2A6A" a="middle" b={900}>23</Chu><Chu x={0} y={120} s={22} c="#C82A26" a="middle" b={700}>16 tháng Chạp</Chu><ellipse cx={0} cy={110} rx={100} ry={26} fill="none" stroke="#C82A26" strokeWidth={5} strokeDasharray={600} strokeDashoffset={len(f, 10, 50, 600, 0)} /></g><Oi k={0.45} /></g>}
    </g>
  );
};
export const CAN_BG: Record<string, BgTap> = {
  thangDamCan: {
    label: "Ảnh cận tập Cầu thang đâm ban thờ: thước Lỗ Ban trên bậc, bay viết ngày cạnh bàn tay trẻ con trên xi măng, tay áo đỏ đặt lên đá, bàn tay dưới tấm đá, ví rỗng và tờ giấy 90 triệu, phong bì trả tiền, ông thợ ôm đầu, lịch khoanh ngày",
    variants: { thuoc: "thước Lỗ Ban", bay: "bay viết ngày", tayDa: "tay áo đỏ trên ô đá", tayNgay: "bàn tay + ngày dưới đá", vi: "ví rỗng, giấy 90 triệu", phongBi: "phong bì Trả bà Khuyến", omDau: "ông thợ ôm đầu", lich: "lịch khoanh ngày" },
    render: (v) => <Can variant={v} />,
  },
};
