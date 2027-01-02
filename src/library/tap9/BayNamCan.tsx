import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BongGao, ButDo, Chu, DaiCu, GiayVien, Mo, Oan, Oi, Quang, TuiVai, useHas, VoMo } from "./BayNamChung";
import { DO, DO_D, KIM, L, len, vach } from "./BayNamNguoi";

/* ẢNH CẬN tập "Bảy năm không ra bệnh": bàn tay đưa oản (7b) · xấp giấy viện trên hiên (9b) · túi vải tiền lẻ (9c) · khăn phủ diện đang khâu dưới đèn dầu (12b) · cái đài cũ nút tắt (16b) ·
 * trang vở chữ học sinh, bút đỏ rơi (17) · cánh hoa gạo kẹp vào trang sách (20b). Màu nền từng ảnh ghi ở biến thể; hồi tưởng phủ nhạt theo mốc. */

/** bàn tay phụ nữ (lòng ngửa, nhìn từ trên) cầm oản đưa ra: gốc = cổ tay; da màu c */
const TayDua: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string; cam?: React.ReactNode }> = ({ x, y, s = 1, r = 0, c = "#EFC6A6", cam }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
  <path d="M-80 0 Q-90 -120 -40 -170 Q40 -200 100 -150 Q130 -100 110 -20 Q60 20 -80 0Z" fill={c} stroke={L} strokeWidth={4} />
  {[[-30, -170, -50, -300], [10, -185, 0, -320], [50, -180, 50, -310], [90, -150, 110, -260]].map(([a, b, cx, cy], i) => <g key={i}><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke={L} strokeWidth={46} fill="none" strokeLinecap="round" /><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke={c} strokeWidth={38} fill="none" strokeLinecap="round" /></g>)}
  <path d="M-80 -40 Q-150 -80 -170 -160" stroke={L} strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M-80 -40 Q-150 -80 -170 -160" stroke={c} strokeWidth={38} fill="none" strokeLinecap="round" />
  <path d="M-60 -60 q40 -20 90 -10" stroke="#000" strokeOpacity={0.12} strokeWidth={5} fill="none" />
  {cam}
</g>;

const CanBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return <g>
    {/* 7b · cận hai bàn tay: tay chị Hà (áo xanh) đưa oản, bàn tay già nhăn đón lấy; nền chiếu hoa */}
    {has("tayloc") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#D8C488" />{vach(16).map((_, i) => <path key={i} d={`M${-300 + i * 110} -300 V2400`} stroke="#C8AA66" strokeWidth={4} />)}{vach(10).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 300} H1380`} stroke="#B8302A" strokeWidth={i % 3 ? 6 : 24} opacity={0.6} />)}
      <TayDua x={380} y={1500} s={1.5} r={-40} c="#EFC6A6" cam={<g><Oan x={20} y={-120} s={2.2} /><path d="M-170 -60 Q-220 40 -200 140 L-60 150 Q-40 60 -70 -10Z" fill="#3E8A4E" stroke={L} strokeWidth={4} /><path d="M-190 110 Q-120 130 -60 120" stroke={KIM} strokeWidth={4} fill="none" /></g>} />
      <g transform="translate(900 1380) rotate(150) scale(1.45)"><path d="M-80 0 Q-90 -120 -40 -170 Q40 -200 100 -150 Q130 -100 110 -20 Q60 20 -80 0Z" fill="#D2A078" stroke={L} strokeWidth={4} />{[[-30, -170, -60, -280], [10, -185, -10, -300], [50, -180, 46, -290], [90, -150, 110, -240]].map(([a, b, cx, cy], i) => <g key={i}><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke={L} strokeWidth={44} fill="none" strokeLinecap="round" /><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke="#D2A078" strokeWidth={36} fill="none" strokeLinecap="round" /></g>)}{vach(5).map((_, i) => <path key={i} d={`M${-50 + i * 30} -80 q10 -14 24 -4`} stroke="#9A6A4A" strokeWidth={2.4} fill="none" />)}<path d="M-80 -40 Q-150 -80 -170 -160" stroke={L} strokeWidth={44} fill="none" strokeLinecap="round" /><path d="M-80 -40 Q-150 -80 -170 -160" stroke="#D2A078" strokeWidth={36} fill="none" strokeLinecap="round" /><path d="M-120 20 Q-160 120 -120 220 L40 220 Q60 120 20 10Z" fill="#8A6A3A" stroke={L} strokeWidth={4} /></g>
      <Quang x={540} y={1300} r={700} k={0.3} c="#FFB050" /><Oi k={0.45} /></g>}
    {/* 9b · cận hiên: xấp giấy viện dày, phiếu xét nghiệm trên cùng, dấu đỏ; gạch hiên */}
    {has("giayvien") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#A8A49C" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${-100 + i * 340} H1380`} stroke="#000" strokeOpacity={0.14} strokeWidth={8} />)}{vach(6).map((_, i) => <path key={i} d={`M${-100 + i * 300} -300 V2400`} stroke="#000" strokeOpacity={0.1} strokeWidth={8} />)}
      <GiayVien x={180} y={1800} s={3.4} r={-6} n={9} />
      <g transform="translate(820 1600) rotate(14)"><rect x={-110} y={-280} width={220} height={280} fill="#F2EEE4" stroke={L} strokeWidth={4} /><rect x={-110} y={-280} width={220} height={60} fill="#3A8AC8" /><Chu x={0} y={-240} s={26} c="#FFF" a="middle" b={800}>SỔ KHÁM BỆNH</Chu>{vach(6).map((_, i) => <path key={i} d={`M-90 ${-180 + i * 28} H${40 + (i % 3) * 20}`} stroke="#8A8AA0" strokeWidth={3} />)}</g>
      <Mo k={0.14} /><Oi k={0.5} /></g>}
    {/* 9c · cận túi vải xanh bạc màu mở miệng, tiền lẻ gấp, bàn tay già đếm */}
    {has("tuivai") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#A8A49C" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${-100 + i * 340} H1380`} stroke="#000" strokeOpacity={0.14} strokeWidth={8} />)}
      <TuiVai x={540} y={1900} s={3.4} mo />
      <g transform="translate(560 1320) rotate(-10)">{vach(7).map((_, i) => <rect key={i} x={-130 + i * 8} y={-30 - i * 8} width={260} height={110} rx={6} fill={["#C8B8A0", "#8AB8C8", "#D8C8A0", "#B8C8B0"][i % 4]} stroke={L} strokeWidth={3} transform={`rotate(${(i % 2 ? -1 : 1) * i * 2})`} />)}<Chu x={0} y={10} s={34} c="#4A4A5A" a="middle" b={800} o={0.6}>5000</Chu></g>
      <g transform="translate(900 1500) rotate(-120) scale(1.3)"><path d="M-80 0 Q-90 -120 -40 -170 Q40 -200 100 -150 Q130 -100 110 -20 Q60 20 -80 0Z" fill="#D8A882" stroke={L} strokeWidth={4} />{[[-30, -170, -60, -280], [10, -185, -10, -300], [50, -180, 46, -290], [90, -150, 110, -240]].map(([a, b, cx, cy], i) => <g key={i}><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke={L} strokeWidth={44} fill="none" strokeLinecap="round" /><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke="#D8A882" strokeWidth={36} fill="none" strokeLinecap="round" /></g>)}{vach(4).map((_, i) => <path key={i} d={`M${-40 + i * 30} -80 q10 -14 24 -4`} stroke="#A0704A" strokeWidth={2.4} fill="none" />)}<path d="M-120 20 Q-160 120 -120 220 L40 220 Q60 120 20 10Z" fill="#4A3A5E" stroke={L} strokeWidth={4} /></g>
      <Mo k={0.14} /><Oi k={0.5} /></g>}
    {/* 12b · đêm trước mở phủ: khăn phủ diện đỏ đang khâu dở dưới đèn dầu, kim chỉ vàng, bàn tay già cầm kim */}
    {has("khankhau") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A1E1A" />
      <Quang x={840} y={700} r={700} k={0.8} c="#FFB050" />
      <g transform="translate(840 1000)"><path d="M-46 0 H46 L36 -50 Q0 -70 -36 -50Z" fill="#B8C4C8" stroke={L} strokeWidth={5} /><rect x={-14} y={-110} width={28} height={60} fill="#C8D8DC" stroke={L} strokeWidth={4} opacity={0.8} /><path d={`M0 -112 q${-8 + Math.sin(f / 3) * 2} -24 0 -50 q${8 - Math.sin(f / 3) * 2} 26 0 50Z`} fill="#FFD27A" stroke="#E8A040" strokeWidth={2} /></g>
      <g transform="translate(400 1500) rotate(-8)"><path d="M-460 -200 Q-400 -260 -300 -240 L420 -140 Q480 -100 460 0 L440 260 Q-100 330 -480 240 Q-500 100 -460 -200Z" fill={DO} stroke={L} strokeWidth={5} /><path d="M-400 -150 Q0 -60 400 -40 M-420 60 Q0 140 420 120" stroke={DO_D} strokeWidth={5} fill="none" /><path d="M-470 220 Q0 300 440 240" stroke={KIM} strokeWidth={7} fill="none" strokeDasharray="30 18" />{[-380, -250, -120, 10, 140, 270].map((c, i) => <path key={c} d={`M${c} ${228 + i * 4} v24`} stroke={KIM} strokeWidth={5} opacity={i < 4 ? 1 : 0.3} />)}</g>
      <g transform="translate(560 1620)"><path d="M0 0 L120 -90" stroke="#C8C8C8" strokeWidth={5} strokeLinecap="round" /><path d="M118 -92 l6 -4" stroke={L} strokeWidth={4} /><path d="M0 0 q-40 60 -30 140 q20 40 60 20" stroke={KIM} strokeWidth={3} fill="none" /></g>
      <g transform="translate(720 1760) rotate(-150) scale(1.4)"><path d="M-80 0 Q-90 -120 -40 -170 Q40 -200 100 -150 Q130 -100 110 -20 Q60 20 -80 0Z" fill="#D2A078" stroke={L} strokeWidth={4} />{[[-30, -170, -60, -280], [10, -185, -10, -300], [50, -180, 46, -290], [90, -150, 110, -240]].map(([a, b, cx, cy], i) => <g key={i}><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke={L} strokeWidth={44} fill="none" strokeLinecap="round" /><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke="#D2A078" strokeWidth={36} fill="none" strokeLinecap="round" /></g>)}{vach(5).map((_, i) => <path key={i} d={`M${-50 + i * 30} -80 q10 -14 24 -4`} stroke="#9A6A4A" strokeWidth={2.4} fill="none" />)}<path d="M-120 20 Q-160 120 -120 220 L40 220 Q60 120 20 10Z" fill="#8A6A3A" stroke={L} strokeWidth={4} /></g>
      <Mo k={0.14} /><Oi k={0.6} /></g>}
    {/* 16b · cận cái đài cũ trên tủ, nút tắt, đèn đỏ không sáng; bóng tối quanh, một vệt đèn bàn */}
    {has("dai") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#1E2428" /><rect x={-300} y={1400} width={1680} height={1100} fill="#3E2A1E" /><path d="M-300 1400 H1380" stroke="#2A1810" strokeWidth={8} />
      <Quang x={100} y={1200} r={900} k={0.5} c="#FFD27A" />
      <DaiCu x={540} y={1400} s={2.8} />
      <g transform="translate(540 1400) scale(2.8)"><circle cx={110} cy={-50} r={9} fill="#3A1A1A" stroke={L} strokeWidth={1.6} /></g>
      <path d="M-300 1400 L1380 1400" stroke="#000" strokeOpacity={0.3} strokeWidth={30} />
      {vach(5).map((_, i) => <path key={i} d={`M${-100 + i * 300} ${500 + Math.sin(f / 18 + i) * 30} q60 -30 120 0 q60 30 120 0`} stroke="#F2D48A" strokeWidth={3} fill="none" opacity={0.18 + 0.15 * Math.sin(f / 9 + i)} />)}
      <Mo k={0.24} /><Oi k={0.6} /></g>}
    {/* 17 · cận trang vở chữ học sinh, bút đỏ rơi lăn, bàn tay chị buông dưới đèn */}
    {has("but") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#4A3A2A" />
      <Quang x={700} y={800} r={900} k={0.6} c="#FFD27A" />
      <VoMo x={540} y={1300} s={1.75} r={-6} cham={0.4} />
      <ButDo x={820 + len(f, 0, 30, 0, 60)} y={1700} s={1.6} r={len(f, 0, 30, -70, -96)} />
      <g transform="translate(220 1780) rotate(-110) scale(1.5)"><path d="M-80 0 Q-90 -120 -40 -170 Q40 -200 100 -150 Q130 -100 110 -20 Q60 20 -80 0Z" fill="#E4C2A4" stroke={L} strokeWidth={4} />{[[-30, -170, -50, -290], [10, -185, 0, -310], [50, -180, 50, -300], [90, -150, 110, -250]].map(([a, b, cx, cy], i) => <g key={i}><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke={L} strokeWidth={44} fill="none" strokeLinecap="round" /><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke="#E4C2A4" strokeWidth={36} fill="none" strokeLinecap="round" /></g>)}<path d="M-120 20 Q-160 120 -120 220 L40 220 Q60 120 20 10Z" fill="#6A7A8A" stroke={L} strokeWidth={4} /></g>
      <Mo k={0.24} /><Oi k={0.55} /></g>}
    {/* 20b · cận trang sách mở, cánh hoa gạo đặt vào giữa trang; ánh sáng sớm */}
    {has("sach") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#C8B890" />
      <g transform="translate(540 1400) rotate(-4)"><path d="M-460 -340 Q-230 -360 -6 -330 V340 Q-230 370 -460 340Z M6 -330 Q230 -360 460 -340 V340 Q230 370 6 340Z" fill="#F4EEDC" stroke={L} strokeWidth={5} />{vach(14).map((_, i) => <path key={i} d={`M-420 ${-280 + i * 44} Q-230 ${-290 + i * 44} -40 ${-276 + i * 44} M40 ${-276 + i * 44} Q230 ${-290 + i * 44} 420 ${-280 + i * 44}`} stroke="#8A8A9A" strokeWidth={3} fill="none" strokeDasharray={`${40 + (i * 37) % 60} 14`} />)}<path d="M0 -330 V340" stroke="#000" strokeOpacity={0.2} strokeWidth={20} /><Chu x={-230} y={-300} s={22} c="#4A4A5A" a="middle" b={700} n>Đoàn thuyền đánh cá</Chu></g>
      <BongGao x={300} y={1500} s={2.6} r={30} />
      <g transform="translate(900 1900) rotate(-130) scale(1.3)"><path d="M-80 0 Q-90 -120 -40 -170 Q40 -200 100 -150 Q130 -100 110 -20 Q60 20 -80 0Z" fill="#E4C2A4" stroke={L} strokeWidth={4} />{[[-30, -170, -50, -290], [10, -185, 0, -310], [50, -180, 50, -300], [90, -150, 110, -250]].map(([a, b, cx, cy], i) => <g key={i}><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke={L} strokeWidth={44} fill="none" strokeLinecap="round" /><path d={`M${a} ${b} Q${(a + cx) / 2 - 10} ${(b + cy) / 2} ${cx} ${cy}`} stroke="#E4C2A4" strokeWidth={36} fill="none" strokeLinecap="round" /></g>)}</g>
      <path d="M-300 -300 L800 1200 L1380 -300Z" fill="#FFF8E0" opacity={0.2} />
      <Mo k={0.3} /><Oi k={0.4} /></g>}
  </g>;
};

export const CAN_BG: Record<string, BgTap> = {
  bayNamCan: {
    label: "Ảnh cận tập Bảy năm không ra bệnh: tay đưa oản, xấp giấy viện, túi vải tiền lẻ, khăn phủ diện đang khâu, đài cũ nút tắt, trang vở bút đỏ rơi, cánh hoa gạo trong sách",
    variants: { tayloc: "tay chị đưa oản, tay già đón", giayvien: "xấp giấy viện trên hiên", tuivai: "túi vải mở, tay già đếm tiền lẻ", khankhau: "khăn phủ diện khâu dở dưới đèn dầu", dai: "cái đài cũ nút tắt trong tối", but: "trang vở, bút đỏ rơi, tay buông", sach: "cánh hoa gạo đặt vào trang sách" },
    render: (v) => <CanBg variant={v} />,
  },
};
