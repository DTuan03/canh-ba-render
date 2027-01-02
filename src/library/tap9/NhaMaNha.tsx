import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhTho, BanThoMe, ChauHoa, Chieu, Chu, DaiToi, LaSo, MayKhau, MayKhauGiay, Nen, Oi, Quang, R, r01, Troi, useHas, XeBaGac } from "./NhaMaChung";
import { L, len, Roi, useNoi, vach } from "./NhaMaNguoi";

/* NHÀ LƯỢM (nhà cấp bốn của bà Đậm ở Kim Bảng, dựng): gian giữa tường vôi vàng bong tróc, cửa sổ song sắt trái, CÁI MÁY KHÂU CHÂN ĐẠP kê dưới cửa sổ,
 * áo may dở treo dây, thước dây, lịch tờ; ban thờ gia tiên trên vách giữa; sau đám thì ban thờ mẹ mới lập (ảnh thờ, đèn thờ đỏ); phản gỗ bên phải.
 * NGOÀI: hiên gạch, cột vuông, sân gạch đỏ, cây cau, xe ba gác. Hồi ức (bà Đậm còn sống) nhuốm vàng ấm; đêm sau đám nhuốm đỏ đèn thờ. */
type Gio = "hoi" | "dem" | "sang" | "toi";
/** áo may dở, quần áo treo dây; thước dây */
const DayAo: React.FC<{ toi?: boolean }> = ({ toi }) => { const f = useCurrentFrame(); return <g strokeLinejoin="round"><path d="M-40 470 Q260 500 560 470" stroke={L} strokeWidth={4} fill="none" />{[[60, "#C86A6A"], [190, "#6A8AB8"], [330, "#E8D8A8"]].map(([x, c], i) => <g key={i} transform={`translate(${x} ${478 + i * 4}) rotate(${Math.sin(f / 40 + i) * 2})`}><path d="M-50 0 L-70 30 L-50 40 V150 H50 V40 L70 30 L50 0 Q0 20 -50 0Z" fill={toi ? "#5A4A44" : (c as string)} stroke={L} strokeWidth={3} /><path d="M0 14 V150" stroke="#000" strokeOpacity={0.15} strokeWidth={3} /></g>)}<path d="M430 478 Q440 600 420 700" stroke="#F2D23A" strokeWidth={8} fill="none" />{vach(10).map((_, i) => <path key={i} d={`M${431 - i * 0.6} ${490 + i * 20} h8`} stroke={L} strokeWidth={2} />)}</g>; };
/** GIAN GIỮA nhà Lượm: gio "hoi" hồi ức chiều ấm · "dem" đêm đèn thờ đỏ · "sang" sáng sớm nắng xiên · "toi" tối đèn bóng vàng. banMe: ban thờ mẹ đã lập */
const Gian: React.FC<{ gio: Gio; banMe?: boolean; khan?: boolean; quay?: number; dap?: number; den?: boolean; may?: boolean }> = ({ gio, banMe = true, khan = true, quay = 0, dap = 0, den = false, may = true }) => {
  const f = useCurrentFrame(), dem = gio === "dem", toi = gio === "toi";
  const tuong = dem ? (den ? "#B8A880" : "#3A2A2A") : toi ? "#9A8A62" : gio === "sang" ? "#E2D2A0" : "#E8D09A";
  return (
    <g strokeLinejoin="round">
      <rect x={-300} y={-300} width={1680} height={1560} fill={tuong} />
      {vach(8).map((_, i) => <ellipse key={i} cx={r01(i, 2) * 1080} cy={300 + r01(i, 3) * 800} rx={50 + r01(i, 4) * 80} ry={20 + r01(i, 5) * 40} fill="#000" opacity={0.07} />)}
      <rect x={-300} y={-300} width={1680} height={220} fill={dem && !den ? "#1A1416" : "#5A3E2A"} /><path d="M-300 -80 H1380" stroke={L} strokeWidth={10} />{vach(9).map((_, i) => <path key={i} d={`M${-300 + i * 200} -300 V-80`} stroke="#3A2618" strokeWidth={22} />)}
      {/* cửa sổ song sắt trái */}
      <g><rect x={30} y={420} width={300} height={420} fill={gio === "sang" ? "#F6EAC8" : gio === "hoi" ? "#F2C47A" : dem ? "#141A2E" : "#2A3448"} stroke={L} strokeWidth={8} />{vach(6).map((_, i) => <path key={i} d={`M${70 + i * 46} 424 V836`} stroke="#3A4450" strokeWidth={8} />)}<rect x={18} y={408} width={324} height={444} fill="none" stroke="#6A4A2A" strokeWidth={14} />
        {gio === "sang" && <g><Quang x={180} y={640} r={500} k={0.8} c="#FFF2C0" /><path d="M30 840 L-200 1700 L700 1700 L330 840Z" fill="#FFF2C0" opacity={0.22} /></g>}{gio === "hoi" && <Quang x={180} y={640} r={460} k={0.7} c="#FFC070" />}</g>
      {/* lịch tờ */}
      <g transform="translate(460 300)"><R x={-55} y={0} w={110} h={130} f="#F6F2E6" k={4} /><rect x={-55} y={0} width={110} height={34} fill="#C8282E" /><Chu x={0} y={104} s={56} c="#C8282E" a="middle" b={800}>{banMe ? "20" : "12"}</Chu></g>
      {/* ban thờ gia tiên treo vách giữa-phải, (sau đám) ban thờ mẹ bên dưới */}
      <g transform="translate(780 420)"><rect x={-150} y={0} width={300} height={30} fill="#6A3A1E" stroke={L} strokeWidth={4} /><rect x={-60} y={-130} width={120} height={130} fill="#8A2A20" stroke={L} strokeWidth={4} /><path d="M-40 -110 H40 V-20 H-40Z" fill="#C8962E" opacity={0.5} /><path d="M-130 30 L-110 70 M130 30 L110 70" stroke="#4A2A14" strokeWidth={10} /></g>
      {banMe && <BanThoMe x={780} y={1020} s={0.86} denDo={dem ? 1 : 0.35} />}
      {!banMe && <g transform="translate(780 960)"><rect x={-200} y={0} width={400} height={40} fill="#6A3A1E" stroke={L} strokeWidth={5} /><path d="M-180 40 V240 M180 40 V240" stroke="#4A2A14" strokeWidth={14} /><g transform="translate(-100 0)"><ellipse rx={50} ry={10} fill="#D8D8D0" stroke={L} strokeWidth={3} /><path d="M-30 -10 Q-34 -50 0 -54 Q34 -50 30 -10" fill="#E8E8E0" stroke={L} strokeWidth={3} /></g><g transform="translate(90 -40)"><rect x={-60} y={-40} width={120} height={80} fill="#E8D8B8" stroke={L} strokeWidth={3} /><path d="M-50 -20 H50 M-50 0 H40 M-50 20 H30" stroke="#8A7A5A" strokeWidth={3} /></g></g>}
      <DayAo toi={dem && !den} />
      {/* nền gạch hoa */}
      <path d="M-300 1250 H1380 V2300 H-300Z" fill={dem && !den ? "#2A2224" : "#B8A488"} />
      {vach(10).map((_, i) => <path key={i} d={`M-300 ${1290 + i * i * 9} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}{vach(12).map((_, i) => <path key={i} d={`M${-300 + i * 150} 1250 L${-1100 + i * 300} 2300`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}
      {/* máy khâu dưới cửa sổ */}
      {may && <MayKhau x={300} y={1420} s={1.0} khan={khan} quay={quay} dap={dap} vai={!khan} />}
      {/* phích, quạt cây góc phải */}
      <g transform="translate(1010 1300)"><path d="M-30 0 V-150 Q-30 -170 -10 -176 H10 Q30 -170 30 -150 V0Z" fill="#C83A3A" stroke={L} strokeWidth={4} /><rect x={-24} y={-196} width={48} height={22} fill="#E8E2D2" stroke={L} strokeWidth={3} /></g>
      {dem && !den && <g><Quang x={780} y={700} r={700} k={0.55} c="#FF3A2A" /><rect x={-300} y={-300} width={1680} height={2600} fill="#0A0614" opacity={0.42} /></g>}
      {den && <g><Quang x={540} y={-60} r={1200} k={0.4} c="#F0F6FF" /><rect x={430} y={-110} width={220} height={24} rx={12} fill="#F6FAFF" stroke={L} strokeWidth={4} /></g>}
      {toi && <g><Quang x={540} y={200} r={1000} k={0.5} c="#FFD27A" /><rect x={-300} y={-300} width={1680} height={2600} fill="#1A1008" opacity={0.25} /></g>}
      {gio === "hoi" && <rect x={-300} y={-300} width={1680} height={2600} fill="#8A5A20" opacity={0.16} />}
    </g>
  );
};
/** NGOÀI HIÊN nhà Lượm: mái ngói, hiên gạch, cột, sân gạch, cây cau, xe ba gác đỗ. gio "ngay" | "sang" | "som" (rạng đông hồng) */
const Hien: React.FC<{ gio: "ngay" | "sang" | "som"; xe?: boolean }> = ({ gio, xe = true }) => {
  const f = useCurrentFrame();
  return (
    <g strokeLinejoin="round">
      <Troi g={gio === "som" ? "som" : "ngay"} y={1100} mx={gio === "som" ? 900 : 860} my={gio === "som" ? 760 : 260} />
      {gio === "som" && <g><Quang x={900} y={760} r={700} k={0.6} c="#FFB890" /><rect x={-300} y={-300} width={1680} height={1400} fill="#F8B8A0" opacity={0.18} /></g>}
      <path d={`M-300 1000 ${vach(30).map((_, i) => `Q${-280 + i * 60} ${920 - r01(i, 6) * 80} ${-250 + i * 60} 980`).join(" ")} V1160 H-300Z`} fill="#4A6A42" />
      {/* cây cau phải */}
      <g transform="translate(980 1240)"><path d="M-10 0 Q-20 -500 10 -900" stroke="#8A8270" strokeWidth={26} fill="none" />{vach(7).map((_, i) => <path key={i} d={`M10 -900 Q${-120 + i * 40} ${-980 - (i % 2) * 40} ${-220 + i * 70} ${-860 + Math.abs(i - 3) * 40 + Math.sin(f / 30 + i) * 6}`} stroke="#3E6A3A" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>
      {/* nhà: mái ngói nghiêng từ trái, hiên, cột */}
      <path d="M-300 420 H700 L800 640 H-300Z" fill="#A8402E" stroke={L} strokeWidth={6} />{vach(18).map((_, i) => <path key={i} d={`M${-300 + i * 60} 426 L${-280 + i * 62} 636`} stroke="#7A2A1E" strokeWidth={4} />)}
      <rect x={-300} y={640} width={1060} height={560} fill="#E2CFA0" stroke={L} strokeWidth={6} />
      <rect x={80} y={760} width={300} height={440} fill="#5A3A22" stroke={L} strokeWidth={6} /><rect x={100} y={780} width={120} height={400} fill="#6A4628" stroke={L} strokeWidth={3} /><rect x={240} y={780} width={120} height={400} fill="#6A4628" stroke={L} strokeWidth={3} />
      <rect x={470} y={780} width={200} height={240} fill="#2A3040" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <path key={i} d={`M${500 + i * 46} 784 V1016`} stroke="#5A6470" strokeWidth={6} />)}
      {[-40, 720].map((c) => <rect key={c} x={c - 26} y={640} width={52} height={580} fill="#D8C49A" stroke={L} strokeWidth={5} />)}
      <rect x={-300} y={1200} width={1080} height={60} fill="#B8A07A" stroke={L} strokeWidth={5} />
      <path d="M-300 1260 H1380 V2300 H-300Z" fill="#B65C44" />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1300 + i * i * 10} H1380`} stroke="#9A4632" strokeWidth={4} />)}{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 130} 1260 L${-1100 + i * 280} 2300`} stroke="#9A4632" strokeWidth={3} />)}
      {xe && <XeBaGac x={760} y={1420} s={0.7} />}
      {/* vại nước, chổi */}
      <g transform="translate(-60 1330)"><path d="M-70 0 Q-90 -120 -50 -160 H50 Q90 -120 70 0Z" fill="#6A5A4A" stroke={L} strokeWidth={5} /><ellipse cy={-160} rx={52} ry={12} fill="#3A4A5A" stroke={L} strokeWidth={4} /></g>
    </g>
  );
};
/** gà trống đứng trên bờ tường: gốc = chân */
const GaTrong: React.FC<{ x: number; y: number; s?: number; gay?: boolean }> = ({ x, y, s = 1, gay }) => { const f = useCurrentFrame(), n = gay ? Math.max(0, Math.sin(f / 8)) * 12 : 0; return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-10 0 V-40 M10 0 V-40" stroke="#E8A030" strokeWidth={5} /><path d="M-70 -110 Q-120 -190 -60 -230 Q-90 -170 -40 -130" fill="#2A4A3A" stroke={L} strokeWidth={4} /><path d="M-60 -60 Q-70 -140 0 -140 Q50 -140 50 -80 Q40 -36 0 -36 Q-50 -36 -60 -60Z" fill="#C8462A" stroke={L} strokeWidth={4} /><g transform={`rotate(${-n} 30 -140)`}><path d="M20 -130 Q20 -190 50 -196 Q78 -190 72 -150 Z" fill="#D8562A" stroke={L} strokeWidth={4} /><path d="M40 -200 q6 -16 12 -2 q6 -16 12 0 q8 -10 8 8" fill="#E8302A" stroke={L} strokeWidth={3} /><path d="M72 -172 L92 -166 L72 -160Z" fill="#E8A030" stroke={L} strokeWidth={2.4} /><circle cx={58} cy={-174} r={3.4} fill={L} /></g></g>; };

const NhaBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  return (
    <g>
      {/* 4 · hồi ức: bà Đậm ngồi đạp máy khâu, kính lão, vải hoa xanh chạy dưới chân kim */}
      {has("may") && (() => { const d = Math.sin(f / 4) * 8; return <g><Gian gio="hoi" banMe={false} may={false} />
        <Roi who="dam" x={270} y={1420} s={1.75} e="neutral" mat="xuong" mieng="neutral" nhin={3} t={[200, 1110]} p={[330, 1110]} />
        <MayKhau x={330} y={1420} s={1.0} quay={f * 9} dap={d} />
        <Roi who="dam" x={270} y={1420} s={1.75} chiTay t={[200, 1110]} p={[330, 1110]} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#8A5A20" opacity={0.1} /><Oi k={0.45} c="#2A1A08" /></g>; })()}
      {/* 4b · hồi ức: bà Đậm cầm tay Lượm đưa lên mũi ngửi, nhăn mặt mắng; Lượm cười */}
      {has("ngui") && <g><g transform="translate(-300 -520) scale(1.5)"><Gian gio="hoi" banMe={false} /></g>
        <Roi who="luom" x={790} y={2060} s={3.0} flip e="happy" mat="cuoi" mieng="happy" nhin={-6} t={[440, 1300]} gt={-1} />
        <Roi who="dam" x={330} y={2100} s={2.9} e="angry" mat="nham" mieng="sad" nhin={4} p={[450, 1320]} t={[420, 1350]} gp={1} gt={-1} />
        <rect x={-300} y={-300} width={1680} height={2600} fill="#8A5A20" opacity={0.1} /><Oi k={0.45} c="#2A1A08" /></g>}
      {/* 8 · tối, chị Nhỡn ngồi khoanh tay trước cuốn sổ nợ trên mâm gỗ thấp, nói gắt; ban thờ mẹ mới sau lưng */}
      {has("nhon") && <g><g transform="translate(-340 -420) scale(1.45)"><Gian gio="toi" /></g>
        <Roi who="nhon" x={460} y={2060} s={3.2} quy e="angry" mieng="sad" o={noi} nhin={4} t={[380, 1560]} p={[540, 1560]} />
        <g transform="translate(500 1840)"><rect x={-360} y={0} width={720} height={44} fill="#6A3A1E" stroke={L} strokeWidth={6} /><g transform="translate(140 -16) rotate(-6)"><rect x={-130} y={-40} width={260} height={60} fill="#E8E0CA" stroke={L} strokeWidth={4} /><path d="M0 -40 V20" stroke={L} strokeWidth={3} />{vach(3).map((_, i) => <path key={i} d={`M-110 ${-26 + i * 14} H-20 M20 ${-26 + i * 14} H110`} stroke="#3A3A6A" strokeWidth={3} />)}</g><g transform="translate(-200 -10)"><ellipse rx={36} ry={10} fill="#E8E8E0" stroke={L} strokeWidth={3} /></g></g>
        <Oi k={0.45} /></g>}
      {/* 8b · Lượm đứng trước ban thờ mẹ nhìn ảnh; chị Nhỡn ngồi quay lưng đi */}
      {has("tui") && <g><g transform="translate(-560 -560) scale(1.6)"><Gian gio="toi" /></g>
        <Roi who="luom" x={720} y={2040} s={2.7} lung />
        <Roi who="nhon" x={250} y={2020} s={2.6} quy e="sad" mat="xuong" mieng="neutral" nhin={-6} />
        <Oi k={0.5} /></g>}
      {/* 12 · đêm, đèn thờ đỏ: Lượm nằm trên chiếu cạnh ban thờ mẹ; máy khâu phủ khăn bên cửa sổ */}
      {has("nam") && <g><Gian gio="dem" />
        <Chieu q={[[380, 1480], [1080, 1480], [1180, 1760], [300, 1760]]} n={14} v="#8A2A2A" c="#8A7A5A" />
        <Roi who="luomAo" x={1000} y={1620} s={1.35} ng={-90} mat="nham" e="sad" mieng="neutral" tham />
        <path d="M560 1620 Q700 1560 960 1600 L980 1660 Q760 1680 560 1680Z" fill="#5A4A6A" stroke={L} strokeWidth={4} />
        <Oi k={0.6} /></g>}
      {/* 12c · bật đèn: Lượm ngồi bật dậy trên chiếu; máy vẫn phủ khăn, bánh đà bên hông còn quay chậm rồi dừng */}
      {has("quay") && (() => { const q = 120 * (1 - Math.exp(-f / 40)) * 4; return <g><g transform="translate(-60 -300) scale(1.3)"><Gian gio="dem" den quay={q} /></g>
        <Quang x={606} y={1180} r={180} k={0.25 * Math.max(0, 1 - f / 120)} c="#E8F0FF" />
        <Roi who="luomAo" x={860} y={2140} s={2.4} ngoi e="surprised" mat="to" mieng="neutral" nhin={-7} tham />
        <Oi k={0.5} /></g>; })()}
      {/* 12d · Lượm ngồi bó gối nhìn ảnh mẹ (quay lưng), máy khâu bên trái */}
      {has("nhin") && <g><g transform="translate(-220 -330) scale(1.3)"><Gian gio="dem" /></g>
        <Roi who="luomAo" x={700} y={2120} s={2.3} quy lung />
        <Oi k={0.6} /></g>}
      {/* 20 · ban ngày, Lượm ngồi bậc hiên áp điện thoại nghe thầy gọi */}
      {has("hien") && <g><Hien gio="ngay" />
        <Roi who="luom" x={360} y={1640} s={2.3} quy e="neutral" mieng="neutral" nhin={-2} t={[260, 1500]} p={[420, 1180]} gp={1} />
        <g transform="translate(424 1150) rotate(14)"><rect x={-28} y={-58} width={56} height={116} rx={9} fill="#16181E" stroke={L} strokeWidth={4} /><rect x={-22} y={-48} width={44} height={92} rx={4} fill="#3A4A5A" /></g>
        <Roi who="luom" x={360} y={1640} s={2.3} quy chiTay t={[260, 1500]} p={[420, 1180]} gp={1} />
        <Oi k={0.25} /></g>}
      {/* 28c · nhà chị Nhỡn tối: chị ngồi mâm cơm một mình, cái bát úp, nhìn ra cửa */}
      {has("com") && <g><Nen c={["#2A2018", "#3A2C20", "#4A3828"]} y={1300} /><Quang x={540} y={300} r={900} k={0.55} c="#FFD27A" />
        <rect x={-300} y={-300} width={1680} height={1560} fill="#8A7A5A" opacity={0.55} /><rect x={700} y={420} width={300} height={760} fill="#141A2A" stroke={L} strokeWidth={8} /><path d="M700 420 L660 440 V1200 L700 1180Z" fill="#5A3A22" stroke={L} strokeWidth={5} />
        <rect x={60} y={500} width={260} height={180} fill="#2A2A30" stroke={L} strokeWidth={6} /><rect x={70} y={680} width={240} height={30} fill="#4A3A2A" stroke={L} strokeWidth={4} />
        <path d="M-300 1200 H1380 V2300 H-300Z" fill="#6A5440" />
        <Roi who="nhon" x={400} y={1760} s={2.2} quy e="sad" mieng="neutral" nhin={6} t={[300, 1800]} p={[500, 1800]} />
        <g transform="translate(520 1720)"><ellipse rx={300} ry={60} fill="#B88A3A" stroke={L} strokeWidth={6} /><ellipse cy={-8} rx={270} ry={48} fill="#D8A84A" stroke={L} strokeWidth={4} />
          <g transform="translate(-120 -24)"><path d="M-40 0 Q-40 -40 0 -40 Q40 -40 40 0Z" fill="#F2F2EA" stroke={L} strokeWidth={3} /></g>
          <g transform="translate(120 -24)"><path d="M-40 -40 Q-40 0 0 0 Q40 0 40 -40Z" fill="#F2F2EA" stroke={L} strokeWidth={3} /><ellipse cy={-40} rx={40} ry={8} fill="#E8E8DA" stroke={L} strokeWidth={3} /></g>
          <g transform="translate(10 -30)"><ellipse rx={60} ry={16} fill="#5A8A4A" stroke={L} strokeWidth={3} /></g></g>
        <Oi k={0.5} /></g>}
      {/* 29 · sáng sớm ở sân: Lượm ngồi sát chậu nhôm, hóa cái máy khâu giấy cùng lá sớ của mẹ */}
      {has("san") && (() => { const lua = interpolate(f, [0, 200, 300], [1, 0.8, 0.25], { extrapolateRight: "clamp" }); return <g><Hien gio="som" />
        <Roi who="luom" x={380} y={1880} s={2.4} quy e="sad" mat="xuong" mieng="neutral" nhin={5} t={[330, 1700]} p={[470, 1700]} />
        <ChauHoa x={720} y={1840} s={1.3} lua={lua} may />
        <LaSo x={650 + len(f, 0, 40, 0, 30)} y={1580 - len(f, 0, 40, 0, 60)} s={0.6} r={-20} tay mo={Math.max(0, 1 - f / 60)} />
        <Oi k={0.35} /></g>; })()}
      {/* 29b · máy khâu của mẹ trong nhà, nắng sớm, bánh đà đứng yên, bụi bay trong nắng */}
      {has("mayYen") && <g><g transform="translate(-60 -200) scale(1.2)"><Gian gio="sang" /></g>
        {vach(20).map((_, i) => <circle key={i} cx={100 + r01(i, 2) * 600 + Math.sin(f / 30 + i) * 20} cy={700 + r01(i, 3) * 900 - (f * 0.3) % 100} r={2 + r01(i, 4) * 3} fill="#FFF6D0" opacity={0.6} />)}
        <Oi k={0.3} /></g>}
      {/* 29c · gà gáy: Lượm ngồi bậc hiên nhìn hai bàn tay; chậu tro nguội; gà trống trên vại */}
      {has("ga") && <g><Hien gio="som" xe={false} />
        <GaTrong x={-40} y={1170} s={0.9} gay />
        <ChauHoa x={820} y={1880} s={1.0} lua={0} />
        <Roi who="luom" x={470} y={1940} s={2.5} quy e="sad" mat="xuong" mieng="neutral" nhin={0} t={[390, 1720]} p={[550, 1720]} dau={4} />
        <DaiToi y={380} h={820} k={0.55} /><Oi k={0.3} /></g>}
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  nhaMaNha: {
    label: "Nhà cấp bốn của người mẹ thợ may (dựng, Hà Nam): gian giữa tường vôi vàng, máy khâu chân đạp dưới cửa sổ song sắt, áo may dở treo dây, ban thờ mẹ mới lập có ảnh thờ, đèn thờ đỏ; ngoài hiên sân gạch đỏ, cây cau, xe ba gác; người đều vẽ sẵn",
    variants: { may: "hồi ức: bà mẹ đạp máy khâu", ngui: "hồi ức: mẹ cầm tay con ngửi, mắng", nhon: "tối, người chị khoanh tay trước sổ nợ, nói gắt", tui: "người con đứng trước ban thờ mẹ, người chị quay đi",
      nam: "đêm đèn thờ đỏ, người con nằm chiếu cạnh ban thờ", quay: "bật đèn: máy khâu phủ khăn, bánh đà còn quay, người con ngồi bật dậy", nhin: "người con ngồi bó gối nhìn ảnh mẹ", hien: "ban ngày, ngồi bậc hiên nghe điện thoại",
      com: "nhà người chị: ngồi mâm cơm một mình, bát úp", san: "sáng sớm, hóa máy khâu giấy và lá sớ trong chậu nhôm ở sân", mayYen: "máy khâu phủ khăn trong nắng sớm, đứng yên", ga: "gà gáy: người con ngồi bậc hiên nhìn tay, gà trống", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <NhaBg variant={v} />,
  },
};
export { AnhTho, MayKhauGiay };
