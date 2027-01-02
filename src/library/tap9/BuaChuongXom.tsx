import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BaoVoi, DaiToi, BatPhu, BinhPhun, BongDen, CayChuoi, Chu, Chuong, DayNha, DienThoai, HoVoi, Lon, Nen, Oi, Quang, r01, Suong, ToBua, Troi, useHas, VOI, XeMay, XeTai, XoCam } from "./BuaChuongChung";
import { KH, L, len, Roi, useNoi, vach } from "./BuaChuongNguoi";

/* XÓM CHĂN NUÔI (dựng, Phù Cừ, Hưng Yên): ngõ bê tông giữa nhà ống hai ba tầng sơn vàng, xanh nhạt và nhà cấp bốn mái tôn, cổng sắt,
 * dây điện chằng chịt, xe máy dựng; chuồng lợn gạch mái tôn sau bếp, bụi chuối; trời đông xám xanh. Trạm thú y xã: bàn, tủ hồ sơ, lịch tờ.
 * Chốt kiểm dịch đầu huyện: lều bạt, biển đỏ, hố sát trùng. */
const TROI_DONG = ["#9AA8B2", "#C4CCCE", "#E2E2DA"];

/** ngõ bê tông nhìn sâu vào xóm (điểm tụ ~540,1060). gio: ngay | chieu | toi */
const Ngo: React.FC<{ gio?: "ngay" | "chieu" | "toi" }> = ({ gio = "ngay" }) => {
  const toi = gio === "toi", f = useCurrentFrame();
  return <g strokeLinejoin="round">
    {gio === "ngay" ? <Nen c={TROI_DONG} y={1100} /> : <Troi g={toi ? "dem" : "chieu"} y={1100} mx={800} my={toi ? 200 : 700} />}
    {/* hai dãy nhà hai bên, xa dần */}
    <DayNha x0={-260} y={1060} n={3} s={0.62} toi={toi} seed={1} /><DayNha x0={680} y={1060} n={3} s={0.62} toi={toi} seed={4} />
    <path d="M-300 1060 L420 1060 L-300 1500Z" fill={toi ? "#2A2630" : "#B8B0A0"} stroke={L} strokeWidth={4} />
    <g>{/* tường rào, cổng sắt hai bên gần */}
      <path d="M-300 1000 L380 1060 L380 1160 L-300 1460Z" fill={toi ? "#3A3640" : "#E0D8C4"} stroke={L} strokeWidth={5} /><path d="M1380 1000 L700 1060 L700 1160 L1380 1460Z" fill={toi ? "#3A3640" : "#D8E0D0"} stroke={L} strokeWidth={5} />
      <path d="M-40 1110 L200 1100 L200 1240 L-40 1300Z" fill={toi ? "#2A2A34" : "#4A5A6A"} stroke={L} strokeWidth={5} />{vach(6).map((_, i) => <path key={i} d={`M${-20 + i * 38} ${1108 - i * 1.6} V${1290 - i * 9}`} stroke={toi ? "#1E1E26" : "#3A4A58"} strokeWidth={4} />)}
      <path d="M1120 1110 L880 1100 L880 1240 L1120 1300Z" fill={toi ? "#2A2A34" : "#6A3A2A"} stroke={L} strokeWidth={5} />
    </g>
    {/* mặt ngõ bê tông */}
    <path d="M380 1060 H700 L1380 2300 H-300Z" fill={toi ? "#3A3A40" : "#A8A49A"} />{vach(6).map((_, i) => <path key={i} d={`M${380 - i * i * 18} ${1060 + i * i * 34} H${700 + i * i * 18}`} stroke={toi ? "#2A2A30" : "#8A867C"} strokeWidth={4} />)}
    {/* cột điện, dây điện */}
    {[[160, 1300, 1.2], [880, 1150, 0.8]].map(([x, y, s], i) => <g key={i}><rect x={x - 14 * s} y={y - 900 * s} width={28 * s} height={900 * s} fill="#9A9890" stroke={L} strokeWidth={4} /><path d={`M${x - 60 * s} ${y - 860 * s} H${x + 60 * s}`} stroke={L} strokeWidth={6} /></g>)}
    {vach(4).map((_, i) => <path key={i} d={`M-300 ${200 + i * 30} Q300 ${360 + i * 20} 1380 ${180 + i * 40}`} stroke="#2A2630" strokeWidth={3} fill="none" />)}
    {toi && <g><BongDen x={240} y={680} s={1.2} /><BongDen x={860} y={820} s={0.8} /></g>}
    {void f}
  </g>;
};

/** sân sau nhà: chuồng lợn sau bếp, bụi chuối, tường bếp, phi nước */
const SanSau: React.FC<{ gio?: "ngay" | "chieu" | "toi"; bua?: "none" | "dan" | "vet" | "voi"; lon?: "an" | "nam" | "bat" | "khong"; x?: number }> = ({ gio = "ngay", bua = "dan", lon = "an", x = 560 }) => {
  const toi = gio === "toi";
  return <g strokeLinejoin="round">
    {gio === "ngay" ? <Nen c={TROI_DONG} y={1100} /> : <Troi g={toi ? "dem" : "chieu"} y={1100} mx={900} my={600} />}
    <DayNha x0={-200} y={900} n={6} s={0.5} toi={toi} seed={2} />
    <CayChuoi x={980} y={1130} s={1.1} toi={toi} /><CayChuoi x={60} y={1100} s={0.9} toi={toi} />
    <path d="M-300 1080 H1380 V2300 H-300Z" fill={toi ? "#2E2A26" : "#A89A80"} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1110 + i * i * 9} H1380`} stroke={toi ? "#24201C" : "#968A70"} strokeWidth={3} />)}
    <Chuong x={x} y={1260} w={760} bua={bua} toi={toi}>
      {lon === "an" && <g><Lon x={-150} y={-120} s={0.62} kieu="an" i={1} /><Lon x={110} y={-130} s={0.6} kieu="an" flip i={2} /><Lon x={260} y={-118} s={0.58} kieu="dung" i={3} /></g>}
      {lon === "nam" && <g><Lon x={-120} y={-118} s={0.6} kieu="nam" tim /><Lon x={150} y={-122} s={0.58} kieu="nam" tim flip i={2} /></g>}
      {lon === "bat" && <g><BatPhu x={60} y={-112} w={300} h={70} /><Lon x={260} y={-122} s={0.56} kieu="dung" i={3} /></g>}
    </Chuong>
    {/* phi nước, xô cám, chổi */}
    <g transform="translate(110 1300)"><rect x={-70} y={-200} width={140} height={200} rx={16} fill="#2E5A8A" stroke={L} strokeWidth={5} /><ellipse cy={-200} rx={70} ry={16} fill="#1E3A5A" stroke={L} strokeWidth={4} /></g>
    <XoCam x={1000} y={1290} s={1.1} />
  </g>;
};

/** trạm thú y xã: bàn làm việc, tủ hồ sơ, lịch tờ, đèn bàn, cửa sổ đêm */
const Tram: React.FC = () => { const f = useCurrentFrame(); return <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={1700} fill="#3A4A52" /><rect x={-300} y={1060} width={1680} height={1300} fill="#5A5048" />
  <rect x={620} y={260} width={420} height={420} fill="#0E1428" stroke={L} strokeWidth={8} /><path d="M830 260 V680 M620 470 H1040" stroke={L} strokeWidth={8} />{vach(12).map((_, i) => <circle key={i} cx={640 + r01(i, 3) * 380} cy={280 + r01(i, 4) * 380} r={2} fill="#FFF" opacity={0.5} />)}
  <rect x={40} y={200} width={360} height={860} fill="#7A7A74" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <g key={i}><rect x={60} y={220 + i * 210} width={320} height={190} fill="#8A8A84" stroke={L} strokeWidth={4} /><rect x={190} y={300 + i * 210} width={60} height={16} fill="#3A3A3A" /></g>)}
  <g transform="translate(500 380)"><rect x={-70} y={-90} width={140} height={180} fill="#F4F0E4" stroke={L} strokeWidth={4} /><rect x={-70} y={-90} width={140} height={44} fill="#C8242A" /><Chu x={0} y={-58} s={22} c="#FFF" a="middle" b={800}>THÁNG 11</Chu><Chu x={0} y={40} s={70} c="#2A2A2A" a="middle" b={900}>14</Chu></g>
  <Quang x={760} y={1060} r={520} k={0.85} c="#FFE0A0" />
  <path d="M-300 1100 H1380 V1180 H-300Z" fill="#6A4A2E" stroke={L} strokeWidth={6} />
  <g transform="translate(900 1100)"><path d="M0 0 V-180 L-80 -280" stroke="#2A2A2A" strokeWidth={10} fill="none" /><path d="M-130 -320 L-30 -250 L-60 -230 L-160 -300Z" fill="#2A6A4A" stroke={L} strokeWidth={4} /></g>
  {vach(3).map((_, i) => <rect key={i} x={100 + i * 30} y={1050 - i * 14} width={260} height={16} fill={["#E8E4D8", "#D8E4E8", "#F0E8C8"][i]} stroke={L} strokeWidth={3} />)}
  {void f}
</g>; };

/** chốt kiểm dịch đầu huyện: lều bạt xanh, biển đỏ, hố sát trùng, barie */
const Chot: React.FC = () => <g strokeLinejoin="round">
  <Nen c={TROI_DONG} y={1100} />
  <path d="M-300 1000 Q300 960 1380 990 V1120 H-300Z" fill="#8AA070" stroke={L} strokeWidth={4} />
  <path d="M-300 1100 H1380 V2300 H-300Z" fill="#8A8680" /><path d="M420 1100 L-300 2300 M660 1100 L1380 2300" stroke="#E8E4D8" strokeWidth={8} />
  {/* lều bạt */}
  <g transform="translate(160 1180)"><path d="M-220 0 V-300 L0 -380 L220 -300 V0Z" fill="#2E6A9A" stroke={L} strokeWidth={6} /><path d="M-220 -300 L0 -380 L220 -300" stroke="#1E4A70" strokeWidth={10} fill="none" /><rect x={-160} y={-140} width={320} height={20} fill="#E8E4D8" stroke={L} strokeWidth={4} /></g>
  {/* biển đỏ */}
  <g transform="translate(780 1060)"><rect x={-10} y={-20} width={20} height={300} fill="#8A8A8A" stroke={L} strokeWidth={4} /><rect x={-240} y={-290} width={480} height={270} fill="#C8242A" stroke={L} strokeWidth={6} /><Chu x={0} y={-220} s={40} c="#FFF" a="middle" b={900} w={420}>CHỐT KIỂM DỊCH</Chu><Chu x={0} y={-160} s={30} c="#FFF" a="middle" b={800} w={420}>ĐỘNG VẬT</Chu><Chu x={0} y={-100} s={24} c="#FFE07A" a="middle" b={700} w={430}>Dịch tả lợn châu Phi</Chu><Chu x={0} y={-52} s={24} c="#FFE07A" a="middle" b={700} w={400}>Xe chở lợn dừng lại</Chu></g>
  {/* hố sát trùng, barie */}
  <path d="M100 1500 H980 L1040 1600 H40Z" fill="#E8EEF0" stroke={L} strokeWidth={5} opacity={0.9} /><path d="M140 1540 H940" stroke="#B8C8D0" strokeWidth={6} />
  <g transform="translate(1000 1430)"><rect x={-20} y={-160} width={40} height={160} fill="#3A3A3A" stroke={L} strokeWidth={4} /><path d="M0 -140 L-700 -150" stroke="#E8E4D8" strokeWidth={22} /><path d="M0 -140 L-700 -150" stroke="#C8242A" strokeWidth={22} strokeDasharray="60 60" /></g>
</g>;

const XomBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Xom", variant);
  return (
    <g>
      {/* 2 · cửa chuồng gạch dán tờ bùa vàng; cạnh đó hố đất mới lấp rắc vôi trắng */}
      {/* BÌA (khung 0): đêm, chuồng lợn dán bùa vàng, anh thú y soi đèn điện thoại vào tờ bùa; cuối ngõ xe tải lái lợn bật đèn; nửa dưới tối cho chữ */}
      {has("bia") && <g><Troi g="dem" y={950} /><DayNha x0={-300} y={700} n={8} s={0.45} seed={3} /><path d="M-300 700 H1380 V2300 H-300Z" fill="#2A2A30" />
        <Chuong x={680} y={1060} s={0.95} w={760} bua="dan" toi><Lon x={-120} y={-118} s={0.6} kieu="an" i={1} toi /><Lon x={150} y={-120} s={0.58} kieu="dung" flip i={3} toi /></Chuong>
        <Quang x={420} y={820} r={260} k={0.75} c="#FFF6D0" />
        <Roi who="trucKT" x={170} y={1400} s={1.9} e="sad" mieng="neutral" nhin={6} p={[330, 900]} gp={1} />
        <DienThoai x={340} y={890} s={0.28} r={20} />
        <Roi who="trucKT" x={170} y={1400} s={1.9} chiTay p={[330, 900]} gp={1} />
        <Oi k={0.55} /><DaiToi y={1080} h={900} k={0.6} /></g>}

      {has("cua") && <g><g transform="translate(-420 -600) scale(1.6)"><SanSau bua="dan" lon="an" x={520} /></g><HoVoi x={820} y={1720} w={520} lap /><BaoVoi x={240} y={1840} s={0.9} n={2} /><Oi k={0.3} /></g>}
      {/* 2b · Trực áo xanh, khẩu trang kéo xuống cằm, kẹp cặp biên bản, đi trong ngõ; đội tiêu hủy đồ trắng phía sau, xe công nông bao vôi */}
      {has("di") && <g><Ngo /><g transform="translate(700 1240)"><rect x={-160} y={-120} width={320} height={110} fill="#4A6A3A" stroke={L} strokeWidth={5} /><BaoVoi x={-40} y={-120} s={0.5} n={4} /><circle cx={-120} cy={0} r={34} fill="#1E1E1E" stroke={L} strokeWidth={4} /><circle cx={120} cy={0} r={34} fill="#1E1E1E" stroke={L} strokeWidth={4} /></g>
        <Roi who="t1" x={560} y={1360} s={0.9} e="neutral" mieng="neutral" /><Roi who="t2" x={880} y={1380} s={0.95} e="neutral" mieng="neutral" flip />
        <Roi who="truc" x={330} y={1980} s={2.3} e="sad" mieng="neutral" nhin={3} t={[200, 1640]} p={[420, 1560]} gp={1} />
        <g transform="translate(440 1560) rotate(8)"><rect x={-60} y={-80} width={120} height={160} fill="#6A4A2E" stroke={L} strokeWidth={4} /><rect x={-50} y={-66} width={100} height={136} fill="#F4F0E4" />{vach(5).map((_, i) => <path key={i} d={`M-40 ${-50 + i * 24} H40`} stroke="#3A3A3A" strokeWidth={3} />)}</g>
        <Roi who="truc" x={330} y={1980} s={2.3} chiTay t={[200, 1640]} p={[420, 1560]} gp={1} /><Oi k={0.25} /></g>}
      {/* 4 · toàn cảnh xóm buổi sáng: mái tôn, nhà ống, sau mỗi bếp là một dãy chuồng */}
      {has("toan") && <g><SanSau bua="none" lon="an" x={600} /><Roi who="d9" x={180} y={1560} s={1.5} e="happy" mieng="happy" nhin={6} p={[330, 1260]} gp={1} /><XoCam x={340} y={1270} s={0.9} /><Roi who="con1" x={420} y={1640} s={1.0} e="happy" mieng="neutral" nhin={-4} /><g transform="translate(400 1490)"><rect x={-40} y={-50} width={80} height={90} rx={10} fill="#2E6AB8" stroke={L} strokeWidth={4} /></g><Suong y={900} k={0.3} /><Oi k={0.25} /></g>}
      {has("toanCu") && <g><Nen c={TROI_DONG} y={1000} /><DayNha x0={-300} y={820} n={8} s={0.55} seed={5} />
        {vach(3).map((_, i) => <g key={i} transform={`translate(${-80 + i * 420} ${1180 + (i % 2) * 120}) scale(0.5)`}><rect x={-300} y={-420} width={420} height={420} fill={["#E8D8B0", "#D8E0D0", "#F0E0C8"][i]} stroke={L} strokeWidth={8} /><path d="M-340 -420 L-90 -560 L160 -420Z" fill="#8A9298" stroke={L} strokeWidth={8} /><Chuong x={360} y={0} w={460} bua="none"><Lon x={-60} y={-110} s={0.5} kieu="an" i={i} /></Chuong></g>)}
        <path d="M-300 1400 H1380 V2300 H-300Z" fill="#8AA070" /><path d="M-300 1400 Q540 1360 1380 1420" stroke={L} strokeWidth={4} fill="none" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1450 + i * i * 10} Q540 ${1420 + i * i * 10} 1380 ${1460 + i * i * 10}`} stroke="#7A9060" strokeWidth={3} fill="none" />)}
        <CayChuoi x={980} y={1500} s={1.4} /><Roi who="d3" x={400} y={1700} s={1.2} lung t={[350, 1440]} /><XoCam x={340} y={1460} s={0.6} />
        <Suong y={900} k={0.4} /><Oi k={0.25} /></g>}
      {/* 4b · lợn sốt nằm chồng trong chuồng, tai tím (để xa, không máu) */}
      {has("om") && <g><g transform="translate(-300 -520) scale(1.5)"><SanSau bua="dan" lon="nam" x={540} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A2A3A" opacity={0.15} /><Oi k={0.4} /></g>}
      {/* 4c · đội tiêu hủy đồ bảo hộ trắng đi ủng, xe công nông chở vôi; Trực kẹp biên bản; bà cụ ôm cột cổng khóc */}
      {has("ngo") && <g><g transform="translate(-200 -200) scale(1.2)"><Ngo /></g>
        <g transform="translate(260 1640)"><rect x={-60} y={-560} width={120} height={560} fill="#C8C0B0" stroke={L} strokeWidth={6} /><rect x={-80} y={-600} width={160} height={50} fill="#B8B0A0" stroke={L} strokeWidth={5} /></g>
        <Roi who="buCu" x={330} y={1720} s={1.7} flip e="cry" mat="khoc" mieng="sad" nhin={-4} t={[280, 1360]} p={[290, 1440]} />
        <Roi who="t3" x={640} y={1600} s={1.5} e="neutral" mieng="neutral" nhin={-3} /><Roi who="t1" x={820} y={1560} s={1.4} e="neutral" mieng="neutral" flip />
        <Roi who="trucKT" x={860} y={1920} s={2.1} flip e="sad" mieng="neutral" mat="xuong" t={[700, 1600]} />
        <Oi k={0.3} /></g>}
      {/* 5 · hố chôn sau vườn rắc vôi kín; bà cụ đứng bên miệng hố; Trực cúi ghi biên bản không ngẩng lên */}
      {has("ho") && <g><g transform="translate(-200 -300) scale(1.25)"><SanSau bua="vet" lon="khong" x={600} /></g>
        <HoVoi x={520} y={1620} w={700} /><Roi who="buCu" x={180} y={1700} s={1.75} e="sad" mat="xuong" mieng="sad" nhin={4} />
        <Roi who="truc" x={840} y={1960} s={2.1} flip e="sad" mat="xuong" mieng="neutral" dau={8} t={[720, 1650]} p={[860, 1640]} />
        <g transform="translate(790 1650) rotate(-10)"><rect x={-70} y={-50} width={140} height={100} fill="#F4F0E4" stroke={L} strokeWidth={4} />{vach(3).map((_, i) => <path key={i} d={`M-56 ${-24 + i * 24} H56`} stroke="#3A3A3A" strokeWidth={3} />)}</g>
        <Roi who="truc" x={840} y={1960} s={2.1} flip chiTay t={[720, 1650]} p={[860, 1640]} /><BaoVoi x={980} y={1780} s={0.7} n={2} /><Oi k={0.3} /></g>}
      {/* 5b · chợ xóm: Trực dắt xe máy qua, mấy người đàn bà quay lưng */}
      {has("cho") && <g><Nen c={TROI_DONG} y={1100} /><DayNha x0={-260} y={1120} n={7} s={0.62} seed={3} />
        {[[120, "#C83A2A"], [520, "#2E6A9A"], [900, "#E8A020"]].map(([x, c], i) => <g key={i} transform={`translate(${x} 1160)`}><path d="M-200 -200 L200 -200 L240 -120 H-240Z" fill={c as string} stroke={L} strokeWidth={5} /><path d="M-200 -120 V60 M200 -120 V60" stroke={L} strokeWidth={8} /><rect x={-200} y={0} width={400} height={60} fill="#7A5A3A" stroke={L} strokeWidth={4} />{vach(6).map((_, k) => <circle key={k} cx={-160 + k * 64} cy={-10} r={22} fill={["#5AA040", "#E8A020", "#D8642A", "#F2D23A", "#8AC040", "#E04A3A"][(k + i) % 6]} stroke={L} strokeWidth={2.4} />)}</g>)}
        <path d="M-300 1230 H1380 V2300 H-300Z" fill="#A8A49A" />
        <Roi who="d2" x={150} y={1620} s={1.5} lung /><Roi who="d5" x={330} y={1640} s={1.5} lung /><Roi who="d7" x={960} y={1620} s={1.5} lung />
        <XeMay x={640} y={1990} s={1.4} /><Roi who="truc" x={560} y={1990} s={2.0} e="sad" mieng="neutral" mat="xuong" t={[640, 1720]} p={[760, 1700]} />
        <Oi k={0.3} /></g>}
      {/* 5c · cận Trực đồ bảo hộ, rắc vôi xuống hố */}
      {has("trucGan") && (() => { const r = (f % 40) / 40; return <g><g transform="translate(-400 -700) scale(1.8)"><SanSau bua="none" lon="khong" /></g>
        <Roi who="trucBH" x={500} y={2500} s={4.0} e="sad" mat="xuong" mieng="neutral" t={[260, 1900]} p={[760, 1820]} gp={1} />
        <g transform="translate(780 1820) rotate(20)"><path d="M-60 -40 H60 L40 60 H-40Z" fill="#8A8A84" stroke={L} strokeWidth={5} /></g>
        {vach(14).map((_, i) => <circle key={i} cx={780 + r01(i, 3) * 120 + r * 40} cy={1880 + ((r01(i, 4) + r) % 1) * 300} r={8 + r01(i, 5) * 10} fill={VOI} opacity={0.85} />)}
        <Oi k={0.35} /></g>; })()}
      {/* 7 · cửa chuồng các nhà, tờ nào cũng vàng chữ đỏ, lợn vẫn chen nhau ăn */}
      {has("chuong") && <g><Nen c={TROI_DONG} y={1100} /><DayNha x0={-300} y={760} n={8} s={0.45} seed={7} /><path d="M-300 760 H1380 V2300 H-300Z" fill="#A89A80" />
        {[[760, 1000, 0.5], [260, 1330, 0.66], [700, 1780, 0.86]].map(([x, y, k], i) => <Chuong key={i} x={x} y={y} s={k} w={760} bua="dan"><Lon x={-120} y={-118} s={0.6} kieu="an" i={i} /><Lon x={140} y={-122} s={0.58} kieu="an" flip i={i + 2} /></Chuong>)}
        <CayChuoi x={1040} y={1420} s={1.1} /><Oi k={0.3} /></g>}
      {/* 7b · chuồng có tờ bùa, một con đã chết phủ bạt xanh nằm trong góc */}
      {has("bat") && <g><g transform="translate(-260 -440) scale(1.45)"><SanSau bua="dan" lon="bat" x={540} /></g><Oi k={0.4} /></g>}
      {/* 8 · tối, Trực ngồi ở hiên nhà, điện thoại áp tai */}
      {has("hien") && <g><Ngo gio="toi" />
        <path d="M-300 1300 H700 V2300 H-300Z" fill="#4A3E38" stroke={L} strokeWidth={6} /><rect x={-300} y={500} width={560} height={800} fill="#E8D8B0" stroke={L} strokeWidth={6} opacity={0.95} /><rect x={-60} y={700} width={260} height={600} fill="#FFD890" stroke={L} strokeWidth={6} /><Quang x={60} y={1100} r={500} k={0.6} c="#FFC870" />
        <XeMay x={-80} y={1520} s={0.9} flip c="#7A2A2A" />
        <Roi who="truc" x={360} y={1720} s={1.9} ngoi e="sad" mieng="neutral" nhin={4} p={[452, 1340]} gp={1} t={[250, 1560]} />
        <DienThoai x={462} y={1320} s={0.3} r={-14} />
        <Roi who="truc" x={360} y={1720} s={1.9} ngoi chiTay p={[452, 1340]} gp={1} t={[250, 1560]} />
        <Oi k={0.45} /></g>}
      {/* 8c · cận Trực, cúi nhìn xuống, điện thoại đã hạ */}
      {has("hienGan") && <g><g transform="translate(-700 -1100) scale(2.1)"><Ngo gio="toi" /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0818" opacity={0.25} /><Quang x={0} y={1400} r={900} k={0.5} c="#FFC870" />
        <Roi who="truc" x={600} y={2500} s={4.2} e="sad" mat="xuong" mieng="neutral" nhin={-2} t={[420, 2100]} p={[820, 2140]} />
        <DienThoai x={820} y={2120} s={0.9} r={-60} sang={false} /><Oi k={0.45} /></g>}
      {/* 13b · chiều, quán tạp hóa đầu ngõ: mấy người túm tụm nhìn theo Trực */}
      {has("don") && <g><Ngo gio="chieu" />
        <g transform="translate(180 1480)"><rect x={-260} y={-500} width={420} height={500} fill="#E0C890" stroke={L} strokeWidth={6} /><rect x={-260} y={-560} width={440} height={70} fill="#C83A2A" stroke={L} strokeWidth={5} /><Chu x={-40} y={-512} s={36} c="#FFF" a="middle" b={900} w={380}>TẠP HÓA</Chu>{vach(4).map((_, i) => <rect key={i} x={-230 + i * 95} y={-420} width={80} height={120} fill={["#E8A020", "#2E8A7A", "#D8642A", "#5A8AB8"][i]} stroke={L} strokeWidth={3} />)}</g>
        <Roi who="d4" x={140} y={1700} s={1.4} e="neutral" mieng="neutral" nhin={6} /><Roi who="d2" x={300} y={1720} s={1.4} e="neutral" mieng="neutral" nhin={6} t={[360, 1420]} /><Roi who="d8" x={-10} y={1730} s={1.45} e="neutral" mieng="neutral" nhin={6} />
        <Roi who="truc" x={760} y={1500} s={1.1} lung />
        <Oi k={0.35} /></g>}
      {/* 15 · đêm, Trực ngồi hiên, điện thoại áp tai, nhìn ra con đê tối; xa xa một đốm đèn xe bò chậm trên đường đất */}
      {has("de") && (() => { const x = len(f, 0, 300, 200, 700); return <g><Troi g="dem" y={1300} mx={180} my={240} />
        <path d="M-300 1080 Q540 1020 1380 1070 L1380 1120 Q540 1070 -300 1130Z" fill="#2A3226" stroke={L} strokeWidth={4} />
        <Quang x={x} y={1060} r={120} k={0.9} c="#FFF2C0" /><circle cx={x} cy={1060} r={8} fill="#FFF6D0" />
        <path d="M-300 1130 H1380 V2300 H-300Z" fill="#1E241E" />
        <path d="M600 1300 H1380 V2300 H600Z" fill="#3A3230" stroke={L} strokeWidth={6} /><rect x={900} y={300} width={500} height={1000} fill="#4A4250" stroke={L} strokeWidth={6} /><rect x={980} y={600} width={300} height={700} fill="#FFCF80" stroke={L} strokeWidth={6} /><Quang x={1100} y={1100} r={500} k={0.5} c="#FFC870" />
        <Roi who="truc" x={760} y={1900} s={2.0} flip ngoi e="sad" mieng="neutral" nhin={-5} t={[652, 1494]} gt={-1} p={[880, 1700]} />
        <DienThoai x={644} y={1478} s={0.32} r={14} />
        <Roi who="truc" x={760} y={1900} s={2.0} flip ngoi chiTay t={[652, 1494]} gt={-1} p={[880, 1700]} />
        <Oi k={0.5} /></g>; })()}
      {/* 19d · đêm, trạm thú y xã: Trực ngồi bàn, gửi ảnh lên huyện qua điện thoại */}
      {has("tram") && <g><Tram />
        <Roi who="truc" x={560} y={1900} s={2.5} e="sad" mieng="neutral" mat="xuong" t={[480, 1370]} p={[640, 1370]} gt={-1} gp={1} />
        <DienThoai x={560} y={1320} s={0.42} r={-8} />
        <Roi who="truc" x={560} y={1900} s={2.5} chiTay t={[480, 1370]} p={[640, 1370]} gt={-1} gp={1} />
        <path d="M-300 1340 H1380 V1420 H-300Z" fill="#6A4A2E" stroke={L} strokeWidth={6} /><path d="M-300 1420 H1380 V2300 H-300Z" fill="#4A3424" />
        <Oi k={0.45} /></g>}
      {/* 28 · chốt kiểm dịch đầu huyện: xe Bồng bị giữ; thú y huyện, công an lập biên bản; Bồng ngồi xổm cạnh bánh xe */}
      {has("chot") && <g><Chot /><XeTai x={620} y={1440} s={0.8} uot />
        <Roi who="ty" x={180} y={1720} s={1.5} e="neutral" mieng="neutral" nhin={5} t={[260, 1450]} p={[300, 1440]} /><Roi who="ca" x={360} y={1760} s={1.55} e="determined" mieng="neutral" nhin={6} />
        <Roi who="bong" x={900} y={1800} s={1.6} quy flip e="sad" mat="xuong" mieng="neutral" />
        <Oi k={0.3} /></g>}
      {/* lời mời: ngõ xóm chiều vắng, cửa chuồng dán bùa */}
      {has("vang") && <g><Ngo gio="chieu" /><Oi k={0.3} /></g>}
    </g>
  );
};

export const XOM_BG: Record<string, BgTap> = {
  buaChuongXom: {
    label: "Xóm chăn nuôi đồng bằng Bắc Bộ (dựng): ngõ bê tông giữa nhà ống, cổng sắt, dây điện; sân sau có chuồng lợn gạch mái tôn dán bùa vàng, bụi chuối; hố chôn rắc vôi; chợ xóm; trạm thú y xã; chốt kiểm dịch; người vẽ sẵn",
    variants: { bia: "bìa: đêm, anh thú y soi đèn vào bùa dán chuồng, chuồng lợn sau", cua: "cửa chuồng dán bùa, hố mới lấp rắc vôi", di: "anh thú y kẹp biên bản đi trong ngõ, đội tiêu hủy", toan: "toàn cảnh xóm sáng", om: "lợn ốm nằm chồng, tai tím", ngo: "đội tiêu hủy, bà cụ ôm cột cổng khóc", ho: "hố chôn rắc vôi, bà cụ, anh thú y ghi biên bản",
      cho: "chợ xóm, người quay lưng khi anh thú y dắt xe qua", trucGan: "cận anh thú y đồ bảo hộ rắc vôi", chuong: "cửa chuồng các nhà dán bùa, lợn ăn", bat: "chuồng dán bùa, lợn chết phủ bạt", hien: "tối, anh thú y ngồi hiên gọi điện", hienGan: "cận anh thú y cúi nhìn",
      don: "quán tạp hóa, người túm tụm nhìn theo", de: "đêm, ngồi hiên nhìn ra đê, đèn xe xa", tram: "trạm thú y xã đêm, gửi ảnh", chot: "chốt kiểm dịch giữ xe lái lợn", vang: "ngõ chiều vắng (lời mời)" },
    render: (v) => <XomBg variant={v} />,
  },
};
