import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Nen, Nen1, Oi, Quang, r01, Troi, TuongTranVu, useHas } from "./TranVuChung";
import { L, len, Roi, vach } from "./TranVuNguoi";

/* ĐỀN QUÁN THÁNH (Trấn Vũ quán), Hà Nội, sáng mùng ba tháng Ba: cổng tam quan hai tầng có gác chuông đồng, mái ngói rêu, đầu đao cong;
 * hồ Tây mênh mông trước mặt; sân lát gạch, cây muỗm cổ thụ; hậu cung tối, pho tượng đồng đen lớn ngồi (tóc xõa, không mũ, râu dài, chân trần,
 * tay đặt đốc kiếm, mũi kiếm chống lưng rùa, rắn quấn lưỡi kiếm), trang nghiêm, không hiện hình, không ánh linh dị. Chữ trên hoành phi không vẽ (không chữ Hán). */
const NGOI = "#7A3A2A", NGOI_D = "#5A2A1E", RIEU = "#4A5A3A", TUONG = "#E8D8B0", COT = "#8A2A1E";
/** mái ngói hai lớp có đầu đao cong: gốc = giữa đường diềm, rộng w */
const Mai: React.FC<{ x: number; y: number; w: number; h?: number }> = ({ x, y, w, h = 120 }) => (
  <g strokeLinejoin="round"><path d={`M${x - w / 2 - 50} ${y - 30} Q${x - w / 2 - 80} ${y - 70} ${x - w / 2 - 60} ${y - 100} L${x - w / 2 + 40} ${y - h} H${x + w / 2 - 40} L${x + w / 2 + 60} ${y - 100} Q${x + w / 2 + 80} ${y - 70} ${x + w / 2 + 50} ${y - 30} Q${x} ${y + 6} ${x - w / 2 - 50} ${y - 30}Z`} fill={NGOI} stroke={L} strokeWidth={6} />
    {vach(Math.floor(w / 26)).map((_, i) => <path key={i} d={`M${x - w / 2 + 20 + i * 26} ${y - h + 6} L${x - w / 2 - 10 + i * 27} ${y - 22}`} stroke={NGOI_D} strokeWidth={4} />)}<path d={`M${x - w / 2 + 40} ${y - h} H${x + w / 2 - 40}`} stroke={NGOI_D} strokeWidth={14} /><path d={`M${x - w / 2 - 20} ${y - 50} Q${x} ${y - 30} ${x + w / 2 + 20} ${y - 50}`} stroke={RIEU} strokeWidth={8} opacity={0.6} fill="none" /></g>
);
/** chuông đồng treo: gốc = móc treo; lac = góc lắc */
const Chuong: React.FC<{ x: number; y: number; s?: number; lac?: number }> = ({ x, y, s = 1, lac = 0 }) => <g transform={`translate(${x} ${y}) rotate(${lac}) scale(${s})`} strokeLinejoin="round"><path d="M0 0 V30" stroke={L} strokeWidth={8} /><path d="M-60 170 Q-64 60 -36 36 Q0 20 36 36 Q64 60 60 170Z" fill="#5A6A4A" stroke={L} strokeWidth={6} /><path d="M-60 170 H60" stroke={L} strokeWidth={10} />{vach(3).map((_, i) => <path key={i} d={`M-52 ${80 + i * 30} H52`} stroke="#3A4A30" strokeWidth={4} />)}<path d="M-30 50 Q-40 100 -36 150" stroke="#8A9A6A" strokeWidth={6} opacity={0.6} fill="none" /></g>;
/** cổng tam quan hai tầng, gác chuông trên: gốc = giữa chân cổng */
const TamQuan: React.FC<{ x: number; y: number; s?: number; lac?: number }> = ({ x, y, s = 1, lac = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-380} y={-430} width={760} height={430} fill={TUONG} stroke={L} strokeWidth={8} />{[-1, 1].map((q) => <path key={q} d={`M${q * 380} 0 V-430`} stroke={COT} strokeWidth={0} />)}
    <path d="M-110 0 V-280 Q0 -360 110 -280 V0Z" fill="#2A1A14" stroke={L} strokeWidth={7} />{[-1, 1].map((q) => <path key={q} d={`M${q * 270 - 60} 0 V-210 Q${q * 270} -260 ${q * 270 + 60} -210 V0Z`} fill="#2A1A14" stroke={L} strokeWidth={6} />)}
    {[-380, -170, 170, 380].map((c) => <rect key={c} x={c - 24} y={-430} width={48} height={430} fill="#C8B888" stroke={L} strokeWidth={5} />)}
    <Mai x={0} y={-410} w={860} h={110} />
    {/* gác chuông */}<rect x={-220} y={-760} width={440} height={300} fill={TUONG} stroke={L} strokeWidth={7} /><rect x={-170} y={-720} width={340} height={230} fill="#1E1410" stroke={L} strokeWidth={5} /><Chuong x={0} y={-716} s={0.95} lac={lac} />{[-220, 220].map((c) => <rect key={c} x={c - 20} y={-760} width={40} height={300} fill="#C8B888" stroke={L} strokeWidth={5} />)}
    <Mai x={0} y={-740} w={520} h={110} /><path d="M-40 -872 Q0 -900 40 -872" stroke={NGOI_D} strokeWidth={14} fill="none" />
    <rect x={-120} y={-470} width={240} height={50} fill={COT} stroke={L} strokeWidth={5} /><path d="M-100 -446 H100" stroke="#E8C060" strokeWidth={4} opacity={0.6} />
  </g>
);
const CayMuom: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-70 0 Q-50 -260 -40 -520 Q-140 -620 -220 -660 M-40 -520 Q40 -620 160 -700 M-20 -420 Q60 -480 120 -520 L80 -560 M70 0 Q50 -260 30 -540" stroke={L} strokeWidth={26} fill="none" /><path d="M-70 0 Q-50 -260 -40 -520 L30 -540 Q50 -260 70 0Z" fill="#5A4A3A" stroke={L} strokeWidth={7} />{vach(14).map((_, i) => <circle key={i} cx={-320 + r01(i, 12) * 640 + Math.sin(f / 30 + i) * 4} cy={-560 - r01(i, 13) * 400} r={110 + r01(i, 14) * 60} fill={["#2E5A2E", "#3A6A34", "#24502A"][i % 3]} stroke={L} strokeWidth={5} />)}</g>; };
/** hồ Tây sáng sớm: mặt nước rộng, gợn bạc, thuyền xa */
const Ho: React.FC<{ y: number; h?: number }> = ({ y, h = 300 }) => { const f = useCurrentFrame(); return <g><path d={`M-300 ${y} H1380 V${y + h} H-300Z`} fill="#8AA8B8" />{vach(14).map((_, i) => <path key={i} d={`M${-200 + r01(i, 20) * 1400 + Math.sin(f / 20 + i) * 20} ${y + 20 + r01(i, 21) * (h - 40)} h${40 + r01(i, 22) * 80}`} stroke="#E8F2F6" strokeWidth={4} opacity={0.6} />)}<path d={`M-300 ${y} H1380`} stroke="#6A8898" strokeWidth={4} /></g>; };
/** nhóm bốn người (bà Mến, mẹ, Khuyên, bé Bông) đi vào, quay lưng: gốc = chân bà Mến */
const BonNguoi: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g><Roi who="baMen" x={x} y={y} s={s} lung p={[x + 70 * s, y - 150 * s]} /><Roi who="me" x={x + 140 * s} y={y + 6} s={s * 0.98} lung t={[x + 70 * s, y - 150 * s]} p={[x + 210 * s, y - 120 * s]} /><Roi who="bong" x={x + 260 * s} y={y + 10} s={s * 0.6} lung t={[x + 210 * s, y - 120 * s]} /><Roi who="khuyen" x={x + 380 * s} y={y} s={s * 1.0} lung /></g>
);
/** sân đền: gạch lát, chiếu bóng cây; làm nền cho cảnh quỳ, ngoài cửa hậu cung */
const SanDen: React.FC = () => <g><Troi g="som" y={900} /><g transform="translate(540 1220)"><rect x={-520} y={-520} width={1040} height={520} fill={TUONG} stroke={L} strokeWidth={8} />{[-520, -300, 300, 520].map((c) => <rect key={c} x={c - 30} y={-520} width={60} height={520} fill={COT} stroke={L} strokeWidth={6} />)}<rect x={-220} y={-420} width={440} height={420} fill="#1A120E" stroke={L} strokeWidth={7} /><Mai x={0} y={-500} w={1160} h={160} /></g><path d="M-300 1220 H1380 V2300 H-300Z" fill="#B8A890" />{vach(10).map((_, i) => <path key={i} d={`M${-600 + i * 220} 2300 L${200 + i * 80} 1220`} stroke="#9A8A72" strokeWidth={4} />)}{[1290, 1400, 1560, 1780].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#9A8A72" strokeWidth={4} />)}<CayMuom x={1030} y={1360} s={1.1} /></g>;
/** hậu cung: tối, cột son, khám gỗ, tượng đồng đen lớn, hai bên đèn dầu, mâm hoa quả */
const HauCung: React.FC<{ tx?: number; ty?: number; ts?: number }> = ({ tx = 540, ty = 1330, ts = 0.95 }) => {
  const f = useCurrentFrame();
  return <g><Nen c={["#0E0A0A", "#1E1410", "#2A1C14"]} y={1400} /><path d="M-300 200 H1380 V1400 H-300Z" fill="#2A1A12" />
    {[60, 1020].map((c) => <g key={c}><rect x={c - 40} y={160} width={80} height={1260} fill={COT} stroke={L} strokeWidth={7} /><path d={`M${c - 20} 200 V1400`} stroke="#B8483A" strokeWidth={6} opacity={0.5} /></g>)}
    <path d="M100 260 H980 V380 H100Z" fill="#6A2A1A" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => <path key={i} d={`M${130 + i * 86} 300 q20 -20 40 0 q-20 20 -40 0`} stroke="#C8962E" strokeWidth={4} fill="none" />)}
    <Quang x={tx} y={ty - 500 * ts} r={700} k={0.35} c="#FFC070" /><TuongTranVu x={tx} y={ty} s={ts} mau="den" sang={0.15} />
    {[200, 880].map((c, i) => <g key={c}><Nen1 x={c} y={1380} s={1.2} /><Quang x={c} y={1240} r={160} k={0.5 + 0.06 * Math.sin(f / 4 + i)} c="#FFB050" /></g>)}
    <path d="M-300 1400 H1380 V2300 H-300Z" fill="#3A2A1E" />{[1480, 1620, 1820].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#2A1E16" strokeWidth={4} />)}
    <g transform="translate(540 1420)"><rect x={-300} y={0} width={600} height={40} fill="#6A2A1A" stroke={L} strokeWidth={6} /><path d="M-280 40 V180 M280 40 V180" stroke="#4A1E12" strokeWidth={18} />{vach(5).map((_, i) => <circle key={i} cx={-200 + i * 100} cy={-20} r={26} fill={["#E8A020", "#5AA040", "#E8C030", "#D84A2A", "#F2E6C0"][i]} stroke={L} strokeWidth={4} />)}</g>
    {vach(8).map((_, i) => <path key={i} d={`M${200 + r01(i, 30) * 680} ${1300 - ((f * 1.2 + r01(i, 31) * 600) % 600)} q10 -20 0 -40`} stroke="#E8DCC8" strokeWidth={3} opacity={0.15} fill="none" />)}
  </g>;
};

const Quan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), lac = Math.sin(f / 6) * 6 * Math.exp(-f / 90);
  return (
    <g>
      {/* 28 · cổng tam quan có gác chuông, hồ Tây phía trước (dưới khung); bốn người dắt tay nhau đi vào */}
      {has("cong") && <g><Troi g="som" y={1200} /><path d="M-300 1020 Q540 990 1380 1020 V1240 H-300Z" fill="#7A9A7A" /><TamQuan x={540} y={1300} s={0.88} lac={lac} /><CayMuom x={1060} y={1260} s={0.9} /><CayMuom x={20} y={1260} s={0.8} /><path d="M-300 1240 H1380 V1500 H-300Z" fill="#B8A890" /><Ho y={1500} h={800} /><path d="M-300 1500 H1380" stroke="#6A6A5A" strokeWidth={10} />{vach(12).map((_, i) => <path key={i} d={`M${-260 + i * 120} 1490 v-40`} stroke="#5A5A4A" strokeWidth={10} />)}<path d="M-300 1450 H1380" stroke="#5A5A4A" strokeWidth={8} />
        <BonNguoi x={len(f, 0, 160, 300, 340)} y={len(f, 0, 160, 1460, 1390)} s={0.9} /><Oi k={0.2} /></g>}
      {/* 28b · gác chuông cận: chuông đồng lắc, tiếng vang lan ra mặt hồ (vòng sóng) */}
      {has("chuong") && <g><Troi g="som" y={1400} /><Ho y={1340} h={1000} /><g transform="translate(540 1500) scale(1.9)"><g transform="translate(0 0)"><TamQuan x={0} y={0} s={1} lac={Math.sin(f / 5) * 10 * Math.exp(-f / 120)} /></g></g>{vach(3).map((_, i) => { const t = ((f + i * 30) % 90) / 90; return <ellipse key={i} cx={540} cy={1720} rx={100 + t * 700} ry={20 + t * 120} fill="none" stroke="#F2F8FA" strokeWidth={4} opacity={(1 - t) * 0.6} />; })}<Oi k={0.2} /></g>}
      {/* 28c · ngoài sân, thầy Sâm (áo cánh thường, không khăn) quỳ trên gạch, đầu cúi, nhìn nghiêng thấy mặt; bốn người đi qua vào trong */}
      {has("quy") && <g><SanDen /><BonNguoi x={len(f, 0, 150, 420, 470)} y={1300} s={0.95} /><Roi who="samThuong" x={330} y={1880} s={3.0} quy e="sad" mat="xuong" mieng="sad" cui={10} nhin={5} t={[300, 1700]} p={[380, 1700]} /><Oi k={0.2} /></g>}
      {/* 29 · hậu cung: pho tượng đồng đen lớn; máy từ từ ngước lên */}
      {has("hau") && <g transform={`translate(0 ${len(f, 0, 200, -60, 60)})`}><HauCung tx={540} ty={1360} ts={1.0} /><Oi k={0.45} /></g>}
      {/* 29b · bé Bông ngước nhìn tượng, kéo áo mẹ (hai mẹ con nhìn nghiêng, tượng ở trên) */}
      {has("keo") && <g><HauCung tx={700} ty={1260} ts={0.95} /><Roi who="me" x={330} y={1900} s={2.8} e="neutral" mieng="neutral" nhin={4} dau={-4} t={[260, 1500]} p={[400, 1500]} /><Roi who="bong" x={560} y={1920} s={1.8} e="surprised" mieng="neutral" nhin={-6} dau={-14} t={[430, 1580]} p={[640, 1540]} /><path d="M400 1560 L430 1580" stroke="#5E7894" strokeWidth={22} /><Oi k={0.45} /></g>}
      {/* 29c · bà Mến xoa đầu bé Bông */}
      {has("xoa") && <g><HauCung tx={760} ty={1200} ts={0.9} /><Roi who="bong" x={420} y={1960} s={2.2} e="happy" mieng="happy" nhin={-6} dau={-10} /><Roi who="baMen" x={200} y={1960} s={2.8} e="happy" mieng="neutral" nhin={6} t={[150, 1500]} p={[len(f, 0, 30, 380, 430) + Math.sin(f / 6) * 10, 1300]} /><Oi k={0.45} /></g>}
      {/* 29d · gà gáy: hồ Tây rạng sáng, mái cổng tam quan đen sẫm trên nền trời hửng */}
      {has("ga") && <g><Troi g="toi" y={1300} mx={800} my={900} /><Ho y={1300} h={1000} /><Quang x={800} y={1240} r={600} k={0.5} c="#FFC070" /><g opacity={0.92}><TamQuan x={420} y={1300} s={0.9} /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#1A1420" opacity={0.25} /><Oi k={0.5} /></g>}
    </g>
  );
};

export const QUAN_BG: Record<string, BgTap> = {
  tranVuQuan: {
    label: "Đền Quán Thánh, Hà Nội (sáng): cổng tam quan hai tầng có gác chuông đồng, hồ Tây trước mặt, sân gạch cây muỗm; hậu cung pho tượng Trấn Vũ đồng đen lớn ngồi (tóc xõa, râu dài, chân trần, tay đặt đốc kiếm, kiếm chống lưng rùa, rắn quấn lưỡi kiếm)",
    outdoor: true,
    variants: { cong: "cổng tam quan, bốn người đi vào, hồ dưới", chuong: "cận gác chuông lắc, sóng vang trên hồ", quy: "người đàn ông quỳ ngoài sân nhìn nghiêng", hau: "hậu cung, tượng đồng đen", keo: "bé gái ngước nhìn tượng, kéo áo mẹ", xoa: "bà cụ xoa đầu bé gái trước tượng", ga: "gà gáy, hồ rạng sáng, cổng tam quan" },
    render: (v) => <Quan variant={v} />,
  },
};
