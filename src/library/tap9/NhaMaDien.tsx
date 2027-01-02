import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BoMoi, Chieu, Chu, Khoi, KetTien, Nen1, NhaMa, NuiDa, Oi, OTo, PhongBi, Quang, R, r01, Troi, useHas } from "./NhaMaChung";
import { KH, L, Roi, useNoi, vach } from "./NhaMaNguoi";

/* ĐIỆN THẦY NGHIÊM (dựng, Kim Bảng, Hà Nam). NGOÀI: cổng tam quan nhỏ mái ngói đỏ, sân gạch, biển "NHẬN HÓA VÀNG TRỌN GÓI", nhà mã mẫu bày ở hiên,
 * ống khói lò thò lên sau mái; núi đá vôi xa. TRONG: gian điện vàng kim đỏ son, ba tầng ban, khám thờ rèm đỏ kéo kín (không vẽ tượng), mâm bồng, nến,
 * chiếu hầu đỏ giữa; cung văn ngồi bên chiếu, hầu dâng hai bên thanh đồng. Đêm giải oan: người áo tang ngồi kín, mỗi nhà một mâm phong bì. */
const VANG = "#E8B84A", SON = "#B8241E";

/* ---------- NGOÀI ĐIỆN ---------- */
const Ngoai: React.FC<{ dem?: boolean; dong?: number }> = ({ dem, dong = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g strokeLinejoin="round">
      <Troi g={dem ? "dem" : "ngay"} y={1300} mx={dem ? 860 : 220} my={dem ? 240 : 300} />
      <NuiDa y={1000} toi={dem} x={-100} s={0.9} />
      {/* ống khói lò sau mái, khói đen mỏng */}
      <rect x={860} y={420} width={80} height={460} fill={dem ? "#4A2A1E" : "#8A3E26"} stroke={L} strokeWidth={5} /><rect x={850} y={404} width={100} height={26} fill="#5A2A1A" stroke={L} strokeWidth={4} />
      {!dem && <Khoi x={900} y={410} k={0.35} h={500} s={0.6} />}
      {/* nhà điện ba gian, mái ngói đỏ cong */}
      <rect x={-200} y={720} width={1480} height={520} fill={dem ? "#5A4630" : "#E8C88A"} stroke={L} strokeWidth={6} />
      <path d="M-260 740 Q-200 700 -140 600 H1220 Q1280 700 1340 740Z" fill={dem ? "#4A1812" : "#B03024"} stroke={L} strokeWidth={6} />{vach(26).map((_, i) => <path key={i} d={`M${-140 + i * 54} 604 L${-170 + i * 58} 736`} stroke={dem ? "#2A0C08" : "#7A1C16"} strokeWidth={4} />)}
      <path d="M-140 600 Q-160 560 -200 548 M1220 600 Q1240 560 1280 548" stroke={dem ? "#4A1812" : "#B03024"} strokeWidth={16} fill="none" strokeLinecap="round" />
      {/* cột đỏ, cửa bức bàn */}
      {[60, 320, 760, 1020].map((c) => <rect key={c} x={c - 18} y={740} width={36} height={500} fill={SON} stroke={L} strokeWidth={4} />)}
      {[[100, 300], [360, 740], [800, 1000]].map(([a, b], i) => <g key={i}><rect x={a} y={820} width={b - a} height={420} fill={dem ? (i === 1 ? "#FFC86A" : "#3A2012") : i === 1 ? "#3A1A10" : "#7A3A22"} stroke={L} strokeWidth={5} />{dem && i === 1 && <Quang x={(a + b) / 2} y={1100} r={600} k={0.7} c="#FFB050" />}{!(dem && i === 1) && vach(Math.floor((b - a) / 50)).map((_, k) => <path key={k} d={`M${a + 25 + k * 50} 830 V1230`} stroke={dem ? "#2A140C" : "#5A2A16"} strokeWidth={4} />)}</g>)}
      {dem && <g>{/* trong cửa giữa: ánh nến, khám đỏ xa, người áo tang đứng kín cửa */}<rect x={440} y={860} width={220} height={160} fill="#C8302A" opacity={0.8} />{vach(9).map((_, i) => <circle key={i} cx={420 + i * 34} cy={1040} r={6} fill="#FFE07A" />)}
        {vach(dong).map((_, i) => <Roi key={i} who={KH[i % 8]} x={400 + i * 52} y={1250 - (i % 2) * 12} s={0.95 - (i % 2) * 0.05} lung />)}</g>}
      {/* biển hiệu chữ đỏ trên nền vàng */}
      <g transform="translate(550 690)"><rect x={-300} y={-56} width={600} height={100} rx={8} fill={dem ? "#6A5020" : "#F4D46A"} stroke={L} strokeWidth={6} /><Chu x={0} y={14} s={44} c={dem ? "#8A2A20" : "#B8241E"} a="middle" b={900} w={540}>NHẬN HÓA VÀNG TRỌN GÓI</Chu></g>
      {/* đèn lồng đỏ hiên */}
      {[200, 900].map((c, i) => <g key={c} transform={`translate(${c} 790) rotate(${Math.sin(f / 30 + i) * 3})`}><path d="M0 -40 V0" stroke={L} strokeWidth={3} /><ellipse cy={30} rx={34} ry={40} fill="#D8302A" stroke={L} strokeWidth={4} />{dem && <Quang x={0} y={30} r={160} k={0.7} c="#FF5A3A" />}<path d="M-34 30 H34" stroke="#F2C23C" strokeWidth={3} /></g>)}
      {/* sân gạch đỏ, bậc thềm */}
      <rect x={-300} y={1240} width={1680} height={60} fill={dem ? "#4A3A30" : "#C8A88A"} stroke={L} strokeWidth={5} />
      <path d="M-300 1300 H1380 V2300 H-300Z" fill={dem ? "#3A2A26" : "#B85A42"} />{vach(14).map((_, i) => <path key={i} d={`M-300 ${1340 + i * i * 9} H1380`} stroke={dem ? "#2A1E1A" : "#9A4632"} strokeWidth={4} />)}{vach(16).map((_, i) => <path key={i} d={`M${-300 + i * 110} 1300 L${-1000 + i * 230} 2300`} stroke={dem ? "#2A1E1A" : "#9A4632"} strokeWidth={3} />)}
      {/* nhà mã mẫu bày ở hiên trái, ô tô giấy, két */}
      <NhaMa x={150} y={1290} s={0.34} may={false} /><OTo x={760} y={1295} s={0.3} /><KetTien x={980} y={1300} s={0.34} />
      {/* dép để kín bậc khi đêm hầu */}
      {dem && vach(18).map((_, i) => <ellipse key={i} cx={360 + r01(i, 3) * 420} cy={1270 + r01(i, 4) * 30} rx={20} ry={8} fill={["#3A3A44", "#8A3A34", "#2A4A6A", "#5A4A3A"][i % 4]} stroke={L} strokeWidth={2} />)}
      {dem && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A0818" opacity={0.2} />}
    </g>
  );
};

/* ---------- TRONG ĐIỆN ---------- */
/** khám thờ ba tầng nhìn thẳng: rèm đỏ kéo kín (không vẽ tượng), lọng vàng, mâm bồng, nến. gốc = giữa mép trước ban dưới, rộng ~1000 */
const BanDien: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {/* khám ba tầng */}
      {[[-420, -980, 840, 300], [-340, -1260, 680, 270], [-260, -1500, 520, 230]].map(([a, b, w, h], i) => <g key={i}><rect x={a} y={b} width={w} height={h} fill="#8A1E18" stroke={L} strokeWidth={6} /><rect x={a + 20} y={b + 20} width={w - 40} height={h - 40} fill="#C8302A" stroke={VANG} strokeWidth={5} />{vach(Math.floor((w - 40) / 40)).map((_, k) => <path key={k} d={`M${a + 40 + k * 40} ${b + 24} Q${a + 46 + k * 40} ${b + h / 2} ${a + 40 + k * 40} ${b + h - 24}`} stroke="#9A1E1A" strokeWidth={4} fill="none" />)}<path d={`M${a + 20} ${b + 40} Q${a + w / 2} ${b + 90} ${a + w - 20} ${b + 40}`} stroke={VANG} strokeWidth={8} fill="none" /><rect x={a - 14} y={b + h - 20} width={w + 28} height={24} fill={VANG} stroke={L} strokeWidth={4} /></g>)}
      {/* lọng vàng hai bên */}
      {[-520, 520].map((c) => <g key={c} transform={`translate(${c} -900)`}><path d="M0 0 V600" stroke="#6A3A1A" strokeWidth={10} /><path d="M-90 30 Q0 -50 90 30 L80 60 Q0 20 -80 60Z" fill={VANG} stroke={L} strokeWidth={4} />{vach(7).map((_, k) => <path key={k} d={`M${-78 + k * 26} 56 v40`} stroke="#C8302A" strokeWidth={5} />)}</g>)}
      {/* ban dưới: mâm bồng, bát hương, nến */}
      <rect x={-470} y={-120} width={940} height={120} fill="#7A1E18" stroke={L} strokeWidth={6} /><path d="M-470 -120 H470" stroke={VANG} strokeWidth={10} />
      {[-330, -170, 170, 330].map((c, i) => <g key={c} transform={`translate(${c} -126)`}><path d="M-40 0 L-30 -20 H30 L40 0Z" fill={VANG} stroke={L} strokeWidth={3} />{vach(5).map((_, k) => <circle key={k} cx={-22 + (k % 3) * 22} cy={-36 - Math.floor(k / 3) * 26 - (k % 2) * 4} r={16} fill={["#E8A020", "#E04A6A", "#F2D23A", "#5AA040", "#F4F0E0"][(k + i) % 5]} stroke={L} strokeWidth={2.4} />)}</g>)}
      <g transform="translate(0 -126)"><path d="M-50 0 Q-56 -60 0 -62 Q56 -60 50 0Z" fill="#C8962E" stroke={L} strokeWidth={4} />{[-14, 0, 14].map((c, i) => <g key={c}><path d={`M${c} -62 V-130`} stroke="#B8282A" strokeWidth={4} /><path d={`M${c} -134 q${Math.sin(f / 14 + i) * 16} -50 ${Math.sin(f / 20 + i) * 8} -110`} stroke="#E8ECF0" strokeWidth={4} fill="none" opacity={0.35} /></g>)}</g>
      {[-420, -250, 250, 420].map((c) => <Nen1 key={c} x={c} y={-120} s={0.8} />)}
    </g>
  );
};
/** đàn nguyệt cung văn ôm: gốc = tâm bầu đàn */
const DanNguyet: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><circle r={60} fill="#B8742E" stroke={L} strokeWidth={5} /><circle r={14} fill="#3A2210" /><rect x={-10} y={-260} width={20} height={210} fill="#6A3A1A" stroke={L} strokeWidth={4} /><path d="M-4 -250 V40 M4 -250 V40" stroke="#E8E2D2" strokeWidth={1.6} /></g>;
type TrongP = { nguoi?: number; quat?: boolean };
/** gian điện nhìn thẳng ban: nền, ban, chiếu đỏ, cột */
const Trong: React.FC<TrongP> = () => (
  <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1700} fill="#4A1A14" />
    {vach(6).map((_, i) => <path key={i} d={`M-300 ${-200 + i * 90} H1380`} stroke="#3A120E" strokeWidth={24} />)}
    <Quang x={540} y={700} r={900} k={0.55} c="#FFA040" />
    <BanDien x={540} y={1180} s={0.86} />
    {[-40, 1120].map((c) => <g key={c}><rect x={c - 50} y={-300} width={100} height={1500} fill={SON} stroke={L} strokeWidth={6} /><path d={`M${c - 50} 300 H${c + 50} M${c - 50} 900 H${c + 50}`} stroke={VANG} strokeWidth={8} /></g>)}
    <path d="M-300 1170 H1380 V2300 H-300Z" fill="#5A2A1E" />
    <Chieu q={[[200, 1200], [880, 1200], [1100, 1700], [-20, 1700]]} n={16} v="#E8B84A" c="#C83A2A" />
  </g>
);
/** người áo tang ngồi quay lưng hàng hàng (quỳ ngồi), mỗi nhà một mâm phong bì */
const DamDong: React.FC<{ y0: number; hang?: number; bo?: number[] }> = ({ y0, hang = 3, bo = [] }) => (
  <g>{vach(hang).map((_, h) => vach(7 - (h === 0 ? 1 : 0)).map((_, i) => { const k = h * 7 + i; if (bo.includes(k)) return null; const x = -20 + i * 180 + (h % 2) * 90, y = y0 + h * 210, s = 1.3 + h * 0.35; return <g key={k}><Roi who={KH[k % 8]} x={x} y={y} s={s} quy lung />{i % 2 === 0 && <g transform={`translate(${x + 80 * s} ${y - 20})`}><ellipse rx={50 * s} ry={12 * s} fill="#B8862E" stroke={L} strokeWidth={3} /><PhongBi x={0} y={-14 * s} s={0.4 * s} do_={false} /></g>}</g>; }))}</g>
);

const DienBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant);
  return (
    <g>
      {/* 2d · đêm giải oan: điện sáng nến, người áo tang đứng kín cửa, dép kín bậc */}
      {has("xa") && <g><Ngoai dem dong={7} /><Oi k={0.45} /></g>}
      {/* 6 · ban ngày: Lượm (khăn tang) vào sân điện, thầy Nghiêm từ hiên bước ra đón */}
      {has("ngoai") && <g><Ngoai /><Roi who="nghiem" x={560} y={1420} s={1.5} e="happy" mieng="happy" nhin={6} t={[470, 1220]} p={[700, 1150]} /><Roi who="luomTang" x={860} y={1720} s={1.9} flip e="sad" mieng="neutral" nhin={-5} /><Oi k={0.25} /></g>}
      {/* 6b · thầy vỗ vai Lượm, nói ngọt */}
      {has("vai") && <g><g transform="translate(-300 -500) scale(1.5)"><Ngoai /></g>
        <Roi who="luomTang" x={780} y={2100} s={3.2} flip e="sad" mat="xuong" mieng="neutral" nhin={-5} />
        <Roi who="nghiem" x={330} y={2140} s={3.4} e="happy" mieng="happy" o={noi} nhin={6} p={[690, 1210]} gp={1} t={[180, 1650]} /><Oi k={0.3} /></g>}
      {/* 6c · cận thầy Nghiêm, cười ngọt, ngón tay đặt lên ngực */}
      {has("thay") && <g><g transform="translate(-700 -1000) scale(2.1)"><Ngoai /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A1A10" opacity={0.2} />
        <Roi who="nghiem" x={540} y={2600} s={5.6} e="happy" mieng="happy" o={noi} nhin={-3} t={[300, 2100]} p={[560, 1960]} gp={1} /><Oi k={0.35} /></g>}
      {/* 20b · thầy ngồi bàn trong điện, áp điện thoại, cuốn sổ mở */}
      {has("dt") && <g><g transform="translate(-300 -260) scale(1.4)"><Trong /></g>
        <Roi who="nghiem" x={540} y={2200} s={3.6} e="neutral" mieng="neutral" o={noi} nhin={-4} t={[330, 1900]} p={[700, 1050]} gp={1} />
        <g transform="translate(704 1020) rotate(-14)"><rect x={-34} y={-70} width={68} height={140} rx={10} fill="#16181E" stroke={L} strokeWidth={4} /><rect x={-26} y={-58} width={52} height={110} rx={4} fill="#5A8AB8" /></g>
        <Roi who="nghiem" x={540} y={2200} s={3.6} chiTay t={[330, 1900]} p={[700, 1050]} gp={1} />
        <g transform="translate(540 1880)"><rect x={-480} y={0} width={960} height={60} fill="#5A2A16" stroke={L} strokeWidth={6} /><g transform="translate(-120 -10) rotate(-4)"><rect x={-180} y={-90} width={360} height={110} fill="#F2EEE2" stroke={L} strokeWidth={4} />{vach(4).map((_, i) => <g key={i}><path d={`M-160 ${-70 + i * 24} H-20`} stroke="#3A3A3A" strokeWidth={4} /><path d={`M10 ${-70 + i * 24} H${140 - i * 10}`} stroke="#D8201C" strokeWidth={4} /></g>)}</g></g>
        <Oi k={0.4} /></g>}
      {/* 22 · tối 20 tháng Chạp: điện chật người áo tang ngồi, mâm phong bì; cô đồng Thiềm ngồi chiếu, thầy đứng bên; bà Mến góc chiếu; Lượm, chị Nhỡn hàng trước */}
      {has("dong") && <g><g transform="translate(60 -120) scale(0.9)"><Trong /></g>
        <Roi who="thiem" x={540} y={1300} s={1.2} quy lung /><Roi who="hd" x={360} y={1300} s={1.0} quy e="neutral" mieng="neutral" nhin={4} /><Roi who="hd" x={720} y={1300} s={1.0} quy e="neutral" mieng="neutral" nhin={-4} them={{ shirt: "#3A6A8A", robe: "#3A6A8A" }} />
        <Roi who="cv" x={960} y={1330} s={1.1} quy e="neutral" mieng="neutral" nhin={-5} /><DanNguyet x={930} y={1250} s={0.5} r={-30} />
        <Roi who="nghiem" x={170} y={1360} s={1.5} e="happy" mieng="happy" nhin={5} />
        <Roi who="baMen" x={60} y={1560} s={1.3} quy e="neutral" mieng="neutral" nhin={5} />
        <DamDong y0={1560} hang={2} bo={[0, 1]} />
        <Roi who="luomTang" x={380} y={2050} s={2.5} quy lung /><Roi who="nhonTang" x={110} y={2060} s={2.4} quy lung />
        <Oi k={0.45} /></g>}
      {/* 22b · giá Cô Tư: cô đồng áo vàng nhạt múa mồi giữa chiếu; hầu dâng ngồi hai bên; cung văn bên chiếu gảy đàn */}
      {has("mua") && (() => { const lac = Math.sin(f / 9) * 60, nang = Math.sin(f / 9 + 1) * 50; return <g><g transform="translate(-200 -420) scale(1.35)"><Trong /></g>
        <Roi who="hd" x={170} y={1700} s={1.7} quy e="neutral" mieng="neutral" nhin={6} />
        <Roi who="hd" x={910} y={1700} s={1.7} quy e="neutral" mieng="neutral" nhin={-6} them={{ shirt: "#3A6A8A", robe: "#3A6A8A" }} />
        <Roi who="thiem" x={540} y={1760} s={2.3} e="neutral" mat="xuong" mieng="neutral" nhin={0} t={[300 - lac * 0.4, 1050 + nang]} p={[780 + lac * 0.4, 1050 - nang]} />
        <BoMoi x={300 - lac * 0.4} y={1050 + nang} s={1.1} r={-14} /><BoMoi x={780 + lac * 0.4} y={1050 - nang} s={1.1} r={14} />
        <Roi who="thiem" x={540} y={1760} s={2.3} chiTay t={[300 - lac * 0.4, 1050 + nang]} p={[780 + lac * 0.4, 1050 - nang]} />
        <Roi who="cv" x={1040} y={2000} s={2.0} quy e="neutral" mieng="neutral" nhin={-6} /><DanNguyet x={990} y={1850} s={0.9} r={-34} />
        {vach(4).map((_, i) => <Roi key={i} who={KH[(i + 2) % 8]} x={110 + i * 290} y={2240} s={2.2} quy lung />)}
        <Oi k={0.45} /></g>; })()}
    </g>
  );
};

export const DIEN_BG: Record<string, BgTap> = {
  nhaMaDien: {
    label: "Điện thờ của thầy đồng ở Hà Nam (dựng): NGOÀI ba gian mái ngói đỏ cột son, biển 'NHẬN HÓA VÀNG TRỌN GÓI', nhà mã mẫu bày hiên, ống khói lò sau mái, núi đá vôi; TRONG gian điện vàng kim đỏ son, khám ba tầng rèm đỏ kín, lọng vàng, chiếu hầu đỏ; người vẽ sẵn",
    variants: { xa: "đêm giải oan nhìn từ sân, người áo tang kín cửa", ngoai: "ban ngày, thầy ra đón người con khăn tang", vai: "thầy vỗ vai người con, nói", thay: "cận thầy cười ngọt", dt: "thầy ngồi bàn trong điện gọi điện thoại, sổ ghi số đỏ",
      dong: "tối giải oan: điện chật người áo tang, mâm phong bì, cô đồng ngồi chiếu", mua: "giá Cô Tư: cô đồng áo vàng nhạt múa mồi, hầu dâng hai bên, cung văn", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <DienBg variant={v} />,
  },
};
export { R };
