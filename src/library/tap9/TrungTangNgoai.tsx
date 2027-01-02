import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatHuong, Chu, CUA, DenTang, DienThoai, HomLanh, Oi, Quang, QuanTai, r01, Rap, Toi, Troi, TUONG, useHas } from "./TrungTangChung";
import { L, len, Roi, vach } from "./TrungTangNguoi";

/* NGOÀI TRỜI tập trung-tang: cổng xưởng may ở Sài Gòn · sân bay đêm (ga đến) · cổng nhà và ngõ ở quê · mảnh đất đầu ngõ · cánh đồng, mộ mới · cổng nhà thầy Huỳnh. */
const BV = "Be Vietnam Pro, sans-serif";
/** cọc mốc bê tông (gốc = chân, cao 160·s), đầu sơn đỏ */
const Coc: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-22 0 V-140 L0 -160 L22 -140 V0Z" fill="#B8B4AC" stroke={L} strokeWidth={4} /><path d="M-22 -140 L0 -160 L22 -140 V-120 H-22Z" fill="#C8382A" /><path d="M-22 -40 H22" stroke="#8A8680" strokeWidth={3} /></g>;
/** xe máy dựng chân chống nhìn ngang (gốc = giữa hai bánh) */
const XeMay: React.FC<{ x: number; y: number; s?: number; mau?: string; flip?: boolean }> = ({ x, y, s = 1, mau = "#C8282A", flip }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">{[-110, 110].map((c) => <g key={c}><circle cx={c} cy={-50} r={50} fill="#2A2A2E" stroke={L} strokeWidth={5} /><circle cx={c} cy={-50} r={22} fill="#9A9AA0" /></g>)}<path d="M-120 -90 Q-60 -150 40 -130 L90 -100 L130 -180 M-40 -120 H60" stroke={L} strokeWidth={12} fill="none" /><path d="M-130 -100 Q-80 -170 20 -150 L80 -110 Q20 -90 -60 -94Z" fill={mau} stroke={L} strokeWidth={5} /><path d="M-90 -150 H20 L10 -170 H-80Z" fill="#2A2228" stroke={L} strokeWidth={4} /><path d="M110 -180 H160" stroke={L} strokeWidth={10} /></g>;

/* ---------- cổng xưởng may (Sài Gòn, chiều nắng) ---------- */
const XuongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const nen = <g strokeLinejoin="round">
    <Troi g="chieu" y={900} mx={200} my={300} />
    <rect x={-300} y={300} width={1700} height={900} fill="#D8D8D0" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => <rect key={i} x={-260 + i * 170} y={380} width={120} height={160} fill="#7A9AB0" stroke={L} strokeWidth={4} />)}
    <path d="M-300 300 H1400 V250 H-300Z" fill="#5A7A9A" stroke={L} strokeWidth={5} />
    <rect x={160} y={560} width={760} height={90} fill="#2E5A8A" stroke={L} strokeWidth={5} /><text x={540} y={625} fontFamily={BV} fontWeight={800} fontSize={54} fill="#F2F2EC" textAnchor="middle" textLength={680} lengthAdjust="spacingAndGlyphs">XƯỞNG MAY · CỔNG SỐ 2</text>
    {/* cổng xếp inox mở, phòng bảo vệ */}<rect x={160} y={650} width={760} height={560} fill="#3A3A40" />{vach(16).map((_, i) => <path key={i} d={`M${170 + i * 48} 660 L${190 + i * 48} 1200`} stroke="#B8BCC4" strokeWidth={6} />)}
    <rect x={-300} y={700} width={420} height={500} fill="#E8E4D6" stroke={L} strokeWidth={5} /><rect x={-200} y={800} width={240} height={160} fill="#5A7A90" stroke={L} strokeWidth={4} />
    <path d="M-300 1200 H1400 V2300 H-300Z" fill="#8A8A86" /><path d="M-300 1300 H1400" stroke="#6A6A66" strokeWidth={6} />
    {/* hàng xe máy */}{[0, 1, 2, 3].map((i) => <XeMay key={i} x={720 + i * 180} y={1330} s={0.55} mau={["#C8282A", "#2E5A9A", "#2A2A2E", "#E8E4DC"][i]} />)}
    {/* bảng thông báo trả lương */}<g transform="translate(-40 1020)"><rect x={-110} y={-90} width={220} height={150} fill="#F6F2E2" stroke={L} strokeWidth={4} /><text x={0} y={-44} fontFamily={BV} fontWeight={800} fontSize={24} fill="#C8282A" textAnchor="middle">THÔNG BÁO</text><text x={0} y={-8} fontFamily={BV} fontWeight={600} fontSize={19} fill="#1A1A2A" textAnchor="middle">Trả lương tháng 11</text><text x={0} y={22} fontFamily={BV} fontWeight={700} fontSize={19} fill="#1A1A2A" textAnchor="middle">chiều thứ Tư</text></g>
  </g>;
  const hang = ["x1", "x5", "x6", "x2", "x7"].map((w, i) => <Roi key={i} who={w} x={300 + i * 120} y={1340 + (i % 2) * 20} s={1.0} lung them={{ shirt: "#9CC2DC", pants: "#2E3A4E", tap: "" }} />);
  return (
    <g>
      {/* 4 · công nhân xếp hàng lĩnh lương; Tèo áp điện thoại, tay kia cầm phiếu lương */}
      {has("cong") && <g>{nen}{hang}<Roi who="teoXuong" x={840} y={1660} s={1.75} flip e="sad" mieng="neutral" nhin={-3} t={[700, 1180]} p={[920, 1290]} gp={1} />
        <g transform="translate(700 1180) rotate(-10)"><rect x={-18} y={-34} width={36} height={68} rx={6} fill="#1E1E24" stroke={L} strokeWidth={3} /></g>
        <g transform="translate(940 1300) rotate(8)"><rect x={-36} y={-50} width={72} height={100} fill="#F6F2E6" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <path key={i} d={`M-26 ${-34 + i * 16} H26`} stroke="#8A8478" strokeWidth={2.4} />)}</g><Oi k={0.3} /></g>}
      {/* 4b · cận Tèo áp điện thoại nghe mẹ (bác sĩ bảo khó qua đêm) */}
      {has("dt") && <g><g transform="translate(-300 -700) scale(1.6)">{nen}</g><rect x={-300} y={-300} width={1680} height={2600} fill="#3A2A1A" opacity={0.25} />
        <Roi who="teoXuong" x={560} y={2350} s={3.3} e="sad" mieng="sad" nhin={-4} dau={-6} t={[395, 1400]} tham />
        <g transform="translate(400 1400) rotate(-14)"><rect x={-34} y={-66} width={68} height={132} rx={10} fill="#1E1E24" stroke={L} strokeWidth={4} /></g><Oi k={0.45} /></g>}
    </g>
  );
};

/* ---------- sân bay đêm: ga đến ---------- */
const SanBayBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const nen = <g strokeLinejoin="round">
    <Troi g="dem" y={1000} mx={880} my={200} />
    {/* máy bay hạ cánh, đèn nháy */}<g transform={`translate(${200 + f * 1.2} ${330 + f * 0.25}) rotate(8)`}><path d="M-160 0 Q-100 -22 120 -14 Q170 -8 180 4 Q120 14 -150 12Z" fill="#E8ECF2" stroke={L} strokeWidth={4} /><path d="M-20 0 L-80 70 H-50 L40 4Z M-130 -4 L-160 -50 H-140 L-100 -6Z" fill="#C8D0DA" stroke={L} strokeWidth={3} /><circle cx={-160} cy={-50} r={6} fill={Math.floor(f / 10) % 2 ? "#FF3A3A" : "#5A1A1A"} /></g>
    {/* nhà ga kính, mái vòm */}<path d="M-300 560 Q540 420 1380 560 V1220 H-300Z" fill="#2A3A52" stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${-260 + i * 120} ${560 - Math.sin(((i + 1) / 15) * Math.PI) * 120} V1220`} stroke="#5A6A82" strokeWidth={6} />)}
    <path d="M-300 760 H1380" stroke="#5A6A82" strokeWidth={6} /><Quang x={540} y={900} r={800} k={0.45} c="#FFE8B8" /><rect x={-300} y={780} width={1680} height={440} fill="#F2E2B8" opacity={0.25} />
    <rect x={300} y={630} width={480} height={90} fill="#1A2436" stroke="#F2C84A" strokeWidth={4} /><text x={540} y={692} fontFamily={BV} fontWeight={800} fontSize={56} fill="#F2C84A" textAnchor="middle">GA ĐẾN</text>
    {/* người chờ đón trong kính */}{vach(7).map((_, i) => <g key={i} transform={`translate(${-100 + i * 190} 1160)`} opacity={0.7}><circle cy={-150} r={24} fill="#3A2E2A" /><path d="M-30 -120 H30 L36 0 H-36Z" fill={["#5A4A6A", "#3A5A6A", "#6A4A3A", "#4A5A3A"][i % 4]} /></g>)}
    <path d="M-300 1220 H1380 V2300 H-300Z" fill="#3A3A42" /><path d="M-300 1400 H1380" stroke="#E8E8E0" strokeWidth={8} strokeDasharray="70 50" />
    {/* taxi */}<g transform="translate(930 1400)"><rect x={-200} y={-120} width={400} height={90} rx={30} fill="#F2F0E8" stroke={L} strokeWidth={5} /><path d="M-130 -120 L-90 -180 H90 L130 -120Z" fill="#5A7A9A" stroke={L} strokeWidth={4} />{[-120, 120].map((c) => <circle key={c} cx={c} cy={-30} r={34} fill="#2A2A2E" stroke={L} strokeWidth={4} />)}<rect x={-40} y={-200} width={80} height={22} fill="#2E8A4A" stroke={L} strokeWidth={3} /></g>
  </g>;
  return (
    <g>
      {/* 6b · Tèo kéo ba lô ra cửa ga, áp điện thoại gọi về */}
      {has("goi") && <g>{nen}<Roi who="teoKhoac" x={430} y={1700} s={1.8} e="sad" mieng="neutral" nhin={4} tham t={[322, 1190]} p={[560, 1400]} gp={1} />
        <g transform="translate(322 1190) rotate(-12)"><rect x={-18} y={-34} width={36} height={68} rx={6} fill="#1E1E24" stroke={L} strokeWidth={3} /><Quang x={0} y={0} r={60} k={0.5} c="#B8E0FF" /></g>
        <g transform={`translate(${590} 1560)`}><rect x={-70} y={-160} width={140} height={190} rx={22} fill="#3A4A3A" stroke={L} strokeWidth={5} /><path d="M-30 -160 V-210 H30 V-160" stroke={L} strokeWidth={6} fill="none" /><rect x={-50} y={-110} width={100} height={60} rx={10} fill="#2E3A2E" stroke={L} strokeWidth={3} /><circle cx={-50} cy={40} r={14} fill="#1A1A1E" /><circle cx={50} cy={40} r={14} fill="#1A1A1E" /></g>
        <Toi k={0.18} /><Oi k={0.45} /></g>}
    </g>
  );
};

/* ---------- cổng nhà, ngõ (nhìn từ ngõ vào) ---------- */
const CongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  const sang = has("rang") || has("sang");
  const nen = (gio: "rang" | "trua" | "sang") => <g strokeLinejoin="round">
    <Troi g={gio === "trua" ? "ngay" : "som"} y={1000} mx={gio === "trua" ? 820 : 160} my={gio === "trua" ? 200 : 820} />
    {gio !== "trua" && <rect x={-300} y={-300} width={1680} height={1400} fill="#B8C8E0" opacity={0.25} />}
    {/* nhà: mái ngói, tường xanh, rạp trắng trong sân */}<path d="M80 520 H1300 L1380 700 H0Z" fill="#A84A34" stroke={L} strokeWidth={6} /><rect x={40} y={700} width={1300} height={420} fill={TUONG} stroke={L} strokeWidth={6} /><rect x={420} y={780} width={260} height={340} fill="#2A1E16" stroke={L} strokeWidth={6} /><path d="M420 780 L370 800 V1120 L420 1120Z M680 780 L730 800 V1120 L680 1120Z" fill={CUA} stroke={L} strokeWidth={5} />
    <g transform="translate(0 220)"><Rap y={720} /></g>
    {/* tường rào, cổng sắt mở, cột cổng */}<rect x={-300} y={1000} width={1700} height={220} fill="#D8D2C2" stroke={L} strokeWidth={6} />
    <rect x={300} y={1000} width={480} height={240} fill="#8A847A" />{[260, 820].map((c) => <rect key={c} x={c - 40} y={780} width={80} height={460} fill="#E2DCCC" stroke={L} strokeWidth={6} />)}
    <g>{vach(5).map((_, i) => <path key={i} d={`M${300 - i * 30} ${1010 - i * 6} V${1230 + i * 4}`} stroke="#2A2A30" strokeWidth={8} />)}{vach(5).map((_, i) => <path key={`p${i}`} d={`M${780 + i * 30} ${1010 - i * 6} V${1230 + i * 4}`} stroke="#2A2A30" strokeWidth={8} />)}</g>
    <DenTang x={260} y={740} s={0.75} sang={gio === "trua" ? 0.2 : 0.8} /><DenTang x={820} y={740} s={0.75} sang={gio === "trua" ? 0.2 : 0.8} />
    {/* ngõ bê tông, rãnh nước, cột điện */}<path d="M-300 1240 H1400 V2300 H-300Z" fill="#9A968E" />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1300 + i * i * 22} H1400`} stroke="#7A766E" strokeWidth={4} />)}
    <g transform="translate(1100 1300)"><rect x={-14} y={-1000} width={28} height={1000} fill="#8A8A86" stroke={L} strokeWidth={4} /><path d="M-300 -900 Q0 -860 300 -910 M-300 -860 Q0 -820 300 -870" stroke="#2A2A2E" strokeWidth={3} fill="none" /></g>
    {/* vòng hoa dựng ở cổng */}{[140, 950].map((c) => <g key={c} transform={`translate(${c} 1200) scale(0.5)`}><circle cx={0} cy={-330} r={120} fill="none" stroke="#3E6A3A" strokeWidth={46} />{vach(14).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 120} cy={-330 + Math.sin(a) * 120} r={24} fill={i % 3 ? "#F8F6F0" : "#F2D24A"} stroke={L} strokeWidth={2.4} />; })}<path d="M0 -230 L-80 0 M0 -230 L80 0" stroke="#3A3438" strokeWidth={8} /></g>)}
  </g>;
  return (
    <g>
      {/* 7 · rạng sáng, cổng treo đèn tang; Tèo chạy vào, ba lô rơi ở ngưỡng */}
      {has("rang") && <g>{nen("rang")}
        <Roi who="me" x={420} y={1170} s={1.05} e="cry" mat="khoc" mieng="sad" t={[360, 1020]} p={[480, 1020]} />
        <g transform="translate(860 1600) rotate(-14)"><rect x={-70} y={-150} width={140} height={180} rx={22} fill="#3A4A3A" stroke={L} strokeWidth={5} /><rect x={-50} y={-100} width={100} height={60} rx={10} fill="#2E3A2E" stroke={L} strokeWidth={3} /></g>
        <Roi who="teoKhoac" x={680 - len(f, 0, 60, 0, 60)} y={1560 - len(f, 0, 60, 0, 80)} s={1.6} lung t={[560, 1260]} p={[800, 1240]} />
        <Oi k={0.4} /></g>}
      {/* 10 · trưa nắng: xe tải nhỏ chở hòm lạnh vào ngõ, hai người khiêng */}
      {has("trua") && <g>{nen("trua")}
        <g transform={`translate(${720 - len(f, 0, 120, -120, 0)} 1700)`}><rect x={-360} y={-260} width={560} height={200} fill="#5A6A7A" stroke={L} strokeWidth={6} /><path d="M200 -260 H320 L380 -160 V-60 H200Z" fill="#2E5A9A" stroke={L} strokeWidth={6} /><rect x={240} y={-240} width={90} height={80} fill="#9AC0E0" stroke={L} strokeWidth={4} />{[-250, 0, 300].map((c) => <g key={c}><circle cx={c} cy={-50} r={48} fill="#2A2A2E" stroke={L} strokeWidth={5} /><circle cx={c} cy={-50} r={18} fill="#9A9AA0" /></g>)}<HomLanh x={-80} y={-250} s={0.62} /></g>
        <Roi who="x6" x={180} y={1720} s={1.55} e="neutral" mieng="neutral" nhin={4} t={[300, 1300]} p={[360, 1320]} /><Roi who="x1" x={1000} y={1760} s={1.55} flip e="neutral" mieng="neutral" nhin={-4} />
        <Oi k={0.3} /></g>}
      {/* 10b · chị Dĩnh khăn tang mới đứng ở cổng, thấy thầy Huỳnh ngồi trong nhà thì quay đi */}
      {has("dinh") && <g>{nen("trua")}
        <Roi who="huynh" x={550} y={1100} s={0.55} ngoi e="neutral" mieng="neutral" />
        <Roi who="dinh" x={680} y={1640} s={1.75} flip e="sad" mat="xuong" mieng="neutral" nhin={-6} dau={-6} />
        <Oi k={0.3} /></g>}
      {/* lời mời theo dõi: ngõ sáng sớm vắng, đèn tang còn sáng */}
      {has("sang") && <g>{nen("sang")}<Oi k={0.35} /></g>}
      {sang && null}
    </g>
  );
};

/* ---------- mảnh đất đầu ngõ: cỏ lúp xúp, bốn cọc bê tông ---------- */
const DatBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem");
  return (
    <g strokeLinejoin="round">
      <Troi g={dem ? "dem" : "ngay"} y={1000} mx={820} my={260} />
      <path d={`M-300 980 ${vach(30).map((_, i) => `Q${-280 + i * 60} ${900 - r01(i, 6) * 90} ${-250 + i * 60} 960`).join(" ")} V1100 H-300Z`} fill={dem ? "#142018" : "#4A6A3E"} />
      {/* nhà hai bên, mái bằng hàng xóm */}<rect x={-300} y={700} width={380} height={460} fill={dem ? "#3A3A3A" : "#E2D6A8"} stroke={L} strokeWidth={6} /><rect x={-200} y={800} width={160} height={180} fill={dem ? "#F2D27A" : "#5A6A7A"} stroke={L} strokeWidth={4} />{dem && <Quang x={-120} y={890} r={260} k={0.5} c="#FFD27A" />}
      <rect x={980} y={760} width={420} height={400} fill={dem ? "#3A3436" : "#C8B4A0"} stroke={L} strokeWidth={6} />
      {/* đất cỏ */}<path d="M-300 1100 H1400 V2300 H-300Z" fill={dem ? "#2A3020" : "#7A8A4A"} />
      {vach(60).map((_, i) => { const x = -280 + r01(i, 2) * 1660, y = 1140 + r01(i, 3) * 900, s = 0.5 + (y - 1100) / 900; return <path key={i} d={`M${x} ${y} q${-8 * s} ${-40 * s} ${-18 * s} ${-60 * s} M${x} ${y} q${4 * s} ${-50 * s} ${10 * s} ${-70 * s} M${x} ${y} q${14 * s} ${-30 * s} ${26 * s} ${-44 * s}`} stroke={dem ? "#3A4A2A" : "#5A7A32"} strokeWidth={4 * s} fill="none" />; })}
      {/* đường ngõ bê tông phía trước */}<path d="M-300 1880 H1400 V2300 H-300Z" fill={dem ? "#4A4A4E" : "#A8A49C"} />
      {/* bốn cọc, chỉ căng */}{[[120, 1300, 0.8], [900, 1290, 0.8], [40, 1720, 1.2], [1000, 1700, 1.2]].map(([x, y, s], i) => <Coc key={i} x={x} y={y} s={s} />)}<path d="M120 1180 L900 1170 L1000 1520 L40 1540Z" stroke="#E8E2D2" strokeWidth={2} fill="none" opacity={0.6} />
      {has("ngay") && <g transform="translate(820 1560)"><path d="M0 0 V-260" stroke="#6A4A2A" strokeWidth={14} /><rect x={-130} y={-380} width={260} height={130} fill="#F2EEE2" stroke={L} strokeWidth={5} /><text x={0} y={-300} fontFamily={BV} fontWeight={900} fontSize={58} fill="#C8282A" textAnchor="middle">BÁN ĐẤT</text></g>}
      {has("chia") && <g><Coc x={540} y={1500} s={1.0} r={len(f, 0, 30, -20, 0)} /><path d="M520 1180 L540 1360 L560 1880" stroke="#F2E8C8" strokeWidth={3} fill="none" strokeDasharray="14 10" />
        <Roi who="muaDat" x={700} y={1560} s={1.4} flip e="neutral" mat="xuong" mieng="neutral" nhin={-6} t={[560, 1360]} p={[600, 1380]} /></g>}
      {dem && <g><Toi k={0.35} c="#060A16" /><g transform="translate(1180 1200)"><rect x={-10} y={-800} width={20} height={800} fill="#5A5A5E" /><path d="M0 -790 H-90" stroke="#5A5A5E" strokeWidth={10} /><circle cx={-90} cy={-770} r={16} fill="#FFF2C0" /><Quang x={-90} y={-600} r={520} k={0.45} c="#FFE6A0" /></g>
        <Roi who="muaDat" x={760} y={1640} s={1.45} flip e="neutral" mieng="neutral" nhin={-5} t={[640, 1380]} /><g transform="translate(640 1390)"><rect x={-50} y={-30} width={100} height={64} rx={6} fill="#3A2418" stroke={L} strokeWidth={3} /></g></g>}
      <Oi k={dem ? 0.5 : 0.3} />
    </g>
  );
};

/* ---------- cánh đồng: đoàn đưa tang, mộ mới ---------- */
const DongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g strokeLinejoin="round">
      <Troi g="chieu" y={1000} mx={has("mo") ? 860 : 220} my={360} />
      <path d={`M-300 920 ${vach(30).map((_, i) => `Q${-280 + i * 60} ${860 - r01(i, 6) * 70} ${-250 + i * 60} 910`).join(" ")} V1040 H-300Z`} fill="#4A5A3A" />
      {/* ruộng gặt xong, gốc rạ, bờ ruộng */}<path d="M-300 1000 H1400 V2300 H-300Z" fill="#B8A06A" />{vach(9).map((_, i) => <path key={i} d={`M-300 ${1030 + i * i * 14} H1400`} stroke="#9A8250" strokeWidth={3} />)}
      {vach(70).map((_, i) => { const x = -280 + r01(i, 2) * 1660, y = 1050 + r01(i, 3) * 1100, s = 0.4 + (y - 1000) / 1100; return <path key={i} d={`M${x} ${y} v${-24 * s} M${x + 6 * s} ${y} v${-20 * s}`} stroke="#8A6A3A" strokeWidth={3 * s} />; })}
      <path d="M-300 1400 Q540 1340 1400 1420 L1400 1480 Q540 1400 -300 1460Z" fill="#7A8A4A" stroke={L} strokeWidth={3} />
      {has("dua") && <g>{["x2", "x4", "chi", "me", "teoKhoacTang", "x3", "x8"].map((w, i) => <Roi key={w} who={w} x={-40 + i * 170 + len(f, 0, 200, 0, 80)} y={1330 + (i % 2) * 24} s={0.85} flip e="sad" mat="xuong" mieng="neutral" nhin={-3} them={w.startsWith("x") ? { tap: "trungTangAoPhao trungTangKhanTang" } : undefined} />)}
        {/* xe tang đẩy tay mái đỏ, quan tài phủ đỏ (không đinh), người đưa khăn tang đi theo bờ ruộng */}
        <g transform={`translate(${560 + len(f, 0, 200, 0, 80)} 1640) scale(0.78)`}><path d="M-380 -400 H380 L340 -470 H-340Z" fill="#B8241E" stroke={L} strokeWidth={6} />{[-340, 340].map((c) => <path key={c} d={`M${c} -400 V-120`} stroke="#E8C040" strokeWidth={14} />)}<QuanTai x={0} y={-40} s={0.9} /><rect x={-380} y={-50} width={760} height={30} fill="#3A2A1E" />{[-300, 300].map((c) => <circle key={c} cx={c} cy={0} r={34} fill="#2A2A2E" stroke={L} strokeWidth={5} />)}</g>
        
      </g>}
      {has("mo") && <g>
        {/* mộ đất mới đắp, hương cắm, vòng hoa, Tèo quỳ */}
        <g transform="translate(560 1420)"><path d="M-260 0 Q-240 -200 0 -220 Q240 -200 260 0Z" fill="#8A5A3A" stroke={L} strokeWidth={6} />{vach(12).map((_, i) => <circle key={i} cx={-200 + r01(i, 2) * 400} cy={-40 - r01(i, 3) * 140} r={8} fill="#6A4228" />)}<rect x={-50} y={-300} width={100} height={150} fill="#E8E4D8" stroke={L} strokeWidth={4} /><path d="M-30 -270 H30 M-30 -240 H30 M-30 -210 H20" stroke="#8A8478" strokeWidth={4} /></g>
        <BatHuong x={560} y={1440} s={1.1} khoi={0.8} />
        <g transform="translate(240 1380) scale(0.45)"><circle cx={0} cy={-330} r={120} fill="none" stroke="#3E6A3A" strokeWidth={46} />{vach(14).map((_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 120} cy={-330 + Math.sin(a) * 120} r={24} fill="#F8F6F0" stroke={L} strokeWidth={2.4} />; })}<path d="M0 -230 L-80 0 M0 -230 L80 0" stroke="#3A3438" strokeWidth={8} /></g>
        <Roi who="teoKhoacTang" x={640} y={1860} s={1.9} quy lung />
      </g>}
      <rect x={-300} y={-300} width={1680} height={2600} fill="#B8702A" opacity={0.1} /><Oi k={0.35} />
    </g>
  );
};

/* ---------- cổng nhà thầy Huỳnh khóa ngoài ---------- */
const NhaThayBg: React.FC<{ variant?: string }> = () => (
  <g strokeLinejoin="round">
    <Troi g="ngay" y={900} mx={880} my={220} />
    <rect x={-300} y={500} width={1700} height={760} fill="#E8D8A0" stroke={L} strokeWidth={6} /><path d="M-300 500 H1400 V460 H-300Z" fill="#9A8A5A" stroke={L} strokeWidth={4} />
    <rect x={650} y={600} width={300} height={200} fill="#4A4A52" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M${680 + i * 56} 604 V796`} stroke="#2A2A30" strokeWidth={8} />)}
    {/* biển bạc màu "XEM NGÀY GIỜ" */}<g transform="translate(330 640) rotate(-3)"><rect x={-200} y={-60} width={400} height={110} fill="#C8B8A0" stroke={L} strokeWidth={4} opacity={0.85} /><text x={0} y={12} fontFamily={BV} fontWeight={800} fontSize={50} fill="#8A3A2A" textAnchor="middle" opacity={0.6}>XEM NGÀY GIỜ</text></g>
    <path d="M-300 1260 H1400 V2300 H-300Z" fill="#A8A49C" />
    {/* cổng sắt đóng, xích, ổ khóa to */}<g>{[60, 1020].map((c) => <rect key={c} x={c - 46} y={780} width={92} height={520} fill="#D8D0BC" stroke={L} strokeWidth={6} />)}<rect x={106} y={840} width={868} height={460} fill="none" />{vach(20).map((_, i) => <path key={i} d={`M${120 + i * 43} 850 V1290`} stroke="#3A3A40" strokeWidth={9} />)}<path d="M106 880 H974 M106 1250 H974" stroke="#3A3A40" strokeWidth={14} /><path d="M540 850 V1290" stroke="#2A2A2E" strokeWidth={14} />
      <path d="M500 1020 Q540 1060 580 1020 Q540 990 500 1020Z M480 1060 Q540 1100 600 1060" stroke="#8A8A90" strokeWidth={9} fill="none" /><g transform="translate(540 1110)"><path d="M-24 -20 V-50 Q0 -80 24 -50 V-20" stroke="#9A9AA0" strokeWidth={10} fill="none" /><rect x={-40} y={-24} width={80} height={70} rx={10} fill="#C8A040" stroke={L} strokeWidth={4} /><circle cx={0} cy={8} r={8} fill={L} /></g></g>
    {/* lá rụng, tờ giấy quảng cáo nhét khe cổng */}{vach(12).map((_, i) => <ellipse key={i} cx={100 + r01(i, 2) * 900} cy={1320 + r01(i, 3) * 400} rx={14} ry={6} fill="#B8862A" transform={`rotate(${r01(i, 4) * 180} ${100 + r01(i, 2) * 900} ${1320 + r01(i, 3) * 400})`} />)}
    <g transform="translate(620 960) rotate(10)"><rect x={-30} y={-40} width={60} height={80} fill="#F6F2E6" stroke={L} strokeWidth={2} /></g>
    <Oi k={0.35} />
  </g>
);

export const NGOAI_BG: Record<string, BgTap> = {
  trungTangXuong: { label: "Cổng xưởng may ở Sài Gòn chiều nắng: biển XƯỞNG MAY, cổng xếp inox, bảng thông báo trả lương, hàng xe máy, công nhân đồng phục xanh xếp hàng; người vẽ sẵn", outdoor: true,
    variants: { cong: "Tèo áp điện thoại, cầm phiếu lương; công nhân xếp hàng", dt: "cận Tèo áp điện thoại" }, render: (v) => <XuongBg variant={v} /> },
  trungTangSanBay: { label: "Sân bay đêm, ga đến: nhà ga kính mái vòm, biển GA ĐẾN, máy bay hạ cánh đèn nháy, taxi", outdoor: true,
    variants: { goi: "Tèo kéo ba lô ra cửa ga, áp điện thoại gọi về" }, render: (v) => <SanBayBg variant={v} /> },
  trungTangCong: { label: "Cổng nhà có đám ở quê (nhìn từ ngõ vào): cổng sắt mở, hai đèn lồng tang trắng, vòng hoa, rạp bạt trắng viền tím trong sân, cột điện", outdoor: true,
    variants: { rang: "rạng sáng: Tèo chạy vào, ba lô rơi, mẹ ra đón", trua: "trưa: xe tải nhỏ chở hòm lạnh vào ngõ", dinh: "chị Dĩnh khăn tang đứng ở cổng quay đi, thầy ngồi trong nhà", sang: "ngõ sáng sớm vắng (cảnh lời mời)" }, render: (v) => <CongBg variant={v} /> },
  trungTangDat: { label: "Mảnh đất trống đầu ngõ: cỏ lúp xúp, bốn cọc mốc bê tông đầu đỏ, nhà hàng xóm hai bên", outdoor: true,
    variants: { ngay: "ban ngày trống", dem: "tối, đèn đường, người mua đất cầm cặp đứng nhìn", chia: "người mua cắm thêm cọc giữa (cắt nửa mảnh)" }, render: (v) => <DatBg variant={v} /> },
  trungTangDong: { label: "Cánh đồng gặt xong chiều đông: gốc rạ, bờ ruộng, lũy tre xa", outdoor: true,
    variants: { dua: "đoàn đưa tang: xe tang mái đỏ chở quan tài phủ đỏ, người khăn tang đi theo", mo: "mộ đất mới, bát hương, vòng hoa, Tèo quỳ quay lưng" }, render: (v) => <DongBg variant={v} /> },
  trungTangNhaThay: { label: "Cổng nhà thầy xem ngày khóa ngoài: biển XEM NGÀY GIỜ bạc màu, cổng sắt xích ổ khóa, lá rụng", outdoor: true,
    variants: { khoa: "cổng khóa ngoài" }, render: (v) => <NhaThayBg variant={v} /> },
};
export { Chu, DienThoai };
