import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { ChauNuoc, Chu, DanNguyet, DinhNam, GachVo, KhanTrum, LaDinh, Lop, MamOan, MayNen, MuHong, MuaPhun, Nen, Oi, Quang, R, r01, SoMo, useHas, XeMay } from "./KhucCuaChung";
import { NenMieu } from "./KhucCuaDeo";
import { KH, KHAN_BAC, L, len, Roi, useCum, useNoi, useUid, vach } from "./KhucCuaNguoi";

/* TRONG NHÀ: tiệm vá lốp (nhìn ra cửa, bên kia đường là miếu), buồng ông Sử, và trước miếu đêm khai (chiếu hầu trải trước ban).
 * Bảng màu: tiệm đen dầu, tôn gỉ, đèn tuýp lạnh · buồng vôi vàng, rèm tím than · đêm khai đỏ led chói đối với khăn xanh lục của bà Nhình. */

/* =================== TIỆM VÁ LỐP (nhìn ra cửa) =================== */
const NenTiem: React.FC<{ g?: "ngay" | "toi" | "dem"; dong?: boolean; mua?: boolean; xeDo?: boolean }> = ({ g = "ngay", dong, mua, xeDo }) => {
  const toi = g !== "ngay", f = useCurrentFrame(), id = useUid();
  return <g>
    <Nen c={["#2A2622", "#3A342E", "#2A2622"]} y={1500} />
    {/* khung cửa mở ra đường: bên ngoài là bên vực, miếu */}
    <g><defs><clipPath id={`${id}c`}><rect x={330} y={330} width={700} height={1080} /></clipPath></defs>
      <g clipPath={`url(#${id}c)`}><g transform="translate(160 -260) scale(0.9)"><NenMieu g={g === "ngay" ? "ngay" : g === "toi" ? "toi" : "dem"} tt="mieu" uot={mua} /></g>{xeDo && <g transform="translate(560 1080) scale(0.45)"><XeMay x={0} y={0} do_={-62} nguoi={false} /></g>}{mua && <MuaPhun k={0.5} />}</g>
      {dong && <g>{vach(22).map((_, i) => <rect key={i} x={330} y={330 + i * 49} width={700} height={45} fill="#4A4C52" stroke="#2A2C30" strokeWidth={4} />)}<rect x={660} y={330} width={14} height={1080} fill="#C8DCFF" opacity={0.6 + 0.2 * Math.sin(f / 9)} /></g>}
      <rect x={330} y={330} width={700} height={1080} fill="none" stroke={L} strokeWidth={14} /><rect x={300} y={300} width={760} height={30} fill="#5A4A3A" stroke={L} strokeWidth={6} /></g>
    {/* vách trái: lốp treo, bảng dụng cụ, lịch */}
    <rect x={-300} y={-300} width={630} height={1800} fill={toi ? "#1E1C1A" : "#4A4440"} stroke={L} strokeWidth={8} />
    {[[90, 420], [230, 470], [110, 640]].map(([x, y], i) => <Lop key={i} x={x} y={y} r={72} toi={toi} />)}
    <rect x={20} y={780} width={280} height={200} fill={toi ? "#2A241E" : "#7A6248"} stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${50 + i * 52} 810 V${880 + (i % 2) * 40}`} stroke="#B8BCC4" strokeWidth={10} strokeLinecap="round" />)}
    <g transform="translate(200 280)"><R x={-55} y={0} w={110} h={120} f="#F6F2E6" k={4} /><rect x={-55} y={0} width={110} height={34} fill="#C8282E" /><Chu x={0} y={98} s={52} c="#C8282E" a="middle" b={800}>11</Chu></g>
    {/* bàn gỗ, sổ vá xe, ấm */}
    <path d="M-100 1180 H360 L380 1220 H-100Z" fill={toi ? "#3A2A1E" : "#7A5234"} stroke={L} strokeWidth={6} /><path d="M0 1220 V1500 M330 1220 V1500" stroke={L} strokeWidth={14} />
    <g transform="translate(160 1170) rotate(-4)"><rect x={-90} y={-24} width={180} height={24} fill="#2A4A6A" stroke={L} strokeWidth={4} /></g>
    {/* nền xi măng loang dầu */}
    <path d="M-300 1400 H1380 V2300 H-300Z" fill={toi ? "#24221E" : "#5A564E"} />{vach(9).map((_, i) => <ellipse key={i} cx={r01(i, 61) * 1100} cy={1500 + r01(i, 62) * 400} rx={60 + r01(i, 63) * 120} ry={14 + r01(i, 64) * 20} fill="#1A1816" opacity={0.4} />)}
    <MayNen x={980} y={1520} s={0.9} toi={toi} /><ChauNuoc x={820} y={1880} s={0.9} bot={!toi} />
    {/* viên gạch chặn cửa */}<GachVo x={700} y={1408} s={0.34} />
    <rect x={540} y={280} width={260} height={14} fill={toi && g === "dem" ? "#3A3A3E" : "#F4F8FF"} /><Quang x={670} y={300} r={toi ? 160 : 360} k={toi ? 0.2 : 0.4} c="#E8F0FF" />
  </g>;
};
const Tiem: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Tiem", variant), run = Math.sin(f * 1.7) * 5;
  return (
    <g>
      {/* 2b · Đôn vá lốp xe tải, quay sang chỉ ra cửa (bên kia đường là miếu), tài xế đứng nghe */}
      {has("va") && <g><NenTiem /><Lop x={560} y={1660} r={150} /><Roi who="don" x={420} y={1820} s={2.2} quy e="neutral" mieng="neutral" o={noi} nhin={6} t={[470, 1610]} p={[700, 1080]} gp={1} tay="#2A2420" /><Roi who="taiXe" x={860} y={1880} s={2.3} e="sad" mieng="neutral" nhin={-6} /><Oi k={0.35} /></g>}
      {/* 6b · thầy Dũ ngồi bàn vẽ lên vỏ bao thuốc; Đôn ngồi đối diện, nhìn ra cửa */}
      {has("ve") && <g><NenTiem /><Roi who="du" x={180} y={1720} s={2.1} quy e="happy" mieng="happy" mat="xuong" nhin={6} t={[120, 1430]} p={[300, 1420]} /><g transform="translate(250 1178) rotate(-8)"><rect x={-40} y={-22} width={80} height={22} fill="#F4F2EC" stroke={L} strokeWidth={3} /></g><Roi who="don" x={760} y={1760} s={2.2} quy e="sad" mieng="neutral" nhin={6} dau={4} tay="#2A2420" /><Oi k={0.35} /></g>}
      {/* 6c · cận Đôn nhìn ra cửa, nghĩ tiền học của con */}
      {has("nhin") && <g><g transform="translate(-300 -600) scale(1.5)"><NenTiem /></g><Roi who="don" x={380} y={2420} s={4.4} e="sad" mieng="sad" nhin={7} dau={-4} tay="#2A2420" /><Oi k={0.4} /></g>}
      {/* 14 · đêm: Đôn tắt đèn ngồi rình sau cửa xếp, vệt trăng qua khe rọi ngang mặt */}
      {has("rinh") && <g><NenTiem g="dem" dong /><Roi who="donToi" x={540} y={1800} s={2.4} quy e="neutral" mieng="neutral" nhin={7} tham tay="#2A2420" /><rect x={600} y={1000} width={16} height={900} fill="#C8DCFF" opacity={0.25} /><Oi k={0.65} /></g>}
      {/* 15d · ở ngưỡng cửa: cái mũ bảo hiểm hồng lăn tới, chạm viên gạch; ngoài kia mưa phùn, xe máy đổ sát cọc tiêu */}
      {has("mu") && <g><g transform="translate(-700 -1450) scale(2)"><NenTiem g="toi" mua xeDo /></g><MuHong x={len(f, 0, 50, 1060, 560)} y={1500} s={1.6} r={len(f, 0, 50, 300, 0)} /><Oi k={0.45} /></g>}
      {/* 16 · Đôn vá lốp xe máy, tay run; cô giáo bế con đặt tiền lên bàn, Đôn đẩy lại */}
      {has("run") && <g><NenTiem g="toi" mua /><Lop x={460 + run} y={1640} r={110} /><Roi who="don" x={340} y={1820} s={2.1} quy e="sad" mieng="sad" nhin={4} t={[380 + run, 1560]} p={[560 + run, 1590]} tay="#2A2420" /><Roi who="co" x={820} y={1860} s={2.2} e="sad" mieng="sad" nhin={-6} t={[700, 1440]} p={[880, 1440]} /><Roi who="be" x={790} y={1520} s={1.0} e="sad" mieng="neutral" mat="xuong" nhin={-3} /><g transform="translate(250 1150) rotate(6)"><rect x={-56} y={-20} width={112} height={40} fill="#5AA89A" stroke={L} strokeWidth={3} /><rect x={-50} y={-14} width={100} height={28} fill="none" stroke="#2A6A5A" strokeWidth={2} /></g><Oi k={0.4} /></g>}
      {/* 26c · ban ngày: Đôn ngồi bàn, điện thoại hạ xuống; trên giá cái mũ bảo hiểm hồng */}
      {has("cup") && <g><NenTiem /><MuHong x={230} y={760} s={0.9} /><Roi who="don" x={260} y={1760} s={2.2} quy e="sad" mat="xuong" mieng="sad" nhin={4} t={[250, 1470]} p={[380, 1490]} tay="#2A2420" /><g transform="translate(380 1480) rotate(70)"><rect x={-18} y={-34} width={36} height={68} rx={6} fill="#16181E" stroke={L} strokeWidth={3} /></g><Oi k={0.35} /></g>}
    </g>
  );
};

/* =================== BUỒNG ÔNG SỬ =================== */
const NenNha: React.FC<{ g?: "ngay" | "dem"; rem?: number }> = ({ g = "ngay", rem = 0.15 }) => {
  const toi = g === "dem";
  return <g>
    <Nen c={toi ? ["#14161E", "#1E2028", "#262830"] : ["#C8B48A", "#D8C49A", "#C8B48A"]} y={1450} />
    <path d="M-300 260 H1380" stroke={toi ? "#0E1014" : "#8A7A5A"} strokeWidth={20} />
    {/* cửa sổ song gỗ, ngoài là taluy và một góc tán sau sau đỏ */}
    <rect x={560} y={420} width={420} height={520} fill={toi ? "#0C1220" : "#9CC4DC"} stroke={L} strokeWidth={10} />
    {!toi && <g><path d="M560 760 Q760 660 980 700 V940 H560Z" fill="#8A8478" /><circle cx={880} cy={520} r={110} fill="#C8502E" opacity={0.85} /><circle cx={800} cy={480} r={80} fill="#D8743A" opacity={0.85} /></g>}
    {toi && <circle cx={880} cy={520} r={36} fill="#F6F2E0" opacity={0.8} />}
    {vach(5).map((_, i) => <path key={i} d={`M${600 + i * 84} 424 V936`} stroke="#5A3A22" strokeWidth={10} />)}
    <rect x={566} y={426} width={408 * rem} height={510} fill="#4A3A5A" opacity={0.95} /><rect x={974 - 408 * rem} y={426} width={408 * rem} height={510} fill="#4A3A5A" opacity={0.95} />
    <path d="M540 410 H1000" stroke="#3A2A1A" strokeWidth={10} />
    {/* tường: lịch, mũ cối cũ treo đinh, phích, bàn thờ nhỏ */}
    <g transform="translate(300 360)"><R x={-55} y={0} w={110} h={120} f={toi ? "#6A6A66" : "#F6F2E6"} k={4} /><rect x={-55} y={0} width={110} height={34} fill="#C8282E" /></g>
    <g transform="translate(160 640)"><circle r={4} fill={L} /><path d="M-70 60 Q-66 0 0 -4 Q66 0 70 60 Q0 48 -70 60Z" fill={toi ? "#2A3424" : "#5A6A3A"} stroke={L} strokeWidth={5} /></g>
    <path d="M-300 1450 H1380 V2300 H-300Z" fill={toi ? "#1A1A1E" : "#8A7A62"} />{[1520, 1640, 1820].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke={toi ? "#14141A" : "#7A6A52"} strokeWidth={4} />)}
    <g transform="translate(140 1450)"><rect x={-22} y={-150} width={44} height={150} rx={12} fill="#D8443A" stroke={L} strokeWidth={4} /><rect x={-14} y={-168} width={28} height={20} fill="#3A3A40" /></g>
  </g>;
};
const Ghe: React.FC<{ x: number; y: number }> = ({ x, y }) => <g strokeLinejoin="round"><rect x={x - 110} y={y - 420} width={24} height={420} fill="#6A3E22" stroke={L} strokeWidth={5} /><rect x={x + 86} y={y - 420} width={24} height={420} fill="#6A3E22" stroke={L} strokeWidth={5} /><rect x={x - 110} y={y - 420} width={220} height={30} fill="#7A4A2A" stroke={L} strokeWidth={5} /><rect x={x - 120} y={y - 200} width={240} height={30} fill="#7A4A2A" stroke={L} strokeWidth={5} /></g>;
const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  return (
    <g>
      {/* 2e · ông Sử ngồi trong buồng, rèm kéo kín, gậy dựa ghế */}
      {has("ngoi") && <g><NenNha rem={0.5} /><Ghe x={420} y={1760} /><Roi who="su" x={420} y={1720} s={2.3} quy e="sad" mat="xuong" mieng="sad" cui={10} nhin={4} t={[360, 1570]} p={[490, 1570]} /><path d="M600 1760 L560 1240" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M600 1760 L560 1240" stroke="#7A5A34" strokeWidth={10} strokeLinecap="round" /><rect x={-300} y={-300} width={1680} height={2600} fill="#1A1420" opacity={0.35} /><Oi k={0.5} /></g>}
      {/* 4b · ban ngày: ông Sử ngồi cạnh cửa sổ (rèm mở), gậy dựa bên ghế, nhìn ra taluy */}
      {has("cua") && <g><NenNha rem={0.12} /><Ghe x={440} y={1760} /><Roi who="su" x={440} y={1720} s={2.3} quy e="neutral" mieng="neutral" nhin={7} dau={-3} t={[380, 1570]} p={[520, 1560]} /><path d="M640 1760 L600 1240" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M640 1760 L600 1240" stroke="#7A5A34" strokeWidth={10} strokeLinecap="round" /><Oi k={0.3} /></g>}
      {/* 17c · đêm: hai bố con nằm trên giường tre; ông Sử nằm ngửa, mắt mở; Đôn nằm cạnh, quay sang bố */}
      {has("nam") && <g><NenNha g="dem" rem={0.3} /><path d="M80 1500 H1000 V1560 H80Z" fill="#6A5A3A" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => <path key={i} d={`M${100 + i * 90} 1500 V1560`} stroke="#4A3A22" strokeWidth={4} />)}<path d="M120 1560 V1700 M960 1560 V1700" stroke={L} strokeWidth={16} />
        <Roi who="su" x={940} y={1460} s={1.8} ng={-90} e="sad" mat="mo" mieng="sad" nhin={0} tham />
        <Roi who="donToi" x={940} y={1340} s={1.8} ng={-90} e="sad" mat="mo" mieng="neutral" nhin={0} tay="#2A2420" />
        <path d="M200 1450 Q560 1400 900 1460 V1500 H200Z" fill="#5A6A8A" stroke={L} strokeWidth={5} /><Quang x={880} y={520} r={420} k={0.25} c="#C8DCFF" /><Oi k={0.55} /></g>}
    </g>
  );
};

/* =================== TRƯỚC MIẾU, ĐÊM KHAI =================== */
/** mặt tiền miếu cận (ban thờ trong cửa, tượng Cô Bé mới, bát hương mới chân hương trắng), chiếu hầu trải trước ban */
const NenKhai: React.FC<{ chieu?: boolean; ban?: boolean }> = ({ chieu = true, ban }) => {
  const f = useCurrentFrame(), nhap = Math.floor(f / 8) % 2;
  return <g>
    <Nen c={["#0A0A14", "#160E18", "#24121A"]} y={1200} />
    {/* tường miếu đỏ chói, cửa giữa mở rộng */}
    <rect x={-300} y={180} width={1680} height={1000} fill="#B81C1C" stroke={L} strokeWidth={8} />
    {vach(9).map((_, i) => <path key={i} d={`M${-300 + i * 220} 180 V1180`} stroke="#8A1212" strokeWidth={6} opacity={0.5} />)}
    <path d="M-300 120 Q540 40 1380 120 L1380 200 Q540 130 -300 200Z" fill="#D8241E" stroke={L} strokeWidth={8} /><path d="M-300 190 Q540 120 1380 190" stroke="#F6C83A" strokeWidth={10} fill="none" />
    {vach(16).map((_, i) => <circle key={i} cx={-60 + i * 80} cy={210 + Math.sin(i * 0.5) * 16} r={11} fill={["#FF4A3A", "#FFD84A", "#4AA0FF", "#5AE07A"][i % 4]} opacity={(i + nhap) % 2 ? 1 : 0.35} />)}
    <rect x={220} y={320} width={640} height={860} fill="#3A0A0E" stroke={L} strokeWidth={10} />
    <Quang x={540} y={640} r={420} k={0.6} c="#FF4A3A" />
    {/* ban thờ: khám, tượng Cô Bé nhựa mới áo xanh, bát hương sứ mới chân hương trắng, đèn led */}
    <rect x={300} y={780} width={480} height={60} fill="#E8B83A" stroke={L} strokeWidth={6} /><path d="M320 840 H760 V1170 H320Z" fill="#C8242A" stroke={L} strokeWidth={6} />
    <g transform="translate(540 760)"><path d="M-130 0 V-300 Q0 -380 130 -300 V0Z" fill="#E8B83A" stroke={L} strokeWidth={6} /><path d="M-110 0 V-280 Q0 -350 110 -280 V0Z" fill="#7A1012" /><circle cy={-200} r={36} fill="#F2D2B0" stroke={L} strokeWidth={4} /><path d="M-36 -212 Q-30 -250 0 -250 Q30 -250 36 -212 Q20 -230 0 -228 Q-20 -230 -36 -212Z" fill="#1E1A1E" /><path d="M-70 0 Q-64 -150 0 -158 Q64 -150 70 0Z" fill="#2EB85A" stroke={L} strokeWidth={4} /><path d="M-40 -150 Q0 -130 40 -150" stroke="#F2C83A" strokeWidth={5} fill="none" /><path d="M-46 -236 Q0 -272 46 -236" stroke="#2EB85A" strokeWidth={12} fill="none" /><circle cx={-12} cy={-200} r={3.4} fill={L} /><circle cx={12} cy={-200} r={3.4} fill={L} /><path d="M-8 -184 Q0 -180 8 -184" stroke={L} strokeWidth={2.4} fill="none" /></g>
    <g transform="translate(540 790)"><path d="M-60 0 Q-64 -50 0 -52 Q64 -50 60 0Z" fill="#F4F2EC" stroke={L} strokeWidth={4} /><path d="M-48 -30 H48" stroke="#3A6AB8" strokeWidth={4} />{vach(9).map((_, i) => <path key={i} d={`M${-36 + i * 9} -52 l${(i % 3) - 1} -60`} stroke="#F6F2E6" strokeWidth={4} />)}</g>
    {[380, 700].map((c) => <g key={c}><rect x={c - 22} y={700} width={44} height={80} fill="#F4F4FA" stroke={L} strokeWidth={4} /><Quang x={c} y={700} r={90} k={0.7} c="#FF6A5A" /></g>)}
    {ban && <MamOan x={540} y={1150} s={0.9} />}
    {/* đèn chiếu led hai bên, cờ ngũ sắc */}{[60, 1020].map((c, i) => <g key={c}><rect x={c - 26} y={1080} width={52} height={50} fill="#2A2A30" stroke={L} strokeWidth={4} /><circle cx={c} cy={1080} r={18} fill="#FFF6E0" /><path d={`M${c} 1080 L${i ? 760 : 320} 300 L${i ? 860 : 220} 300Z`} fill="#FFF0D0" opacity={0.08} /></g>)}
    {/* nền sân bê tông, chiếu hầu hoa đỏ */}
    <path d="M-300 1180 H1380 V2300 H-300Z" fill="#3A3430" />
    {chieu && <g><path d="M120 1240 H960 L1160 1960 H-80Z" fill="#C8A060" stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <path key={i} d={`M${120 + i * 70} 1240 L${-80 + i * 104} 1960`} stroke="#A8803E" strokeWidth={3} />)}<path d="M150 1300 H930 M120 1420 H970 M80 1580 H1020 M20 1780 H1090" stroke="#B83A2A" strokeWidth={6} opacity={0.7} /><path d="M120 1240 H960 L1160 1960 H-80Z" fill="none" stroke="#B83A2A" strokeWidth={14} /></g>}
  </g>;
};
/** đám người bản đứng hai bên chiếu nhìn vào (lớp xa) */
const Dam: React.FC<{ quay?: boolean; y?: number }> = ({ quay, y = 1300 }) => <g>{[[30, 0], [130, 1], [950, 2], [1050, 3], [-40, 4], [1110, 5]].map(([x, i]) => <Roi key={i} who={KH[(i + 2) % 8]} x={x} y={y + (i > 3 ? 60 : 0)} s={i > 3 ? 1.6 : 1.4} e={quay ? "surprised" : "neutral"} mat={quay ? "to" : "mo"} mieng="neutral" nhin={x < 540 ? (quay ? -2 : 5) : quay ? 2 : -5} dau={quay ? (x < 540 ? -10 : 10) : 0} />)}</g>;
/** thầy Dũ trùm khăn đỏ ngồi giữa chiếu, hầu dâng hai bên */
const ThayTrum: React.FC<{ s?: number; x?: number; y?: number; hau?: boolean }> = ({ s = 1.6, x = 540, y = 1420, hau = true }) => <g>
    {hau && <Roi who="hd1" x={x - 250 * s / 1.6} y={y + 30} s={s * 0.88} quy e="neutral" mieng="neutral" mat="xuong" nhin={5} />}{hau && <Roi who="hd2" x={x + 250 * s / 1.6} y={y + 30} s={s * 0.88} quy e="neutral" mieng="neutral" mat="xuong" nhin={-5} />}
    <Roi who="duKhan" x={x} y={y} s={s} quy e="neutral" mieng="neutral" t={[x - 70 * s, y - 120 * s]} p={[x + 70 * s, y - 120 * s]} /><KhanTrum x={x} y={y - 290 * s} s={s} /></g>;
/** cung văn ngồi bên chiếu ôm đàn nguyệt */
const CungVan: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => { const go = Math.max(0, Math.sin(useCurrentFrame() / 4)) * 14; return <g><Roi who="cv" x={x} y={y} s={s} quy e="neutral" mieng="neutral" nhin={5} t={[x - 40 * s, y - 130 * s]} p={[x + 50 * s + go * s / 2, y - 120 * s]} /><DanNguyet x={x + 10 * s} y={y - 110 * s} s={0.42 * s} r={-50} /><Roi who="cv" x={x} y={y} s={s} quy chiTay t={[x - 40 * s, y - 130 * s]} p={[x + 50 * s + go * s / 2, y - 120 * s]} /></g>; };
const Khai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Khai", variant), cum = useCum("Khai", variant);
  return (
    <g>
      {/* 9c · trong miếu: thầy Dũ ngồi bàn ghi sổ, mâm lễ oản hoa bày sẵn, tài xế đặt tiền */}
      {has("ban") && <g><NenKhai chieu={false} ban /><Roi who="taiXe" x={880} y={1800} s={2.2} e="sad" mieng="neutral" nhin={-6} t={[760, 1430]} /><g transform="translate(720 1430) rotate(-10)"><rect x={-50} y={-18} width={100} height={36} fill="#3A8ADA" stroke={L} strokeWidth={3} /><rect x={-44} y={-12} width={88} height={24} fill="none" stroke="#1E5A9A" strokeWidth={2} /></g><path d="M80 1420 H460 L480 1460 H60Z" fill="#6A3A22" stroke={L} strokeWidth={6} /><Roi who="du" x={260} y={1760} s={2.0} quy e="happy" mieng="happy" mat="xuong" nhin={5} t={[200, 1420]} p={[340, 1410]} /><SoMo x={270} y={1410} s={0.42} r={-4} dong={["Mâm 11/12", "Mâm 11/12", "Mâm 12/12", "Giải năm: 5.000.000"]} /><Oi k={0.45} /></g>}
      {/* 18b · khai miếu: thầy Dũ trùm khăn phủ diện đỏ trước ban, hai hầu dâng hai bên, cung văn ôm đàn nguyệt thỉnh */}
      {has("trum") && <g><NenKhai /><Dam /><ThayTrum /><CungVan x={110} y={1720} s={1.6} /><Roi who="baMen" x={200} y={1960} s={1.8} quy e="neutral" mieng="neutral" nhin={6} /><Roi who="nhinh" x={930} y={1960} s={1.7} quy e="neutral" mieng="neutral" mat="xuong" nhin={-4} cong={-8} /><Oi k={0.45} /></g>}
      {/* 18c · mép chiếu: bà Mến ngồi góc trái, bà Nhình ngồi mép phải chống gậy; thầy trùm khăn xa giữa */}
      {has("mep") && <g><g transform="translate(-270 -600) scale(1.5)"><NenKhai /><ThayTrum /></g><Roi who="baMen" x={250} y={2100} s={2.6} quy e="neutral" mieng="neutral" nhin={6} /><Roi who="nhinh" x={850} y={2080} s={2.6} quy e="neutral" mieng="neutral" mat="xuong" nhin={-5} cong={-10} t={[740, 1600]} gay="t" /><Oi k={0.45} /></g>}
      {/* 19 · bà Nhình tháo chiếc khăn xanh trên đầu, trùm kín mặt */}
      {has("thao") && (() => { const a = cum[1]?.from ?? 70, xong = f > a; return <g><g transform="translate(-600 -900) scale(1.8)"><NenKhai /><ThayTrum /></g>
        {!xong ? <g><Roi who="nhinhTrum" x={600} y={2200} s={3.3} quy e="neutral" mieng="neutral" mat="xuong" t={[480, 1300 + Math.min(1, f / 40) * -60]} p={[720, 1300 + Math.min(1, f / 40) * -60]} gt={-1} gp={1} /><path d={`M440 ${1270 - Math.min(1, f / 40) * 60} Q600 ${1180 - Math.min(1, f / 40) * 60} 760 ${1270 - Math.min(1, f / 40) * 60} L740 ${1320 - Math.min(1, f / 40) * 60} Q600 ${1260 - Math.min(1, f / 40) * 60} 460 ${1320 - Math.min(1, f / 40) * 60}Z`} fill={KHAN_BAC} stroke={L} strokeWidth={5} /></g>
          : <g><Roi who="nhinhTrum" x={600} y={2200} s={3.3} quy e="neutral" mieng="neutral" mat="xuong" t={[470, 1820]} p={[730, 1820]} /><KhanTrum x={600} y={2200 - 290 * 3.3} s={3.3} c={KHAN_BAC} vien="#3E6A4A" /></g>}<Oi k={0.45} /></g>; })()}
      {/* 19b · trên một chiếu hai người trùm khăn: khăn đỏ trước ban, khăn xanh ở mép */}
      {has("hai") && <g><NenKhai /><Dam /><ThayTrum /><CungVan x={110} y={1720} s={1.6} /><Roi who="baMen" x={200} y={1960} s={1.8} quy e="surprised" mieng="neutral" nhin={7} /><Roi who="nhinhTrum" x={930} y={1960} s={1.7} quy e="neutral" mieng="neutral" t={[880, 1800]} p={[990, 1800]} /><KhanTrum x={930} y={1960 - 290 * 1.7} s={1.7} c={KHAN_BAC} vien="#3E6A4A" /><Quang x={930} y={1600} r={200} k={0.3 + 0.1 * Math.sin(f / 10)} c="#7AE0A0" /><Oi k={0.45} /></g>}
      {/* 20 · Cô về: bà Nhình kéo khăn xuống vấn lại, mắt sáng, mặt tươi; quay lưng lại ban, tay phải chỉ lên gốc sau sau */}
      {has("co") && <g><g transform="translate(-300 -560) scale(1.5)"><NenKhai /><ThayTrum /></g><Quang x={500} y={1500} r={420} k={0.3} c="#8AF0B0" /><Roi who="nhinh" x={560} y={2300} s={3.6} e="neutral" mat="sang" mieng="neutral" o={noi} nhin={-3} cong={-4} t={[240, 900]} gt={-1} /><Oi k={0.4} /></g>}
      {/* 20b · thầy Dũ vẫn ngồi dưới khăn đỏ; đám đông quay hết lại nhìn lên taluy */}
      {has("van") && <g><g transform="translate(-160 -300) scale(1.3)"><NenKhai /><ThayTrum hau={false} /></g><Dam quay y={1500} />{vach(6).map((_, i) => <Roi key={i} who={KH[(i + 5) % 8]} x={100 + i * 180} y={2000} s={2.0} e="surprised" mat="to" mieng="neutral" dau={i % 2 ? 6 : -6} nhin={i < 3 ? -3 : 3} />)}<Oi k={0.45} /></g>}
      {/* 20c · bà Mến đứng dậy, quay về phía gốc sau sau (phía máy), chắp tay vái; Đôn bước ra khỏi đám đông */}
      {has("vai") && (() => { const v = Math.max(0, Math.sin(f / 14)) * 8; return <g><g transform="translate(-200 -400) scale(1.4)"><NenKhai /><ThayTrum /></g><Roi who="baMen" x={360} y={2040} s={2.7} e="neutral" mieng="neutral" mat="xuong" cui={v} nhin={0} t={[340, 1430 + v * 3]} p={[380, 1430 + v * 3]} /><Roi who="don" x={len(f, 0, 90, 900, 780)} y={2100} s={2.8} e="neutral" mieng="neutral" nhin={-3} dau={-6} tay="#2A2420" /><Oi k={0.45} /></g>; })()}
      {/* 25 · Đôn xuống, đặt lá đinh lên mâm lễ trước ban, quay ra nói trước cả bản */}
      {has("dat") && <g><NenKhai ban /><Dam /><Roi who="duKhan" x={240} y={1500} s={1.6} quy e="neutral" mieng="neutral" /><KhanTrum x={240} y={1500 - 290 * 1.6} s={1.6} /><LaDinh x={540} y={1110} s={0.6} /><Roi who="don" x={680} y={1820} s={2.2} e="sad" mieng="sad" nhin={-4} t={[580, 1180]} tay="#2A2420" /><Oi k={0.45} /></g>}
      {/* 25b · cận Đôn nói thật trước cả bản */}
      {has("doi") && <g><g transform="translate(-400 -700) scale(1.7)"><NenKhai ban /></g><Roi who="don" x={540} y={2500} s={4.6} e="sad" mieng="sad" o={noi} nhin={0} tay="#2A2420" /><Oi k={0.45} /></g>}
      {/* 25d · thầy Dũ ngồi một mình dưới khăn đỏ, hầu dâng đã lùi ra, người xung quanh nhìn */}
      {has("ngoi") && <g><NenKhai /><Dam y={1500} /><ThayTrum hau={false} s={1.9} y={1600} /><Oi k={0.5} /></g>}
      {/* 25e · bà Mến đứng nói, chậm, không gắt */}
      {has("men") && <g><g transform="translate(-300 -500) scale(1.5)"><NenKhai /><ThayTrum hau={false} /></g><Roi who="baMen" x={520} y={2400} s={4.2} e="determined" mieng="neutral" o={noi} nhin={-3} /><Oi k={0.45} /></g>}
    </g>
  );
};

export const TRONG_BG: Record<string, BgTap> = {
  khucCuaTiem: {
    label: "Trong tiệm vá lốp nhìn ra cửa (bên kia đường là miếu đỏ): vách lốp treo, bảng dụng cụ, lịch, bàn gỗ sổ vá xe, máy nén khí, chậu nước thử săm, viên gạch vồ chặn cửa; người vẽ sẵn",
    variants: { va: "vá lốp, chỉ sang miếu", ve: "thầy vẽ lên bao thuốc, người ngồi đối diện", nhin: "cận người nhìn ra cửa", rinh: "đêm, cửa xếp, ngồi rình qua khe", mu: "ngưỡng cửa: mũ bảo hiểm hồng lăn tới, mưa phùn", run: "vá lốp tay run, cô giáo bế con đặt tiền", cup: "ngồi bàn hạ điện thoại, mũ hồng trên giá", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Tiem variant={v} />,
  },
  khucCuaNha: {
    label: "Buồng nhỏ sau tiệm: tường vôi vàng, cửa sổ song gỗ rèm tím than nhìn ra taluy, lịch, mũ cối cũ treo đinh, phích, ghế gỗ; người vẽ sẵn",
    variants: { ngoi: "ông cụ ngồi, rèm kéo, tối", cua: "ông cụ ngồi cạnh cửa sổ rèm mở", nam: "đêm, hai bố con nằm giường tre" },
    render: (v) => <Nha variant={v} />,
  },
  khucCuaKhai: {
    label: "Trước miếu đỏ chói đêm khai (đèn led nhấp nháy, ban thờ có tượng Cô Bé nhựa áo xanh, bát hương mới chân hương trắng), chiếu hầu trải trước ban; thầy trùm khăn đỏ, hầu dâng, cung văn, đám đông; người vẽ sẵn",
    variants: { ban: "trong miếu: ghi sổ tiền lễ, mâm oản", trum: "thầy trùm khăn đỏ, cung văn thỉnh", mep: "mép chiếu: bà Mến, bà Nhình", thao: "bà cụ tháo khăn xanh trùm mặt", hai: "hai người trùm khăn trên một chiếu", co: "Cô về: mắt sáng, tay phải chỉ lên", van: "thầy vẫn ngồi dưới khăn, đám đông quay lại", vai: "bà Mến vái về phía gốc cây, người bước ra", dat: "đặt lá đinh lên mâm", doi: "cận người nói thật", ngoi: "thầy ngồi một mình dưới khăn", men: "cận bà Mến nói", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Khai variant={v} />,
  },
};
export { DinhNam, Lop };
