import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, CuaCuon, GachHoa, Nen, NuiDa, Oi, Quang, r01, SotNa, Troi, useHas, XapTien } from "./ChuHuiChung";
import { DO, L, Roi, vach } from "./ChuHuiNguoi";

/* NHÀ NGOÃN (nhà cấp bốn sau chợ, tối: tường vôi vàng nhạt, bóng đèn tròn, bàn nhựa, ti vi cũ, sọt na góc nhà), TRỤ SỞ CÔNG AN XÃ (phòng làm việc tường trắng,
 * bàn gỗ, tủ hồ sơ, biển chữ; không vẽ quốc huy), NHÀ CÔ THIỀNG DÁN GIẤY BÁN (cửa cuốn kéo xuống, tờ "BÁN NHÀ"), CỔNG CÔNG AN HUYỆN (sáng Giêng, sương). */

const NhaNgoan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#2A2218", "#3A2E20"]} y={1300} /><path d="M-300 -300 H1380 V1300 H-300Z" fill="#C8B078" />{vach(8).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={200 + r01(i, 3) * 900} rx={60} ry={24} fill="#A8905A" opacity={0.5} />)}
      <g transform={`translate(540 120) rotate(${Math.sin(f / 30) * 2})`}><path d="M0 -300 V0" stroke={L} strokeWidth={4} /><circle cy={20} r={30} fill="#FFF0C0" /><Quang x={0} y={60} r={900} k={0.6} c="#FFD890" /></g>
      {/* ti vi cũ trên kệ, ảnh cưới, lịch, áo phao treo */}
      <g transform="translate(860 700)"><rect x={-160} y={60} width={320} height={40} fill="#6A4A2A" stroke={L} strokeWidth={5} /><rect x={-130} y={-140} width={260} height={190} rx={10} fill="#1A1A1E" stroke={L} strokeWidth={5} /><rect x={-110} y={-120} width={220} height={150} fill="#2A3A4A" /></g>
      <g transform="translate(220 460)"><rect x={-110} y={-90} width={220} height={180} fill="#8A6A3A" stroke={L} strokeWidth={5} /><rect x={-90} y={-70} width={180} height={140} fill="#E8D8C0" /><circle cx={-30} cy={-10} r={24} fill="#E0B08A" /><circle cx={30} cy={-14} r={24} fill="#D8A47E" /><path d="M-60 70 Q-30 20 0 70 Q30 20 60 70Z" fill="#F4F0F0" /></g>
      <g transform="translate(560 420)"><rect x={-60} y={-70} width={120} height={150} fill="#F4F0E6" stroke={L} strokeWidth={4} /><rect x={-60} y={-70} width={120} height={36} fill={DO} /><Chu x={0} y={30} s={56} c={DO} a="middle" b={800}>9</Chu><Chu x={0} y={64} s={16} c="#2A2A30" a="middle">Tháng Mười</Chu></g>
      <GachHoa y0={1300} c={["#B8A888", "#8A6A4A"]} />
      <SotNa x={120} y={1520} s={0.9} /><SotNa x={1000} y={1480} s={0.8} />
      {/* chiếu trải nền, mâm gỗ thấp */}<g><path d="M120 1380 H960 L1080 1900 H0Z" fill="#E2C884" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => <path key={i} d={`M${120 + i * 84} 1380 L${i * 108} 1900`} stroke="#C8AA66" strokeWidth={3} />)}<path d="M100 1440 H980 M40 1820 H1040" stroke={DO} strokeWidth={10} /><ellipse cx={560} cy={1640} rx={150} ry={40} fill="#7A4A2A" stroke={L} strokeWidth={5} /><path d="M440 1660 V1700 M680 1660 V1700" stroke={L} strokeWidth={10} /></g>
    </g>
  );
};
const TruSo: React.FC = () => (
  <g>
    <Nen c={["#D8DCD8", "#C8CCC8"]} y={1300} /><path d="M-300 -300 H1380 V1300 H-300Z" fill="#E4E6E0" />
    <rect x={240} y={200} width={600} height={110} fill="#C8302A" stroke={L} strokeWidth={5} /><Chu x={540} y={276} s={52} c="#FFE070" a="middle" b={800}>CÔNG AN XÃ</Chu>
    <g transform="translate(140 760)"><rect x={-120} y={-360} width={240} height={540} fill="#9AA0A8" stroke={L} strokeWidth={5} />{vach(4).map((_, i) => <g key={i}><rect x={-106} y={-346 + i * 132} width={212} height={118} fill="#B8BEC6" stroke={L} strokeWidth={3} /><rect x={-20} y={-300 + i * 132} width={40} height={10} fill="#4A5058" /></g>)}</g>
    <g transform="translate(900 520)"><rect x={-90} y={-130} width={180} height={260} fill="#F4F2EA" stroke={L} strokeWidth={4} /><Chu x={0} y={-80} s={22} c="#1E2A4A" a="middle" b={800}>LỊCH TIẾP DÂN</Chu>{vach(6).map((_, i) => <path key={i} d={`M-70 ${-40 + i * 30} H70`} stroke="#8A9AB0" strokeWidth={4} />)}</g>
    <path d="M-300 1300 H1380 V2300 H-300Z" fill="#B8B0A0" />{vach(10).map((_, i) => <path key={i} d={`M${-800 + i * 220} 2300 L${200 + i * 70} 1300`} stroke="#9A927E" strokeWidth={4} />)}{[1380, 1520, 1720, 2000].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#9A927E" strokeWidth={4} />)}
    {/* bàn gỗ làm việc */}<path d="M120 1340 H960 L990 1400 H90Z" fill="#8A5A32" stroke={L} strokeWidth={6} /><path d="M90 1400 H990 V1620 H90Z" fill="#6A4222" stroke={L} strokeWidth={6} />
    <g transform="translate(560 1360) rotate(-3)"><rect x={-130} y={-30} width={260} height={50} fill="#F8F6F0" stroke={L} strokeWidth={3} /><Chu x={0} y={2} s={20} c="#1E2A4A" a="middle" b={800}>BIÊN BẢN</Chu></g>
    <Quang x={540} y={400} r={900} k={0.25} c="#F4F8FF" />
  </g>
);
const NhaBan: React.FC = () => (
  <g>
    <Troi g="ngay" y={900} mx={880} my={220} /><NuiDa y={700} />
    <rect x={-40} y={240} width={1160} height={1060} fill="#E8DCC0" stroke={L} strokeWidth={6} />{[340, 640].map((y) => <g key={y}><rect x={120} y={y} width={840} height={160} fill="#5A6A7A" stroke={L} strokeWidth={4} /><path d={`M80 ${y + 180} H1000`} stroke={L} strokeWidth={8} /></g>)}
    <CuaCuon x0={180} x1={900} y0={880} y1={1300} ha={0} />
    <g transform="translate(540 1040) rotate(-2)"><rect x={-230} y={-90} width={460} height={180} fill="#FFF" stroke={L} strokeWidth={5} /><Chu x={0} y={-14} s={64} c={DO} a="middle" b={800}>BÁN NHÀ</Chu><Chu x={0} y={56} s={34} c="#1A1A2A" a="middle" b={700}>LH: 09xx.xxx.xxx</Chu></g>
    <rect x={380} y={790} width={280} height={70} fill="#C8C0A8" stroke={L} strokeWidth={4} opacity={0.7} /><path d="M420 810 H620 M420 840 H600" stroke="#A8A08A" strokeWidth={6} />
    <path d="M-300 1300 H1380 V1380 H-300Z" fill="#B8B2A6" stroke={L} strokeWidth={4} /><path d="M-300 1380 H1380 V2300 H-300Z" fill="#6A6A70" />
    {/* bàn nhựa đỏ, giấy nợ */}<path d="M240 1500 H840 L860 1540 H220Z" fill="#C83A2A" stroke={L} strokeWidth={6} /><path d="M260 1540 V1700 M820 1540 V1700" stroke="#9A2A1A" strokeWidth={14} />
    {[[400, 1490], [560, 1486], [700, 1492]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${-6 + i * 6})`}><rect x={-60} y={-20} width={120} height={36} fill="#F8F6F0" stroke={L} strokeWidth={3} /><path d="M-44 -6 H44 M-44 6 H30" stroke="#8A9AB0" strokeWidth={3} /></g>)}
  </g>
);
const CongHuyen: React.FC = () => (
  <g>
    <Troi g="som" y={1000} mx={880} my={240} /><NuiDa y={780} />
    <rect x={-300} y={760} width={1680} height={540} fill="#E8E4D8" stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <rect key={i} x={-200 + i * 280} y={860} width={160} height={220} fill="#5A6A7A" stroke={L} strokeWidth={4} />)}
    <rect x={180} y={620} width={720} height={120} fill="#C8302A" stroke={L} strokeWidth={5} /><Chu x={540} y={702} s={60} c="#FFE070" a="middle" b={800}>CÔNG AN HUYỆN</Chu>
    {[60, 1020].map((x) => <rect key={x} x={x - 40} y={1000} width={80} height={320} fill="#D8D0C0" stroke={L} strokeWidth={5} />)}<path d="M100 1300 H980" stroke="#5A5A60" strokeWidth={8} />{vach(18).map((_, i) => <path key={i} d={`M${110 + i * 50} 1300 V1120`} stroke="#5A5A60" strokeWidth={6} />)}
    <path d="M-300 1300 H1380 V2300 H-300Z" fill="#8A8A88" />{[1500, 1800].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#7A7A78" strokeWidth={4} />)}
    <rect x={-300} y={-300} width={1680} height={2600} fill="#C8D0D8" opacity={0.15} />
  </g>
);

const XomCanh: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 7 · tối nhà Ngoãn: thằng con trai mười chín tuổi ngồi ôm tập giấy học tiếng Hàn; Ngoãn ngồi đếm tiền lẻ, sọt na góc nhà */}
      {has("nhaNgoan") && <g><NhaNgoan /><Roi who="con" x={300} y={1700} s={1.2} e="neutral" mieng="neutral" mat="xuong" ngoi t={[260, 1530]} p={[350, 1530]} /><g transform="translate(305 1520) rotate(-6)"><rect x={-70} y={-50} width={140} height={100} fill="#F4F2EA" stroke={L} strokeWidth={4} /><Chu x={0} y={-14} s={16} c="#1E2A6A" a="middle" b={800}>TIẾNG HÀN</Chu><Chu x={0} y={10} s={14} c="#1E2A6A" a="middle">SƠ CẤP 1</Chu></g><Roi who="ngoanLen" x={800} y={1720} s={1.25} ngoi e="neutral" mieng="neutral" mat="xuong" t={[640, 1610]} p={[720, 1612]} /><XapTien x={600} y={1615} s={0.4} n={4} m="cam" r={Math.sin(f / 10) * 4} /><Oi k={0.5} /></g>}
      {/* 20 · trụ sở công an xã: cô Thiềng ngồi ký biên bản, công an xã ngồi đối diện; cửa sau, ánh sáng sáng */}
      {has("congAn") && <g><TruSo /><Roi who="congAn" x={800} y={1360} s={1.25} e="neutral" mieng="neutral" nhin={-6} t={[700, 1330]} /><Roi who="thiengPhao" x={330} y={1600} s={1.4} lung p={[500, 1360]} /><Oi k={0.35} /></g>}
      {/* 27 · trước nhà cô Thiềng dán giấy BÁN NHÀ: cô ngồi bàn nhựa ký giấy nợ với từng nhà, người xếp hàng */}
      {has("ban") && <g><NhaBan /><Roi who="thiengGac" x={540} y={1760} s={1.3} lung t={[470, 1520]} p={[610, 1520]} /><Roi who="k4" x={240} y={1620} s={1.15} e="sad" mieng="neutral" nhin={6} /><Roi who="hoi" x={860} y={1640} s={1.15} e="neutral" mieng="neutral" nhin={-6} t={[760, 1500]} /><Roi who="k2" x={1010} y={1600} s={1.0} e="neutral" mieng="neutral" nhin={-6} /><Oi k={0.35} /></g>}
      {/* 27b · sáng ra Giêng, trước cổng công an huyện: Chĩnh cúi đầu đứng sau mẹ */}
      {has("chinhVe") && <g><CongHuyen /><Roi who="thiengGac" x={420} y={1680} s={1.35} e="sad" mieng="sad" mat="xuong" nhin={4} /><Roi who="chinh" x={680} y={1640} s={1.35} e="sad" mieng="sad" mat="xuong" dau={10} cui={6} them={{ tap: "chuHuiAoPhao", shirt: "#2A2A30" }} /><Oi k={0.4} /></g>}
    </g>
  );
};

export const XOM_BG: Record<string, BgTap> = {
  chuHuiXom: {
    label: "Nhà dân, trụ sở (tập Cô đồng làm chủ hụi): nhà cấp bốn của người bán na tối, phòng công an xã, nhà dán giấy BÁN NHÀ, cổng công an huyện; người vẽ sẵn",
    variants: { nhaNgoan: "tối nhà Ngoãn, con học tiếng Hàn", congAn: "ký biên bản ở công an xã", ban: "nhà dán giấy bán, ký giấy nợ", chinhVe: "Chĩnh cúi đầu sau mẹ ở cổng công an huyện" },
    render: (v) => <XomCanh variant={v} />,
  },
};
