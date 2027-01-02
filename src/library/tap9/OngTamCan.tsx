import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BAC, BAC_S, BoRuong, CaiCay, CongDen, DienThoai, KiemGo, LuongCay, ManClip, Mo, NamGao, Nen, Oi, Quang, SanGach, Suong, TRANG, TRANG_D, Troi, TuongDen, useHas, XomXa, len, r01 } from "./OngTamChung";
import { DA_TAM, DA_TUOI, DA_VAN, L, Roi, vach } from "./OngTamNguoi";

/* ẢNH CẬN tập "Ông Tám cày ruộng hầu Quan lớn": hai bàn tay ghì chuôi kiếm sát bụng (áo nâu ở sân / áo trắng thêu rồng trên chiếu), kiếm gỗ rơi trên gạch,
 * mũi kiếm sát luống cày đêm trăng, kiếm cắm thẳng đầu bờ ruộng (điềm 1), tay rửa kiếm ở mương, chân trần dính bùn + tay chỉ xuống luống (mơ),
 * nắm gạo đặt vào tay bà Tươi, bàn tay vịn cày bùn lật đen bóng với cổng đền phía sau, điện thoại xem lại clip. */
/** bàn tay từ mép khung vào: gốc = chỗ cầm, r = góc cánh tay (0: tay từ dưới lên), ao = màu tay áo */
const Tay: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, da = DA_TAM, ao = "#6A4A32", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-70 160 L-80 900 H80 L70 160Z" fill={ao} stroke={L} strokeWidth={7} />
    <path d="M-60 170 Q-80 60 -40 0 Q0 -20 30 0 Q70 60 60 170Z" fill={da} stroke={L} strokeWidth={7} />
    <path d="M-40 4 Q-50 -40 -20 -46 Q0 -40 0 -10 M0 -10 Q4 -60 30 -56 Q50 -40 30 0" fill={da} stroke={L} strokeWidth={6} />
    {children}
  </g>
);
/** bàn tay NẮM quanh chuôi (nhìn ngang): gốc = tâm nắm tay; r góc cánh tay */
const TayNam: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string }> = ({ x, y, s = 1, r = 0, da = DA_TAM, ao = "#6A4A32" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
    <path d="M-60 60 L-80 700 H80 L60 60Z" fill={ao} stroke={L} strokeWidth={7} />
    <path d="M-70 40 Q-80 -40 -30 -60 Q30 -70 70 -30 Q90 20 60 70 Q0 90 -70 40Z" fill={da} stroke={L} strokeWidth={7} />
    {[-40, -14, 12, 38].map((c, i) => <path key={c} d={`M${c} ${-30 + i * 4} q14 -18 30 -4 q6 14 -6 26`} stroke={L} strokeWidth={4.5} fill="none" strokeLinecap="round" />)}
    <path d="M-62 30 Q-40 50 -10 60" stroke={L} strokeWidth={4} fill="none" />
  </g>
);
/** thân áo trắng thêu rồng bạc nhìn gần (không đầu): gốc = giữa ngực, rộng ~900 */
const NgucAoRong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <path d="M-440 -200 Q0 -320 440 -200 L470 900 H-470Z" fill={TRANG} stroke={L} strokeWidth={8} /><path d="M-440 -120 Q0 180 440 -120 L450 -60 Q0 260 -450 -60Z" fill={TRANG_D} stroke={L} strokeWidth={6} /><path d="M-420 -100 Q0 180 420 -100" stroke={BAC} strokeWidth={8} fill="none" />
  <path d="M-260 560 Q-300 380 -120 330 Q80 290 60 180 Q40 100 170 60" stroke={BAC} strokeWidth={28} fill="none" strokeLinecap="round" /><path d="M-260 560 Q-300 380 -120 330 Q80 290 60 180 Q40 100 170 60" stroke="#5E7A94" strokeWidth={8} fill="none" strokeDasharray="12 16" /><path d="M160 40 l50 10 l-20 40Z" fill={BAC} stroke="#5E7A94" strokeWidth={4} />
  {[[-200, 470], [-60, 320], [50, 200]].map(([a, b], i) => <path key={i} d={`M${a} ${b} l-30 -30 M${a} ${b} l30 -34`} stroke={BAC} strokeWidth={9} />)}
  {[[300, 500], [-360, 260]].map(([a, b], i) => <path key={i} d={`M${a - 50} ${b} q25 -40 50 0 q25 -40 50 0`} stroke={BAC_S} strokeWidth={10} fill="none" />)}
  <path d="M-470 760 q40 -40 80 0 q40 -40 80 0 q40 -40 80 0 q40 -40 80 0 q40 -40 80 0 q40 -40 80 0 q40 -40 80 0 q40 -40 80 0 q40 -40 80 0 q40 -40 80 0 q40 -40 80 0" stroke={BAC} strokeWidth={9} fill="none" />
</g>;
/** thân áo cánh nâu nhìn gần (không đầu) */
const NgucAoNau: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-440 -200 Q0 -300 440 -200 L470 900 H-470Z" fill="#6A4A32" stroke={L} strokeWidth={8} /><path d="M0 -120 V900" stroke="#4A3222" strokeWidth={10} />{[40, 200, 360].map((yy) => <circle key={yy} cx={0} cy={yy} r={12} fill="#D8C8A8" stroke={L} strokeWidth={4} />)}<path d="M-420 -60 L-300 60 L-380 160Z" fill="#8A6A48" stroke={L} strokeWidth={5} opacity={0.9} /><rect x={120} y={120} width={130} height={140} fill="#4A3222" stroke={L} strokeWidth={5} opacity={0.6} /></g>;

const CanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 2c + 20 · cận: hai bàn tay nắm chuôi kiếm ghì sát bụng, áo trắng thêu rồng bạc, lưng khom (dáng cày trên chiếu) */}
      {has("tay") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#8A4A32" /><path d="M-300 1400 H1380 V2400 H-300Z" fill="#E2C884" /><path d="M-300 1430 H1380 M-300 1500 H1380 M-300 1580 H1380" stroke="#C8AA66" strokeWidth={4} /><path d="M-300 1420 H1380" stroke="#B8302A" strokeWidth={18} />
        <Quang x={540} y={200} r={900} k={0.5} c="#FFB050" />
        <NgucAoRong x={540} y={700} s={1.05} />
        <KiemGo x={540} y={1180} s={1.6} r={-24} />
        <TayNam x={610} y={1260} s={1.6} r={150} ao={TRANG} /><TayNam x={490} y={1030} s={1.6} r={-150} ao={TRANG} />
        <Oi k={0.45} /></g>}
      {/* 10b · cận hai tay ghì chuôi kiếm gỗ sát bụng, áo cánh nâu (sân đền, học múa) */}
      {has("tayNau") && <g><Troi g="chieu" y={1300} mx={200} my={600} /><SanGach y={1300} />
        <NgucAoNau x={540} y={700} s={1.05} />
        <KiemGo x={540} y={1180} s={1.6} r={-18} />
        <TayNam x={610} y={1260} s={1.6} r={150} /><TayNam x={490} y={1030} s={1.6} r={-150} />
        <Oi k={0.4} /></g>}
      {/* 11 · kiếm gỗ rơi xuống gạch sân, lăn một vòng (chiều) */}
      {has("roi") && <g><Troi g="chieu" y={700} mx={200} my={400} /><SanGach y={700} />
        <Quang x={540} y={1300} r={700} k={0.3} c="#FFC070" />
        <g transform={`translate(${len(f, 0, 40, 440, 560)} ${len(f, 0, 14, 900, 1360)})`}><KiemGo x={0} y={0} s={1.5} r={len(f, 0, 40, 40, 96)} /></g>
        {vach(6).map((_, i) => <ellipse key={i} cx={420 + i * 70} cy={1380 + Math.sin(i) * 10} rx={30 - i * 3} ry={6} fill="#000" opacity={0.15 * len(f, 10, 40, 0, 1)} />)}
        <Oi k={0.4} /></g>}
      {/* 12b · đêm trăng: mũi kiếm gỗ sát mặt đất luống cày, bùn lật ánh lạnh */}
      {has("mui") && <g><Troi g="dem" y={700} mx={820} my={300} /><XomXa y={696} toi s={0.8} /><LuongCay y0={700} n={10} dem />
        <KiemGo x={300 + len(f, 0, 200, 0, 120)} y={700} s={2.0} r={-52} uot />
        <TayNam x={230 + len(f, 0, 200, 0, 120)} y={660} s={1.7} r={-170} />
        <Quang x={820} y={300} r={700} k={0.3} c="#A8C8FF" /><Oi k={0.5} /></g>}
      {/* 15b · sáng sương: kiếm gỗ cắm thẳng xuống luống đất đầu bờ ruộng Thánh, mũi ngập bùn, chuôi hướng lên trời */}
      {has("cam") && <g><Troi g="som" y={1000} mx={820} my={300} /><XomXa y={996} s={0.8} /><TuongDen y={1000} h={240} x0={300} x1={1380} /><LuongCay y0={1000} y1={1300} n={5} /><BoRuong y={1300} h={80} /><LuongCay y0={1380} n={9} />
        <KiemGo x={540} y={1460 + 80 - 560 * 1.9} s={1.9} r={0} bun={0.22} uot />
        {/* bùn dồn quanh mũi */}<path d="M470 1480 Q540 1440 610 1480 Q540 1510 470 1480Z" fill="#5A4638" stroke={L} strokeWidth={4} />
        <Suong y={1100} k={0.5} n={8} /><Oi k={0.3} /></g>}
      {/* 15c · tay Vận rửa kiếm gỗ ở mương nước trước đền, bùn tan ra */}
      {has("rua") && <g><Nen c={["#6A8A6A", "#8AA880", "#C8D8C0"]} y={1200} /><path d="M-300 1000 Q300 960 700 1000 Q1000 1030 1380 990 V2400 H-300Z" fill="#7A9A8A" /><path d="M-300 1200 Q300 1160 700 1200 Q1000 1230 1380 1190 V2400 H-300Z" fill="#A8C4B8" opacity={0.8} />
        {vach(12).map((_, i) => <ellipse key={i} cx={300 + r01(i, 2) * 500 + Math.sin(f / 12 + i) * 10} cy={1500 + r01(i, 3) * 400} rx={80 + r01(i, 4) * 160} ry={14 + r01(i, 5) * 18} fill="none" stroke="#E8F4F0" strokeWidth={3} opacity={0.5} />)}
        <ellipse cx={560} cy={1700} rx={200} ry={60} fill="#3A3028" opacity={0.35} />
        <KiemGo x={300} y={1300} s={1.5} r={-60} uot bun={0.1} />
        <Tay x={760} y={1420} s={1.3} r={-40} da={DA_VAN} ao="#26222C" /><Tay x={420} y={1240} s={1.2} r={150} da={DA_VAN} ao="#26222C" />
        <Oi k={0.35} /></g>}
      {/* 17b · giấc mơ: cận chân trần dính bùn trên bờ ruộng, bàn tay áo trắng chỉ xuống luống cày */}
      {has("chan") && <g><Troi g="som" y={900} mx={820} my={300} /><LuongCay y0={900} y1={1400} n={6} /><BoRuong y={1400} h={200} /><LuongCay y0={1600} n={8} />
        {[[400, 1420, -4], [620, 1440, 6]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-70 -400 L-80 0 Q0 30 80 0 L70 -400Z" fill={TRANG} stroke={L} strokeWidth={7} /><path d="M-70 -400 Q0 -380 70 -400 L74 -300 Q0 -280 -74 -300Z" fill={TRANG_D} stroke={L} strokeWidth={6} /><path d="M-80 0 Q-90 60 -50 90 Q0 110 60 90 Q96 60 80 0Z" fill="#D8A880" stroke={L} strokeWidth={7} />{[-50, -22, 6, 34].map((c) => <ellipse key={c} cx={c} cy={88} rx={12} ry={9} fill="#D8A880" stroke={L} strokeWidth={4} />)}<path d="M-80 20 Q-40 60 0 50 Q50 70 86 30 Q60 110 0 112 Q-60 110 -80 20Z" fill="#2E2420" opacity={0.85} /><path d="M-60 -60 q20 30 40 10 q20 30 30 -10" stroke="#2E2420" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
        <Tay x={820} y={1260} s={1.5} r={-150} da="#E6BC98" ao={TRANG}><path d="M30 -56 L60 90" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d="M30 -56 L60 90" stroke="#E6BC98" strokeWidth={20} strokeLinecap="round" /></Tay>
        <Mo k={0.5} /></g>}
      {/* 26d · hai bàn tay bà Tươi mở, nắm gạo trắng; tay áo trắng ông Tám đặt thêm nắm nữa từ trên xuống */}
      {has("gao") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#E2C884" />{vach(14).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 180} H1380`} stroke="#C8AA66" strokeWidth={4} />)}<path d="M-300 300 H1380" stroke="#B8302A" strokeWidth={22} />
        <Quang x={540} y={700} r={800} k={0.4} c="#FFC070" />
        <NamGao x={440} y={1260} s={1.5} r={-10} da={DA_TUOI} ao="#5A4A5E" /><NamGao x={640} y={1300} s={1.5} r={12} da={DA_TUOI} ao="#5A4A5E" it />
        <g transform={`translate(0 ${len(f, 0, 60, -160, 0)})`}><NamGao x={560} y={900} s={1.35} r={178} da={DA_TAM} ao={TRANG} /></g>
        <Oi k={0.4} /></g>}
      {/* 28 · cận bàn tay ông vịn nạng cày, bùn mới lật lên đen bóng; phía sau là cổng đền */}
      {has("vin") && <g><Troi g="som" y={900} mx={820} my={300} /><XomXa y={896} s={0.8} /><TuongDen y={900} h={240} x0={-300} x1={1380} mai={false} /><CongDen x={700} y={900} s={0.95} /><LuongCay y0={900} y1={1100} n={4} /><BoRuong y={1100} h={60} /><LuongCay y0={1160} n={9} />
        <CaiCay x={200} y={2000} s={2.4} lat />
        <TayNam x={660} y={1180} s={1.9} r={-10} /><TayNam x={760} y={1200} s={1.8} r={20} />
        <Suong y={1000} k={0.35} /><Oi k={0.35} /></g>}
      {/* 27b · điện thoại xem lại clip "ông Tám múa võ" trên mạng, bình luận mới, không ai cười nữa */}
      {has("xem") && <g><Nen c={["#3A3A44", "#5A5A66", "#2A2A30"]} y={1900} /><Quang x={540} y={1000} r={700} k={0.3} c="#D8ECFF" />
        <DienThoai x={540} y={1000} s={2.0} r={0} sang={0.5}><ManClip xem luot="312N lượt xem"><Roi who="tam" x={0} y={110} s={0.7} khom={18} cui={8} mat="xuong" t={[-4, -70]} p={[14, -72]} dai={34} /><KiemGo x={4} y={-70} s={0.36} r={-18} /></ManClip></DienThoai>
        <Tay x={820} y={1660} s={1.6} r={-20} da="#D8A880" ao="#3A3A42" />
        <Oi k={0.45} /></g>}
    </g>
  );
};

export const CAN_BG: Record<string, BgTap> = {
  ongTamCan: {
    label: "Ảnh cận tập Ông Tám cày ruộng (dựng): tay ghì chuôi kiếm, kiếm gỗ rơi/cắm/rửa, mũi kiếm sát luống, chân trần dính bùn, nắm gạo, tay vịn cày, điện thoại xem clip",
    variants: { tay: "hai tay ghì chuôi kiếm, áo trắng thêu rồng (trên chiếu)", tayNau: "hai tay ghì chuôi kiếm gỗ, áo nâu (sân)", roi: "kiếm gỗ rơi lăn trên gạch", mui: "đêm trăng: mũi kiếm sát luống cày", cam: "kiếm cắm thẳng đầu bờ, mũi ngập bùn (điềm 1)", rua: "tay Vận rửa kiếm ở mương", chan: "mơ: chân trần dính bùn, tay chỉ xuống luống", gao: "nắm gạo vào tay bà Tươi, ông đặt thêm", vin: "tay vịn cày, bùn lật đen, cổng đền sau", xem: "điện thoại xem lại clip, bình luận mới" },
    render: (v) => <CanBg variant={v} />,
  },
};
