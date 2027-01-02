import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BongGao, CayGao, ChongVo, Chu, DaiCu, DenBan, GiayVien, GO, HoaRung, Mo, Moc, Oi, Quang, ToGiay, Troi, TuiVai, useHas, VoMo } from "./BayNamChung";
import { L, len, Roi, useNoi, vach } from "./BayNamNguoi";

/* NHÀ MẸ ĐẺ chị Hà (dựng): nhà ngói ba gian cũ, hiên cột gỗ, bậc thềm xi măng, sân gạch, chum nước, cây cau; gian trong tường vôi xanh cũ, tủ gỗ có CÁI ĐÀI CŨ, bàn học đèn bàn, chồng vở,
 * giường màn tuyn ở góc. NHÀ CẤP BỐN của vợ chồng chị (dựng, bảy năm trước): tường vôi vàng nhạt, giường gỗ sát tường, gối, chăn mỏng, cửa sổ nhìn ra cây bàng, lịch tờ, ảnh cưới nhỏ.
 * Bảng màu: hiên chiều vàng ấm nhưng phủ nhạt (ba năm trước); gian đêm chỉ một quầng đèn bàn; nhà cấp bốn chiều muộn xám ấm, phủ nhạt hơn. */
const XANH = "#B8D0C0", XANH_D = "#98B0A0", VANG = "#E0D4A8", VANG_D = "#C8BA8E";

/** HIÊN NHÀ MẸ ĐẺ nhìn từ sân: mái ngói, cột gỗ, cửa giữa, bậc thềm; chum, cây cau trái */
const Hien: React.FC = () => <g strokeLinejoin="round">
  <Troi g="chieu" y={700} mx={900} my={200} />
  <rect x={-300} y={260} width={1680} height={980} fill={XANH} stroke={L} strokeWidth={5} />
  <path d="M-340 300 L-300 120 H1380 L1420 300Z" fill="#7A4A3A" stroke={L} strokeWidth={6} />{vach(20).map((_, i) => <path key={i} d={`M${-300 + i * 90} 124 L${-330 + i * 90} 300`} stroke="#5A2E26" strokeWidth={4} />)}
  {[80, 1000].map((c) => <g key={c}><rect x={c - 30} y={280} width={60} height={960} fill={GO} stroke={L} strokeWidth={5} /><path d={`M${c - 14} 280 V1240`} stroke="#8A5A34" strokeWidth={8} /></g>)}
  <rect x={400} y={520} width={300} height={720} fill="#3A2A20" stroke={L} strokeWidth={6} /><rect x={400} y={520} width={300} height={720} fill="none" stroke={GO} strokeWidth={14} /><path d="M550 520 V1240" stroke={GO} strokeWidth={8} />
  {[160, 760].map((c) => <g key={c}><rect x={c} y={600} width={180} height={240} fill="#3A4A5A" stroke={GO} strokeWidth={10} />{vach(3).map((_, i) => <path key={i} d={`M${c + 45 + i * 45} 600 V840`} stroke={GO} strokeWidth={6} />)}</g>)}
  <g transform="translate(700 420)"><rect x={-60} y={0} width={120} height={150} fill="#F6F2E6" stroke={L} strokeWidth={3} /><rect x={-60} y={0} width={120} height={30} fill="#C8282E" /><Chu x={0} y={23} s={16} c="#FFF" a="middle" b={800}>THÁNG BA</Chu><Chu x={0} y={120} s={70} c="#2A2A2A" a="middle" b={900}>19</Chu></g>
  <rect x={-300} y={1240} width={1680} height={70} fill="#A8A49C" stroke={L} strokeWidth={5} /><rect x={-300} y={1310} width={1680} height={70} fill="#9A968E" stroke={L} strokeWidth={5} />
  <rect x={-300} y={1380} width={1680} height={1000} fill="#B8644A" />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1420 + i * i * 8} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
  <g transform="translate(-120 1600)"><ellipse rx={110} ry={150} fill="#6A4A3A" stroke={L} strokeWidth={5} /><ellipse cy={-130} rx={80} ry={24} fill="#2A2018" stroke={L} strokeWidth={4} /><path d="M-100 -60 Q0 -30 100 -60" stroke="#4A3028" strokeWidth={6} fill="none" /></g>
  <g transform="translate(1180 1300)"><path d="M-20 0 Q-10 -500 0 -900 L30 -900 Q24 -500 20 0Z" fill="#6A7A4A" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M12 -900 q${-120 + i * 60} ${-80 - (i % 3) * 30} ${-200 + i * 100} ${-40 - (i % 2) * 60}`} stroke="#3E7A38" strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>
  <path d="M-300 1240 L1380 1240" stroke="#000" strokeOpacity={0.2} strokeWidth={3} />
</g>;
/** GIAN TRONG NHÀ MẸ ĐẺ, đêm: chỉ đèn bàn sáng; tủ gỗ với cái đài, bàn học, chồng vở, giường màn ở góc phải; k: độ tối */
const GianDem: React.FC<{ xa?: boolean }> = ({ xa }) => <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={1700} fill="#263238" /><rect x={-300} y={1300} width={1680} height={1100} fill="#2E2A2A" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1330 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.15} strokeWidth={4} />)}
  {/* tủ gỗ, đài, ảnh, phích */}
  <g transform="translate(160 1300)"><rect x={-180} y={-520} width={360} height={520} fill="#3E2A1E" stroke={L} strokeWidth={5} /><path d="M0 -520 V0 M-180 -260 H180" stroke="#2A1810" strokeWidth={5} />{[-90, 90].map((c) => <circle key={c} cx={c} cy={-390} r={8} fill="#8A7A4A" />)}<DaiCu x={0} y={-520} s={0.6} /><rect x={-170} y={-760} width={120} height={160} fill="#F2EEE4" stroke={L} strokeWidth={3} /><path d="M-140 -700 q30 -30 60 0 M-150 -640 h80" stroke="#6A6A8A" strokeWidth={3} fill="none" /><path d="M60 -600 Q50 -720 100 -720 Q150 -720 140 -600Z" fill="#C8302A" stroke={L} strokeWidth={3} /><circle cx={100} cy={-725} r={12} fill="#E8E2D2" stroke={L} strokeWidth={2} /></g>
  {/* giường màn tuyn góc phải */}
  <g transform="translate(1000 1220)"><rect x={-260} y={-560} width={620} height={640} fill="#B8C4C8" opacity={0.42} stroke="#DCE4E8" strokeWidth={3} /><path d="M-260 -560 H360 M-200 -560 V80 M300 -560 V80" stroke="#DCE4E8" strokeWidth={2} opacity={0.5} /><rect x={-240} y={-10} width={580} height={110} fill="#4A3A2E" stroke={L} strokeWidth={4} /><rect x={-230} y={-50} width={560} height={44} fill="#6A6A72" stroke={L} strokeWidth={3} /><path d="M-200 -70 Q-120 -110 -40 -70Z" fill="#8A8A92" stroke={L} strokeWidth={3} /><path d="M-30 -90 Q140 -130 320 -70 V-50 H-30Z" fill="#5A4A5E" stroke={L} strokeWidth={3} /></g>
  {/* bàn học, đèn bàn, chồng vở */}
  <g transform="translate(540 1500)"><rect x={-340} y={-40} width={680} height={30} fill="#6A4A2E" stroke={L} strokeWidth={5} /><path d="M-340 -40 L-320 -90 H320 L340 -40Z" fill="#8A6A44" stroke={L} strokeWidth={4} />{[-300, 300].map((c) => <path key={c} d={`M${c} -10 V260`} stroke="#4A2E1A" strokeWidth={16} />)}<DenBan x={240} y={-90} s={1.1} /><ChongVo x={-200} y={-90} s={1} n={xa ? 9 : 11} /></g>
  <Quang x={780} y={1300} r={520} k={0.3} c="#FFD27A" />
</g>;
/** NHÀ CẤP BỐN chiều muộn: tường vôi vàng, giường gỗ sát tường trái, cửa sổ cây bàng, lịch, ảnh cưới nhỏ; dem: đêm */
const Cap4: React.FC<{ dem?: boolean; mua?: boolean }> = ({ dem, mua }) => <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={1600} fill={dem ? "#3A3430" : VANG} /><path d="M-300 980 H1380" stroke={dem ? "#2A2420" : VANG_D} strokeWidth={10} />
  <g transform="translate(780 300)"><rect x={-150} y={0} width={300} height={320} fill={dem ? "#0E1428" : "#C8D8E0"} stroke={L} strokeWidth={5} /><path d="M0 0 V320 M-150 160 H150" stroke="#6A5A3A" strokeWidth={10} /><rect x={-150} y={0} width={300} height={320} fill="none" stroke="#6A5A3A" strokeWidth={16} />
    {/* cây bàng ngoài cửa sổ: tháng mười một trụi lá (mua) hay lá đỏ */}
    <path d="M-40 320 Q-30 200 -10 120 Q0 60 30 20" stroke="#3A2A1E" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-10 120 q-60 -40 -100 -30 M0 70 q60 -40 110 -20 M20 40 q-40 -50 -60 -80" stroke="#3A2A1E" strokeWidth={8} fill="none" strokeLinecap="round" />{!mua && vach(7).map((_, i) => <ellipse key={i} cx={-100 + (i * 47) % 220} cy={20 + (i * 31) % 120} rx={26} ry={14} fill={dem ? "#2A3A2A" : "#8A5A3A"} />)}</g>
  <g transform="translate(300 360)"><rect x={-60} y={0} width={120} height={150} fill="#F6F2E6" stroke={L} strokeWidth={3} /><rect x={-60} y={0} width={120} height={30} fill="#C8282E" /><Chu x={0} y={23} s={15} c="#FFF" a="middle" b={800}>THÁNG MƯỜI MỘT</Chu><Chu x={0} y={120} s={70} c="#2A2A2A" a="middle" b={900}>4</Chu></g>
  <g transform="translate(480 440)"><rect x={-70} y={-50} width={140} height={100} fill="#F2EEE4" stroke={L} strokeWidth={3} /><rect x={-58} y={-38} width={116} height={76} fill="#C8B8A0" /><circle cx={-22} cy={-6} r={12} fill="#E8C0A0" /><circle cx={22} cy={-6} r={12} fill="#D8A880" /><path d="M-40 40 Q-22 10 -4 40 M4 40 Q22 6 40 40" fill="#C8302A" stroke={L} strokeWidth={1.4} /></g>
  <rect x={-300} y={1300} width={1680} height={1100} fill={dem ? "#2A2628" : "#B8A890"} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${1330 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}
  {/* giường gỗ sát tường trái: thành giường, chiếu, gối, chăn */}
  <g transform="translate(0 1300)"><rect x={-300} y={-160} width={900} height={200} fill="#5A3A24" stroke={L} strokeWidth={5} /><path d="M-300 -160 H600 M-300 -40 H600" stroke="#3A2210" strokeWidth={5} /><rect x={-300} y={-200} width={900} height={44} fill="#D8C488" stroke={L} strokeWidth={4} />{vach(14).map((_, i) => <path key={i} d={`M${-280 + i * 64} -200 V-156`} stroke="#C8AA66" strokeWidth={3} />)}<rect x={580} y={-320} width={30} height={360} fill="#4A2E1A" stroke={L} strokeWidth={4} /></g>
  {!dem && <path d="M630 320 L1380 700 V1300 L630 1000Z" fill="#FFF2D0" opacity={0.12} />}
  {dem && <Quang x={780} y={460} r={400} k={0.35} c="#C8DCFF" />}
</g>;

const NhaBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  const o = (ai: string) => (has(ai) && has("noi") ? noi : 0);
  /** 9: hiên nhà mẹ đẻ, chị Hà gầy rộc ngồi bậc thềm, xấp giấy viện bên cạnh; bà Đoan ngồi đếm tiền trong túi vải */
  const HienCanh = ({ ai }: { ai?: "ha" | "doan" }) => { const z = ai ? 1.6 : 1, cx = ai === "ha" ? 760 : ai === "doan" ? 320 : 540; return <g transform={`translate(${540 - cx * z} ${1560 - 1560 * z + (ai ? 80 : 0)}) scale(${z})`}>
    <Hien />
    <Roi who="doan" x={320} y={1620} s={1.7} ngoi e="sad" mieng="sad" mat={ai === "doan" ? "mo" : "xuong"} o={o("doan")} nhin={4} dau={ai === "doan" ? 2 : 10} cui={ai === "doan" ? 0 : 10} t={[260, 1480]} p={[380, 1470]} />
    <TuiVai x={320} y={1520} s={0.8} mo />
    <g transform="translate(300 1440) rotate(-12)"><rect x={-28} y={-16} width={56} height={30} rx={3} fill="#8AB8C8" stroke={L} strokeWidth={2} /></g>
    <Roi who="doan" x={320} y={1620} s={1.7} ngoi chiTay t={[260, 1480]} p={[380, 1470]} />
    <Roi who="haGay" x={760} y={1640} s={1.75} ngoi e="sad" mieng="sad" mat={ai === "ha" ? "mo" : "xuong"} o={o("ha")} tham nhin={-6} dau={-3} t={[700, 1500]} p={[800, 1520]} />
    <GiayVien x={800} y={1560} s={0.85} r={-4} />
    <g transform="translate(930 1560)"><rect x={-40} y={-120} width={80} height={120} rx={6} fill="#F2EEE4" stroke={L} strokeWidth={3} /><path d="M-30 -90 H30 M-30 -60 H20" stroke="#C8302A" strokeWidth={3} /><rect x={-36} y={-20} width={72} height={14} fill="#3A8AC8" /></g>
  </g>; };
  return (
    <g>
      {/* 9 · 9d · 9e: hiên nhà mẹ đẻ, ba năm trước */}
      {has("hien") && <g><HienCanh ai={has("ha") ? "ha" : has("doan") ? "doan" : undefined} />{has("moc2") && <Moc chu="BA NĂM TRƯỚC" nho="Năm thứ bảy sốt" />}<Mo k={0.14} /><Oi k={0.4} /></g>}
      {/* 16 · tối, bàn học: chị chấm bài dưới đèn bàn, đài tắt trên tủ; chị dừng bút, ngẩng lên nghe */}
      {has("ban") && !has("ha") && <g><GianDem />
        <Roi who="haOm" x={540} y={1860} s={1.9} quy e="neutral" mieng="neutral" mat="mo" tham nhin={-5} dau={len(f, 30, 70, 6, -10)} cui={len(f, 30, 70, 14, 0)} t={[430, 1660]} p={[650, 1660]} />
        <VoMo x={540} y={1640} s={0.36} r={-4} cham={0.6} />
        <Roi who="haOm" x={540} y={1860} s={1.9} quy chiTay t={[430, 1660]} p={[650, 1660]} />
        <g transform="translate(650 1660) rotate(-40)"><rect x={-7} y={-150} width={14} height={120} rx={5} fill="#C8302A" stroke={L} strokeWidth={2} /></g>
        <Mo k={0.24} /><Oi k={0.6} /></g>}
      {/* 16c · toàn gian tối: chị nhỏ giữa quầng đèn, bóng tối bốn bề, tiếng hát ở đâu cũng là nó */}
      {has("ban2") && <g><g transform="translate(140 300) scale(0.74)"><GianDem xa /><Roi who="haOm" x={540} y={1860} s={1.9} quy e="neutral" mieng="neutral" mat="to" tham nhin={6} dau={-8} t={[430, 1660]} p={[650, 1660]} /></g>
        <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0C12" opacity={0.55} /><Quang x={540} y={1300} r={700} k={0.55} c="#FFD27A" />
        {vach(5).map((_, i) => <path key={i} d={`M${-100 + i * 300} ${600 + Math.sin(f / 18 + i) * 40} q60 -30 120 0 q60 30 120 0`} stroke="#F2D48A" strokeWidth={3} fill="none" opacity={0.25 + 0.2 * Math.sin(f / 9 + i)} />)}
        <Mo k={0.2} /><Oi k={0.6} /></g>}
      {/* 16d · cận chị thì thào, bút rời tay, mắt tìm trong bóng tối */}
      {has("ban") && has("ha") && <g><g transform="translate(-540 -900) scale(2)"><GianDem /></g>
        <Roi who="haOm" x={520} y={2300} s={3.2} e="sad" mieng="sad" mat="mo" o={o("ha")} tham nhin={8} dau={-6} />
        <Quang x={1000} y={900} r={700} k={0.5} c="#FFD27A" />
        <Mo k={0.24} /><Oi k={0.6} /></g>}
      {/* 16e · bà Đoan trong màn, ngái ngủ trả lời */}
      {has("giuong") && <g><g transform="translate(-900 -600) scale(1.9)"><GianDem /></g>
        <Roi who="doan" x={540} y={2000} s={2.4} quy e="neutral" mieng="neutral" mat="xuong" o={o("doan")} nhin={-6} dau={12} them={{ headwear: undefined }} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#B8C4C8" opacity={0.3} />{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 150} -300 V2300`} stroke="#DCE4E8" strokeWidth={2} opacity={0.4} />)}{vach(14).map((_, i) => <path key={i} d={`M-300 ${-300 + i * 190} H1380`} stroke="#DCE4E8" strokeWidth={2} opacity={0.4} />)}
        <Mo k={0.24} /><Oi k={0.6} /></g>}
      {/* 18 · nhà cấp bốn, chiều: Tuyên ngồi mép giường đặt tờ giấy lên gối; chị Hà nằm quay mặt vào tường; bé Nụ bảy tuổi đứng ở cửa */}
      {has("cap4") && !has("tuyen") && !has("lung") && <g><Cap4 mua />
        <rect x={1060} y={400} width={320} height={900} fill="#C8B890" stroke={GO} strokeWidth={18} /><Quang x={1200} y={900} r={300} k={0.3} c="#FFF2D0" />
        <Roi who="nu7" x={1180} y={1290} s={1.0} e="sad" mieng="sad" mat="mo" nhin={-8} />
        <g transform="translate(230 1150)"><path d="M-20 -60 Q-30 -120 20 -130 Q80 -136 90 -80 L100 -40 H-20Z" fill="#E8E2D2" stroke={L} strokeWidth={3} /><ToGiay x={60} y={-90} s={0.6} r={-8} /></g>
        <Roi who="haOm" x={520} y={1180} s={1.35} ng={-90} lung />
        <path d="M250 1040 Q400 1000 760 1030 L780 1180 Q500 1200 240 1170Z" fill="#7A8AA8" stroke={L} strokeWidth={4} /><path d="M300 1070 Q500 1050 740 1070" stroke="#5A6A88" strokeWidth={4} fill="none" />
        <Roi who="tuyen" x={700} y={1660} s={1.75} quy e="sad" mieng="sad" mat="xuong" nhin={-5} dau={10} cui={16} t={[600, 1500]} p={[790, 1500]} />
        {has("moc4") && <Moc chu="BẢY NĂM TRƯỚC" nho="Năm thứ ba sốt" />}
        <Mo k={0.32} /><Oi k={0.45} /></g>}
      {/* 18b · cận Tuyên da sạm, giọng khàn, nhìn xuống */}
      {has("cap4") && has("tuyen") && <g><g transform="translate(-400 -800) scale(1.8)"><Cap4 mua /></g>
        <Roi who="tuyen" x={560} y={2300} s={3.2} e="sad" mieng="sad" mat="xuong" o={o("tuyen")} nhin={-6} dau={6} tham />
        <Mo k={0.32} /><Oi k={0.5} /></g>}
      {/* 18c · cận lưng chị Hà quay vào tường, tay nắm mép chăn; tường vôi sát mặt */}
      {has("cap4") && has("lung") && <g><rect x={-300} y={-300} width={1680} height={2600} fill={VANG} />{vach(5).map((_, i) => <path key={i} d={`M${-100 + i * 300} -300 q30 600 -20 1400`} stroke={VANG_D} strokeWidth={8} fill="none" opacity={0.4} />)}
        <rect x={-300} y={1500} width={1680} height={900} fill="#D8C488" />{vach(12).map((_, i) => <path key={i} d={`M${-280 + i * 150} 1500 V2300`} stroke="#C8AA66" strokeWidth={4} />)}
        <g transform="translate(-100 1760)"><path d="M-40 -120 Q-60 -240 40 -260 Q160 -270 180 -160 L200 -80 H-40Z" fill="#E8E2D2" stroke={L} strokeWidth={4} /></g>
        <Roi who="haOm" x={1300} y={1560} s={2.9} ng={-90} lung />
        <path d="M400 1200 Q800 1140 1380 1200 V1600 Q800 1660 380 1600Z" fill="#7A8AA8" stroke={L} strokeWidth={5} /><path d="M500 1280 Q800 1240 1300 1280" stroke="#5A6A88" strokeWidth={5} fill="none" />
        <g transform="translate(470 1330)"><circle r={34} fill="#E4C2A4" stroke={L} strokeWidth={3.5} /><path d="M-26 -8 q10 -20 24 -18 M-10 -22 q12 -16 26 -10 M8 -26 q14 -6 24 4" stroke={L} strokeWidth={3} fill="none" /><path d="M-30 20 q20 14 50 4" stroke="#5A6A88" strokeWidth={6} fill="none" /></g>
        <Mo k={0.32} /><Oi k={0.5} /></g>}
      {/* 19 · đêm, chị Hà ngủ trên gối, mặt ướt; hình mờ cây gạo hoa đỏ rụng đầy sân hiện trên tường */}
      {has("ngu") && <g><Cap4 dem mua />
        <g opacity={0.35 + 0.08 * Math.sin(f / 20)}><g transform="translate(200 -200) scale(0.62)"><CayGao x={700} y={1500} s={1.1} mua="hoa" mo /><HoaRung x={700} y={1560} r={420} n={30} /></g></g>
        <g transform="translate(120 1140)"><path d="M-20 -60 Q-30 -120 30 -130 Q160 -140 180 -70 L190 -20 H-20Z" fill="#E8E2D2" stroke={L} strokeWidth={3} /></g>
        <Roi who="haOm" x={560} y={1190} s={1.4} ng={-90} e="sad" mieng="sad" mat="khoc" tham nhin={0} />
        <path d="M280 1060 Q500 1010 820 1040 L840 1200 Q560 1230 270 1190Z" fill="#5A6A88" stroke={L} strokeWidth={4} />
        <Quang x={780} y={460} r={500} k={0.4} c="#C8DCFF" />
        <Mo k={0.3} /><Oi k={0.55} /></g>}
      {/* 20 · sáng, cận gối: một cánh hoa gạo đỏ tươi nằm trên gối; cửa sổ phía sau, cây bàng tháng mười một trụi lá */}
      {has("goi") && <g><rect x={-300} y={-300} width={1680} height={2600} fill={VANG} />
        <g transform="translate(700 100) scale(1.6)"><rect x={-150} y={0} width={300} height={320} fill="#DCE8F0" stroke={L} strokeWidth={5} /><path d="M0 0 V320 M-150 160 H150" stroke="#6A5A3A" strokeWidth={10} /><rect x={-150} y={0} width={300} height={320} fill="none" stroke="#6A5A3A" strokeWidth={16} /><path d="M-40 320 Q-30 200 -10 120 Q0 60 30 20" stroke="#3A2A1E" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-10 120 q-60 -40 -100 -30 M0 70 q60 -40 110 -20 M20 40 q-40 -50 -60 -80 M-110 90 q-20 -30 -10 -60 M110 50 q30 -20 20 -60" stroke="#3A2A1E" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
        <rect x={-300} y={900} width={1680} height={1500} fill="#D8C488" />{vach(12).map((_, i) => <path key={i} d={`M${-280 + i * 150} 900 V2400`} stroke="#C8AA66" strokeWidth={4} />)}
        <g transform="translate(540 1500)"><path d="M-420 -40 Q-440 -360 -200 -400 Q0 -430 200 -400 Q440 -360 420 -40 Q440 60 300 80 Q0 110 -300 80 Q-440 60 -420 -40Z" fill="#EEE8DA" stroke={L} strokeWidth={5} /><path d="M-380 -200 Q0 -260 380 -200 M-360 -80 Q0 -40 360 -80" stroke="#000" strokeOpacity={0.08} strokeWidth={10} fill="none" /><path d="M-120 -330 Q-60 -250 0 -300 Q60 -340 120 -280" stroke="#000" strokeOpacity={0.08} strokeWidth={16} fill="none" /></g>
        <BongGao x={600} y={1300} s={2.2} r={-20} />
        <path d="M-300 900 L600 1400 L1380 900Z" fill="#FFF2D0" opacity={0.18} />
        <Mo k={0.3} /><Oi k={0.35} /></g>}
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  bayNamNha: {
    label: "Nhà mẹ đẻ chị Hà (dựng): hiên nhà ngói bậc thềm (người ngồi y≈1620); gian trong đêm bàn học, đài cũ, giường màn; nhà cấp bốn bảy năm trước: giường sát tường, cửa sổ cây bàng",
    variants: { hien: "hiên nhà mẹ đẻ, ba năm trước: chị gầy rộc ngồi bậc thềm cạnh xấp giấy viện, mẹ đếm tiền túi vải", moc2: "thẻ mốc BA NĂM TRƯỚC", ha: "máy dồn vào chị Hà", doan: "máy dồn vào bà Đoan", noi: "người được dồn máy mở miệng theo giọng", ban: "tối, bàn học: chị chấm bài dưới đèn bàn, đài tắt trên tủ, ngẩng lên nghe", ban2: "toàn gian tối, chị nhỏ giữa quầng đèn, tiếng hát ở khắp nhà", giuong: "bà Đoan trong màn ngái ngủ trả lời", cap4: "nhà cấp bốn bảy năm trước: Tuyên đặt giấy lên gối, chị quay mặt vào tường, bé Nụ ở cửa", moc4: "thẻ mốc BẢY NĂM TRƯỚC", tuyen: "cùng cap4: cận Tuyên da sạm nói khàn", lung: "cùng cap4: cận lưng chị quay vào tường, tay nắm chăn", ngu: "đêm chị ngủ, mặt ướt; hình mờ cây gạo hoa đỏ trên tường", goi: "sáng, cận gối: cánh hoa gạo đỏ tươi, cửa sổ cây bàng trụi lá" },
    render: (v) => <NhaBg variant={v} />,
  },
};
