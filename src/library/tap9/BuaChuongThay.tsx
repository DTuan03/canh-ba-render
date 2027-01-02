import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, DayNha, Nen, Nen1, Oi, Quang, ToBua, useHas, XapTien, XeMay } from "./BuaChuongChung";
import { KH, L, Roi, useNoi, vach, VANG_Q } from "./BuaChuongNguoi";

/* ĐIỆN NHÀ THẦY LỪNG (dựng): tầng một nhà ống ba tầng mặt ngõ, cửa xếp sắt mở, gạch men hoa, tường sơn vàng chanh;
 * điện thờ dựng sát tường trong: khám gỗ sơn son nhỏ, rèm hạt vàng buông che kín tượng Quan áo vàng (không vẽ mặt), đèn LED đỏ viền khám,
 * mâm bồng nhựa, lọ hoa; bàn gỗ ép trước ban xếp chồng bùa vàng, hộp tiền, sổ ghi; quạt cây, ghế nhựa đỏ, khách xếp hàng ra tận ngõ. */
const VANG_TUONG = "#E8D45A";

/** gian điện trong nhà nhìn thẳng ban */
const Trong: React.FC = () => { const f = useCurrentFrame(); return <g strokeLinejoin="round">
  <rect x={-300} y={-300} width={1680} height={1700} fill={VANG_TUONG} />{vach(8).map((_, i) => <rect key={i} x={-300} y={-300 + i * 200} width={1680} height={6} fill="#D0BC48" />)}
  <Quang x={540} y={700} r={800} k={0.45} c="#FF7A5A" />
  {/* khám: đèn LED đỏ chạy viền, rèm hạt vàng che kín tượng */}
  <g transform="translate(540 980)"><rect x={-300} y={-720} width={600} height={560} fill="#8A1E16" stroke={L} strokeWidth={7} />{vach(24).map((_, i) => { const t = i / 24, on = Math.floor(f / 4 + i) % 3 === 0; return <circle key={i} cx={-300 + (t < 0.5 ? t * 2 * 600 : 600)} cy={t < 0.5 ? -720 : -720 + (t - 0.5) * 2 * 560} r={8} fill={on ? "#FF3A2A" : "#7A1A12"} />; })}
    <rect x={-250} y={-680} width={500} height={480} fill="#5A1410" /><Quang x={0} y={-460} r={260} k={0.6} c="#FFD060" />
    <path d="M-120 -220 Q-130 -360 -70 -420 H70 Q130 -360 120 -220Z" fill={VANG_Q} stroke={L} strokeWidth={5} opacity={0.85} />
    {vach(13).map((_, i) => <g key={i}>{vach(12).map((_, k) => <circle key={k} cx={-240 + i * 40} cy={-670 + k * 38 + Math.sin(f / 20 + i) * 2} r={7} fill="#E8C048" stroke="#8A6A1A" strokeWidth={1.4} />)}</g>)}
    <rect x={-420} y={-160} width={840} height={160} fill="#6A2A1A" stroke={L} strokeWidth={6} /><path d="M-430 -160 H430" stroke="#E8B84A" strokeWidth={8} />
    {[-300, 300].map((c, i) => <g key={c} transform={`translate(${c} -164)`}><path d="M-44 0 L-32 -20 H32 L44 0Z" fill="#E8B84A" stroke={L} strokeWidth={3} />{vach(5).map((_, k) => <circle key={k} cx={-22 + (k % 3) * 22} cy={-36 - Math.floor(k / 3) * 26} r={16} fill={["#E8A020", "#E04A6A", "#F2D23A", "#5AA040", "#F4F0E0"][(k + i) % 5]} stroke={L} strokeWidth={2.4} />)}</g>)}
    <g transform="translate(0 -164)"><path d="M-44 0 Q-50 -54 0 -56 Q50 -54 44 0Z" fill="#C8962E" stroke={L} strokeWidth={4} />{[-12, 0, 12].map((c, i) => <path key={c} d={`M${c} -56 V-120`} stroke="#B8282A" strokeWidth={4} />)}{[-12, 0, 12].map((c, i) => <path key={i} d={`M${c} -124 q${Math.sin(f / 14 + i) * 14} -50 ${Math.sin(f / 20 + i) * 8} -100`} stroke="#F0F0F0" strokeWidth={4} fill="none" opacity={0.35} />)}</g>
    {[-400, 400].map((c) => <Nen1 key={c} x={c} y={-160} s={0.8} />)}</g>
  {/* ảnh thầy treo tường, quạt cây */}
  <g transform="translate(120 400)"><rect x={-90} y={-110} width={180} height={220} fill="#C8962E" stroke={L} strokeWidth={5} /><rect x={-74} y={-94} width={148} height={188} fill="#5A6A7A" /><circle cx={0} cy={-20} r={40} fill="#D6A680" /><path d="M-60 94 Q0 30 60 94Z" fill="#1E2434" /></g>
  <g transform={`translate(960 1200)`}><path d="M0 0 V-420" stroke="#3A3A3A" strokeWidth={14} /><circle cy={-480} r={90} fill="#E8ECF0" stroke={L} strokeWidth={5} />{vach(3).map((_, i) => <ellipse key={i} cx={0} cy={-480} rx={70} ry={20} fill="#9AC2D8" transform={`rotate(${f * 18 + i * 120} 0 -480)`} />)}</g>
  <path d="M-300 1100 H1380 V2300 H-300Z" fill="#D8D0C0" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1130 + i * i * 10} H1380`} stroke="#B8B0A0" strokeWidth={4} />)}{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 150} 1100 L${-1000 + i * 290} 2300`} stroke="#B8B0A0" strokeWidth={3} />)}
</g>; };
/** bàn bán bùa: chồng bùa, hộp tiền, sổ. gốc = giữa mép trước mặt bàn */
const BanBua: React.FC<{ x: number; y: number; s?: number; chong?: number }> = ({ x, y, s = 1, chong = 3 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <rect x={-360} y={-40} width={720} height={40} fill="#8A5A34" stroke={L} strokeWidth={6} /><rect x={-340} y={0} width={680} height={260} fill="#6A4226" stroke={L} strokeWidth={6} />
  {vach(chong).map((_, k) => <g key={k} transform={`translate(${-200 + k * 120} -40)`}>{vach(9).map((_, i) => <ToBua key={i} x={0} y={-6 - i * 6} s={0.66} r={90} />)}</g>)}
  <g transform="translate(230 -40)"><rect x={-70} y={-80} width={140} height={80} fill="#C8242A" stroke={L} strokeWidth={4} /><rect x={-40} y={-84} width={80} height={10} fill="#3A1A10" /><XapTien x={0} y={-100} s={0.5} n={3} /></g>
</g>;

const ThayBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Thay", variant);
  return (
    <g>
      {/* 6 · ngõ trước nhà thầy Lừng: cửa xếp mở, đèn đỏ bên trong, người xếp hàng ra tận ngõ, xe máy dựng kín */}
      {has("ngoai") && <g><Nen c={["#9AA8B2", "#C4CCCE", "#E2E2DA"]} y={1100} /><DayNha x0={-300} y={1000} n={2} s={0.7} seed={6} />
        <g transform="translate(700 1240)"><rect x={-380} y={-1100} width={760} height={1100} fill="#F0E4C0" stroke={L} strokeWidth={7} />{[-900, -620].map((y) => <g key={y}><rect x={-300} y={y} width={600} height={180} fill="#5A7A90" stroke={L} strokeWidth={5} /><path d={`M-360 ${y + 200} H360`} stroke={L} strokeWidth={8} /></g>)}
          <rect x={-320} y={-400} width={640} height={400} fill="#8A2A1A" stroke={L} strokeWidth={6} /><Quang x={0} y={-200} r={420} k={0.8} c="#FF5A3A" /><rect x={-120} y={-360} width={240} height={200} fill="#E8B84A" opacity={0.7} />
          <rect x={-340} y={-420} width={40} height={420} fill="#7A7A7A" stroke={L} strokeWidth={4} /><rect x={300} y={-420} width={40} height={420} fill="#7A7A7A" stroke={L} strokeWidth={4} />
          <rect x={-260} y={-520} width={520} height={80} fill="#C8242A" stroke={L} strokeWidth={5} /><Chu x={0} y={-466} s={34} c="#FFE07A" a="middle" b={900} w={460}>ĐIỆN THỜ QUAN LỚN</Chu></g>
        <path d="M-300 1240 H1380 V2300 H-300Z" fill="#A8A49A" />
        {vach(9).map((_, i) => { const t = i / 8, x = 560 - t * 520 + (i % 2) * 70, y = 1290 + t * 700, s = 0.95 + t * 1.3; return <Roi key={i} who={KH[(i + 4) % 10]} x={x} y={y} s={s} lung={i % 3 !== 1} flip={i % 2 === 0} e="neutral" mieng="neutral" nhin={5} />; })}
        <XeMay x={960} y={1500} s={0.9} c="#7A2A2A" /><XeMay x={1040} y={1700} s={1.1} flip c="#2A4A7A" />
        <Oi k={0.3} /></g>}
      {/* 6b · trong điện: ban thờ có tượng Quan áo vàng sau rèm hạt; người quỳ lễ kín nền gạch men */}
      {has("trong") && <g><Trong />{vach(7).map((_, i) => <Roi key={i} who={KH[i % 10]} x={120 + (i % 4) * 280 + Math.floor(i / 4) * 140} y={1520 + Math.floor(i / 4) * 300} s={1.5 + Math.floor(i / 4) * 0.5} quy lung />)}<Oi k={0.35} /></g>}
      {/* 6c · thầy Lừng ngồi bàn, đưa tờ bùa cho một người đàn bà, chồng bùa, hộp tiền */}
      {has("ban") && <g><g transform="translate(-200 -260) scale(1.25)"><Trong /></g>
        <Roi who="lung" x={420} y={1720} s={2.2} e="happy" mieng="happy" nhin={6} p={[680, 1340]} gp={1} t={[300, 1560]} />
        <ToBua x={690} y={1320} s={0.9} />
        <Roi who="d2" x={860} y={1800} s={2.3} flip e="neutral" mieng="neutral" nhin={-6} t={[700, 1360]} gt={1} />
        <BanBua x={420} y={1720} s={0.95} />
        <Oi k={0.35} /></g>}
      {/* 6d · cận thầy Lừng ôn tồn, tay vỗ lên chồng bùa */}
      {has("thay") && (() => { const v = Math.max(0, Math.sin(f / 7)) * 30; return <g><g transform="translate(-600 -900) scale(2.0)"><Trong /></g>
        <Roi who="lung" x={540} y={2440} s={4.0} e="happy" mieng="neutral" o={noi} nhin={2} p={[780, 1780 - v]} gp={1} t={[300, 2000]} />
        <BanBua x={600} y={1900} s={1.3} chong={2} />
        <Roi who="lung" x={540} y={2440} s={4.0} chiTay p={[780, 1780 - v]} gp={1} t={[300, 2000]} />
        <Oi k={0.4} /></g>; })()}
      {/* 28b · thầy Lừng trả lại tiền bùa, không đủ; bà con cầm tờ bùa đòi, mặt giận */}
      {has("tra") && <g><g transform="translate(-200 -260) scale(1.25)"><Trong /></g>
        <Roi who="lung" x={420} y={1700} s={2.2} e="sad" mat="xuong" mieng="neutral" p={[640, 1360]} gp={1} t={[330, 1560]} />
        <XapTien x={640} y={1350} s={0.7} n={2} />
        <BanBua x={420} y={1700} s={0.95} chong={1} />
        {vach(4).map((_, i) => <g key={i}><Roi who={KH[(i + 5) % 10]} x={700 + i * 120} y={1880 + (i % 2) * 70} s={2.0 + (i % 2) * 0.2} flip e="angry" mieng="neutral" nhin={-6} t={[620 + i * 110, 1420 + (i % 2) * 40]} gt={1} /><ToBua x={620 + i * 110} y={1400 + (i % 2) * 40} s={0.7} r={-10} /></g>)}
        <Oi k={0.35} /></g>}
    </g>
  );
};

export const THAY_BG: Record<string, BgTap> = {
  buaChuongThay: {
    label: "Điện nhà thầy đồng ở xóm (dựng): tầng một nhà ống, tường vàng chanh, khám đỏ viền đèn LED, rèm hạt vàng che tượng (không vẽ mặt), bàn bán bùa chồng bùa vàng, hộp tiền, quạt cây; ngoài ngõ khách xếp hàng; người vẽ sẵn",
    variants: { ngoai: "ngõ trước điện, khách xếp hàng, xe máy", trong: "trong điện, người quỳ lễ", ban: "thầy đưa bùa cho khách", thay: "cận thầy vỗ chồng bùa, nói", tra: "thầy trả lại tiền, khách giận cầm bùa", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <ThayBg variant={v} />,
  },
};
