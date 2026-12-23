import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen } from "./KhanThayChung";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { KH, L, len, Ng, Roi, type RoiP, useNoi, vach } from "./ChauNuocNguoi";
import { BongDen, ChaiRuou, ChauDong, ChieuCoi, DienThoai, HopKimChi, MamNhau, PhongBi, SanGach, TranhQuan, XeLan } from "./ChauNuocChung";

/* NGOÀI TRỜI: sân nhà Tuyên (chauNuocSan) · bờ đê sông Luộc (chauNuocDe) · cổng nhà ông Chuẩn (chauNuocCong) · sân nhà người thuê đóng đồ gỗ (chauNuocXuong) */
type Gio = "ngay" | "dem" | "sang" | "xuan";
const TROI: Record<Gio, string[]> = { ngay: ["#7CC4E8", "#BFE2F0", "#F2EED6"], dem: ["#0A1434", "#1A2E5A", "#36557E"], sang: ["#9CB8D8", "#F2C8A8", "#FBE6C0"], xuan: ["#A8D8EE", "#D8EEF0", "#F8F2DC"] };
const Sao: React.FC<{ y?: number }> = ({ y = 700 }) => { const f = useCurrentFrame(); return <g fill="#FFF8DC">{vach(40).map((_, i) => <circle key={i} cx={r01(i, 2) * 1180 - 50} cy={r01(i, 5) * y - 40} r={2 + r01(i, 8) * 3} opacity={0.5 + 0.4 * Math.sin(f / 13 + i * 2)} />)}</g>; };
const Trang: React.FC<{ x: number; y: number }> = ({ x, y }) => <g><Quang x={x} y={y} r={240} k={0.7} c="#C8D8FF" /><circle cx={x} cy={y} r={58} fill="#FFF6D0" /></g>;
const May: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <path transform={`translate(${x + f * 0.2} ${y}) scale(${s})`} d="M-120 30 Q-150 -20 -90 -26 Q-70 -80 0 -62 Q50 -96 90 -40 Q150 -40 130 20 Q120 36 90 34 H-90 Q-112 38 -120 30Z" fill="#FFF" opacity={0.9} />; };
const Chuoi: React.FC<{ x: number; y: number; s?: number; i?: number; toi?: boolean }> = ({ x, y, s = 1, i = 0, toi }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-22 0 V-420 H22 V0Z" fill={toi ? "#3E5A3A" : "#7AA84A"} stroke={L} strokeWidth={8} />{[-60, -20, 30, 70, 110].map((a, k) => <g key={k} transform={`translate(0 -400) rotate(${a + Math.sin(f / 20 + k + i) * 4})`}><path d="M0 0 Q60 -40 300 -20 Q200 30 0 0Z" fill={toi ? (k % 2 ? "#2E4A3A" : "#3A5A44") : k % 2 ? "#4AA84E" : "#6CC45A"} stroke={L} strokeWidth={6} /><path d="M10 -4 Q150 -30 290 -20" stroke={toi ? "#4A6A54" : "#A8E08A"} strokeWidth={4} fill="none" /></g>)}</g>; };

/* ---------- 1. sân nhà Tuyên ---------- */
const Nha: React.FC<{ g: Gio }> = ({ g }) => {
  const dem = g === "dem";
  return (
    <g>
      <Nen c={TROI[g]} y={1100} />{dem ? <g><Sao /><Trang x={860} y={220} /></g> : <g><May x={180} y={210} /><May x={860} y={150} s={0.8} /></g>}
      <path d="M-300 820 Q200 760 640 800 T1380 780 V1100 H-300Z" fill={dem ? "#1E3448" : "#7AAE6A"} />
      <Chuoi x={1010} y={1120} s={1.15} toi={dem} /><Chuoi x={60} y={1100} s={0.95} i={2} toi={dem} />
      {/* nhà cấp bốn: tường vôi vàng, mái ngói, hiên hai cột */}
      <g><path d="M60 720 H1020 V1150 H60Z" fill={dem ? "#6E6A70" : "#F0D48A"} stroke={L} strokeWidth={11} /><path d="M0 730 L130 520 H950 L1080 730Z" fill={dem ? "#6A3440" : "#C8503A"} stroke={L} strokeWidth={11} strokeLinejoin="round" />{vach(14).map((_, i) => <path key={i} d={`M${150 + i * 58} 524 L${30 + i * 76} 726`} stroke={dem ? "#4E2430" : "#9A3A2A"} strokeWidth={7} />)}
        <path d="M40 760 H1040" stroke={L} strokeWidth={14} />{[170, 910].map((x) => <rect key={x} x={x - 22} y={760} width={44} height={390} fill={dem ? "#8A8478" : "#E8E0CC"} stroke={L} strokeWidth={8} />)}
        <R x={380} y={820} w={320} h={330} f={dem ? "#FFC870" : "#7A4A2E"} k={10} />{!dem && <path d="M540 822 V1148" stroke={L} strokeWidth={8} />}{dem && <Quang x={540} y={980} r={420} k={0.9} c="#FFB050" />}
        <R x={210} y={860} w={120} h={140} f={dem ? "#FFD890" : "#8AC8E0"} k={8} /><R x={760} y={860} w={120} h={140} f={dem ? "#FFD890" : "#8AC8E0"} k={8} />
        {/* chum, vòi nước, rãnh */}<g transform="translate(1110 1180)"><path d="M-70 0 Q-100 -90 -50 -150 H50 Q100 -90 70 0Z" fill="#8A5A3A" stroke={L} strokeWidth={8} /><ellipse cy={-150} rx={52} ry={14} fill="#5A3A26" stroke={L} strokeWidth={6} /></g>
        <g transform="translate(-40 1200)"><path d="M0 -200 V0" stroke={L} strokeWidth={22} /><path d="M0 -200 V0" stroke="#9AA4B0" strokeWidth={12} /><path d="M0 -180 H60 V-150" stroke={L} strokeWidth={16} fill="none" /><path d="M0 -180 H60 V-150" stroke="#C8D0D8" strokeWidth={8} fill="none" /></g></g>
      <SanGach y={1150} toi={dem ? 0.45 : 0} />
      <path d="M-300 1260 L1380 1240" stroke="#4A6A7A" strokeWidth={30} opacity={0.6} />
      {dem && <BongDen x={540} y={790} r={700} c="#FFC878" />}
    </g>
  );
};
const Ngoi: React.FC<RoiP> = (p) => <Roi {...p} quy />;
const San: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("San", variant), g: Gio = has("dem") ? "dem" : has("sang") ? "sang" : has("xuan") ? "xuan" : "ngay", run = Math.sin(f / 6) * 4;
  const nhau = has("nhau") || has("dung") || has("sung");
  const lan = len(f, 0, 70, 0, 1);
  return (
    <g>
      <g transform={has("gan") ? "translate(-260 -560) scale(1.5)" : undefined}>
        <Nha g={g} />
        {has("ngay") && <g><Roi who="duyen" x={330} y={1640} s={2.3} quy e="neutral" mat="mo" mieng="neutral" cui={12} dau={8} t={[300, 1400]} p={[420, 1410]} /><path d="M250 1420 Q340 1380 460 1430 L470 1480 H240Z" fill="#6A9ACA" stroke={L} strokeWidth={6} /><path d={`M420 1410 l${30 + Math.sin(f / 4) * 14} -60`} stroke="#E8E8F0" strokeWidth={3} /><HopKimChi x={520} y={1640} s={0.6} /><g transform="rotate(-88 640 1060)"><Roi who="tuyenSay" x={640} y={1060} s={0.8} e="sad" mat="nham" mieng="neutral" /></g><ChaiRuou x={470} y={1140} s={0.3} r={80} /><ChaiRuou x={620} y={1145} s={0.3} r={-70} /></g>}
        {nhau && <g><ChieuCoi q={[[150, 1380], [930, 1380], [1060, 1800], [20, 1800]]} v="#2E6A9A" />{!has("dung") && <MamNhau x={540} y={1560} s={0.95} />}
          {has("dung") ? <g><MamNhau x={540} y={1640} s={0.9} /><Ngoi who="con1" x={220} y={1700} s={2.0} e="happy" mat="cuoi" mieng="happy" nhin={6} /><Ngoi who="con2" x={880} y={1700} s={2.0} e="happy" mat="mo" mieng="happy" nhin={-6} t={[820, 1480]} p={[930, 1500]} /><Roi who="tuyenSay" x={540 + run} y={1580} s={2.15} e="happy" mat="to" mieng="happy" o={noi} ng={run} t={[520, 1160]} p={[680, 900 + Math.sin(f / 5) * 40]} /><ChaiRuou x={680} y={900 + Math.sin(f / 5) * 40} s={0.4} r={30} /></g>
            : has("sung") ? <g><ChauDong x={430} y={1480} s={0.62} nuoc="den" /><Ngoi who="con1" x={220} y={1700} s={2.0} e="surprised" mat="to" mieng="surprised" nhin={6} t={[300, 1430]} p={[360, 1480]} /><Ngoi who="con2" x={880} y={1700} s={2.0} e="surprised" mat="to" mieng="surprised" nhin={-6} /><Roi who="tuyenSay" x={720} y={1520} s={2.0} e="surprised" mat="to" mieng="surprised" nhin={-5} t={[640, 1200]} p={[830, 1260]} /><ChaiRuou x={len(f, 0, 70, 830, 980)} y={len(f, 0, 20, 1270, 1720)} s={0.42} r={f < 20 ? f * 4 : 80 + f * 6} muc={0.4} /></g>
            : <g><Ngoi who="con1" x={200} y={1700} s={2.0} e="happy" mat="cuoi" mieng="happy" nhin={6} t={[260, 1500]} p={[330, 1490]} /><Ngoi who="con2" x={890} y={1700} s={2.0} e="happy" mat="mo" mieng="happy" nhin={-6} t={[800, 1480]} p={[930, 1500]} /><Ngoi who="tuyenSay" x={540} y={1440} s={1.75} e="happy" mat="mo" mieng="happy" cui={8} dau={6} t={[480, 1320]} p={[560, 1310]} /><g transform="rotate(-8 520 1300)"><DienThoai x={520} y={1300} s={0.24} /></g><Quang x={520} y={1290} r={200} k={0.6} c="#BFE0FF" /></g>}</g>}
        {has("do") && <g><path d="M-300 1300 H1380 V1360 H-300Z" fill="#3E5A6A" stroke={L} strokeWidth={6} /><path d="M-300 1330 H1380" stroke="#6A8A9A" strokeWidth={10} opacity={0.6} />{[[160, 1720], [250, 1740], [960, 1730]].map(([x, y], i) => <ChaiRuou key={i} x={x} y={y} s={0.6} muc={0} />)}<Roi who="tuyenSay" x={560} y={1720} s={2.4} e="sad" mat="mo" mieng="sad" cui={10} dau={6} t={[470, 1220]} p={[640, 1290]} /><g transform="translate(560 1260) rotate(120)"><ChaiRuou x={0} y={0} s={0.55} muc={0.6} /></g><path d="M500 1330 Q490 1320 470 1340" stroke="#F4F0C8" strokeWidth={14} opacity={0.6} fill="none" /><Roi who="duyen" x={120} y={1600} s={2.0} e="neutral" mat="mo" mieng="neutral" nhin={6} /></g>}
        {has("up") && <g><ChauDong x={830} y={1560} s={0.8} nuoc="up" /><Roi who="tuyenTho" x={380} y={1720} s={2.4} e="sad" mat="mo" mieng="sad" nhin={-4} t={[300, 1290]} p={[470, 1290]} /><g transform="translate(385 1270) rotate(-8)"><TranhQuan x={0} y={0} w={320} cuon /></g></g>}
        {has("xuan") && !has("voi") && <g>{vach(10).map((_, i) => <circle key={i} cx={r01(i, 4) * 1080} cy={760 + r01(i, 6) * 200} r={9} fill="#FFB8C8" />)}<ChauDong x={760} y={1500} s={0.9} nuoc="hanh" /><Roi who="duyen" x={320} y={1680} s={2.3} quy e="happy" mat="mo" mieng="neutral" cui={10} dau={6} t={[290, 1460]} p={[400, 1460]} /><path d="M240 1470 Q330 1430 450 1480 L460 1520 H230Z" fill="#E8A8B8" stroke={L} strokeWidth={6} /><HopKimChi x={500} y={1700} s={0.55} /></g>}
        {has("voi") && <g><ChauDong x={830} y={1620} s={0.95} nuoc="hanh" /><Roi who="tuyenTho" x={200} y={1700} s={2.35} e="neutral" mat="nham" mieng="neutral" cui={14} dau={-8} t={[40, 1220]} p={[60, 1250]} /><path d={`M20 1060 V${1300}`} stroke="#DFF4FA" strokeWidth={10} opacity={0.7} /></g>}
      </g>
      <Oi k={g === "dem" ? 0.48 : 0.2} c={g === "dem" ? "#060E24" : "#3A3A1A"} />
    </g>
  );
};

/* ---------- 2. bờ đê sông Luộc ---------- */
/** Tuyên bế vợ chạy: hướng 1 = sang phải, -1 = sang trái. Gốc = chân Tuyên */
const BeVo: React.FC<{ x: number; y: number; s: number; h?: number }> = ({ x, y, s, h = 1 }) => {
  const f = useCurrentFrame(), b = Math.abs(Math.sin(f / 4)) * 14, a1: [number, number] = [x - 70 * h * s / 2.2, y - 470 * s / 2.2 - b], a2: [number, number] = [x + 60 * h * s / 2.2, y - 480 * s / 2.2 - b];
  return <g><Roi who="tuyen" x={x} y={y - b * 0.5} s={s} e="sad" mat="to" mieng="sad" nhin={8 * h} ng={6 * h} t={h > 0 ? a1 : a2} p={h > 0 ? a2 : a1} /><Roi who="duyenOm" x={x - 300 * h * s / 2.2} y={y - 490 * s / 2.2 - b} s={s * 0.82} e="sad" mat="nham" mieng="sad" ng={86 * h} dau={-20 * h} khongT khongP /><Roi who="tuyen" x={x} y={y - b * 0.5} s={s} ng={6 * h} chiTay t={h > 0 ? a1 : a2} p={h > 0 ? a2 : a1} /></g>;
};
const De: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem"), g: Gio = dem ? "dem" : has("chieu") ? "sang" : "ngay", u = f * 1.4;
  return (
    <g>
      <Nen c={g === "sang" ? ["#E89A6A", "#F6C08A", "#FBE2B0"] : TROI[g]} y={1000} />{dem ? <g><Sao y={600} /><Trang x={has("nguoc") ? 860 : 220} y={230} /></g> : <g><May x={200} y={240} /><May x={820} y={180} s={0.7} /></g>}
      {/* bờ xa, làng, đền có đèn lồng */}<path d="M-300 800 Q300 760 700 790 T1380 770 V960 H-300Z" fill={dem ? "#16263C" : "#5E8A5A"} />{vach(9).map((_, i) => <path key={i} d={`M${-40 + i * 140} 800 q30 -60 60 0`} fill={dem ? "#1E3048" : "#4A7A4A"} />)}
      {dem && !has("nguoc") && <g><path d="M900 800 L960 730 L1020 800Z" fill="#3A2A3A" stroke={L} strokeWidth={4} /><Quang x={960} y={770} r={160} k={1} c="#FFB050" />{[920, 1000].map((x, i) => <circle key={x} cx={x} cy={790} r={9} fill="#FF7A3A" opacity={0.7 + 0.3 * Math.sin(f / 6 + i)} />)}</g>}
      {dem && has("nguoc") && <g>{vach(12).map((_, i) => <circle key={i} cx={40 + i * 24} cy={780 - (i % 3) * 14} r={6} fill="#FFF0B0" opacity={0.6 + 0.3 * Math.sin(f / 9 + i)} />)}<Quang x={160} y={770} r={220} k={0.8} c="#FFF0C0" /><path d="M60 800 V700 H280 V800" fill="#2A3A54" stroke={L} strokeWidth={4} /></g>}
      {/* sông */}<path d="M-300 900 H1380 V1100 H-300Z" fill={dem ? "#1A3656" : "#6AA8C8"} />{vach(9).map((_, i) => <path key={i} d={`M${((i * 160 + u) % 1500) - 200} ${930 + (i % 3) * 50} h90`} stroke={dem ? "#5A88B8" : "#D8F0FA"} strokeWidth={5} opacity={0.6} />)}
      {/* mái đê và mặt đê */}<path d="M-300 1080 L1380 1020 V1300 L-300 1380Z" fill={dem ? "#2A4030" : "#7AAE5A"} stroke={L} strokeWidth={8} /><path d="M-300 1380 L1380 1300 V1460 L-300 1560Z" fill={dem ? "#5A5248" : "#D8B888"} stroke={L} strokeWidth={8} /><path d="M-300 1470 L1380 1380" stroke={dem ? "#3A342E" : "#B8946A"} strokeWidth={6} strokeDasharray="30 30" />
      <path d="M-300 1560 L1380 1460 V2200 H-300Z" fill={dem ? "#1E3226" : "#5E9A4A"} />{vach(26).map((_, i) => { const x = r01(i, 3) * 1180 - 50, y = 1600 + r01(i, 4) * 300; return <path key={i} d={`M${x} ${y} l-8 -40 M${x + 8} ${y} l2 -48 M${x + 16} ${y} l10 -38`} stroke={dem ? "#2E4A36" : "#8AC86A"} strokeWidth={5} />; })}
      {/* cột điện, cây */}<g><path d="M820 1300 V500 M770 540 H870" stroke={L} strokeWidth={16} /><path d="M-300 560 Q400 600 1380 520" stroke={L} strokeWidth={3} fill="none" /></g>
      {has("xe") && <g transform={`translate(${len(f, 0, 300, -40, 60)} 0)`}><XeLan x={420} y={1480} s={1.35} quay={u * 2} /><Roi who="doan" x={440} y={1360} s={1.6} quy e="neutral" mat="mo" mieng="neutral" nhin={6} dau={-5} /><Roi who="chuan" x={180} y={1490} s={2.1} e="sad" mat="mo" mieng="sad" nhin={6} cui={8} ng={8} t={[330, 1180]} p={[310, 1190]} /></g>}
      {has("be") && <BeVo x={len(f, 0, 300, 260, 520)} y={1480} s={2.1} h={1} />}
      {has("con") && <g><BeVo x={900} y={1420} s={1.3} h={1} /><g transform={`translate(${len(f, 0, 300, 0, 120)} 0)`}><Roi who="conLon" x={320} y={1560} s={1.9} e="cry" mat="khoc" mieng="sad" nhin={7} ng={8 + Math.sin(f / 4) * 3} t={[270, 1260]} p={[420, 1250]} /><HopKimChi x={420} y={1290} s={0.42} /></g></g>}
      {has("nguoc") && <BeVo x={len(f, 0, 300, 820, 560)} y={1480} s={2.1} h={-1} />}
      {has("chieu") && <g><XeLan x={720} y={1420} s={1.0} lat /><Roi who="doan" x={705} y={1330} s={1.15} quy e="neutral" mieng="neutral" nhin={-6} /><Roi who="chuan" x={900} y={1430} s={1.5} e="sad" mat="mo" mieng="sad" nhin={-6} ng={-8} t={[780, 1210]} p={[800, 1214]} /></g>}
    </g>
  );
};

/* ---------- 3. cổng nhà ông Chuẩn ---------- */
const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), trong = has("doan");
  return (
    <g>
      <Nen c={["#B8CCD8", "#D8E2E0", "#EDE6D2"]} y={1100} /><May x={300} y={220} s={0.8} />
      {trong ? <g>{/* nhìn từ trong sân ra cổng */}<path d="M-300 820 H1380 V1150 H-300Z" fill="#7A9A6A" /><R x={360} y={700} w={70} h={460} f="#B8A898" k={9} /><R x={650} y={700} w={70} h={460} f="#B8A898" k={9} /><path d="M430 760 H650 V1150 H430Z" fill="#3A3E48" opacity={0.85} />{vach(7).map((_, i) => <path key={i} d={`M${440 + i * 32} 760 V1150`} stroke="#5A606A" strokeWidth={8} />)}<Ng who="tuyenTho" x={540} y={1150} size={400} e="sad" p="bow" /></g>
        : <g><path d="M-300 820 H1380 V1150 H-300Z" fill="#8AAE7A" />{/* nhà ngói trong sân */}<path d="M220 640 H900 V1000 H220Z" fill="#E8D8B8" stroke={L} strokeWidth={9} /><path d="M160 650 L280 480 H840 L960 650Z" fill="#9A5A4A" stroke={L} strokeWidth={9} strokeLinejoin="round" /><R x={480} y={760} w={160} h={240} f="#5A3A26" k={8} />{/* vườn đã bán: cọc rào mới */}{vach(12).map((_, i) => <path key={i} d={`M${940 + i * 40} 1000 V880`} stroke="#8A6A4A" strokeWidth={10} />)}<path d="M930 910 H1400 M930 960 H1400" stroke="#8A6A4A" strokeWidth={6} /></g>}
      <rect x={-300} y={1150} width={1680} height={1000} fill="#C8B490" /><path d="M-300 1150 H1380" stroke={L} strokeWidth={8} /><g stroke="#A8946A" strokeWidth={4} opacity={0.6}>{[0.1, 0.25, 0.5, 0.85].map((q) => <path key={q} d={`M-300 ${1150 + q * 900} H1380`} />)}</g>
      {!trong && <g>{/* cổng gạch, cánh sắt */}<R x={-40} y={600} w={140} h={1150} f="#B8705A" k={11} /><R x={980} y={600} w={140} h={1150} f="#B8705A" k={11} />{[650, 760, 870, 980, 1090].map((y) => <path key={y} d={`M-40 ${y} H100 M980 ${y} H1120`} stroke="#8E4A3A" strokeWidth={5} />)}<path d="M100 1180 V900 Q300 860 380 900 V1180" fill="none" stroke={L} strokeWidth={9} />{vach(7).map((_, i) => <path key={i} d={`M${120 + i * 40} 1180 V900`} stroke="#4A4E58" strokeWidth={8} />)}
        {has("ban") && <g transform="translate(760 960) rotate(4)"><R x={-150} y={-70} w={300} h={140} f="#F4EEDC" k={7} /><Chu x={0} y={20} s={60} b={900} a="middle" c="#C8382E" w={250}>BÁN VƯỜN</Chu></g>}</g>}
      {has("ban") && <g><g transform={`translate(${len(f, 0, 300, 0, 220)} 0)`}><g transform="translate(700 1500)"><ellipse cx={0} cy={20} rx={190} ry={18} fill="#000" opacity={0.2} /><path d="M-150 -200 Q-160 -40 -130 0 M-90 -180 V0 M100 -180 V0 M150 -200 Q160 -40 130 0" stroke={L} strokeWidth={26} /><path d="M-170 -340 Q0 -380 180 -330 Q210 -260 170 -190 Q0 -160 -170 -190 Q-210 -260 -170 -340Z" fill="#B87A4A" stroke={L} strokeWidth={9} /><path d="M180 -330 Q260 -360 300 -310 Q320 -260 280 -240 Q240 -230 200 -260Z" fill="#B87A4A" stroke={L} strokeWidth={8} /><circle cx={270} cy={-300} r={7} fill={L} /><path d="M270 -350 l-10 -30 M300 -340 l14 -26" stroke="#E8E0C8" strokeWidth={9} strokeLinecap="round" /></g><Roi who="k6" x={1080} y={1520} s={1.9} e="neutral" mieng="neutral" nhin={6} t={[1000, 1300]} p={[1140, 1340]} /><path d="M1000 1300 Q960 1260 990 1180" stroke="#8A6A4A" strokeWidth={6} fill="none" /></g>
        <g transform="translate(260 1640)"><path d="M-140 0 L-100 -160 H120 L150 0Z" fill="#C83A2A" stroke={L} strokeWidth={9} /><circle cx={-90} cy={0} r={70} fill="#3A3A40" stroke={L} strokeWidth={9} /><circle cx={100} cy={0} r={70} fill="#3A3A40" stroke={L} strokeWidth={9} /><path d="M-40 -160 L-180 -360 M-200 -380 H-130" stroke={L} strokeWidth={16} /><R x={-60} y={-260} w={150} h={100} f="#2A6A8A" k={7} /></g>
        <Roi who="chuan" x={110} y={1800} s={2.3} e="sad" mat="mo" mieng="sad" nhin={6} cui={6} t={[40, 1480]} p={[170, 1480]} /></g>}
      {has("tra") && <g><Roi who="chuan" x={620} y={1210} s={1.15} e="sad" mieng="neutral" khongT khongP them={{}} nhin={-1} /><Roi who="tuyenTho" x={470} y={1780} s={2.5} e="sad" mat="nham" mieng="sad" cui={6} dau={6} ng={3} t={[560, 1360]} p={[640, 1360]} /><PhongBi x={610} y={1320} s={0.34} r={-4} day /></g>}
      {trong && <g><g transform="translate(500 1720)"><path d="M-80 0 V-60 H80 V0" fill="none" stroke={L} strokeWidth={10} /><path d="M-90 -60 H90" stroke="#5A3A26" strokeWidth={18} /></g><Roi who="chuan" x={500} y={1680} s={2.3} quy e="sad" mieng="neutral" khongT khongP them={{}} /><XeLan x={820} y={1760} s={1.6} lat /><Roi who="doan" x={820} y={1610} s={2.0} quy e="neutral" mieng="neutral" khongT khongP /></g>}
    </g>
  );
};

/* ---------- 4. đóng đồ gỗ thuê ---------- */
const Xuong: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame(), b = Math.sin(f / 5) * 60;
  return (
    <g>
      <Nen c={TROI.ngay} y={1100} /><May x={260} y={200} />
      <path d="M-300 700 H1380 V1150 H-300Z" fill="#E8D4A8" stroke={L} strokeWidth={9} /><path d="M-300 700 L-200 560 H1280 L1380 700Z" fill="#7A8A9A" stroke={L} strokeWidth={9} />{vach(6).map((_, i) => <R key={i} x={-200 + i * 260} y={800} w={150} h={340} f="#8A5A36" k={8} />)}
      <rect x={-300} y={1150} width={1680} height={1000} fill="#D8C49C" /><path d="M-300 1150 H1380" stroke={L} strokeWidth={8} />
      {vach(30).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1100} ${1500 + r01(i, 3) * 400} q14 -20 28 0 q-14 18 -28 0`} fill="#F4D89A" stroke="#C89A5A" strokeWidth={3} />)}
      {/* ván gỗ chất, ghế dài đang đóng */}<g>{vach(5).map((_, i) => <R key={i} x={760} y={1200 + i * 34} w={380} h={30} f={i % 2 ? "#C88A4A" : "#D89A5A"} k={5} />)}</g>
      <g><path d="M120 1460 H860 V1500 H120Z" fill="#C8884A" stroke={L} strokeWidth={8} /><path d="M170 1500 V1700 M810 1500 V1700" stroke={L} strokeWidth={20} /><path d="M170 1500 V1700 M810 1500 V1700" stroke="#A8683A" strokeWidth={10} /><path d="M200 1440 H760 V1462 H200Z" fill="#E8B878" stroke={L} strokeWidth={6} /></g>
      <Roi who="tuyenTho" x={450} y={1760} s={2.4} e="determined" mat="mo" mieng="neutral" cui={14} dau={10} t={[410 + b, 1410]} p={[520 + b, 1420]} /><g transform={`translate(${465 + b} 1420)`}><R x={-70} y={-30} w={140} h={44} f="#B87A3A" k={6} /><path d="M-30 -30 V-70 H30 V-30" stroke={L} strokeWidth={8} fill="none" /></g>{b > 40 && <path d={`M${560 + b} 1430 q30 -30 50 0`} stroke="#F4D89A" strokeWidth={10} fill="none" />}
    </g>
  );
};

export const NGOAI_BG: Record<string, BgTap> = {
  chauNuocSan: { label: "Sân gạch vỡ nhà Tuyên ven sông Luộc, nhà cấp bốn mái ngói, chuối (người vẽ sẵn)", outdoor: true, variants: { ngay: "Duyến vá áo, Tuyên say nằm trong nhà", dem: "đêm", sang: "sáng sớm", nhau: "mâm nhậu ba người xem điện thoại", dung: "Tuyên say đứng vỗ ngực", noi: "người nói mấp máy theo giọng", sung: "nước đen, Tuyên sững, chai rượu lăn", do: "Tuyên đổ rượu ra rãnh", up: "chậu úp, Tuyên ôm tranh cuộn", xuan: "mùa xuân, chậu trồng hành, Duyến khâu", voi: "Tuyên rửa tay dưới vòi (đi với xuan)", gan: "gần" }, render: (v) => <San variant={v} /> },
  chauNuocDe: { label: "Bờ đê sông Luộc: sông, làng xa, mặt đê (người vẽ sẵn)", outdoor: true, variants: { xe: "ngày, ông Chuẩn đẩy xe lăn", chieu: "chiều, ông Chuẩn đẩy xe lăn xa", dem: "đêm", be: "Tuyên bế vợ chạy về phía đền", con: "con gái chạy theo ôm hộp kim chỉ", nguoc: "bế vợ chạy ngược về phía viện" }, render: (v) => <De variant={v} /> },
  chauNuocCong: { label: "Cổng gạch nhà ông Chuẩn (người vẽ sẵn)", outdoor: true, variants: { ban: "bán vườn, dắt bò, máy cày tay", tra: "Tuyên cúi đầu đưa phong bì, ông Chuẩn đứng trong sân", doan: "nhìn từ trong sân: ông Chuẩn ngồi cạnh Doãn, quay lưng ra cổng" }, render: (v) => <Cong variant={v} /> },
  chauNuocXuong: { label: "Sân nhà người thuê, Tuyên bào gỗ đóng ghế", outdoor: true, render: (v) => <Xuong variant={v} /> },
};
