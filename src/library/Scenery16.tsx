import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Glow } from "./Scenery12";
import { HomGo } from "./Scenery14";

/* "Cái hòm khóa trong buồng" PHẦN 3: giấc mơ thấy mặt chị Nhài, cái tã trống, hương tắt, xe đạp trong mưa,
 * chìa khóa, những thứ trong hòm (áo cưới, tã, bát hương bọc khăn, ảnh cắt mặt, giấy chuyển viện), bóng bà Lành. */

const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;
const Mua: React.FC<{ n?: number; k?: number }> = ({ n = 70, k = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.55 * k}>
      {Array.from({ length: n }).map((_, i) => {
        const x = (i * 157 + f * 9) % 1180 - 50;
        const y = (i * 263 + f * 46) % 2000 - 60;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 70} stroke="#C8D4E8" strokeWidth={3} />;
      })}
    </g>
  );
};

/* Mặt chị Nhài trong mơ: hiền, trắng xanh, tóc dài xõa, áo đỏ, bế cái tã gấp; lắc đầu chậm */
const CMatNhai: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f / 16) * 5;
  return (
    <g>
      <NenCan c="#141A2C" />
      <Glow x={540} y={700} r={700} k={0.35} />
      <g transform={`rotate(${shake} 540 1100)`}>
        {/* tóc sau */}
        <path d="M250 700 Q230 300 540 260 Q850 300 830 700 L880 1500 L200 1500Z" fill="#0E0A0A" />
        {/* áo đỏ */}
        <path d="M220 1500 Q240 1180 400 1120 L680 1120 Q840 1180 860 1500 L900 1920 L180 1920Z" fill="#8E1C1C" stroke="#0A0A14" strokeWidth={6} />
        {/* cổ, mặt */}
        <rect x={490} y={1000} width={100} height={140} fill="#E4E8EC" />
        <ellipse cx={540} cy={760} rx={230} ry={290} fill="#E4E8EC" stroke="#0A0A14" strokeWidth={6} />
        <path d="M320 640 Q380 420 540 410 Q700 420 760 640 Q680 520 540 530 Q400 520 320 640Z" fill="#0E0A0A" />
        {/* mắt buồn, nhìn xuống */}
        <path d="M410 760 Q450 790 490 760 M590 760 Q630 790 670 760" stroke="#1A1418" strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M410 712 Q450 726 490 718 M590 718 Q630 726 670 712" stroke="#1A1418" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M505 920 Q540 910 575 920" stroke="#7A5A60" strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* tóc trước xõa hai bên mặt */}
        <path d="M320 640 Q290 900 330 1200 L300 1500 L250 1500 Q240 1000 280 640Z" fill="#0E0A0A" />
        <path d="M760 640 Q790 900 750 1200 L780 1500 L830 1500 Q840 1000 800 640Z" fill="#0E0A0A" />
      </g>
      {/* hai tay bế cái tã trắng gấp */}
      <path d="M330 1600 Q540 1520 750 1600 L740 1760 Q540 1820 340 1760Z" fill="#EDEAE2" stroke="#0A0A14" strokeWidth={6} />
      <path d="M360 1640 Q540 1580 720 1640" stroke="#C8C4BA" strokeWidth={4} fill="none" />
      <rect width={W} height={H} fill="#5A6A9A" opacity={0.12} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/* Cái tã mở ra trên hai bàn tay trắng: trống không */
const CTaTrong: React.FC = () => (
  <g>
    <NenCan c="#10141F" />
    <Glow x={540} y={960} r={600} k={0.4} />
    <path d="M140 820 L940 820 L1000 1260 L80 1260Z" fill="#EDEAE2" stroke="#0A0A14" strokeWidth={6} />
    <path d="M140 820 L40 700 M940 820 L1040 700" stroke="#EDEAE2" strokeWidth={40} strokeLinecap="round" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 260} 860 q60 200 0 360`} stroke="#D4D0C6" strokeWidth={4} fill="none" />)}
    <path d="M80 1260 Q0 1300 -20 1400 M1000 1260 Q1080 1300 1100 1400" stroke="#D8DEE4" strokeWidth={60} strokeLinecap="round" />
    <rect width={W} height={H} fill="#5A6A9A" opacity={0.12} />
  </g>
);

/* Ba nén hương trên mâm cúng, đầu đỏ lụi dần rồi tắt, khói tắt ngấm */
const CHuongTat: React.FC = () => {
  const f = useCurrentFrame();
  const glow = Math.max(0, 1 - f / 75);
  return (
    <g>
      <NenCan c="#3A2A20" />
      <path d="M0 1300 L1080 1300 L1080 1920 L0 1920Z" fill="#C8B080" />
      <ellipse cx={540} cy={1360} rx={330} ry={80} fill="#000" opacity={0.2} />
      <path d="M260 1100 Q270 1360 540 1370 Q810 1360 820 1100Z" fill="#B8A070" stroke={LINE} strokeWidth={6} />
      <ellipse cx={540} cy={1100} rx={280} ry={70} fill="#8A7A64" stroke={LINE} strokeWidth={6} />
      {[-90, 0, 90].map((dx, i) => (
        <g key={i}>
          <line x1={540 + dx} y1={1090} x2={540 + dx * 1.1} y2={380 + i * 30} stroke="#B03A2A" strokeWidth={10} />
          <circle cx={540 + dx * 1.1} cy={378 + i * 30} r={10} fill="#FF5A1A" opacity={glow} />
          <path d={`M${540 + dx * 1.1} ${370 + i * 30} q${20 + Math.sin(f / 9 + i) * 15} -120 0 -240`} stroke="#E8E4DA" strokeWidth={5} fill="none" opacity={0.5 * glow} />
        </g>
      ))}
      {/* đĩa xôi, gà luộc góc dưới */}
      <ellipse cx={180} cy={1640} rx={170} ry={60} fill="#E8E4DA" stroke={LINE} strokeWidth={5} />
      <ellipse cx={180} cy={1610} rx={110} ry={50} fill="#E8C060" />
      <ellipse cx={900} cy={1640} rx={170} ry={60} fill="#E8E4DA" stroke={LINE} strokeWidth={5} />
      <ellipse cx={900} cy={1600} rx={120} ry={70} fill="#E8B050" stroke={LINE} strokeWidth={4} />
      <Glow x={540} y={500} r={500} k={0.3 * glow} />
    </g>
  );
};

/* Xe đạp trong mưa trên đường đê trước sáng: hai bóng người, người sau trùm áo mưa */
const CXeDapMua: React.FC = () => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 4) * 6;
  return (
    <g>
      <NenCan c="#1E2638" />
      <rect x={0} y={1200} width={W} height={720} fill="#2E2A26" />
      <path d="M0 1200 Q540 1160 1080 1200" stroke="#4A4640" strokeWidth={8} fill="none" />
      {/* tre hai bên đê */}
      {[40, 160, 900, 1020].map((x, i) => <path key={i} d={`M${x} 1200 Q${x + (i < 2 ? 40 : -40)} 700 ${x + (i < 2 ? 120 : -120)} 300`} stroke="#141C18" strokeWidth={22} fill="none" />)}
      <g transform={`translate(${200 + ((f * 2) % 200)} ${bob})`}>
        {/* bánh xe */}
        {[0, 360].map((x) => <circle key={x} cx={140 + x} cy={1420} r={130} fill="none" stroke="#0A0A0E" strokeWidth={12} />)}
        <path d="M140 1420 L300 1260 L500 1420 M300 1260 L460 1240 M300 1260 L250 1150" stroke="#0A0A0E" strokeWidth={12} fill="none" />
        {/* người đạp cúi rạp */}
        <path d="M300 1240 Q320 1020 430 960 L470 1000 Q400 1080 380 1240Z" fill="#14141A" />
        <circle cx={470} cy={930} r={50} fill="#14141A" />
        <path d="M420 1010 L520 1100" stroke="#14141A" strokeWidth={26} strokeLinecap="round" />
        {/* người ngồi sau trùm áo mưa ni lông, ôm eo */}
        <path d="M120 1260 Q120 980 250 940 Q330 960 330 1100 L340 1260Z" fill="#3A5A7A" opacity={0.9} stroke="#0A0A0E" strokeWidth={4} />
        <path d="M230 940 Q260 880 300 940" fill="#3A5A7A" />
      </g>
      {/* bùn bắn */}
      {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={300 + ((f * 2) % 200) + i * 30} cy={1530 - ((f * 5 + i * 20) % 80)} r={6} fill="#5A4A3A" opacity={0.7} />)}
      <Mua n={110} />
      <rect width={W} height={H} fill="#0A1020" opacity={0.25} />
    </g>
  );
};

/* Bàn tay gỡ chùm chìa khóa khỏi dây lưng áo nâu */
const CChiaThatLung: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.min(1, f / 90);
  return (
    <g>
      <NenCan c="#5E4030" />
      <rect x={0} y={760} width={W} height={120} fill="#3A2A20" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${i * 200} 0 q40 400 0 760`} stroke="#4E3426" strokeWidth={6} fill="none" />)}
      <g transform={`translate(${540 + t * 60} ${880 + t * 140})`}>
        <circle cx={0} cy={0} r={40} fill="none" stroke="#C89A3A" strokeWidth={10} />
        {[-35, 0, 30, 60].map((a, i) => (
          <g key={i} transform={`rotate(${a + Math.sin(f / 3 + i) * 4})`}>
            <rect x={-9} y={34} width={18} height={130} fill="#D8AA44" stroke={LINE} strokeWidth={3} />
            <rect x={9} y={130} width={26} height={14} fill="#D8AA44" stroke={LINE} strokeWidth={3} />
          </g>
        ))}
      </g>
      {/* bàn tay trẻ run run */}
      <g transform={`translate(${600 + t * 60 + Math.sin(f / 2) * 3} ${930 + t * 140})`}>
        <path d="M0 0 Q40 -40 140 -30 L300 -10 Q320 10 300 30 L160 40 Q60 70 0 0Z" fill="#F0CCB0" stroke={LINE} strokeWidth={5} />
        <path d="M300 10 L700 60" stroke={"#C9A57A"} strokeWidth={110} strokeLinecap="round" />
      </g>
      <rect width={W} height={H} fill="#FFE0A0" opacity={0.08} />
    </g>
  );
};

/* Chìa tra vào ổ khóa đồng, cạch */
const CKhoaCach: React.FC = () => {
  const f = useCurrentFrame();
  const turn = f > 40 ? Math.min(1, (f - 40) / 12) : 0;
  const open = f > 56 ? Math.min(1, (f - 56) / 10) : 0;
  return (
    <g>
      <NenCan c="#6A3A22" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0 ${200 + i * 220} q540 ${i % 2 ? 30 : -30} 1080 0`} stroke="#4A2616" strokeWidth={5} fill="none" opacity={0.6} />)}
      <g transform="translate(540 980)">
        <path d={`M-100 ${-190 - open * 60} q100 -160 200 0`} stroke="#B08A34" strokeWidth={36} fill="none" />
        <rect x={-170} y={-200} width={340} height={380} rx={30} fill="#D8AA44" stroke={LINE} strokeWidth={6} />
        <path d="M-130 -150 L130 -150" stroke="#FFF0B0" strokeWidth={8} opacity={0.6} />
        <circle cx={0} cy={0} r={40} fill="#3A2A10" />
        <g transform={`rotate(${turn * 90})`}>
          <rect x={-12} y={-12} width={24} height={300} fill="#C89A3A" stroke={LINE} strokeWidth={4} transform="rotate(180)" />
          <circle cx={0} cy={330} r={60} fill="none" stroke="#C89A3A" strokeWidth={22} />
        </g>
      </g>
      <Glow x={540} y={900} r={600} k={0.3} />
    </g>
  );
};

/* Đồ trong hòm, nhìn từ trên xuống lòng hòm gỗ */
const LongHom: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <NenCan c="#2A160C" />
    <rect x={60} y={260} width={960} height={1400} fill="#4A2616" stroke={LINE} strokeWidth={10} />
    <rect x={100} y={300} width={880} height={1320} fill="#3A1C10" />
    {children}
    <rect width={W} height={H} fill="#FFD890" opacity={0.08} />
    <Glow x={540} y={700} r={700} k={0.25} />
  </g>
);
const CAoCuoi: React.FC = () => (
  <LongHom>
    <path d="M220 420 L860 420 L900 1460 L180 1460Z" fill="#B02424" stroke={LINE} strokeWidth={6} />
    <path d="M440 420 L540 560 L640 420" fill="none" stroke="#E9B949" strokeWidth={10} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={540} cy={640 + i * 160} r={14} fill="#E9B949" />)}
    <path d="M200 1000 Q540 940 880 1000" stroke="#8A1818" strokeWidth={6} fill="none" />
    {/* khăn voan mỏng vắt trên */}
    <path d="M160 380 Q540 520 920 380 L940 700 Q540 840 140 700Z" fill="#F4F0E6" opacity={0.45} />
  </LongHom>
);
const CTaMoi: React.FC = () => (
  <LongHom>
    <path d="M200 520 L640 520 L660 1300 L180 1300Z" fill="#EDEAE2" stroke={LINE} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={200} y1={700 + i * 150} x2={650} y2={700 + i * 150} stroke="#D4D0C6" strokeWidth={4} />)}
    {/* đôi tất len bé xíu */}
    {[0, 1].map((i) => <path key={i} d={`M${740 + i * 110} 760 L${820 + i * 110} 760 L${820 + i * 110} 960 Q${830 + i * 110} 1020 ${770 + i * 110} 1010 L${730 + i * 110} 1000 Q${700 + i * 110} 980 ${740 + i * 110} 950Z`} fill="#E8B8C0" stroke={LINE} strokeWidth={4} />)}
  </LongHom>
);
const CBatHuongKhan: React.FC = () => (
  <LongHom>
    {/* khăn trắng mở ra bốn góc */}
    <path d="M140 560 L540 400 L940 560 L940 1400 L540 1560 L140 1400Z" fill="#E4E0D6" stroke={LINE} strokeWidth={5} />
    <path d="M300 860 Q310 1180 540 1190 Q770 1180 780 860Z" fill="#C8B890" stroke={LINE} strokeWidth={6} />
    <ellipse cx={540} cy={860} rx={240} ry={64} fill="#6A6056" stroke={LINE} strokeWidth={6} />
    {[-120, -60, 0, 60, 120].map((x, i) => <line key={i} x1={540 + x} y1={850} x2={540 + x * 1.05} y2={760 - (i % 2) * 20} stroke="#8A3A2A" strokeWidth={6} />)}
    {/* mảnh giấy đỏ dán: chữ viết tay */}
    <rect x={430} y={960} width={220} height={170} fill="#C83A2A" stroke={LINE} strokeWidth={3} />
    {[0, 1, 2].map((i) => <path key={i} d={`M455 ${1000 + i * 40} q40 -10 80 0 t90 0`} stroke="#1A0A0A" strokeWidth={4} fill="none" />)}
  </LongHom>
);
const CAnhCatMat: React.FC = () => (
  <LongHom>
    <g transform="rotate(-4 540 960)">
      <rect x={180} y={520} width={720} height={900} fill="#F4F0E6" stroke={LINE} strokeWidth={6} />
      <rect x={220} y={560} width={640} height={780} fill="#9A948A" />
      {/* chú rể */}
      <circle cx={400} cy={780} r={70} fill="#6A645A" />
      <path d="M300 1340 Q300 920 400 880 Q500 920 500 1340Z" fill="#3A3630" />
      {/* cô dâu áo dài, chỗ mặt bị cắt thủng */}
      <path d="M580 1340 Q580 920 680 880 Q780 920 780 1340Z" fill="#D8D2C8" />
      <circle cx={680} cy={780} r={72} fill="#1A0C06" stroke="#F4F0E6" strokeWidth={4} />
      <path d="M612 760 l-12 -10 M748 770 l12 -8 M640 845 l-8 12" stroke="#F4F0E6" strokeWidth={4} />
    </g>
  </LongHom>
);
const CGiayChuyenVien: React.FC = () => (
  <g>
    <NenCan c="#2A160C" />
    <g transform="rotate(-3 540 960)">
      <rect x={110} y={330} width={860} height={1260} fill="#E8DCB8" stroke={LINE} strokeWidth={6} />
      {/* nếp gấp tư */}
      <line x1={540} y1={330} x2={540} y2={1590} stroke="#C8B890" strokeWidth={5} />
      <line x1={110} y1={960} x2={970} y2={960} stroke="#C8B890" strokeWidth={5} />
      {/* ố vàng */}
      <ellipse cx={800} cy={520} rx={160} ry={110} fill="#C8A060" opacity={0.35} />
      <ellipse cx={260} cy={1400} rx={180} ry={120} fill="#C8A060" opacity={0.3} />
      <text x={540} y={470} textAnchor="middle" fontSize={34} fontWeight={700} fill="#2A2420" fontFamily="serif">TRẠM Y TẾ XÃ</text>
      <text x={540} y={560} textAnchor="middle" fontSize={62} fontWeight={900} fill="#1A1410" fontFamily="serif">GIẤY CHUYỂN VIỆN</text>
      <text x={170} y={720} fontSize={40} fill="#1A1410" fontFamily="serif">Họ tên: <tspan fontStyle="italic" fill="#1A2A6A">Phạm Thị Nhài</tspan></text>
      <text x={170} y={820} fontSize={40} fill="#1A1410" fontFamily="serif">Tuổi: <tspan fontStyle="italic" fill="#1A2A6A">22</tspan>   Thai: <tspan fontStyle="italic" fill="#1A2A6A">37 tuần</tspan></text>
      <text x={170} y={1060} fontSize={40} fill="#1A1410" fontFamily="serif">Chẩn đoán: <tspan fontStyle="italic" fill="#1A2A6A">nhau bám thấp</tspan></text>
      <text x={170} y={1160} fontSize={40} fill="#1A1410" fontFamily="serif">Chuyển: <tspan fontStyle="italic" fill="#1A2A6A">Bệnh viện huyện</tspan></text>
      <text x={940} y={1320} textAnchor="end" fontSize={40} fill="#1A1410" fontFamily="serif">Ngày <tspan fontStyle="italic" fill="#1A2A6A">2</tspan> tháng <tspan fontStyle="italic" fill="#1A2A6A">4</tspan> năm <tspan fontStyle="italic" fill="#1A2A6A">1994</tspan></text>
      {/* con dấu đỏ */}
      <circle cx={760} cy={1450} r={90} fill="none" stroke="#C0302A" strokeWidth={8} opacity={0.8} />
      <circle cx={760} cy={1450} r={60} fill="none" stroke="#C0302A" strokeWidth={4} opacity={0.8} />
      <path d="M720 1450 L800 1450 M760 1410 L760 1490" stroke="#C0302A" strokeWidth={5} opacity={0.7} />
    </g>
    <Glow x={540} y={900} r={700} k={0.2} />
  </g>
);
/* Bóng bà Lành đổ dài trên nền đất sau lưng người quỳ trước hòm mở */
const CBongSauLung: React.FC = () => {
  const f = useCurrentFrame();
  const g = Math.min(1, f / 50);
  return (
    <g>
      <NenCan c="#8A7458" />
      <path d="M0 900 L1080 900 L1080 1920 L0 1920Z" fill="#7A6450" />
      <HomGo x={290} y={900} s={1.6} lift={1} />
      {/* bóng người đứng, đổ từ cửa vào, dài dần */}
      <path d={`M540 1920 L${560 - 40 * g} ${1920 - 900 * g} Q${600} ${1920 - 980 * g} ${640 + 40 * g} ${1920 - 900 * g} L720 1920Z`} fill="#140C08" opacity={0.75} />
      <circle cx={600} cy={1920 - 960 * g} r={60 * g} fill="#140C08" opacity={0.75} />
      <rect width={W} height={H} fill="#FFD090" opacity={0.12} />
      <Glow x={540} y={500} r={700} k={0.35} />
    </g>
  );
};
const CLichBloc: React.FC = () => (
  <g>
    <NenCan c="#D8C49A" />
    <rect x={290} y={360} width={500} height={720} fill="#F4F0E6" stroke={LINE} strokeWidth={6} />
    <rect x={290} y={360} width={500} height={130} fill="#C0302A" />
    <text x={540} y={450} textAnchor="middle" fontSize={56} fontWeight={900} fill="#FFF" fontFamily="serif">THÁNG 8 · 1996</text>
    <text x={540} y={800} textAnchor="middle" fontSize={300} fontWeight={900} fill="#1A1410" fontFamily="serif">25</text>
    <text x={540} y={1010} textAnchor="middle" fontSize={42} fill="#C0302A" fontFamily="serif">12 tháng Bảy · Bính Tý</text>
    <circle cx={540} cy={330} r={16} fill="#5A3A26" />
  </g>
);

const CLOSEUP16_LIST: Record<string, [string, React.FC]> = {
  matNhai: ["mặt chị Nhài trong mơ: hiền, trắng xanh, tóc dài, áo đỏ, bế cái tã, lắc đầu", CMatNhai],
  taTrong: ["cái tã mở ra trên hai bàn tay trắng, trống không", CTaTrong],
  huongTat: ["ba nén hương trên mâm cúng lụi dần rồi tắt", CHuongTat],
  xeDapMua: ["xe đạp chở hai người trên đường đê trong mưa trước sáng", CXeDapMua],
  chiaThatLung: ["bàn tay run gỡ chùm chìa khóa khỏi dây lưng áo nâu", CChiaThatLung],
  khoaCach: ["chìa tra vào ổ khóa đồng, vặn, cạch mở", CKhoaCach],
  aoCuoi: ["lòng hòm: bộ áo cưới đỏ gấp vuông, khăn voan", CAoCuoi],
  taMoi: ["lòng hòm: tã trẻ con chưa dùng, đôi tất len bé xíu", CTaMoi],
  batHuongKhan: ["lòng hòm: bát hương bọc khăn trắng, mảnh giấy đỏ viết tay", CBatHuongKhan],
  anhCatMat: ["lòng hòm: ảnh cưới đen trắng, mặt cô dâu bị cắt thủng", CAnhCatMat],
  giayChuyenVien: ["giấy chuyển viện trạm y tế xã: Phạm Thị Nhài, nhau bám thấp, ngày 2/4/1994", CGiayChuyenVien],
  bongSauLung: ["hòm mở, bóng người đổ dài trên nền đất phía sau", CBongSauLung],
  lichBloc: ["lịch bloc treo tường: 25 tháng 8 năm 1996, 12 tháng Bảy Bính Tý", CLichBloc],
};
export const CLOSEUP16 = Object.keys(CLOSEUP16_LIST);
export const CLOSEUP16_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP16_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup16: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP16_LIST[item]?.[1];
  return C ? <C /> : null;
};
