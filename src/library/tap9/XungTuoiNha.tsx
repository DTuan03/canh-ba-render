import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, GiayNo, Nen, Oi, Quang, SoDo, Troi, useHas } from "./XungTuoiChung";
import { L, Roi, useNoi, vach } from "./XungTuoiNguoi";

/* NHÀ ANH HỰU (dựng): nhà cấp bốn mái tôn ven thị trấn Quảng Hòa, tường quét vôi xanh nhạt, nền gạch hoa, bàn uống nước gỗ, bàn thờ gia tiên nhỏ trên giá,
 * lọ đào Tết, lịch tờ; hiên có bậc thềm xi măng, sân gạch, cổng sắt, xe máy cũ. Mâm lễ giải xung bọc giấy bóng kính buộc lạt. */
const TUONG = "#B8D0C0", TUONG_D = "#98B0A0";
/** gian nhà trong: bàn nước giữa, bàn thờ nhỏ, lọ đào, cửa ra hiên bên phải. toi: chiều tối đèn tuýp */
const Trong: React.FC<{ toi?: boolean; sau?: boolean }> = ({ toi, sau }) => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1600} fill={toi ? "#7A9488" : TUONG} /><path d="M-300 900 H1380" stroke={TUONG_D} strokeWidth={8} />
    {/* bàn thờ gia tiên nhỏ trên giá */}
    <g transform="translate(300 420)"><rect x={-170} y={0} width={340} height={30} fill="#6A3A1E" stroke={L} strokeWidth={4} /><rect x={-90} y={-200} width={180} height={190} fill="#8A2A1E" stroke={L} strokeWidth={4} /><rect x={-70} y={-180} width={140} height={150} fill="#E8D8B0" stroke={L} strokeWidth={3} /><circle cy={-120} r={30} fill="#9A8A7A" /><path d="M-40 -60 Q0 -90 40 -60 V-30 H-40Z" fill="#6A5A4A" />{[-140, 140].map((c) => <g key={c} transform={`translate(${c} 0)`}><rect x={-12} y={-50} width={24} height={50} rx={6} fill="#E8302A" stroke={L} strokeWidth={3} /><Quang x={0} y={-25} r={60} k={0.6} c="#FF5A3A" /></g>)}<path d="M-30 0 Q-34 -30 0 -32 Q34 -30 30 0Z" fill="#B8862E" stroke={L} strokeWidth={3} transform="translate(0 0)" /></g>
    {/* lịch tờ, lọ đào */}
    <g transform="translate(640 300)"><rect x={-70} y={0} width={140} height={180} fill="#F6F2E6" stroke={L} strokeWidth={4} /><rect x={-70} y={0} width={140} height={36} fill="#C8282E" /><Chu x={0} y={28} s={20} c="#FFF" a="middle" b={800}>{sau ? "THÁNG TƯ" : "THÁNG GIÊNG"}</Chu><Chu x={0} y={140} s={84} c="#C8282E" a="middle" b={900}>{sau ? "12" : "8"}</Chu></g>
    {!sau && <g transform="translate(940 900)"><path d="M-50 0 Q-60 -120 0 -130 Q60 -120 50 0Z" fill="#3A6AA8" stroke={L} strokeWidth={4} /><path d="M0 -120 Q-60 -300 -160 -400 M0 -130 Q40 -320 140 -440 M-40 -240 Q-120 -260 -180 -320" stroke="#5A3A2A" strokeWidth={8} fill="none" />{vach(22).map((_, i) => <circle key={i} cx={-170 + ((i * 53) % 330)} cy={-200 - ((i * 37) % 240)} r={11} fill={i % 3 ? "#F2A0B8" : "#E86A90"} stroke={L} strokeWidth={1.6} />)}</g>}
    {/* cửa ra hiên */}
    <rect x={1020} y={360} width={360} height={940} fill={toi ? "#2A3048" : "#F2E8C8"} stroke={L} strokeWidth={6} /><Quang x={1200} y={800} r={400} k={toi ? 0.1 : 0.4} c="#FFF2D0" />
    <rect x={-300} y={1300} width={1680} height={1000} fill="#C8A890" />{vach(9).map((_, i) => <path key={i} d={`M-300 ${1330 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}{vach(10).map((_, i) => <path key={`d${i}`} d={`M${540 + (i - 5) * 100} 1300 L${540 + (i - 5) * 300} 2300`} stroke="#000" strokeOpacity={0.06} strokeWidth={4} />)}
    {toi && <path d="M300 -300 V-200" stroke="#FFF" strokeWidth={8} />}{toi && <rect x={200} y={-200} width={200} height={20} fill="#F8F8F0" opacity={0.9 + 0.05 * Math.sin(f / 3)} />}
  </g>;
};
/** bàn uống nước gỗ thấp: gốc = giữa mép trước, rộng w; am: ấm chén */
const Ban: React.FC<{ x: number; y: number; w?: number; am?: boolean }> = ({ x, y, w = 560, am = true }) => <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
  {[-w / 2 + 30, w / 2 - 30].map((c) => <path key={c} d={`M${c} 0 V180`} stroke="#4A2A18" strokeWidth={22} />)}
  <path d={`M${-w / 2} 0 L${-w / 2 + 40} -60 H${w / 2 - 40} L${w / 2} 0Z`} fill="#8A5A34" stroke={L} strokeWidth={5} /><rect x={-w / 2} y={0} width={w} height={24} fill="#6A4024" stroke={L} strokeWidth={4} />
  {am && <g><path d="M-160 -30 Q-170 -100 -120 -100 Q-70 -100 -80 -30Z" fill="#E8E4DA" stroke={L} strokeWidth={4} /><path d="M-80 -70 q24 -6 30 -24" stroke={L} strokeWidth={6} fill="none" />{[-30, 20].map((c) => <path key={c} d={`M${c - 18} -30 L${c - 14} -56 H${c + 14} L${c + 18} -30Z`} fill="#F4F2EA" stroke={L} strokeWidth={3} />)}</g>}
</g>;
/** hiên nhà nhìn từ sân: mái tôn, tường vôi, cửa, bậc thềm hai bậc, sân gạch đỏ, cổng sắt xa; g: giờ */
const Hien: React.FC<{ g?: "ngay" | "toi" | "som" }> = ({ g = "ngay" }) => {
  const toi = g === "toi";
  return <g strokeLinejoin="round">
    <Troi g={toi ? "dem" : g === "som" ? "som" : "ngay"} y={600} />
    <rect x={-300} y={180} width={1680} height={1060} fill={toi ? "#4A5E58" : TUONG} stroke={L} strokeWidth={5} />
    <path d="M-340 220 L-300 100 H1380 L1420 220Z" fill={toi ? "#3A4048" : "#8A9AA8"} stroke={L} strokeWidth={6} />{vach(18).map((_, i) => <path key={i} d={`M${-300 + i * 100} 104 L${-320 + i * 100} 220`} stroke="#5A6A78" strokeWidth={4} />)}
    <rect x={300} y={420} width={480} height={820} fill={toi ? "#E8C878" : "#5A3A24"} stroke={L} strokeWidth={6} />{toi && <Quang x={540} y={800} r={500} k={0.5} c="#FFD890" />}
    {[-160, 920].map((c) => <g key={c}><rect x={c} y={460} width={260} height={300} fill={toi ? "#E8C878" : "#3A4A5A"} stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <path key={i} d={`M${c + 40 + i * 60} 460 V760`} stroke="#5A5A60" strokeWidth={8} />)}</g>)}
    {/* bậc thềm */}
    <rect x={-300} y={1240} width={1680} height={80} fill="#A8A49C" stroke={L} strokeWidth={5} /><rect x={-300} y={1320} width={1680} height={80} fill="#9A968E" stroke={L} strokeWidth={5} />
    <rect x={-300} y={1400} width={1680} height={900} fill={toi ? "#5A3A30" : "#B8644A"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1440 + i * i * 8} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
    {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0E1E" opacity={0.3} />}
  </g>;
};
/** mâm lễ giải xung bọc giấy bóng kính: hoa quả, xôi, sớ đỏ, tiền vàng; lạt buộc; gốc = giữa đáy, rộng ~400·s */
const MamGiai: React.FC<{ x: number; y: number; s?: number; lat?: number }> = ({ x, y, s = 1, lat = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <ellipse cy={0} rx={200} ry={34} fill="#C8A040" stroke={L} strokeWidth={5} />
  <SoDo x={-90} y={-170} s={0.32} r={-6} />{vach(6).map((_, i) => <circle key={i} cx={-10 + (i % 3) * 44} cy={-50 - Math.floor(i / 3) * 40} r={26} fill={["#E8A020", "#5AA040", "#E04A2A"][i % 3]} stroke={L} strokeWidth={3} />)}
  {vach(3).map((_, i) => <rect key={i} x={110} y={-60 - i * 26} width={70} height={24} fill="#F2D23A" stroke="#A8302A" strokeWidth={2} />)}
  <path d="M-200 0 Q-210 -260 0 -300 Q210 -260 200 0" fill="#E8F4FF" opacity={0.25} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={4} />
  <path d={`M-200 -40 Q0 ${-20 - 30 * lat} 200 -40`} stroke="#C8A060" strokeWidth={8} fill="none" /><path d="M0 -300 V-20" stroke="#C8A060" strokeWidth={8} /><path d="M-14 -300 q14 -30 28 0" stroke="#C8A060" strokeWidth={6} fill="none" />
</g>;

const NhaBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  return (
    <g>
      {/* 10 · chiều mùng tám: chị Hựu ngồi lau nước mắt (trái), con gái ôm chồng sách (phải), thầy Ẩn ngồi giữa uống nước, đặt tờ sớ đỏ lên bàn; anh Hựu đứng ở cửa */}
      {has("thay") && <g><Trong />
        <Roi who="huu" x={1150} y={1300} s={1.3} e="sad" mieng="sad" mat="xuong" nhin={-4} />
        <Roi who="an" x={540} y={1460} s={1.55} quy e="neutral" mieng="neutral" mat="mo" nhin={-3} t={[470, 1300]} p={[640, 1360]} />
        <Ban x={540} y={1560} w={620} />
        <SoDo x={660} y={1500} s={0.26} r={80} />
        <Roi who="vo" x={150} y={1780} s={1.8} quy e="cry" mat="khoc" mieng="sad" nhin={3} t={[120, 1390]} />
        <Roi who="con" x={900} y={1800} s={1.8} e="sad" mieng="sad" mat="xuong" nhin={-3} t={[840, 1500]} p={[960, 1500]} />
        <g transform="translate(900 1500)">{vach(5).map((_, i) => <rect key={i} x={-90} y={-30 - i * 26} width={180} height={26} fill={["#3A6AA8", "#E8E2D2", "#C84A3A", "#5AA060", "#E8C24A"][i]} stroke={L} strokeWidth={3} />)}</g>
        <Roi who="con" x={900} y={1800} s={1.8} chiTay t={[840, 1500]} p={[960, 1500]} />
        <Oi k={0.35} /></g>}
      {/* 11 · tối, bậc thềm: anh Hựu ngồi, tay cầm tờ giấy nợ gấp tư mép sờn; Tuân ngồi cạnh */}
      {has("them") && <g><Hien g="toi" />
        <Roi who="huu" x={380} y={1500} s={1.9} ngoi e="sad" mieng="sad" mat="xuong" nhin={2} t={[330, 1400]} p={[450, 1400]} />
        <g transform="translate(392 1390) rotate(-8)"><rect x={-60} y={-80} width={120} height={160} fill="#F2EEE0" stroke={L} strokeWidth={4} /><path d="M0 -80 V80 M-60 0 H60" stroke="#C8C0A8" strokeWidth={3} /><path d="M-50 -60 H40 M-50 -40 H30" stroke="#6A6A8A" strokeWidth={3} /></g>
        <Roi who="huu" x={380} y={1500} s={1.9} chiTay t={[330, 1400]} p={[450, 1400]} />
        <Roi who="tuan" x={760} y={1520} s={1.8} ngoi e="neutral" mieng="neutral" mat="mo" nhin={-5} />
        <Oi k={0.5} /></g>}
      {/* 11b · cận anh Hựu ngồi thềm, không nhìn Tuân, nói nhỏ */}
      {has("huu") && <g><g transform="translate(-540 -700) scale(2)"><Hien g="toi" /></g>
        <Roi who="huu" x={520} y={2050} s={3.2} ngoi e="sad" mieng="sad" mat="xuong" o={has("noi") ? noi : 0} nhin={6} dau={6} />
        <Oi k={0.55} /></g>}
      {/* 15 · ban ngày ngoài hiên: anh Hựu buộc lạt mâm lễ giải xung trên bàn, Tuân chạy vào từ cổng */}
      {has("buoc") && <g><Hien g="ngay" />
        <Ban x={480} y={1560} w={520} am={false} />
        <MamGiai x={480} y={1500} s={0.9} lat={0.6} />
        <Roi who="huu" x={300} y={1820} s={1.9} e="neutral" mieng="neutral" mat="xuong" nhin={5} t={[360, 1520]} p={[520, 1470]} />
        <Roi who="tuan" x={900} y={1700} s={1.5} e="surprised" mieng="neutral" mat="to" nhin={-6} t={[820, 1500]} p={[1000, 1400]} />
        <Oi k={0.3} /></g>}
      {/* 15b · cận anh Hựu tay chững lại trên mâm, hỏi chậm */}
      {has("hoi") && <g><g transform="translate(-300 -800) scale(1.6)"><Hien g="ngay" /></g>
        <MamGiai x={760} y={1860} s={1.3} />
        <Roi who="huu" x={420} y={2300} s={3.0} e="sad" mieng="sad" mat="mo" o={has("noi") ? noi : 0} nhin={5} p={[700, 1640]} />
        <Oi k={0.4} /></g>}
      {/* 15c · cận Tuân đứng trước hiên trả lời (từ chỗ anh Hựu nhìn lên) */}
      {has("tuan") && <g><Troi g="ngay" y={1400} /><rect x={-300} y={1100} width={1680} height={1300} fill="#B8644A" /><rect x={-300} y={900} width={400} height={500} fill="#5A6A5A" /><rect x={820} y={860} width={520} height={560} fill="#8A9AA8" />
        <Roi who="tuan" x={540} y={2280} s={3.2} e="surprised" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={-3} />
        <Oi k={0.35} /></g>}
      {/* 25 · sáng: anh Hựu đứng ngoài hiên nhìn ra đường (lưng), nhà vắng */}
      {has("hien") && <g><Hien g="som" />
        <Roi who="huu" x={640} y={1780} s={2.2} lung />
        <Oi k={0.4} /></g>}
      {/* 25b · người lạ ngồi bàn nước chìa tờ giấy nợ, chị Hựu cúi đầu, anh Hựu ngoài cửa */}
      {has("no") && <g><Trong sau />
        <Roi who="huu" x={1180} y={1300} s={1.3} lung />
        <Roi who="no" x={360} y={1500} s={1.6} quy e="angry" mieng="angry" mat="mo" nhin={4} p={[560, 1320]} />
        <GiayNo x={590} y={1300} s={0.24} r={8} />
        <Ban x={540} y={1580} w={620} />
        <Roi who="vo" x={780} y={1760} s={1.8} quy e="sad" mieng="sad" mat="xuong" cui={10} nhin={-3} />
        <Oi k={0.35} /></g>}
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  xungTuoiNha: {
    label: "Nhà cấp bốn ven thị trấn (dựng): gian trong tường vôi xanh, bàn nước, bàn thờ nhỏ, lọ đào; hiên bậc thềm, sân gạch (người ngồi y≈1500, đứng y≈1800)",
    variants: { thay: "thầy cúng đến nhà, vợ khóc, con ôm sách", them: "tối, hai người ngồi bậc thềm, giấy nợ", huu: "cận tài xế ngồi thềm nói nhỏ", buoc: "buộc mâm lễ giải xung, phụ xe chạy vào", hoi: "cận tài xế tay chững trên mâm", tuan: "cận phụ xe trả lời", hien: "tài xế đứng hiên nhìn ra đường", no: "người lạ đòi nợ, vợ cúi đầu", noi: "người chính mở miệng theo giọng" },
    render: (v) => <NhaBg variant={v} />,
  },
};
export { Nen };
