import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BatPho, BoMoi, Chieu, Chu, DaiToi, DienThoai, Dua, LichTo, Nen1, NoiNhom, Oi, Phieu, PhongBi, Quang, r01, Troi, useHas, XeMay } from "./KhaiTruongChung";
import { KH, KhanPhu, L, len, Roi, useNoi, vach } from "./KhaiTruongNguoi";

/* NHÀ THẦY PHƯỚC (dựng): nhà ống ba tầng, tầng một làm điện, cửa kính khung nhôm viền đèn led đỏ, biển "ĐIỆN THỜ · XEM NGÀY · CHỌN GIỜ".
 * TRONG ĐIỆN: vách ốp gỗ gụ nâu đen, ban ba cấp viền dải đèn led đỏ chạy, khám rèm vàng kéo kín (không vẽ tượng), mâm bồng, nến điện,
 * SẬP GỤ một bên (thầy ngồi xem ngày: lịch vạn niên, sổ ghi lễ, khay chè, phong bì); đêm canh hầu trải chiếu hoa giữa điện, cung văn bên chiếu, hầu dâng hai bên.
 * Bảng màu: gụ nâu đen, đỏ led, vàng nến; áo tím giá Chầu là điểm nhấn. */
const GU = "#3A2018", GU_D = "#24120C", GU_S = "#5A3424", VANG = "#E8C24A";

/** dải đèn led đỏ chạy hạt: từ (x1,y) tới (x2,y) */
const Led: React.FC<{ x1: number; x2: number; y: number; k?: number }> = ({ x1, x2, y, k = 1 }) => { const f = useCurrentFrame(), n = Math.floor((x2 - x1) / 22); return <g><path d={`M${x1} ${y} H${x2}`} stroke="#5A0A0A" strokeWidth={10} />{vach(n).map((_, i) => <circle key={i} cx={x1 + 11 + i * 22} cy={y} r={5} fill={(i + Math.floor(f / 3)) % 4 === 0 ? "#FFD0C0" : "#FF2A2A"} opacity={0.6 + 0.4 * k} />)}<path d={`M${x1} ${y} H${x2}`} stroke="#FF2A2A" strokeWidth={26} opacity={0.12 * k} /></g>; };
/** đàn nguyệt: gốc = tâm bầu */
const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><circle r={60} fill="#B8742E" stroke={L} strokeWidth={5} /><circle r={14} fill="#3A2210" /><rect x={-10} y={-260} width={20} height={210} fill="#6A3A1A" stroke={L} strokeWidth={4} /><path d="M-4 -250 V40 M4 -250 V40" stroke="#E8E2D2" strokeWidth={1.6} /></g>;

/** ban điện ba cấp viền led: gốc = giữa mép trước cấp dưới, rộng ~1000·s */
const BanDien: React.FC<{ x: number; y: number; s?: number; led?: number }> = ({ x, y, s = 1, led = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[[-440, -1000, 880, 300], [-350, -1280, 700, 270], [-260, -1520, 520, 230]].map(([a, b, w, h], i) => <g key={i}><rect x={a} y={b} width={w} height={h} fill={GU_D} stroke={L} strokeWidth={6} /><rect x={a + 22} y={b + 22} width={w - 44} height={h - 44} fill="#C8A23A" stroke={GU} strokeWidth={6} />{vach(Math.floor((w - 44) / 36)).map((_, k) => <path key={k} d={`M${a + 40 + k * 36} ${b + 26} Q${a + 46 + k * 36} ${b + h / 2} ${a + 40 + k * 36} ${b + h - 26}`} stroke="#A8822A" strokeWidth={5} fill="none" />)}<path d={`M${a + 22} ${b + 44} Q${a + w / 2} ${b + 96} ${a + w - 22} ${b + 44}`} stroke="#8A1E18" strokeWidth={10} fill="none" /><Led x1={a - 10} x2={a + w + 10} y={b + h} k={led} /></g>)}
    {[-540, 540].map((c) => <g key={c} transform={`translate(${c} -980)`}><path d="M0 0 V620" stroke={GU} strokeWidth={10} /><path d="M-90 30 Q0 -50 90 30 L80 60 Q0 20 -80 60Z" fill="#7A3A8A" stroke={L} strokeWidth={4} />{vach(7).map((_, k) => <path key={k} d={`M${-78 + k * 26} 56 v40`} stroke={VANG} strokeWidth={5} />)}</g>)}
    <rect x={-480} y={-120} width={960} height={120} fill={GU} stroke={L} strokeWidth={6} /><Led x1={-480} x2={480} y={-118} k={led} />
    {[-340, -180, 180, 340].map((c, i) => <g key={c} transform={`translate(${c} -126)`}><path d="M-40 0 L-30 -20 H30 L40 0Z" fill={VANG} stroke={L} strokeWidth={3} />{vach(5).map((_, k) => <circle key={k} cx={-22 + (k % 3) * 22} cy={-36 - Math.floor(k / 3) * 26} r={16} fill={["#E8A020", "#E04A6A", "#F2D23A", "#5AA040", "#F4F0E0"][(k + i) % 5]} stroke={L} strokeWidth={2.4} />)}</g>)}
    <g transform="translate(0 -126)"><path d="M-54 0 Q-60 -64 0 -66 Q60 -64 54 0Z" fill="#B8862E" stroke={L} strokeWidth={4} />{[-14, 0, 14].map((c, i) => <g key={c}><path d={`M${c} -66 V-136`} stroke="#B8282A" strokeWidth={4} /><path d={`M${c} -140 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 20 + i) * 8} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>
    {[-430, -260, 260, 430].map((c) => <Nen1 key={c} x={c} y={-120} s={0.8} />)}
  </g>;
};
/** GIAN ĐIỆN nhìn thẳng ban: chieu = có chiếu hầu, toi: điện tắt đèn vắng */
const Trong: React.FC<{ chieu?: boolean; toi?: boolean; sap?: boolean }> = ({ chieu = true, toi, sap }) => (
  <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1700} fill={toi ? "#140A08" : GU_D} />
    {vach(9).map((_, i) => <rect key={i} x={-280 + i * 190} y={-280} width={170} height={1440} fill="none" stroke={toi ? "#1E120E" : GU} strokeWidth={8} />)}
    {!toi && <Quang x={540} y={700} r={900} k={0.5} c="#FF7A3A" />}
    <BanDien x={540} y={1180} s={0.86} led={toi ? 0 : 1} />
    <path d="M-300 1170 H1380 V2300 H-300Z" fill={toi ? "#2A1E1A" : "#8A5A44"} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1200 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
    {chieu && <Chieu q={[[200, 1200], [880, 1200], [1120, 1720], [-40, 1720]]} n={16} v="#7A3A8A" c="#D84A3A" />}
    {sap && <g><path d="M-300 1500 H560 L620 1600 H-300Z" fill={GU} stroke={L} strokeWidth={6} /><rect x={-300} y={1600} width={920} height={60} fill={GU_D} stroke={L} strokeWidth={5} /></g>}
    {toi && <rect x={-300} y={-300} width={1680} height={2600} fill="#06040C" opacity={0.35} />}
  </g>
);
/** PHÒNG XEM NGÀY: nhìn ngang sập gụ, ban led sau lưng thầy; thầy ngồi trái, khách ngồi phải. vat: đồ trên mặt sập */
const Phong: React.FC<{ chieu?: boolean; vang?: boolean }> = ({ chieu, vang }) => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={2600} fill={vang ? "#1A100C" : GU_D} />
    {vach(9).map((_, i) => <rect key={i} x={-280 + i * 190} y={-280} width={170} height={1300} fill="none" stroke={GU} strokeWidth={8} />)}
    <g transform="translate(-60 0)"><BanDien x={300} y={1000} s={0.62} led={vang ? 0 : 1} /></g>
    {!vang && <Quang x={240} y={600} r={700} k={0.45} c="#FF4A2A" />}
    {chieu && <path d="M1380 -300 L700 1600 H1380Z" fill="#FFC070" opacity={0.18} />}
    {/* tủ kính bày đồ lễ, lịch tờ, ảnh thầy hầu treo tường (khung, không rõ mặt) */}
    <g transform="translate(900 360)"><rect x={-130} y={0} width={260} height={180} fill={GU_S} stroke={L} strokeWidth={5} /><rect x={-110} y={20} width={220} height={140} fill="#7A3A8A" opacity={0.8} /><circle cx={0} cy={70} r={30} fill="#E8C4A0" opacity={0.6} /></g>
    <LichTo x={1000} y={640} s={0.6} so={chieu ? "1" : "5"} am={chieu ? "THÁNG TÁM" : "THÁNG BẢY"} />
    <g transform="translate(760 760)"><rect x={-70} y={0} width={140} height={360} fill="#5A6A7A" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <rect key={i} x={-56} y={16 + i * 86} width={112} height={70} fill="#2A3A4A" />)}{vach(8).map((_, i) => <rect key={i} x={-46 + (i % 4) * 26} y={30 + Math.floor(i / 4) * 86} width={18} height={50} fill={["#E8C24A", "#C8302A", "#F4F0E0", "#7A3A8A"][i % 4]} />)}</g>
    <path d="M-300 1260 H1380 V2300 H-300Z" fill="#7A4A34" />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1290 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
    {/* sập gụ: mặt sập ngang tầm ngực người ngồi, chân quỳ */}
    <path d="M-300 1420 H1380 L1380 1520 H-300Z" fill={GU_S} stroke={L} strokeWidth={6} /><rect x={-300} y={1520} width={1680} height={70} fill={GU} stroke={L} strokeWidth={5} />{vach(8).map((_, i) => <path key={i} d={`M${-260 + i * 220} 1590 q20 60 0 160`} stroke={GU_D} strokeWidth={26} fill="none" />)}
    {vang && <rect x={-300} y={-300} width={1680} height={2600} fill="#06040C" opacity={0.35} />}
    {!vang && <rect x={-300} y={-300} width={1680} height={2600} fill="#2A0A06" opacity={0.08 + 0.03 * Math.sin(f / 30)} />}
  </g>;
};
/** đồ trên mặt sập: lịch vạn niên, sổ ghi lễ, khay chè, ấm chén */
const DoSap: React.FC<{ so?: boolean; che?: boolean; phongBi?: number }> = ({ so = true, che = true, phongBi = 0 }) => <g strokeLinejoin="round">
  <g transform="translate(330 1440) rotate(-4)"><rect x={-80} y={-40} width={160} height={50} fill="#C8302A" stroke={L} strokeWidth={4} /><rect x={-74} y={-34} width={148} height={10} fill="#F2E8C8" /></g>
  {so && <g transform="translate(560 1450) rotate(3)"><rect x={-90} y={-20} width={180} height={34} fill="#F2EEE2" stroke={L} strokeWidth={3} /><path d="M0 -20 V14" stroke="#A8A090" strokeWidth={3} />{vach(3).map((_, i) => <path key={i} d={`M-80 ${-10 + i * 9} H-10 M10 ${-10 + i * 9} H80`} stroke="#3A5AA8" strokeWidth={2} />)}</g>}
  {che && <g transform="translate(780 1440)"><ellipse rx={110} ry={22} fill="#8A3A2A" stroke={L} strokeWidth={4} /><path d="M-20 -10 Q-30 -60 0 -64 Q30 -60 20 -10Z M20 -40 q30 0 34 -20" fill="#F2EEE4" stroke={L} strokeWidth={3} />{[-70, 60, 90].map((c) => <path key={c} d={`M${c - 14} -6 L${c - 10} -26 H${c + 10} L${c + 14} -6Z`} fill="#F2EEE4" stroke={L} strokeWidth={2.4} />)}</g>}
  {vach(phongBi).map((_, i) => <PhongBi key={i} x={430 + i * 40} y={1436 - i * 4} s={0.7} r={-6 + i * 5} />)}
</g>;
/** NHÀ THẦY PHƯỚC nhìn từ đường: nhà ống ba tầng, tầng một cửa kính viền led đỏ, biển */
const Ngoai: React.FC<{ chieu?: boolean }> = ({ chieu }) => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <Troi g={chieu ? "chieu" : "ngay"} y={900} mx={chieu ? 980 : 200} my={chieu ? 500 : 260} />
    <rect x={-300} y={180} width={360} height={1100} fill="#D8D0C0" stroke={L} strokeWidth={5} /><rect x={1000} y={260} width={400} height={1020} fill="#E0C8B8" stroke={L} strokeWidth={5} />
    <rect x={60} y={-60} width={940} height={1340} fill="#E8E2D2" stroke={L} strokeWidth={6} />
    {[100, 380].map((y) => <g key={y}><rect x={140} y={y} width={780} height={180} fill="#8AA8B8" stroke={L} strokeWidth={5} /><path d={`M530 ${y} V${y + 180}`} stroke={L} strokeWidth={4} /><rect x={110} y={y + 190} width={840} height={16} fill="#C8C0B0" stroke={L} strokeWidth={3} />{vach(30).map((_, i) => <path key={i} d={`M${120 + i * 28} ${y + 206} V${y + 250}`} stroke="#B8962E" strokeWidth={5} />)}<path d={`M110 ${y + 250} H950`} stroke="#B8962E" strokeWidth={6} /></g>)}
    {/* biển điện */}
    <rect x={120} y={660} width={820} height={130} fill="#6A1A1A" stroke={L} strokeWidth={6} /><Chu x={530} y={722} s={50} c="#F8D860" a="middle" b={900} w={720}>ĐIỆN THỜ</Chu><Chu x={530} y={772} s={34} c="#FCE6A0" a="middle" b={700} w={620}>XEM NGÀY · CHỌN GIỜ · LỄ KHAI TRƯƠNG</Chu>
    {/* cửa kính khung nhôm viền led đỏ, trong thấy ánh đỏ */}
    <rect x={180} y={820} width={700} height={460} fill="#3A1410" stroke={L} strokeWidth={6} /><Quang x={530} y={1050} r={400} k={0.6} c="#FF3A2A" />{[180 + 233, 180 + 466].map((c) => <path key={c} d={`M${c} 820 V1280`} stroke="#C8C8C8" strokeWidth={10} />)}
    <g>{vach(30).map((_, i) => <circle key={i} cx={180 + (i / 29) * 700} cy={812} r={6} fill={(i + Math.floor(f / 3)) % 4 === 0 ? "#FFD0C0" : "#FF2A2A"} />)}</g>
    <rect x={-300} y={1280} width={1680} height={90} fill="#B8B0A4" stroke={L} strokeWidth={4} /><rect x={-300} y={1370} width={1680} height={1000} fill="#5E6268" />
    <XeMay x={940} y={1400} s={0.8} c="#1E1E22" flip /><g transform="translate(60 1290)"><path d="M-40 0 Q-50 -80 0 -90 Q50 -80 40 0Z" fill="#B8643A" stroke={L} strokeWidth={4} /><circle cy={-120} r={54} fill="#4A8A3A" stroke={L} strokeWidth={3} /></g>
  </g>;
};
/** hàng con nhang ngồi quay lưng ở tiền cảnh: y, s, n người, x0, buoc */
const ConNhang: React.FC<{ y: number; s: number; n: number; x0: number; buoc: number; bo?: number[]; ngoai?: number[] }> = ({ y, s, n, x0, buoc, bo = [], ngoai = [] }) => <g>{vach(n).map((_, i) => bo.includes(i) ? null : <Roi key={i} who={KH[i % 6]} x={x0 + i * buoc} y={y + (i % 2) * 10} s={s} quy lung={!ngoai.includes(i)} e="neutral" mieng="neutral" nhin={i < n / 2 ? 4 : -4} flip={ngoai.includes(i) && i >= n / 2} />)}</g>;

const DienBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant);
  /** khung cảnh canh hầu: thầy quỳ giữa chiếu (who), hầu dâng hai bên, cung văn bên phải, bà Sắn + nồi cuối chiếu trái */
  const Hau = ({ who = "phuocTim", sThay = 1.5, yThay = 1420, me = true, nhotCui = false, khan = false, bat, tay }: { who?: string; sThay?: number; yThay?: number; me?: boolean; nhotCui?: boolean; khan?: boolean; bat?: React.ReactNode; tay?: boolean }) => <g>
    <Trong />
    <Roi who="nhotHau" x={300} y={1370} s={1.15} quy e={nhotCui ? "sad" : "neutral"} mat={nhotCui ? "xuong" : "mo"} mieng="neutral" nhin={5} />
    <Roi who="k5" x={790} y={1370} s={1.1} quy e="neutral" mieng="neutral" nhin={-5} them={{ shirt: "#8A3A6A", robe: "#8A3A6A", pants: "#F1ECE0" }} />
    <Roi who="cv" x={990} y={1420} s={1.2} quy e="neutral" mieng="neutral" nhin={-5} /><DanNguyet x={960} y={1330} s={0.55} r={-30} />
    <Roi who={who} x={540} y={yThay} s={sThay} quy e="neutral" mat="xuong" mieng="neutral" {...(tay ? { t: [500, yThay - 150] as [number, number], p: [580, yThay - 150] as [number, number], gt: 1, gp: -1 } : {})} />
    {khan && <KhanPhu x={540} y={yThay} s={sThay} quy />}
    {bat}
    {tay && <Roi who={who} x={540} y={yThay} s={sThay} chiTay t={[500, yThay - 150]} p={[580, yThay - 150]} gt={1} gp={-1} />}
    {me && <g><NoiNhom x={190} y={1840} s={0.75} khoi={0.6} /><Roi who="sanAo" x={360} y={1900} s={1.8} quy lung /></g>}
    <ConNhang y={2120} s={2.0} n={5} x0={-60} buoc={300} bo={me ? [1] : []} />
  </g>;
  return (
    <g>
      {/* 1 + bìa · cận giá Chầu Bảy (thầy Phước áo tím, khăn tím) ngồi giữa chiếu, hai tay bưng bát phở bốc khói; bà Sắn tạp dề quỳ cuối chiếu cạnh nồi nhôm */}
      {(has("mo") || has("bia")) && (() => { const b = has("bia"); return <g><g transform="translate(-300 -560) scale(1.55)"><Trong /></g>
        <Roi who="phuocTim" x={560} y={b ? 1240 : 1560} s={b ? 2.6 : 2.9} quy e="neutral" mat="xuong" mieng="neutral" o={has("mo") ? noi : 0} t={[450, b ? 970 : 1300]} p={[670, b ? 970 : 1300]} gt={1} gp={-1} />
        <BatPho x={560} y={b ? 950 : 1280} s={0.9} khoi={1} /><Dua x={640} y={b ? 910 : 1240} g={-55} dai={200} w={6} />
        <Roi who="phuocTim" x={560} y={b ? 1240 : 1560} s={b ? 2.6 : 2.9} chiTay t={[450, b ? 970 : 1300]} p={[670, b ? 970 : 1300]} gt={1} gp={-1} />
        {!b && <g><NoiNhom x={150} y={1900} s={0.9} khoi={0.8} /><Roi who="san" x={300} y={2000} s={2.2} quy e="sad" mieng="neutral" nhin={4} flip={false} /></g>}
        {b && <DaiToi y={1080} h={900} k={0.5} />}<Oi k={0.45} /></g>; })()}
      {/* 2c · đêm trước ngày đẹp: điện nhìn từ xa, giá áo tím ngồi giữa chiếu bưng bát, con nhang quay lưng */}
      {has("xa") && <g><Hau tay bat={<BatPho x={540} y={1262} s={0.36} khoi={1} />} /><Oi k={0.45} /></g>}
      {/* 6 · ban ngày: nhà thầy Phước nhìn từ đường, bà Sắn ôm túi lễ bước vào */}
      {has("ngoai") && <g><Ngoai /><Roi who="sanAo" x={620} y={1560} s={1.6} lung t={[540, 1370]} p={[700, 1370]} /><g transform="translate(620 1380)"><path d="M-70 0 H70 L60 110 H-60Z" fill="#E8283A" stroke={L} strokeWidth={4} /><path d="M-40 0 Q0 -50 40 0" stroke="#E8283A" strokeWidth={8} fill="none" /></g><Roi who="sanAo" x={620} y={1560} s={1.6} lung chiTay t={[540, 1370]} p={[700, 1370]} /><Oi k={0.25} /></g>}
      {/* 6b · trong điện: thầy ngồi sập bấm đốt tay, lật lịch vạn niên; bà Sắn ngồi đối diện ôm túi lễ */}
      {has("bam") && <g><Phong /><Roi who="phuoc" x={300} y={1600} s={1.7} quy e="neutral" mat="xuong" mieng="neutral" t={[220, 1300 + Math.sin(f / 5) * 6]} p={[420, 1400]} /><Roi who="sanAo" x={820} y={1620} s={1.6} quy flip e="sad" mieng="neutral" nhin={-4} t={[700, 1420]} p={[900, 1420]} /><DoSap che={false} /><Oi k={0.35} /></g>}
      {/* 6c · cận thầy Phước thở dài, lắc đầu, nói nhẹ */}
      {has("thay") && <g><g transform="translate(-200 -500) scale(1.5)"><Phong /></g><Roi who="phuoc" x={500} y={2320} s={4.6} quy e="neutral" mieng="neutral" o={noi} dau={Math.sin(f / 10) * 4} nhin={3} t={[300, 1880]} p={[720, 1880]} /><Oi k={0.4} /></g>}
      {/* 7 · thầy cầm bút gạch ngày trên lịch vạn niên, bà Sắn rướn nhìn */}
      {has("gach") && <g><Phong /><Roi who="phuoc" x={300} y={1600} s={1.7} quy e="determined" mat="xuong" mieng="neutral" t={[260, 1420]} p={[380 + Math.sin(f / 4) * 20, 1420]} /><Roi who="sanAo" x={800} y={1620} s={1.6} quy flip e="sad" mieng="neutral" nhin={-5} dau={-6} /><DoSap che={false} /><Oi k={0.35} /></g>}
      {/* 8 · chị Nhót bưng khay chè ra, ngồi sát bà Sắn, cười cởi mở */}
      {has("che") && <g><Phong /><Roi who="phuoc" x={200} y={1600} s={1.6} quy e="happy" mieng="happy" nhin={4} /><Roi who="sanAo" x={880} y={1620} s={1.55} quy flip e="neutral" mieng="neutral" nhin={-5} /><Roi who="nhot" x={620} y={1620} s={1.6} quy e="happy" mieng="happy" nhin={5} t={[560, 1420]} p={[720, 1420]} /><DoSap so={false} /><Oi k={0.35} /></g>}
      {/* 8b · cận chị Nhót cười, hỏi cách ninh nước dùng */}
      {has("nhot") && <g><g transform="translate(-800 -600) scale(1.6)"><Phong /></g><Roi who="nhot" x={480} y={2300} s={4.4} quy e="happy" mieng="happy" o={noi} nhin={5} /><Oi k={0.35} /></g>}
      {/* 8c · bà Sắn hai tay khum như cầm củ gừng, kể; chị Nhót nghiêng người nghe, bấm điện thoại */}
      {has("ke") && <g><g transform="translate(-300 -300) scale(1.3)"><Phong /></g><Roi who="sanAo" x={760} y={2100} s={2.6} quy flip e="happy" mieng="happy" nhin={-5} t={[620, 1640]} p={[760, 1660]} /><Roi who="nhot" x={300} y={2120} s={2.6} quy e="neutral" mieng="neutral" nhin={6} dau={6} t={[330, 1860]} p={[450, 1840]} gt={1} gp={-1} /><DienThoai x={420} y={1820} s={0.4} r={-70} man="toi" /><Roi who="nhot" x={300} y={2120} s={2.6} chiTay t={[330, 1860]} p={[450, 1840]} gt={1} gp={-1} /><Oi k={0.35} /></g>}
      {/* 9 · bà Sắn đếm tiền vào phong bì đặt lên sập, thầy gõ ngón tay xuống mặt sập theo từng khoản */}
      {has("bi") && <g><Phong /><Roi who="phuoc" x={300} y={1600} s={1.7} quy e="neutral" mieng="neutral" o={noi} nhin={4} t={[220, 1400]} p={[430, 1430 - Math.abs(Math.sin(f / 6)) * 30]} /><Roi who="sanAo" x={820} y={1620} s={1.6} quy flip e="sad" mat="xuong" mieng="neutral" t={[640, 1420]} p={[740, 1420]} /><DoSap che={false} phongBi={1 + Math.min(2, Math.floor(f / 60))} /><Oi k={0.35} /></g>}
      {/* 11 · chiều, điện thầy Phước: bà Sắn đặt thêm một phong bì lên sập, thầy xua tay cười */}
      {has("chieu") && <g><Phong chieu /><Roi who="phuoc" x={300} y={1600} s={1.7} quy e="happy" mieng="happy" nhin={4} t={[220, 1400]} p={[440, 1240 + Math.sin(f / 5) * 20]} /><Roi who="sanAo" x={820} y={1620} s={1.6} quy flip e="sad" mieng="neutral" t={[640, 1430]} p={[760, 1420]} /><DoSap phongBi={len(f, 30, 40, 2, 3)} /><Oi k={0.35} /></g>}
      {/* 11b · cận thầy xua tay cười, nói "ba tháng là sập" */}
      {has("xua") && <g><g transform="translate(-200 -500) scale(1.5)"><Phong chieu /></g><Roi who="phuoc" x={440} y={2320} s={4.6} quy e="happy" mieng="happy" o={noi} nhin={4} t={[260, 1880]} p={[930, 1780 + Math.sin(f / 5) * 40]} /><Oi k={0.35} /></g>}
      {/* 28b · bây giờ: điện thầy Phước vắng, led tắt, sập trống, bụi */}
      {has("vang") && <g><Phong vang /><DoSap so={false} che={false} /><Oi k={0.5} /></g>}
      {/* 20 · đêm mùng bảy: điện, cung văn lên dây đàn, con nhang ngồi chiếu; bà Sắn ôm nồi nhôm, Gừng xách túi bánh phở bước vào */}
      {has("den") && <g><Trong /><Roi who="phuocLot" x={540} y={1420} s={1.5} e="happy" mieng="happy" nhin={-4} /><Roi who="cv" x={990} y={1420} s={1.2} quy e="neutral" mieng="neutral" nhin={-5} /><DanNguyet x={960} y={1330} s={0.55} r={-30} /><Roi who="nhotHau" x={300} y={1370} s={1.15} quy e="neutral" mieng="neutral" nhin={5} />
        <ConNhang y={1720} s={1.5} n={5} x0={120} buoc={200} /><Roi who="sanAo" x={330} y={2160} s={2.5} lung t={[150, 1800]} p={[230, 1820]} /><NoiNhom x={170} y={1960} s={0.5} khoi={0.8} /><Roi who="sanAo" x={330} y={2160} s={2.5} lung chiTay t={[150, 1800]} p={[230, 1820]} /><Roi who="gung" x={720} y={2200} s={2.5} lung p={[860, 1900]} /><g transform="translate(860 1900)"><rect x={-50} y={0} width={100} height={130} fill="#F2EEE4" stroke={L} strokeWidth={4} /></g><Oi k={0.4} /></g>}
      {/* 20b · cận thầy Phước (áo lót trắng, chưa vào giá) nhìn cái nồi bật cười, tay xòe chỉ */}
      {has("cuoi") && <g><g transform="translate(-300 -560) scale(1.55)"><Trong /></g><Roi who="phuocLot" x={480} y={2400} s={4.4} e="happy" mieng="happy" o={noi} nhin={4} p={[900, 1700]} t={[260, 1940]} /><Oi k={0.4} /></g>}
      {/* 21 · thầy trùm khăn đỏ ngồi trước ban, hầu dâng hai bên, cung văn */}
      {has("khan") && <g><Hau who="phuocLot" khan /><Oi k={0.4} /></g>}
      {/* 21b · khai khăn: áo tím, khăn tím, bó mồi chưa đốt; chị Nhót hầu dâng; cung văn ngẩng lên */}
      {has("ao") && <g><g transform="translate(-260 -480) scale(1.45)"><Trong /></g><Roi who="nhotHau" x={190} y={1760} s={1.7} quy e="neutral" mieng="neutral" nhin={5} /><Roi who="phuocTim" x={560} y={1800} s={2.2} quy e="neutral" mat="xuong" mieng="neutral" t={[470, 1620]} p={[650, 1600]} gt={1} gp={-1} /><g transform="translate(650 1600)"><path d="M-10 60 L-6 -80 M0 60 V-84 M10 60 L6 -80" stroke="#6A4A2A" strokeWidth={8} /><path d="M-14 20 H14" stroke="#C8282A" strokeWidth={10} /></g><Roi who="phuocTim" x={560} y={1800} s={2.2} chiTay t={[470, 1620]} p={[650, 1600]} gt={1} gp={-1} /><Roi who="cv" x={960} y={1860} s={1.9} quy e="surprised" mieng="neutral" nhin={-6} dau={-6} /><DanNguyet x={910} y={1720} s={0.85} r={-32} /><Oi k={0.4} /></g>}
      {/* 22 · thầy không đứng dậy: ngồi lặng, hai tay trên gối, bó mồi đặt xuống chiếu, mắt nhìn nồi nhôm cuối chiếu; cung văn chậm tay đàn */}
      {has("im") && <g><Hau sThay={1.55} bat={<g transform="translate(640 1440) rotate(80)"><path d="M-10 60 L-6 -80 M0 60 V-84 M10 60 L6 -80" stroke="#6A4A2A" strokeWidth={8} /></g>} /><Oi k={0.45} /></g>}
      {/* 23 · giá Chầu giơ bàn tay xòe về phía nồi; bà Sắn run run múc một bát */}
      {has("muc") && <g><g transform="translate(-240 -440) scale(1.4)"><Trong /></g><Roi who="cv" x={1030} y={1700} s={1.5} quy e="neutral" mieng="neutral" nhin={-4} /><Roi who="phuocTim" x={760} y={1780} s={2.1} quy e="neutral" mat="xuong" mieng="neutral" nhin={-4} t={[520, 1440]} p={[840, 1640]} gt={1} gp={1} /><NoiNhom x={150} y={1940} s={0.8} khoi={1} /><Roi who="san" x={340} y={2060} s={2.3} quy e="sad" mieng="neutral" nhin={4} t={[200, 1720 + Math.sin(f / 3) * 4]} p={[420, 1760]} /><Oi k={0.45} /></g>}
      {/* 23b · giá Chầu bưng bát ăn chậm từng đũa; chị Nhót cúi gằm */}
      {has("an") && (() => { const n = (f % 90) / 90, y = 1420 - Math.max(0, Math.sin(n * Math.PI * 2)) * 70; return <g><g transform="translate(-260 -480) scale(1.45)"><Trong /></g><Roi who="nhotHau" x={200} y={1780} s={1.75} quy e="sad" mat="xuong" mieng="sad" dau={10} /><Roi who="phuocTim" x={580} y={1780} s={2.3} quy e="neutral" mat="nham" mieng="neutral" t={[500, y]} p={[660, y]} gt={1} gp={-1} /><BatPho x={580} y={y - 30} s={0.62} khoi={0.5} /><Roi who="phuocTim" x={580} y={1780} s={2.3} chiTay t={[500, y]} p={[660, y]} gt={1} gp={-1} /><Oi k={0.45} /></g>; })()}
      {/* 23c · cận giá Chầu, mặt hiền, buồn, nhìn bà Sắn, nói nhẹ */}
      {has("phan") && <g><g transform="translate(-500 -800) scale(1.8)"><Trong /></g><Roi who="phuocTim" x={560} y={2400} s={4.6} quy e="neutral" mieng="neutral" o={noi} nhin={-3} t={[380, 1950]} p={[740, 1950]} /><Oi k={0.4} /></g>}
      {/* 24b · Chầu thăng: thầy Phước đổ người xuống chiếu, mở mắt nhìn cái bát trống, mặt trắng bệch */}
      {has("thang") && <g><g transform="translate(-260 -480) scale(1.45)"><Trong /></g><Roi who="phuocTim" x={560} y={1880} s={2.2} quy ng={-16} e="surprised" mat="to" mieng="neutral" tham nhin={-3} t={[380, 1820]} p={[740, 1800]} /><BatPho x={760} y={1900} s={0.55} day={false} /><Dua x={760} y={1990} g={180} dai={190} w={6} /><Roi who="nhotHau" x={190} y={1800} s={1.75} quy e="sad" mat="xuong" mieng="sad" /><Oi k={0.45} /></g>}
      {/* 25 · Gừng đứng lên giữa điện, một tay giơ tờ phiếu, một tay giơ điện thoại; con nhang ngoái lại; chị Nhót cúi gằm */}
      {has("gio") && <g><Trong /><Roi who="phuocLot" x={540} y={1420} s={1.5} quy e="surprised" mieng="neutral" nhin={-4} /><Roi who="nhotHau" x={300} y={1370} s={1.15} quy e="sad" mat="xuong" mieng="sad" /><Roi who="cv" x={990} y={1420} s={1.2} quy e="neutral" mieng="neutral" nhin={-5} />
        <ConNhang y={1760} s={1.5} n={5} x0={120} buoc={200} ngoai={[0, 4]} /><Roi who="gung" x={560} y={2240} s={2.9} lung t={[300, 1260]} p={[820, 1240]} gt={1} gp={-1} /><Phieu x={300} y={1180} s={0.4} r={-8} /><DienThoai x={820} y={1180} s={0.62} r={8} man="anh" /><Roi who="gung" x={560} y={2240} s={2.9} lung chiTay t={[300, 1260]} p={[820, 1240]} gt={1} gp={-1} /><Oi k={0.4} /></g>}
      {/* 25b · cận thầy Phước (vẫn áo tím) gượng rồi gắt */}
      {has("gat") && <g><g transform="translate(-500 -800) scale(1.8)"><Trong /></g><Roi who="phuocLot" x={560} y={2400} s={4.6} quy e="angry" mieng="angry" o={noi} nhin={4} t={[380, 1950]} p={[900, 1900]} /><Oi k={0.4} /></g>}
      {/* 25c · cận chị Nhót áo hầu dâng bật khóc, quay sang chồng */}
      {has("khoc") && <g><g transform="translate(-300 -700) scale(1.7)"><Trong /></g><Roi who="nhotHau" x={520} y={2340} s={4.4} quy e="cry" mat="khoc" mieng="sad" o={noi * 0.7} nhin={-4} /><Oi k={0.4} /></g>}
      {/* 26 · con nhang xì xào, một bà cụ quay sang hỏi thầy; cung văn cất đàn vào bao */}
      {has("xi") && <g><Trong /><Roi who="phuocLot" x={540} y={1420} s={1.5} quy e="sad" mat="xuong" mieng="neutral" /><Roi who="cv" x={990} y={1420} s={1.2} quy e="sad" mat="xuong" mieng="neutral" /><g transform="translate(960 1330) rotate(-30)"><rect x={-70} y={-280} width={140} height={360} rx={60} fill="#3A2A44" stroke={L} strokeWidth={5} /></g>
        <ConNhang y={1760} s={1.5} n={5} x0={120} buoc={200} ngoai={[1, 3]} /><Roi who="cuBa" x={250} y={1990} s={2.4} quy e="neutral" mieng="neutral" o={Math.max(0, Math.sin(f / 3)) * 0.5} nhin={5} /><Oi k={0.4} /></g>}
    </g>
  );
};

export const DIEN_BG: Record<string, BgTap> = {
  khaiTruongDien: {
    label: "Nhà thầy xem ngày (dựng): NGOÀI nhà ống ba tầng, tầng một cửa kính viền led đỏ, biển 'ĐIỆN THỜ · XEM NGÀY · CHỌN GIỜ'; TRONG vách gỗ gụ, ban ba cấp viền led đỏ, khám rèm vàng kín, sập gụ xem ngày (lịch vạn niên, sổ ghi lễ, khay chè); đêm canh hầu chiếu hoa, cung văn, hầu dâng, giá Chầu áo tím; người vẽ sẵn",
    variants: { mo: "cận giá Chầu áo tím bưng bát phở, bà bán phở quỳ cạnh nồi", bia: "bìa: như mo, chữ ở nửa dưới", xa: "đêm canh hầu nhìn xa", ngoai: "nhà thầy nhìn từ đường, khách ôm túi lễ", bam: "thầy bấm đốt tay bên sập", thay: "cận thầy lắc đầu nói",
      gach: "thầy gạch ngày", che: "vợ thầy bưng khay chè", nhot: "cận vợ thầy cười hỏi", ke: "bà kể cách nấu, vợ thầy nghe", bi: "đếm tiền vào phong bì, thầy gõ ngón tay", chieu: "chiều, đặt thêm phong bì, thầy xua tay cười", xua: "cận thầy xua tay cười",
      vang: "điện vắng tắt đèn", den: "đêm canh hầu, bà ôm nồi vào", cuoi: "cận thầy bật cười", khan: "thầy trùm khăn đỏ", ao: "khai khăn áo tím, cung văn ngẩng", im: "giá Chầu ngồi lặng", muc: "giá Chầu chỉ nồi, bà múc bát", an: "giá Chầu ăn bát phở",
      phan: "cận giá Chầu nói nhẹ", thang: "thăng, thầy đổ người mặt tái", gio: "cô gái giơ tờ phiếu và điện thoại", gat: "cận thầy gắt", khoc: "cận vợ thầy khóc", xi: "con nhang xì xào, bà cụ hỏi thầy", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <DienBg variant={v} />,
  },
};
export { r01 };
