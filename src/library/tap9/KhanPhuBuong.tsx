import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhTho, BanThoNho, Chieu, Chu, DaiToi, DenVang, DienThoai, Giuong, GO, HoaCuc, KhanGap, KhanMo, LoDauGio, Oi, Quang, Ruong, useHas, vach } from "./KhanPhuChung";
import { KhanHoMat, KhanKin, L, Roi, useMocCuoi, useNoi } from "./KhanPhuNguoi";

/* BUỒNG BÀ TỊNH (nhà quê Nam Định, làng ven sông, dựng): tường vôi vàng cũ loang, xà gỗ, cửa sổ gỗ bên trái nhìn ra sân có cau, cửa buồng bên phải ra nhà ngoài.
 * BÓNG ĐÈN SỢI ĐỐT treo dây giữa buồng (đèn vàng là bảng màu chính). Giường gỗ chiếu cói, gối hoa, màn gió hồng vén; đầu giường: lọ dầu gió xanh, phích, quạt nan.
 * BAN THỜ NHỎ treo tường bên phải, RƯƠNG GỖ NÂU dưới gầm ban thờ. Chiếu trải sàn giữa buồng (chỗ Nhi quỳ). Lịch tờ, ảnh cũ, nón treo đinh, đôi dép.
 * Người: bà Tịnh ngồi trên giường (y≈1316), Nhi quỳ trên chiếu (y≈1580). */
const VOI = "#C9A872", VOI_D = "#A8884E", GACH = "#9A5A3A";

/** nền buồng: g = den (đèn vàng) | dem (tối, trăng xanh qua cửa sổ) | som (sáng sớm, ánh cửa sổ xanh nhạt) · ruongMo/ruongKhoa/ruongKhan · giuongKhan: khăn gấp tư trên gối · sanBa: qua cửa sổ thấy bà nhặt rau */
/** tờ lịch buồng theo mạch truyện: 5 CN (Nhi lấy khăn) → 7 T3 (bà xem bình luận, mở rương) → 26 CN (ba tuần sau, bà dạy đội) → 29 T4 (tang, Nhi ngủ buồng bà) */
const lichCua = (v: string): [string, string] => /\bruong\b/.test(v) ? ["5", "Chủ nhật"] : /\b(baNhin|ruongBa)\b/.test(v) ? ["7", "Thứ ba"] : /\b(tang|tangMen|tangLien|tangNhi|ngu|sang|thu)\b/.test(v) ? ["29", "Thứ tư"] : ["26", "Chủ nhật"];
const Nen: React.FC<{ g?: "den" | "dem" | "som"; ruongMo?: number; ruongKhoa?: boolean; ruongKhan?: boolean; giuongKhan?: boolean; sanBa?: boolean; khongGiuong?: boolean; lich?: [string, string] }> = ({ g = "den", ruongMo = 0, ruongKhoa = true, ruongKhan = true, giuongKhan, sanBa, khongGiuong, lich = ["26", "Chủ nhật"] }) => {
  const f = useCurrentFrame(), dem = g === "dem", som = g === "som";
  const tuong = dem ? "#4A4038" : som ? "#D8C8A0" : VOI, san = dem ? "#3A2A24" : som ? "#A86A48" : GACH;
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1600} fill={tuong} />
    {/* vôi loang, vết ố */}{[[120, 900, 90], [700, 300, 70], [960, 1000, 110], [400, 1100, 60]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#000" opacity={0.06} />)}
    <rect x={-300} y={-300} width={1680} height={340} fill={dem ? "#2A2018" : "#6A4A2A"} /><rect x={-300} y={20} width={1680} height={34} fill={GO} stroke={L} strokeWidth={4} />{[200, 540, 880].map((c) => <rect key={c} x={c - 16} y={-300} width={32} height={330} fill="#4A2E1C" stroke={L} strokeWidth={3} />)}
    {/* cửa sổ gỗ trái: ngoài là sân, cau */}
    <g><rect x={60} y={420} width={250} height={330} fill={dem ? "#16203A" : som ? "#C8DCE0" : "#8AA890"} stroke={L} strokeWidth={6} />
      {!dem && <g><rect x={60} y={620} width={250} height={130} fill={som ? "#9AB0A0" : "#7A8A5A"} /><path d="M230 750 Q236 600 226 460" stroke="#6A5A3A" strokeWidth={10} fill="none" />{vach(5).map((_, i) => <path key={i} d={`M226 460 q${Math.cos(i * 1.3) * 60} ${-20 + Math.sin(i) * 30} ${Math.cos(i * 1.3) * 90} ${20 + Math.sin(i) * 36}`} stroke="#3E7A3E" strokeWidth={9} fill="none" />)}
        {sanBa && <g>{/* bà ngồi nhặt rau ngoài sân, lưng còng, rổ rau bên cạnh */}<Roi who="ba" x={150} y={736} s={0.5} quy e="neutral" mieng="neutral" mat="xuong" cui={22} dau={16} nhin={-3} t={[128, 690]} p={[172, 692]} /><path d="M100 740 Q106 700 150 700 Q194 700 200 740Z" fill="#8AA050" stroke={L} strokeWidth={3} /><path d="M106 716 H194" stroke="#C8A040" strokeWidth={3} /></g>}
        <Quang x={185} y={560} r={260} k={som ? 0.5 : 0.25} c="#FFF6D0" /></g>}
      {dem && <g><circle cx={240} cy={500} r={34} fill="#F4F0D8" /><Quang x={240} y={500} r={200} k={0.5} c="#C8DCFF" /></g>}
      {[0, 1, 2].map((i) => <path key={i} d={`M${122 + i * 62} 420 V750`} stroke="#3A2414" strokeWidth={8} />)}<rect x={60} y={420} width={250} height={330} fill="none" stroke="#5A3A20" strokeWidth={16} />
      {/* rèm vải hoa vén hai bên */}<path d="M40 400 Q60 560 30 760 L-10 760 Q10 560 -10 400Z" fill="#B86A6A" stroke={L} strokeWidth={3} /><path d="M330 400 Q310 560 340 760 L380 760 Q360 560 380 400Z" fill="#B86A6A" stroke={L} strokeWidth={3} /></g>
    {/* cửa buồng phải ra nhà ngoài */}
    <rect x={880} y={300} width={260} height={960} fill={dem ? "#14100E" : som ? "#9A8A6A" : "#5A3A22"} stroke={L} strokeWidth={6} /><rect x={860} y={290} width={30} height={980} fill={GO} stroke={L} strokeWidth={4} /><path d="M860 290 H1140" stroke={GO} strokeWidth={30} />
    {!dem && <Quang x={1000} y={800} r={300} k={0.18} c={som ? "#DCE8F0" : "#FFC070"} />}
    {/* lịch tờ, ảnh cũ, nón treo */}
    <g transform="translate(440 520)"><rect x={-60} y={-110} width={120} height={160} fill="#F2E8D0" stroke={L} strokeWidth={3} /><rect x={-60} y={-110} width={120} height={40} fill="#B8242A" /><Chu x={0} y={-82} s={18} c="#FFF" a="middle" b={800}>THÁNG CHẠP</Chu><Chu x={0} y={0} s={54} c="#1E1E22" a="middle" b={900}>{lich[0]}</Chu><Chu x={0} y={32} s={14} c="#6A6A6A" a="middle" b={600}>{lich[1]}</Chu><path d="M-40 -130 V-110 M40 -130 V-110" stroke={L} strokeWidth={3} /></g>
    <g transform="translate(600 560)"><rect x={-70} y={-50} width={140} height={100} fill="#3A2414" stroke={L} strokeWidth={4} /><rect x={-58} y={-38} width={116} height={76} fill="#B8B0A0" /><path d="M-30 38 Q-30 -10 -10 -14 Q10 -10 10 38 M14 38 Q14 -4 34 -8 Q50 -4 50 38" fill="#6A5A50" opacity={0.6} /><circle cx={-10} cy={-22} r={11} fill="#C8A890" opacity={0.7} /><circle cx={34} cy={-18} r={10} fill="#C8A890" opacity={0.7} /></g>
    <g transform="translate(780 440)"><path d="M-90 40 Q0 -70 90 40Z" fill="#E1C68A" stroke={L} strokeWidth={4} /><path d="M-70 36 Q0 -40 70 36" stroke="#C4A766" strokeWidth={3} fill="none" /><circle cy={-66} r={5} fill={L} /></g>
    {/* ban thờ nhỏ và rương dưới gầm */}
    <BanThoNho x={720} y={790} s={0.72} sang={!dem} />
    {/* sàn gạch đỏ */}
    <rect x={-300} y={1250} width={1680} height={1200} fill={san} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${1280 + i * i * 12} H1380`} stroke="#000" strokeOpacity={0.13} strokeWidth={4} />)}{vach(8).map((_, i) => <path key={i} d={`M${i * 160 - 100} 1250 L${i * 200 - 350} 2300`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}
    <Ruong x={720} y={1470} s={0.82} mo={ruongMo} khoa={ruongKhoa} trong={ruongKhan} toi={dem} />
    {/* giường trái: màn gió vén, gối, chăn, đầu giường: dầu gió, phích, quạt */}
    {!khongGiuong && <g><path d="M-40 60 Q0 700 -30 1320 L-120 1320 Q-90 700 -120 60Z" fill="#E8A8B0" stroke={L} strokeWidth={3} opacity={0.9} />
      <Giuong x={-60} y={1480} w={640} goi chan khan={giuongKhan} toi={dem} />
      <g transform="translate(40 1180)"><rect x={-40} y={0} width={80} height={14} fill={GO} stroke={L} strokeWidth={3} /><LoDauGio x={-14} y={0} s={0.7} /><path d="M20 0 V-80 H52 V0Z" fill="#B8382A" stroke={L} strokeWidth={3} /><rect x={24} y={-90} width={24} height={12} fill="#3A3A3E" /></g>
      <path d="M470 1300 L420 1240 Q470 1210 520 1240Z" fill="#D8B878" stroke={L} strokeWidth={3} /></g>}
    {/* chiếu trải sàn giữa, đôi dép */}
    <Chieu q={[[260, 1400], [920, 1400], [1060, 1820], [160, 1820]]} n={16} v="#B8302A" c={dem ? "#9A8A60" : "#D8BE84"} />
    <g transform="translate(1000 1500)">{[0, 46].map((c) => <path key={c} d={`M${c} 0 Q${c - 16} -40 ${c + 4} -80 Q${c + 24} -40 ${c} 0Z`} fill="#4A3A5A" stroke={L} strokeWidth={3} />)}</g>
    {/* bóng đèn sợi đốt treo giữa buồng */}
    {!dem && !som && <DenVang x={560} y={54} dai={240} s={0.9} />}
    {dem && <DenVang x={560} y={54} dai={240} s={0.9} k={0} />}
    {som && <g><DenVang x={560} y={54} dai={240} s={0.9} k={0} /><path d="M60 420 L-300 1200 L-300 1900 L310 740Z" fill="#FFF6E0" opacity={0.12} /></g>}
    {dem && <rect x={-300} y={-300} width={1680} height={2600} fill="#0A1020" opacity={0.3} />}
    {/* bụi trong ánh đèn */}{!dem && vach(14).map((_, i) => <circle key={i} cx={300 + ((i * 97) % 500) + Math.sin(f / 30 + i) * 14} cy={200 + ((i * 131 + f) % 900)} r={2 + (i % 3)} fill="#FFE8B0" opacity={0.35} />)}
  </g>;
};

const BuongBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Buong", variant), moc = useMocCuoi("Buong", variant, 90);
  const BA_Y = 1316, NHI_Y = 1590;
  const LICH = lichCua(variant);
  /** bà ngồi trên giường trái, Nhi quỳ trên chiếu, mặt đối mặt; khan: tren (bà đang hạ khăn mở xuống đầu Nhi, còn hở tóc), kin (khăn phủ kín), khong (chưa khăn), nhac (bà nhấc lên) */
  const DoiKhan = ({ khan, oBa = 0, matNhi = "xuong" as const, eNhi = "neutral" as const, lay, dt = true, eBa = "neutral" as const, matBa = "xuong" as const, nuocMat }: { khan: "tren" | "kin" | "khong" | "nhac" | "tay"; oBa?: number; matNhi?: "mo" | "xuong" | "nham" | "to"; eNhi?: "neutral" | "sad" | "surprised"; lay?: boolean; dt?: boolean; eBa?: "neutral" | "happy" | "sad"; matBa?: "mo" | "xuong" | "cuoi"; nuocMat?: boolean }) => {
    const tay: [number, number] = khan === "nhac" ? [570, 930] : khan === "tay" ? [580, 1470] : [585, 1170], tay2: [number, number] = khan === "nhac" ? [700, 920] : khan === "tay" ? [700, 1480] : [690, 1160];
    return <g>
      <Roi who="ba" x={370} y={BA_Y} s={1.5} ngoi e={eBa} mieng="neutral" mat={matBa} o={oBa} nhin={6} dau={8} cui={6} t={tay} p={tay2} gt={-1} gp={1} />
      <Roi who="nhi" x={640} y={NHI_Y} s={1.55} quy e={eNhi} mieng="neutral" mat={matNhi} nhin={-5} flip dau={khan === "kin" ? 4 : 0} t={[560, 1500]} p={[720, 1500]} nuocMat={nuocMat} />
      {khan === "tren" && <KhanMo x={640} y={1150} s={0.75} r={-4} lay />}
      {khan === "kin" && <KhanKin x={640} y={NHI_Y} s={1.55} quy lay={lay} />}
      {khan === "nhac" && <KhanMo x={635} y={930} s={0.7} r={-6} />}
      {khan === "tay" && <KhanGap x={640} y={1490} s={0.8} />}
      <Roi who="ba" x={370} y={BA_Y} s={1.5} ngoi chiTay t={tay} p={tay2} gt={-1} gp={1} />
      {dt && <DienThoai x={820} y={1660} s={0.55} r={82} man="toi" />}
    </g>;
  };
  return (
    <g>
      {/* 1 + bìa · đêm, đèn vàng: bà ngồi mép giường hai tay cầm khăn đỏ mở, Nhi quỳ tóc nâu, điện thoại úp trên chiếu; bà đặt khăn lên đầu cháu */}
      {(has("mo") || has("bia")) && (() => { const b = has("bia"), dy = b ? -330 : 0; return <g>
        <g transform={`translate(0 ${dy})`}><Nen lich={LICH} /><DoiKhan khan="tren" oBa={has("noi") ? noi : 0} /></g>
        {b && <DaiToi y={1080} h={900} k={0.5} />}<Oi k={0.45} /></g>; })()}
      {/* 2c · cận bà Tịnh nhìn (mặt hiền, không chửi): buồng mờ sau, đèn vàng */}
      {has("baNhin") && <g><g transform="translate(-200 -700) scale(1.6)"><Nen lich={LICH} /></g><Roi who="ba" x={480} y={2300} s={3.2} e="neutral" mieng="neutral" mat="mo" nhin={-2} dau={-3} t={[300, 1760]} p={[660, 1760]} /><Oi k={0.5} /></g>}
      {/* 5 · Nhi quỳ bên rương dưới gầm ban thờ, khẽ nâng nắp; qua cửa sổ thấy bà nhặt rau ngoài sân */}
      {has("ruong") && !has("ruongBa") && <g><Nen lich={LICH} ruongMo={0.75} sanBa khongGiuong={false} />
        <Roi who="nhi" x={520} y={1640} s={1.5} quy e="neutral" mieng="neutral" mat="mo" nhin={6} dau={6} cui={8} t={[600, 1340]} p={[700, 1300]} />
        <Oi k={0.45} /></g>}
      {/* 9c · bà quỳ bên rương mở, khăn vẫn gấp tư ở chỗ cũ; đèn vàng */}
      {has("ruongBa") && <g><Nen lich={LICH} ruongMo={0.8} />
        <Roi who="ba" x={500} y={1660} s={1.55} quy e="neutral" mieng="neutral" mat="xuong" nhin={6} cui={14} dau={12} t={[600, 1360]} p={[700, 1320]} />
        <Oi k={0.45} /></g>}
      {/* 11 · chiều: Nhi đứng ở cửa buồng cúi đầu; bà ngồi mép giường, khăn đỏ mở trên đùi */}
      {has("cua") && !has("cuaBa") && <g><Nen lich={LICH} />
        <Roi who="ba" x={300} y={BA_Y} s={1.5} ngoi e="neutral" mieng="neutral" mat="mo" nhin={8} t={[330, 1200]} p={[420, 1200]} gt={-1} gp={1} /><KhanMo x={400} y={1190} s={0.7} r={6} /><Roi who="ba" x={300} y={BA_Y} s={1.5} ngoi chiTay t={[330, 1200]} p={[420, 1200]} gt={-1} gp={1} />
        <Roi who="nhi" x={940} y={1430} s={1.45} e="sad" mieng="sad" mat="xuong" o={has("noi") ? noi : 0} nhin={-6} cui={16} dau={12} flip t={[880, 1300]} p={[1000, 1300]} />
        <Oi k={0.45} /></g>}
      {/* 11b · cận bà: khăn mở trên đùi, mặt hiền nghiêm, nói "Vào đây. Quỳ xuống." */}
      {has("cuaBa") && <g><g transform="translate(-100 -900) scale(1.9)"><Nen lich={LICH} /></g>
        <Roi who="ba" x={520} y={2400} s={3.2} e="neutral" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={3} dau={2} t={[320, 1900]} p={[760, 1900]} /><KhanMo x={540} y={1900} s={1.5} r={3} /><Roi who="ba" x={520} y={2400} s={3.2} chiTay t={[320, 1900]} p={[760, 1900]} />
        <Oi k={0.5} /></g>}
      {/* 12b · bà đặt khăn KÍN lên đầu Nhi: không hở mắt; hai tay bà trên đỉnh khăn */}
      {has("doi") && <g><Nen lich={LICH} /><DoiKhan khan="kin" oBa={has("noi") ? noi : 0} /><Oi k={0.45} /></g>}
      {/* 12d · Nhi dưới khăn kín, lưng thẳng, hai tay đặt lên gối; bà ngồi bên trên giường chỉnh vai cháu (góc nhìn từ phía cửa, Nhi bên trái) */}
      {has("ngoiThang") && <g><Nen lich={LICH} khongGiuong />
        <Roi who="ba" x={760} y={1600} s={1.5} quy e="neutral" mieng="neutral" mat="xuong" nhin={-6} dau={-6} flip t={[560, 1372]} p={[630, 1400]} />
        <Roi who="nhi" x={420} y={NHI_Y} s={1.6} quy e="neutral" mieng="neutral" mat="nham" t={[340, 1530]} p={[500, 1530]} />
        <KhanKin x={420} y={NHI_Y} s={1.6} quy />
        <Roi who="ba" x={760} y={1600} s={1.5} quy chiTay t={[560, 1300]} p={[640, 1340]} flip />
        <Oi k={0.45} /></g>}
      {/* 13 · Nhi ngồi dưới khăn, vai rung; bà đặt tay lên đỉnh khăn (cận hai người) */}
      {has("rung") && !has("rungBa") && <g><g transform="translate(-300 -500) scale(1.45)"><Nen lich={LICH} /><DoiKhan khan="kin" lay dt={false} /></g><Oi k={0.5} /></g>}
      {/* 13b · cận bà, tay trên đỉnh khăn, nói: mặt hiền nghiêm, mắt nhìn xuống cháu */}
      {has("rungBa") && <g><g transform="translate(-200 -800) scale(1.8)"><Nen lich={LICH} khongGiuong /></g>
        <KhanKin x={760} y={2460} s={2.6} quy lay />
        <Roi who="ba" x={360} y={2200} s={2.9} e="neutral" mieng="neutral" mat="xuong" o={has("noi") ? noi : 0} nhin={8} dau={10} cui={10} t={[280, 1900]} p={[640, 1620]} gp={1} />
        <Oi k={0.5} /></g>}
      {/* 13c · cận bà cười khẽ "Bà mừng": mắt cười, tay vẫn trên khăn */}
      {has("mung") && <g><g transform="translate(-300 -900) scale(2)"><Nen lich={LICH} /></g>
        <KhanKin x={860} y={2500} s={2.6} quy />
        <Roi who="ba" x={420} y={2300} s={3.1} e="happy" mieng="happy" mat="cuoi" o={has("noi") ? noi * 0.6 : 0} nhin={6} dau={6} t={[300, 1960]} p={[720, 1700]} gp={1} />
        <Oi k={0.5} /></g>}
      {/* 14 · bà tự tay nhấc khăn khỏi đầu cháu (khăn mở trên hai tay), Nhi ngẩng mặt mắt ướt; rồi gấp tư */}
      {has("gap") && <g><Nen lich={LICH} /><DoiKhan khan={f < moc ? "nhac" : "tay"} oBa={has("noi") ? noi : 0} matNhi="mo" eNhi="sad" nuocMat matBa="mo" dt={false} /><Oi k={0.45} /></g>}
      {/* 15 · hôm sau: như cảnh 1, thêm Khương đứng góc cửa cầm điện thoại quay (bà nghiêng mặt đi) */}
      {has("quay") && !has("quayGan") && <g><Nen lich={LICH} /><DoiKhan khan="tren" dt={false} />
        <Roi who="khuong" x={960} y={1500} s={1.4} e="neutral" mieng="neutral" mat="xuong" nhin={-7} flip t={[900, 1300]} p={[960, 1280]} /><DienThoai x={930} y={1285} s={0.42} r={-6} man="quay" /><Roi who="khuong" x={960} y={1500} s={1.4} chiTay flip t={[900, 1300]} p={[960, 1280]} />
        <Oi k={0.45} /></g>}
      {/* 15b · từ sau vai Khương: điện thoại to ở tiền cảnh đang quay (khung hình: bà nghiêng mặt, cháu quỳ), buồng mờ phía sau */}
      {has("quayGan") && <g><g transform="translate(-200 -500) scale(1.4)"><Nen lich={LICH} /><DoiKhan khan="tren" dt={false} /></g>
        <rect x={-300} y={-300} width={1680} height={2600} fill="#1A1008" opacity={0.3} />
        <g transform="translate(210 2400) scale(3.4)" strokeLinejoin="round">{/* Khương quay lưng, qua vai: vai áo, cổ, tóc đen phủ kín gáy, hai tai */}
          <path d="M-160 0 Q-170 -200 -60 -232 L60 -232 Q170 -200 160 0Z" fill="#2A3450" stroke={L} strokeWidth={3} /><path d="M-60 -232 Q0 -214 60 -232" stroke="#000" strokeOpacity={0.25} strokeWidth={3} fill="none" />
          <path d="M-24 -268 Q-26 -230 -40 -226 H40 Q26 -230 24 -268Z" fill="#DCAE88" stroke={L} strokeWidth={3} />
          {[-54, 54].map((ex) => <ellipse key={ex} cx={ex} cy={-302} rx={10} ry={15} fill="#DCAE88" stroke={L} strokeWidth={3} />)}
          <path d="M-52 -268 Q-60 -386 0 -388 Q60 -386 52 -268 Q28 -252 0 -252 Q-28 -252 -52 -268Z" fill="#1E1A1E" stroke={L} strokeWidth={3} />
          {[-34, -14, 8, 30].map((x) => <path key={x} d={`M${x} -376 q${x / 5} 60 ${x / 4} 118`} stroke="#3A3440" strokeWidth={2.4} fill="none" />)}
        </g>
        <DienThoai x={560} y={1500} s={1.5} r={-4} man="quay" />
        <Oi k={0.5} /></g>}
      {/* 16c · Khương nhìn máy (màn trắng xóa) rồi nhìn bà: Khương cận trái, bà và Nhi phía sau */}
      {has("khuongNhin") && <g><g transform="translate(-100 -300) scale(1.25)"><Nen lich={LICH} /><DoiKhan khan="tren" dt={false} /></g>
        <Roi who="khuong" x={300} y={2300} s={3} e="surprised" mieng="neutral" mat="to" nhin={5} dau={4} t={[280, 1720]} p={[560, 1700]} /><DienThoai x={420} y={1680} s={0.9} r={-8} man="trang" /><Roi who="khuong" x={300} y={2300} s={3} chiTay t={[280, 1720]} p={[560, 1700]} />
        <Oi k={0.5} /></g>}
      {/* 16d · cận Khương thì thào, điện thoại trong tay, màn đã rõ lại */}
      {has("khuongNoi") && <g><g transform="translate(-300 -800) scale(1.8)"><Nen lich={LICH} /></g>
        <Roi who="khuong" x={620} y={2400} s={3.3} e="sad" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={-6} dau={-4} t={[400, 1900]} p={[820, 1960]} /><DienThoai x={400} y={1860} s={0.8} r={-12} man="quay" /><Roi who="khuong" x={620} y={2400} s={3.3} chiTay t={[400, 1900]} p={[820, 1960]} />
        <Oi k={0.5} /></g>}
      {/* 20 · đêm bà mất: buồng tối, trăng lạnh qua cửa sổ, Nhi nằm trên giường bà đắp chăn; rương khóa, ổ khóa đồng */}
      {has("ngu") && <g><Nen lich={LICH} g="dem" ruongKhoa ruongMo={0} />
        <g><Roi who="nhi" x={520} y={1320} s={1.3} ng={-90} e="neutral" mieng="neutral" mat="nham" khongT khongP /><path d="M160 1330 Q170 1230 260 1222 L560 1226 Q600 1260 600 1330Z" fill="#6A3A4A" stroke={L} strokeWidth={4} /><path d="M180 1290 H580" stroke="#8A5A6A" strokeWidth={4} /></g>
        <Quang x={180} y={560} r={400} k={0.35} c="#9AB8E8" />
        <Oi k={0.55} /></g>}
      {/* 20c · sáng sớm: Nhi ngồi dậy trên giường bà, hai tay ôm khăn gấp tư, nhìn sang rương vẫn khóa */}
      {has("sang") && <g><Nen lich={LICH} g="som" ruongKhoa />
        <Roi who="nhi" x={330} y={BA_Y} s={1.5} ngoi e="sad" mieng="neutral" mat="mo" nhin={8} dau={6} t={[380, 1130]} p={[470, 1130]} gt={-1} gp={1} /><KhanGap x={430} y={1150} s={0.7} /><Roi who="nhi" x={330} y={BA_Y} s={1.5} ngoi chiTay t={[380, 1130]} p={[470, 1130]} gt={-1} gp={1} />
        <Oi k={0.4} /></g>}
      {/* 11c · Nhi đã quỳ trước mặt bà, bà cầm khăn mở trên đùi, nói "Bà chỉ bảo con một việc. Con đội ngược rồi." */}
      {has("quy") && <g><Nen lich={LICH} />
        <Roi who="ba" x={300} y={BA_Y} s={1.5} ngoi e="neutral" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={8} dau={4} t={[330, 1200]} p={[420, 1200]} gt={-1} gp={1} /><KhanMo x={400} y={1190} s={0.7} r={6} /><Roi who="ba" x={300} y={BA_Y} s={1.5} ngoi chiTay t={[330, 1200]} p={[420, 1200]} gt={-1} gp={1} />
        <Roi who="nhi" x={640} y={NHI_Y} s={1.55} quy e="sad" mieng="sad" mat="xuong" nhin={-5} cui={14} dau={8} flip t={[560, 1500]} p={[720, 1500]} />
        <Oi k={0.45} /></g>}
      {/* 19 · đám tang (buồng bà, ban ngày, đèn tắt): ảnh thờ + hoa cúc trắng trên ban thờ nhỏ, nhang; chị Liên khăn tang quỳ bên rương mở ôm bó áo hầu; bà Mến ngồi ghế; Nhi khăn tang đứng ở cửa */}
      {(has("tang") && !has("tangMen") && !has("tangLien") && !has("tangNhi")) && <g><Nen lich={LICH} g="som" ruongMo={0.85} ruongKhan={false} />
        <AnhTho x={720} y={780} s={0.5} /><HoaCuc x={600} y={790} s={0.5} trang /><HoaCuc x={840} y={790} s={0.5} trang />
        <g transform="translate(330 1480)"><rect x={-90} y={-220} width={180} height={20} fill={GO} stroke={L} strokeWidth={3} />{[-80, 70].map((c) => <path key={c} d={`M${c} -200 V0`} stroke={GO} strokeWidth={14} />)}<rect x={-100} y={-400} width={20} height={200} fill={GO} /><rect x={80} y={-400} width={20} height={200} fill={GO} /></g>
        <Roi who="men" x={330} y={1480} s={1.4} ngoi e="neutral" mieng="neutral" mat="mo" nhin={8} dau={2} t={[360, 1300]} p={[430, 1300]} gt={-1} gp={1} />
        <Roi who="lienTang" x={560} y={1680} s={1.5} quy e="sad" mieng="sad" mat="xuong" nhin={6} cui={10} dau={8} t={[520, 1420]} p={[680, 1420]} /><g transform="translate(600 1400)"><path d="M-90 20 Q-80 -40 -40 -50 H60 Q100 -40 90 20Z" fill="#C8241E" stroke={L} strokeWidth={4} /><path d="M-86 0 Q0 -14 86 0" stroke="#E8C24A" strokeWidth={4} fill="none" /><path d="M-70 -30 H70" stroke="#C8A030" strokeWidth={14} /></g><Roi who="lienTang" x={560} y={1680} s={1.5} quy chiTay t={[520, 1420]} p={[680, 1420]} />
        <Roi who="nhiTang" x={960} y={1430} s={1.45} e="sad" mieng="neutral" mat="mo" nhin={-8} dau={-4} flip t={[900, 1250]} p={[1010, 1250]} />
        <Oi k={0.45} /></g>}
      {/* 19b · cận bà Mến ngồi ghế trong buồng tang, nói (hiền, nghiêm) */}
      {has("tangMen") && <g><g transform="translate(-100 -800) scale(1.8)"><Nen lich={LICH} g="som" ruongMo={0.85} ruongKhan={false} /></g>
        <Roi who="men" x={520} y={2400} s={3.1} e="neutral" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={4} dau={2} t={[340, 2000]} p={[700, 2000]} />
        <Oi k={0.5} /></g>}
      {/* 19c · cận chị Liên khăn tang ôm bó áo hầu, mắt ướt, nói */}
      {has("tangLien") && <g><g transform="translate(-300 -900) scale(1.9)"><Nen lich={LICH} g="som" ruongMo={0.85} ruongKhan={false} /></g>
        <Roi who="lienTang" x={560} y={2500} s={3.3} e="sad" mieng="sad" mat="mo" o={has("noi") ? noi : 0} nhin={2} cui={6} dau={4} t={[380, 1900]} p={[760, 1900]} nuocMat /><g transform="translate(570 1880)"><path d="M-200 40 Q-180 -80 -90 -100 H130 Q220 -80 200 40Z" fill="#C8241E" stroke={L} strokeWidth={5} /><path d="M-190 0 Q0 -30 190 0" stroke="#E8C24A" strokeWidth={6} fill="none" /><path d="M-150 -60 H150" stroke="#C8A030" strokeWidth={30} /></g><Roi who="lienTang" x={560} y={2500} s={3.3} chiTay t={[380, 1900]} p={[760, 1900]} />
        <Oi k={0.5} /></g>}
      {/* 19d · Nhi khăn tang đứng ở cửa buồng, nói nhanh "Khăn thì không." */}
      {has("tangNhi") && <g><g transform="translate(-700 -800) scale(1.8)"><Nen lich={LICH} g="som" ruongMo={0.85} ruongKhan={false} /></g>
        <Roi who="nhiTang" x={520} y={2450} s={3.2} e="determined" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={-6} dau={-3} t={[360, 2160]} p={[700, 2140]} />
        <Oi k={0.5} /></g>}
      {/* 6b-phụ: Nhi thử trùm khăn hở mắt trước gương trong buồng (không dùng) */}
      {has("thu") && <g><Nen lich={LICH} /><Roi who="nhi" x={540} y={1600} s={1.6} e="happy" mieng="neutral" mat="mo" /><KhanHoMat x={540} y={1600} s={1.6} /><Oi k={0.45} /></g>}
    </g>
  );
};

export const BUONG_BG: Record<string, BgTap> = {
  khanPhuBuong: {
    label: "Buồng bà Tịnh (dựng, Nam Định): tường vôi vàng, bóng đèn sợi đốt treo dây, giường chiếu cói trái (bà ngồi y≈1316), ban thờ nhỏ treo tường phải, rương gỗ dưới gầm, chiếu giữa (Nhi quỳ y≈1590)",
    variants: { bia: "bìa: bà đặt khăn đỏ lên đầu cháu, điện thoại úp", mo: "cảnh 1 như bìa", quy: "Nhi quỳ trước bà, khăn mở trên đùi bà", tang: "đám tang: chị Liên ôm áo bên rương, bà Mến ghế, Nhi ở cửa", tangMen: "cận bà Mến nói", tangLien: "cận chị Liên khăn tang", tangNhi: "Nhi khăn tang ở cửa nói", baNhin: "cận bà Tịnh nhìn, mặt hiền", ruong: "Nhi quỳ nâng nắp rương, bà nhặt rau ngoài cửa sổ", ruongBa: "bà quỳ bên rương mở, khăn vẫn gấp tư", cua: "Nhi đứng cửa cúi đầu, bà ngồi giường khăn trên đùi", cuaBa: "cận bà, khăn mở trên đùi", doi: "bà đội khăn kín lên đầu Nhi", ngoiThang: "Nhi dưới khăn kín lưng thẳng, bà chỉnh vai", rung: "Nhi dưới khăn vai rung, tay bà trên đỉnh khăn", rungBa: "cận bà tay trên khăn, nói", mung: "cận bà cười khẽ", gap: "bà nhấc khăn, gấp tư đặt vào tay Nhi", quay: "Khương quay clip hai", quayGan: "từ sau vai Khương, điện thoại to", khuongNhin: "Khương nhìn máy trắng xóa", khuongNoi: "cận Khương thì thào", ngu: "đêm bà mất, Nhi ngủ giường bà, rương khóa", sang: "sáng sớm Nhi ôm khăn nhìn rương", noi: "người chính mở miệng theo giọng" },
    render: (v) => <BuongBg variant={v} />,
  },
};
