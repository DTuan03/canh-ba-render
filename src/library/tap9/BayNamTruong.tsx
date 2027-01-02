import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BangDen, BanHS, BuiTre, Chu, CuaSo, GiayVien, MamPhu, Mo, Moc, Oi, Quang, Troi, useHas, XeDap, XeMay } from "./BayNamChung";
import { L, len, Roi, useNoi, vach } from "./BayNamNguoi";

/* TRƯỜNG CẤP HAI (dựng): lớp học tường vôi vàng, bảng đen, bục gỗ, bàn học sinh hai chỗ, cửa sổ khung xanh; cổng trường hai trụ, bảng tên "TRƯỜNG THCS", sân có cây bàng, xe máy dựng.
 * ĐƯỜNG LÀNG xóm Bãi: đường bê tông, bờ tre, ruộng, cột điện; sáng nắng nhẹ (hôm nay) · chiều ngả vàng (ngày đầu).
 * BỆNH VIỆN: hành lang dài gạch hoa xanh nhạt, ghế chờ xanh, cửa phòng, đèn tuýp.
 * Bảng màu: lớp học phủ nhạt 0.24 (năm năm trước); đường chiều phủ vàng 0.40 (ngày đầu); viện xanh xám lạnh phủ 0.40. */
const VANG = "#E6D8A8", VANG_D = "#C8B888";

/** LỚP HỌC nhìn từ cuối lớp lên bảng: bảng, bục (y≈1180), cửa sổ phải, hàng bàn tiền cảnh */
const Lop: React.FC<{ chu?: boolean }> = ({ chu = true }) => <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={1480} fill={VANG} /><path d="M-300 1180 H1380" stroke={VANG_D} strokeWidth={12} />
  <rect x={-300} y={1180} width={1680} height={1300} fill="#B8B0A0" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1200 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}
  <BangDen x={420} y={1000} w={820} h={400} chu={chu} />
  <Chu x={420} y={520} s={30} c="#6A4A2A" a="middle" b={800}>THI ĐUA DẠY TỐT · HỌC TỐT</Chu>
  <CuaSo x={1000} y={560} w={260} h={360} /><path d="M1000 560 L1380 400 V1300 L1000 1180Z" fill="#FFF2C0" opacity={0.14} />
  <path d="M-300 1180 L1380 1180 V1280 L-300 1280Z" fill="#8A6A44" stroke={L} strokeWidth={5} /><path d="M-300 1280 H1380" stroke="#5A4028" strokeWidth={6} />
  <rect x={300} y={1060} width={240} height={120} fill="#A88858" stroke={L} strokeWidth={4} /><path d="M300 1060 H540 M310 1100 H530" stroke="#6A4A2A" strokeWidth={3} />
</g>;
/** CỔNG TRƯỜNG sáng: hai trụ, bảng tên, hàng rào, cây bàng, sân, lối vào */
const CongTruong: React.FC = () => <g strokeLinejoin="round">
  <Troi g="ngay" y={1100} mx={200} my={260} />
  <g transform="translate(540 1100)"><path d="M-520 0 Q0 -40 520 0 V-90 Q0 -130 -520 -90Z" fill="#6A8A5A" /><rect x={-600} y={-700} width={1200} height={620} fill="#E8D8A0" stroke={L} strokeWidth={5} /><path d="M-600 -700 H600" stroke="#A86A3A" strokeWidth={24} />{vach(9).map((_, i) => <rect key={i} x={-540 + i * 130} y={-600} width={90} height={140} fill="#C8DCE8" stroke="#3A6A8A" strokeWidth={8} />)}<rect x={-600} y={-380} width={1200} height={300} fill="#E0D098" />{vach(9).map((_, i) => <rect key={i} x={-540 + i * 130} y={-340} width={90} height={160} fill="#C8DCE8" stroke="#3A6A8A" strokeWidth={8} />)}</g>
  <g transform="translate(540 700)"><path d="M-20 400 Q-10 100 0 -200" stroke="#3A2A1E" strokeWidth={22} fill="none" strokeLinecap="round" />{vach(9).map((_, i) => <ellipse key={i} cx={-240 + (i * 61) % 480} cy={-260 + (i * 37) % 200} rx={90} ry={44} fill={i % 2 ? "#4E8A3E" : "#6AA04E"} />)}</g>
  <rect x={-300} y={1090} width={1680} height={330} fill="#9A9A8E" /><rect x={-300} y={1090} width={1680} height={70} fill="#6A8A5A" /><path d="M-300 1160 H1380" stroke="#4E6A42" strokeWidth={6} />
  {[-160, 1240].map((c) => <g key={c}><rect x={c - 60} y={700} width={120} height={700} fill="#D8C898" stroke={L} strokeWidth={5} /><rect x={c - 70} y={680} width={140} height={30} fill="#A86A3A" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M${c - 60} ${760 + i * 100} H${c + 60}`} stroke="#000" strokeOpacity={0.1} strokeWidth={3} />)}</g>)}
  <path d="M-100 700 H1180" stroke="#3A5A8A" strokeWidth={60} /><rect x={-100} y={640} width={1280} height={90} fill="#2E5A8A" stroke={L} strokeWidth={5} /><Chu x={540} y={704} s={48} c="#F6F2E6" a="middle" b={900}>TRƯỜNG THCS XÓM BÃI</Chu>
  {vach(14).map((_, i) => <path key={i} d={`M${-100 + i * 100} 1400 V900`} stroke="#3A5A6A" strokeWidth={8} />)}<path d="M-100 1000 H1180 M-100 1300 H1180" stroke="#3A5A6A" strokeWidth={10} />
  <rect x={-300} y={1400} width={1680} height={1100} fill="#8A8A82" />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1440 + i * i * 30} H1380`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}
  <path d="M-300 1400 H1380" stroke="#6A6A62" strokeWidth={10} />
  <XeMay x={1120} y={1660} s={0.5} c="#3A5A8A" /><XeMay x={1300} y={1680} s={0.5} c="#8A2A2A" />
</g>;
/** ĐƯỜNG LÀNG nhìn ngang: tre, ruộng, cột điện, đường bê tông; g giờ */
const DuongLang: React.FC<{ g: "ngay" | "chieu" }> = ({ g }) => <g strokeLinejoin="round">
  <Troi g={g} y={1000} mx={820} my={260} />
  <path d="M-300 980 Q540 940 1380 980 V1120 H-300Z" fill={g === "chieu" ? "#B8A86A" : "#7AA85A"} />{vach(7).map((_, i) => <BuiTre key={i} x={-220 + i * 260} y={970} s={0.85 + (i % 3) * 0.12} />)}
  {vach(3).map((_, i) => <g key={i}><rect x={100 + i * 500} y={560} width={22} height={460} fill="#6A6A6A" stroke={L} strokeWidth={3} /><path d={`M${80 + i * 500} 600 H${142 + i * 500}`} stroke="#6A6A6A" strokeWidth={8} /></g>)}<path d="M110 600 Q360 660 610 600 Q860 660 1110 600" stroke="#2A2A2A" strokeWidth={3} fill="none" />
  <rect x={-300} y={1120} width={1680} height={80} fill={g === "chieu" ? "#8A7A4A" : "#6A8A4A"} />
  <rect x={-300} y={1200} width={1680} height={1300} fill={g === "chieu" ? "#C8B898" : "#B8B4A8"} />{vach(5).map((_, i) => <path key={i} d={`M${-300 + i * 420} 1200 V2500`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}
  <path d="M-300 1200 H1380" stroke="#000" strokeOpacity={0.15} strokeWidth={4} />
</g>;
/** HÀNH LANG VIỆN dài: tường xanh nhạt, ghế chờ, cửa phòng, đèn tuýp, điểm tụ ở giữa */
const HanhLang: React.FC = () => <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={2600} fill="#D8E0DC" />
  <path d="M-300 -300 L540 700 L1380 -300Z" fill="#E8ECEA" /><path d="M-300 2300 L540 1000 L1380 2300Z" fill="#B8C4C0" />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 180} 2300 L540 1000`} stroke="#9AA8A4" strokeWidth={3} />)}{vach(6).map((_, i) => <path key={i} d={`M${-300 + (540 + 300) * (1 - 1 / (i + 1.5))} ${2300 - 1300 * (1 - 1 / (i + 1.5))} H${1380 - 840 * (1 - 1 / (i + 1.5))}`} stroke="#9AA8A4" strokeWidth={3} />)}
  <path d="M-300 -300 L540 700 L540 1000 L-300 2300Z" fill="#C8D8D0" /><path d="M1380 -300 L540 700 L540 1000 L1380 2300Z" fill="#BCCCC4" />
  <path d="M-300 1000 L540 850" stroke="#8AA89A" strokeWidth={30} /><path d="M1380 1000 L540 850" stroke="#8AA89A" strokeWidth={30} />
  {[0, 1, 2].map((i) => { const k = 1 - 1 / (i + 1.6); return <g key={i}><rect x={-300 + 840 * k} y={200 + 500 * k} width={120 * (1 - k)} height={600 * (1 - k)} fill="#7A9A8A" stroke={L} strokeWidth={3} /><rect x={1380 - 840 * k - 120 * (1 - k)} y={200 + 500 * k} width={120 * (1 - k)} height={600 * (1 - k)} fill="#7A9A8A" stroke={L} strokeWidth={3} /></g>; })}
  {[0, 1].map((i) => { const k = 1 - 1 / (i + 1.4); return <g key={i} transform={`translate(${1380 - 840 * k - 200 * (1 - k)} ${1200 - 100 * k}) scale(${1 - k})`}><rect x={-180} y={-100} width={360} height={40} rx={8} fill="#3A7AA8" stroke={L} strokeWidth={4} /><rect x={-180} y={-180} width={360} height={60} rx={8} fill="#3A7AA8" stroke={L} strokeWidth={4} />{[-150, 0, 150].map((c) => <path key={c} d={`M${c} -60 V80`} stroke="#4A4A50" strokeWidth={8} />)}</g>; })}
  {[0, 1, 2, 3].map((i) => { const k = 1 - 1 / (i + 1.3); return <rect key={i} x={540 - 200 * (1 - k)} y={-100 + 800 * k} width={400 * (1 - k)} height={24 * (1 - k)} rx={6} fill="#F6FAFF" stroke="#C8D0D8" strokeWidth={2} />; })}
  <Quang x={540} y={600} r={500} k={0.3} c="#F6FAFF" />
</g>;

const TruongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const hs = (k: number) => <g key={k}><BanHS x={-40 + k * 420} y={1600} s={1.15} /></g>;
  return <g>
    {/* 15 · lớp học: chị trên bục, phấn trên tay, mặt tái; học sinh ngẩng lên */}
    {has("lop") && <g><Lop />
      <Roi who="haOm" x={420} y={1200} s={1.25} e="sad" mieng="sad" mat="mo" tham nhin={0} dau={len(f, 0, 60, 0, 8)} p={[520, 1000]} gp={1} />
      <path d="M516 1000 l18 -10" stroke="#F6F2E6" strokeWidth={8} strokeLinecap="round" />
      {[0, 1, 2].map(hs)}
      <Roi who="hs1" x={80} y={1720} s={1.0} ngoi lung /><Roi who="hs2" x={300} y={1720} s={1.0} ngoi lung /><Roi who="hs3" x={520} y={1730} s={1.0} ngoi lung /><Roi who="hs4" x={740} y={1720} s={1.0} ngoi lung /><Roi who="hs5" x={960} y={1730} s={1.0} ngoi lung />
      {has("moc3") && <Moc chu="NĂM NĂM TRƯỚC" nho="Năm thứ năm sốt" />}
      <Mo k={0.24} /><Oi k={0.4} /></g>}
    {/* 15b · chị đổ xuống bục; viên phấn lăn trên sàn; học sinh đứng bật dậy */}
    {has("nga") && <g><Lop chu={false} />
      <Roi who="haOm" x={470} y={1260} s={1.25} ng={-78} e="sad" mieng="sad" mat="nham" tham nhin={0} dau={6} />
      <g transform={`translate(${600 + Math.min(f * 4, 240)} 1272) rotate(${f * 20})`}><rect x={-22} y={-6} width={44} height={12} rx={3} fill="#F6F2E6" stroke={L} strokeWidth={2} /></g>
      {[0, 1, 2].map(hs)}
      <Roi who="hs1" x={80} y={1700} s={1.1} lung /><Roi who="hs2" x={300} y={1700} s={1.1} lung /><Roi who="hs4" x={740} y={1700} s={1.1} lung /><Roi who="hs3" x={520} y={1730} s={1.0} ngoi lung /><Roi who="hs5" x={960} y={1730} s={1.0} ngoi lung />
      <Mo k={0.24} /><Oi k={0.45} /></g>}
    {/* 15c · cận bục: viên phấn gãy đôi lăn trên sàn gỗ, bàn tay chị buông bên cạnh */}
    {has("phan") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#8A6A44" />{vach(9).map((_, i) => <path key={i} d={`M-300 ${-100 + i * 300} H1380`} stroke="#5A4028" strokeWidth={6} />)}{vach(20).map((_, i) => <path key={i} d={`M${-200 + i * 90} ${-300 + (i % 3) * 300} v${260}`} stroke="#000" strokeOpacity={0.06} strokeWidth={14} />)}
      <path d="M-300 1300 L1380 1300" stroke="#000" strokeOpacity={0.12} strokeWidth={40} />
      <g transform="translate(200 1500) rotate(-30)"><ellipse rx={150} ry={80} fill="#E4C2A4" stroke={L} strokeWidth={5} />{[-60, -20, 20, 60].map((k, i) => <path key={k} d={`M${k} -60 q${-6} -${90 + (i === 1 || i === 2 ? 30 : 0)} ${-20} -${110 + (i === 1 || i === 2 ? 30 : 0)}`} stroke={L} strokeWidth={34} fill="none" strokeLinecap="round" />)}{[-60, -20, 20, 60].map((k, i) => <path key={k} d={`M${k} -60 q${-6} -${90 + (i === 1 || i === 2 ? 30 : 0)} ${-20} -${110 + (i === 1 || i === 2 ? 30 : 0)}`} stroke="#E4C2A4" strokeWidth={26} fill="none" strokeLinecap="round" />)}<path d="M-120 20 q-60 -40 -90 -100" stroke={L} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M-120 20 q-60 -40 -90 -100" stroke="#E4C2A4" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M-100 120 Q0 160 120 100" stroke="#6A7A8A" strokeWidth={40} fill="none" /></g>
      <g transform={`translate(${620 + Math.min(f * 3, 180)} 1420) rotate(${Math.min(f * 12, 720)})`}><rect x={-60} y={-16} width={120} height={32} rx={6} fill="#F6F2E6" stroke={L} strokeWidth={3} /></g>
      <g transform="translate(900 1480) rotate(20)"><rect x={-40} y={-16} width={80} height={32} rx={6} fill="#F6F2E6" stroke={L} strokeWidth={3} /><path d="M40 -16 l10 10 l-8 10 l8 12" stroke={L} strokeWidth={3} fill="none" /></g>
      {vach(12).map((_, i) => <circle key={i} cx={500 + i * 50} cy={1440 + (i % 3) * 20} r={3 + (i % 2) * 2} fill="#F6F2E6" opacity={0.8} />)}
      <Mo k={0.24} /><Oi k={0.5} /></g>}
    {/* 30 · 30b · sáng, cổng trường: chị Hà áo dài dắt xe máy vào, cặp treo xe; học sinh chào; 30b: chị quay lại nhìn về phía cuối xóm */}
    {/* 15d · cổng trường chiều vắng: chị Hà ốm đứng ngoài hàng rào nhìn vào sân, tay nắm song sắt */}
    {has("cong") && has("vang") && <g><CongTruong />
      <Roi who="haOm" x={300} y={1900} s={1.6} lung t={[220, 1540]} p={[380, 1540]} />
      <rect x={-300} y={-300} width={1680} height={2600} fill="#C8A060" opacity={0.18} />
      <Mo k={0.24} /><Oi k={0.45} /></g>}
    {has("cong") && !has("vang") && <g><CongTruong />
      <Roi who="hs2" x={160} y={1720} s={1.15} e="happy" mieng="happy" mat="cuoi" nhin={8} t={[120, 1420]} gt={-1} dai={80} /><Roi who="hs5" x={300} y={1760} s={1.2} e="happy" mieng="happy" mat="cuoi" nhin={6} />
      <Roi who="hs3" x={1060} y={1860} s={1.3} lung />
      {has("quay") ? <g><XeMay x={620} y={1900} s={0.78} c="#8A2A2A" /><Roi who="ha40" x={620} y={1900} s={1.55} lung ng={0} /><Roi who="ha40" x={620} y={1900} s={1.55} e="neutral" mieng="neutral" mat="mo" nhin={-14} dau={-12} khongT khongP them={{ hair: "bun" }} chiTay /></g>
        : <g><XeMay x={660} y={1900} s={0.78} c="#8A2A2A" /><Roi who="ha40" x={520} y={1900} s={1.55} e="happy" mieng="happy" mat="mo" nhin={6} dau={4} t={[470, 1660]} p={[600, 1640]} gp={1} /></g>}
      <g transform="translate(760 1700)"><rect x={-50} y={-70} width={100} height={70} rx={6} fill="#4A3A2E" stroke={L} strokeWidth={3} /><path d="M-30 -70 Q0 -100 30 -70" stroke={L} strokeWidth={5} fill="none" /></g>
      <Oi k={0.35} /></g>}
  </g>;
};
const DuongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), run = Math.sin(f / 2) * 3;
  /** xe máy chở ba: chị lái, bé Nụ giữa, mẹ sau ôm mâm; gốc = mặt đường giữa xe; s cỡ */
  const XeBa = ({ x, y, s }: { x: number; y: number; s: number }) => <g transform={`translate(${x} ${y + run}) scale(${s})`}>
    <XeMay x={0} y={0} s={1} c="#8A2A2A" />
    <Roi who="doan" x={110} y={-80} s={1.0} ngoi e="neutral" mieng="neutral" mat="mo" nhin={-6} t={[40, -200]} p={[100, -200]} gt={-1} />
    <MamPhu x={0} y={-200} s={0.7} /><Roi who="doan" x={110} y={-80} s={1.0} ngoi chiTay t={[40, -200]} p={[100, -200]} gt={-1} />
    <Roi who="nu12" x={-10} y={-70} s={0.82} ngoi e="happy" mieng="happy" mat="cuoi" nhin={-8} khongT khongP />
    <Roi who="ha40" x={-110} y={-90} s={1.0} ngoi e="happy" mieng="neutral" mat="mo" nhin={-10} t={[-240, -230]} p={[-220, -236]} gt={-1} gp={-1} />
  </g>;
  return <g>
    {/* 4 · sáng, đường làng: xe máy chở ba đi về phía đền; 4b: gần hơn, mặt chị tươi */}
    {has("xemay") && <g><DuongLang g="ngay" />
      {has("gan") ? <g transform="translate(-300 -600) scale(1.7)"><XeBa x={520} y={1560} s={1.15} /></g> : <XeBa x={520} y={1560} s={1.15} />}
      {vach(4).map((_, i) => <ellipse key={i} cx={1000 + i * 40 - (f * 6) % 400} cy={1620} rx={40} ry={8} fill="#A8A49A" opacity={0.3} />)}
      {has("moc1") && <Moc chu="HÔM NAY" nho="Lễ tạ ba năm" />}
      <Oi k={0.35} /></g>}
    {/* 21 · chiều, ngày đầu: chị Hà 33 áo dài ngọc đạp xe về; 21b: cận chị rùng mình ớn lạnh, tay ôm vai */}
    {has("xedap") && <g><DuongLang g="chieu" />
      {has("gan") ? <g><g transform="translate(-500 -800) scale(1.9)"><XeDap x={540} y={1600} s={0.9} quay={f * 8} /><Roi who="ha33" x={520} y={1430} s={1.1} ngoi e="sad" mieng="sad" mat="nham" nhin={-6} dau={6} cui={8} moHoi t={[500, 1470]} p={[560, 1470]} gt={-1} gp={1} /></g></g>
        : <g transform={`translate(0 ${run})`}><XeDap x={540} y={1600} s={0.9} quay={f * 8} /><Roi who="ha33" x={520} y={1430} s={1.1} ngoi e="happy" mieng="happy" mat="mo" nhin={-10} t={[380, 1300]} p={[400, 1310]} gt={-1} gp={1} /><path d="M520 1240 Q560 1300 600 1240" fill="none" /></g>}
      {has("moc5") && <Moc chu="NGÀY ĐẦU TIÊN" nho="Chị Hà ba mươi ba" />}
      <Mo k={0.4} vang /><Oi k={0.35} /></g>}
  </g>;
};
const VienBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant);
  return <g>
    {/* 22 · hành lang viện: chị Hà cầm xấp giấy xét nghiệm, Tuyên đứng cạnh, y tá đi xa */}
    {has("hanhlang") && <g><HanhLang />
      <Roi who="yta" x={560} y={1120} s={0.5} lung />
      <Roi who="tuyen" x={720} y={1820} s={1.7} e="sad" mieng="sad" mat="xuong" nhin={-6} dau={4} />
      <Roi who="ha33" x={400} y={1840} s={1.7} e="sad" mieng="sad" mat="xuong" nhin={6} dau={8} cui={8} t={[330, 1540]} p={[470, 1540]} gt={-1} gp={1} them={{ shirt: "#C8C0B0", robe: undefined, tap: "bayNamAoLen" }} />
      <GiayVien x={330} y={1560} s={0.6} r={-8} n={4} />
      <Roi who="ha33" x={400} y={1840} s={1.7} chiTay t={[330, 1540]} p={[470, 1540]} gt={-1} gp={1} them={{ shirt: "#C8C0B0", robe: undefined, tap: "bayNamAoLen" }} />
      <Mo k={0.4} /><Oi k={0.45} /></g>}
  </g>;
};

export const TRUONG_BG: Record<string, BgTap> = {
  bayNamTruong: {
    label: "Trường cấp hai xóm Bãi (dựng): lớp học nhìn lên bảng (bục y≈1200, bàn học sinh y≈1600); cổng trường sáng, bảng tên, hàng rào (người đứng y≈1900)",
    variants: { lop: "lớp học: chị trên bục phấn trên tay mặt tái, học sinh ngẩng lên", moc3: "thẻ mốc NĂM NĂM TRƯỚC", nga: "chị đổ xuống bục, viên phấn lăn, học sinh bật dậy", phan: "cận viên phấn gãy trên sàn, bàn tay buông", cong: "sáng, cổng trường, chị dắt xe máy vào, học sinh chào", vang: "cùng cong: chiều vắng, chị ốm đứng ngoài hàng rào nhìn vào", quay: "cùng cong: chị quay lại nhìn về cuối xóm một giây" },
    render: (v) => <TruongBg variant={v} />,
  },
  bayNamDuong: {
    label: "Đường làng xóm Bãi (dựng): bờ tre, ruộng, cột điện, đường bê tông (xe y≈1560); sáng (hôm nay) hoặc chiều vàng (ngày đầu)",
    outdoor: true,
    variants: { xemay: "sáng hôm nay: xe máy chở ba (chị lái, bé Nụ giữa, mẹ ôm mâm) đi trên đường làng", moc1: "thẻ mốc HÔM NAY", gan: "cùng xemay: gần, mặt chị tươi · cùng xedap: cận chị rùng mình ớn lạnh", xedap: "chiều ngày đầu: chị 33 áo dài ngọc đạp xe về", moc5: "thẻ mốc NGÀY ĐẦU TIÊN" },
    render: (v) => <DuongBg variant={v} />,
  },
  bayNamVien: {
    label: "Hành lang bệnh viện dài (dựng): tường xanh nhạt, ghế chờ, đèn tuýp, điểm tụ giữa (người đứng y≈1840)",
    variants: { hanhlang: "chị cầm xấp giấy xét nghiệm, Tuyên đứng cạnh" },
    render: (v) => <VienBg variant={v} />,
  },
};
