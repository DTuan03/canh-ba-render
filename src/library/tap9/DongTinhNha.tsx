import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanGiaTien, Bua, DienThoai, Giuong, HopDungCu, Oi, Quang, useHas, L } from "./DongTinhChung";
import { clampX, Roi, useMocCuoi, vach } from "./DongTinhNguoi";

/* NHÀ DỊU (dựng, nhà ống phố huyện): PHÒNG NGỦ Dịu: giường đơn, tủ đầu giường có lọ thuốc, cửa sổ đêm, đèn ngủ; GIAN THỜ gia tiên: ban thờ gỗ, ảnh thờ, giá bát hương long,
 * nền gạch hoa, đèn tuýp. Người ngồi mép giường y≈1540 (s 1.3); đứng trước ban y≈1700. */
const Phong: React.FC<{ children?: React.ReactNode; toi?: boolean }> = ({ children, toi = true }) => <g>
  <rect x={-300} y={-300} width={1680} height={2300} fill={toi ? "#2A2E3C" : "#C8C4B4"} />
  <rect x={-300} y={1250} width={1680} height={1100} fill={toi ? "#3A3430" : "#9A8A74"} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1290 + i * i * 12} H1380`} stroke={toi ? "#2A2622" : "#7A6A58"} strokeWidth={3} />)}
  {/* cửa sổ đêm bên phải */}<rect x={760} y={300} width={300} height={420} fill={toi ? "#0E1830" : "#CFE6F2"} stroke="#5A4A3A" strokeWidth={18} /><path d="M910 300 V720 M760 510 H1060" stroke="#5A4A3A" strokeWidth={10} />{toi && <circle cx={980} cy={400} r={34} fill="#FFF4D0" opacity={0.9} />}
  <Giuong x={60} y={1500} w={760} s={1} toi={toi} />
  {/* tủ đầu giường, lọ thuốc, cốc nước, đèn ngủ */}<g transform="translate(920 1500)"><rect x={-90} y={-220} width={180} height={220} fill="#6A4A2E" stroke={L} strokeWidth={5} /><path d="M-70 -110 H70" stroke="#4A3220" strokeWidth={4} /><rect x={-50} y={-300} width={44} height={80} rx={6} fill="#E8A040" stroke={L} strokeWidth={3} /><rect x={-50} y={-300} width={44} height={20} fill="#F4F4F0" stroke={L} strokeWidth={3} /><path d="M10 -220 L14 -290 H54 L58 -220Z" fill="#CFE6F2" stroke={L} strokeWidth={3} opacity={0.9} /><g transform="translate(60 -220)"><path d="M-30 0 H30 L20 -70 H-20Z" fill="#F2D8A0" stroke={L} strokeWidth={3} /><path d="M-8 -70 V-100" stroke={L} strokeWidth={4} /><Quang x={0} y={-60} r={260} k={toi ? 0.7 : 0} c="#FFD080" /></g></g>
  {children}
  <Oi k={toi ? 0.5 : 0.25} c="#0A0E1A" />
</g>;
const GianTho: React.FC<{ children?: React.ReactNode; long?: number }> = ({ children, long = 0 }) => <g>
  <rect x={-300} y={-300} width={1680} height={2300} fill="#B8B0A0" />{vach(6).map((_, i) => <ellipse key={i} cx={100 + i * 220} cy={300 + (i % 3) * 300} rx={90} ry={50} fill="#A8A090" opacity={0.5} />)}
  <rect x={-300} y={1300} width={1680} height={1100} fill="#9A7A62" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1340 + i * i * 12} H1380`} stroke="#7A5A44" strokeWidth={3} />)}{vach(9).map((_, i) => <path key={i} d={`M${-100 + i * 150} 1300 L${-400 + i * 240} 2400`} stroke="#7A5A44" strokeWidth={3} opacity={0.6} />)}
  {/* đèn tuýp */}<rect x={200} y={120} width={680} height={24} rx={8} fill="#F4F8FF" stroke={L} strokeWidth={3} /><Quang x={540} y={140} r={700} k={0.5} c="#F4F8FF" />
  <BanGiaTien x={540} y={1700} s={0.85} long={long} />
  {children}
  <Oi k={0.3} c="#1A1410" />
</g>;
const NhaBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), cuoi = useMocCuoi("Nha", variant, 120);
  // Dịu ngồi mép giường khóc đêm (áo ngủ sáng), hai tay bưng mặt… không: tay buông, mặt khóc
  if (has("khoc")) return <Phong>
    <Roi who="diu" x={420} y={1540} s={1.3} quy e="sad" mieng="sad" mat="khoc" cui={10} dau={8} tham run={1.5} t={[360, 1420]} p={[480, 1400]} gt={-1} gp={1} them={{ shirt: "#D8C8E0", pants: "#B8A8C8" }} />
  </Phong>;
  // Dịu nằm ngủ; mơ: bến nước, cây cầu tre, trăng, sương (tranh mờ phía trên)
  if (has("mo")) { const k = interpolate(f, [0, 60], [0, 1], clampX); return <Phong>
    <g transform="translate(600 1330) rotate(-90)"><Roi who="diu" x={0} y={0} s={1.0} e="neutral" mieng="neutral" mat="nham" khongT khongP them={{ shirt: "#D8C8E0", pants: "#B8A8C8" }} /></g>
    <path d="M60 1370 Q400 1330 800 1360 L790 1440 H70Z" fill="#B8C8A0" stroke={L} strokeWidth={4} />
    <g opacity={k * 0.9}><g transform="translate(140 220)">
      <rect x={0} y={0} width={800} height={560} rx={40} fill="#1A2A48" /><circle cx={620} cy={110} r={46} fill="#FFF4D0" /><Quang x={620} y={110} r={200} k={0.6} c="#C8DCFF" />
      <path d="M0 360 Q400 330 800 360 V560 H0Z" fill="#3A5A7A" />{vach(6).map((_, i) => <path key={i} d={`M${40 + i * 130} ${400 + (i % 2) * 40 + Math.sin(f / 10 + i) * 6} q40 -10 80 0`} stroke="#8AB8D8" strokeWidth={3} fill="none" opacity={0.6} />)}
      <path d="M0 360 L160 300 Q400 240 640 300 L800 360" stroke="#8A6A3A" strokeWidth={14} fill="none" />{[160, 300, 440, 580].map((x) => <path key={x} d={`M${x} ${300 - (x > 200 && x < 600 ? 30 : 0)} V420`} stroke="#8A6A3A" strokeWidth={10} />)}
      <path d="M0 400 Q60 380 90 360 L120 420 Q60 440 0 430Z" fill="#6A5A4A" /><ellipse cx={400} cy={520} rx={300} ry={40} fill="#FFF" opacity={0.25} />
      {vach(3).map((_, i) => <ellipse key={i} cx={200 + i * 200 + Math.sin(f / 30 + i) * 30} cy={380} rx={160} ry={30} fill="#FFF" opacity={0.18} />)}
    </g><rect x={140} y={220} width={800} height={560} rx={40} fill="none" stroke="#FFF" strokeOpacity={0.35} strokeWidth={6} strokeDasharray="14 12" /></g>
  </Phong>; }
  // đêm trước ngày hầu: Dịu nằm nghiêng đọc điện thoại, ánh xanh soi mặt, giờ 02:58 → 03:00 ở cụm cuối
  if (has("doc")) return <Phong>
    <Quang x={520} y={1250} r={600} k={1.2} c="#A0C8FF" /><Roi who="diu" x={520} y={1560} s={1.35} ngoi e="neutral" mieng="neutral" mat="to" dau={14} cui={6} t={[470, 1540]} p={[570, 1540]} gt={-1} gp={1} them={{ shirt: "#E8DCEE", pants: "#C8B8D8" }} />
    <DienThoai x={520} y={1560} s={0.32} r={-16} gio={f >= cuoi ? "03:00" : "02:58"} cuon={Math.min(1, f / 150)} />
  </Phong>;
  // ông Toản đóng lại giá bát hương bị long ở ban thờ gia tiên, hộp dụng cụ mở dưới chân; mẹ Dịu đứng cửa (xa)
  if (has("dong")) { const k = interpolate(f, [0, 80], [0, 1], clampX), g = Math.max(0, Math.sin(f / 3)); return <GianTho long={k}>
    <HopDungCu x={180} y={1820} s={0.9} />
    <g transform="translate(880 1740)"><path d="M-70 0 L-84 180 M70 0 L84 180 M-44 0 L-50 160 M44 0 L50 160" stroke={L} strokeWidth={16} /><path d="M-70 0 L-84 180 M70 0 L84 180" stroke="#8A5A34" strokeWidth={9} /><ellipse rx={100} ry={30} fill="#A8724A" stroke={L} strokeWidth={5} /></g>
    <Roi who="toan" x={880} y={1740} s={1.5} lung t={[660, 1230 + g * 8]} p={[780, 1180 - g * 26]} gt={-1} gp={-1} dai={70} />
    <Bua x={780} y={1180 - g * 26} s={0.55} r={-110 + g * 16} />
  </GianTho>; }
  // đóng xong: ông đứng quay lưng nhìn ban thờ một lúc, hộp dụng cụ đã đóng
  if (has("nhin")) return <GianTho long={1}>
    <HopDungCu x={180} y={1820} s={0.9} mo={false} />
    <Roi who="toan" x={640} y={1840} s={1.6} lung t={[580, 1500]} p={[700, 1500]} gt={1} gp={-1} />
  </GianTho>;
  return <Phong />;
};
export const NHA: Record<string, BgTap> = {
  dongTinhNha: {
    label: "Nhà Dịu (dựng): phòng ngủ (giường, tủ đầu giường lọ thuốc, cửa sổ đêm; ngồi mép giường y≈1540) và gian thờ gia tiên (ban gỗ, giá bát hương long; đứng y≈1780)",
    variants: { khoc: "đêm: Dịu ngồi mép giường khóc", mo: "Dịu ngủ, tranh mơ bến nước cây cầu", doc: "Dịu nằm đọc điện thoại 02:58→03:00", dong: "ông Toản đóng lại giá bát hương, hộp dụng cụ mở", nhin: "ông đứng quay lưng nhìn ban thờ" },
    render: (v) => <NhaBg variant={v} />,
  },
};
