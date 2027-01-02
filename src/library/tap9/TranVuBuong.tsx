import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { DienThoai, DongHo, GiayChay, KiemRan, MaiTon, ManVideo, Nen, Oi, Quang, R, r01, useHas } from "./TranVuChung";
import { goDo, Loe } from "./TranVuGian";
import { L, len, Roi, vach, type P2 } from "./TranVuNguoi";

/* BUỒNG BÉ BÔNG (buồng nhỏ sau gian giữa: vách vôi hồng đất, giường gỗ kê sát vách, màn tuyn vén, đèn ngủ, bàn con có vỉ thuốc, nhiệt kế;
 * cửa buồng bên phải mở ra sân sau, xa xa là mái chợ và ngọn đèn đỏ đầu chợ). Kiếm treo trên vách ngay đầu giường (chỗ cái đinh ở x≈300, y≈700). */
const DINH: P2 = [300, 690];
type Gio = "dem" | "sang" | "bat" | "toi";
const Vach: React.FC<{ gio: Gio; kiem?: boolean; dinh?: boolean }> = ({ gio, kiem, dinh = true }) => {
  const f = useCurrentFrame(), toi = gio === "dem", sang = gio === "sang";
  const tuong = toi ? "#6A5654" : sang ? "#D8B4A4" : "#C8A296";
  return (
    <g>
      <Nen c={["#0E0C14", "#1A1620", "#241E28"]} y={1300} />
      <MaiTon y0={300} toi={!sang} thung={sang ? [[600, 150]] : []} />
      <path d="M-800 300 H1900 V1320 H-800Z" fill={tuong} stroke={L} strokeWidth={8} />
      {vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 6) * 1000} cy={420 + r01(i, 7) * 700} rx={70 + r01(i, 8) * 80} ry={24 + r01(i, 9) * 30} fill="#000" opacity={0.07} />)}
      {/* lịch, ảnh Bông đi học mẫu giáo, móc áo */}<g transform="translate(560 470)"><R x={-60} y={0} w={120} h={130} f="#F6F2E6" k={4} /><rect x={-60} y={0} width={120} height={34} fill="#2E6AB8" /><path d="M-40 70 H40 M-40 96 H30" stroke="#8A8A9A" strokeWidth={6} /></g>
      <g transform="translate(720 520)"><rect x={-56} y={-40} width={112} height={84} fill="#F2E6C8" stroke={L} strokeWidth={5} /><circle cx={-10} cy={0} r={16} fill="#F2CDB0" stroke={L} strokeWidth={2} /><path d="M-26 40 Q-10 18 6 40" fill="#F2D26A" /><path d="M-26 -8 Q-10 -24 6 -8" fill="#2A1E1C" /></g>
      <g transform="translate(140 470)"><path d="M0 0 V30" stroke={L} strokeWidth={4} /><path d="M-60 40 Q0 20 60 40 L50 200 H-50Z" fill="#E87A8A" stroke={L} strokeWidth={4} /></g>
      {/* đinh treo trên vách, sợi dây đỏ */}{dinh && <g><circle cx={DINH[0]} cy={DINH[1]} r={9} fill="#9AA0A8" stroke={L} strokeWidth={3} /><path d={`M${DINH[0]} ${DINH[1]} l4 4`} stroke="#E8ECF0" strokeWidth={2} /></g>}
      {kiem && <g><path d={`M${DINH[0]} ${DINH[1]} L${DINH[0] - 20} ${DINH[1] + 70} M${DINH[0]} ${DINH[1]} L${DINH[0] + 20} ${DINH[1] + 70}`} stroke="#C8242A" strokeWidth={4} /><KiemRan x={DINH[0]} y={DINH[1] + 70 + 0.5 * 700} s={0.5} bong={toi ? 0.2 : 0.4} /></g>}
      {/* cửa buồng phải, mở ra sân sau */}<g><rect x={880} y={500} width={260} height={820} fill={toi ? "#0E1424" : sang ? "#C8DCE8" : "#24304A"} stroke={L} strokeWidth={8} />{sang && <Quang x={1000} y={900} r={500} k={0.6} c="#FFF2D0" />}<path d="M880 500 L840 520 V1340 L880 1320Z" fill="#5A4A3A" stroke={L} strokeWidth={6} /></g>
      {/* nền gạch đỏ cũ */}<path d="M-800 1320 H1900 V2300 H-800Z" fill={toi ? "#5A3A32" : "#A8654E"} />{vach(12).map((_, i) => <path key={i} d={`M${-800 + i * 220} 2300 L${220 + i * 66} 1320`} stroke={toi ? "#3E2620" : "#86503E"} strokeWidth={4} />)}{[1400, 1520, 1690, 1920].map((y) => <path key={y} d={`M-800 ${y} H1900`} stroke={toi ? "#3E2620" : "#86503E"} strokeWidth={4} />)}
      {gio === "bat" && <g><rect x={420} y={320} width={260} height={24} rx={12} fill="#FFFDF6" stroke={L} strokeWidth={4} /><Quang x={550} y={600} r={900} k={0.55} c="#FFFBEA" /></g>}
      {toi && <Quang x={900} y={1000} r={700} k={0.12 + 0.02 * Math.sin(f / 7)} c="#6A8ACC" />}
    </g>
  );
};
/** giường gỗ kê sát vách, chiếu, gối hoa, màn tuyn vén hai bên: gốc = mép trước mặt giường bên trái */
const Giuong: React.FC<{ x: number; y: number; w?: number; toi?: boolean }> = ({ x, y, w = 760, toi }) => (
  <g strokeLinejoin="round">
    <path d={`M${x} ${y - 520} V${y + 200}`} stroke={L} strokeWidth={34} /><path d={`M${x} ${y - 520} V${y + 200}`} stroke="#6A3E22" strokeWidth={24} />
    <path d={`M${x + 10} ${y - 520} Q${x + 60} ${y - 300} ${x + 30} ${y - 60}`} stroke="#EEF2F4" strokeWidth={30} opacity={toi ? 0.35 : 0.6} fill="none" /><path d={`M${x + w - 10} ${y - 520} Q${x + w - 60} ${y - 300} ${x + w - 30} ${y - 60}`} stroke="#EEF2F4" strokeWidth={30} opacity={toi ? 0.35 : 0.6} fill="none" />
    <path d={`M${x - 10} ${y - 60} H${x + w + 10} L${x + w + 40} ${y} H${x - 40}Z`} fill="#D8C08A" stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${x + i * (w / 14)} ${y - 58} L${x - 30 + i * ((w + 60) / 14)} ${y - 2}`} stroke="#B89A5A" strokeWidth={3} />)}
    <rect x={x - 40} y={y} width={w + 80} height={90} fill="#7A4A2A" stroke={L} strokeWidth={7} /><path d={`M${x - 30} ${y + 30} H${x + w + 30}`} stroke="#5A321A" strokeWidth={5} />
    {[x - 30, x + w + 10].map((c) => <rect key={c} x={c} y={y + 90} width={30} height={110} fill="#5A321A" stroke={L} strokeWidth={5} />)}
    <path d={`M${x + w} ${y - 520} V${y + 200}`} stroke={L} strokeWidth={34} /><path d={`M${x + w} ${y - 520} V${y + 200}`} stroke="#6A3E22" strokeWidth={24} />
  </g>
);
/** bé Bông nằm, đầu bên trái trên gối hoa, đắp chăn mỏng: gốc = đỉnh đầu; s ~ cỡ Roi */
const BongNam: React.FC<{ x: number; y: number; s: number; sot?: boolean; ngu?: boolean }> = ({ x, y, s, sot, ngu = true }) => {
  const f = useCurrentFrame(), th = Math.sin(f / 18) * 3 * s;
  return <g>
    <g transform={`translate(${x - 30 * s} ${y + 30 * s}) scale(${s})`}><path d="M-20 -60 Q-30 40 0 60 H120 Q150 0 120 -70Z" fill="#F4E6E0" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <circle key={i} cx={10 + i * 22} cy={-20 + (i % 2) * 30} r={7} fill="#E87A8A" />)}</g>
    <Roi who={sot ? "bongSot" : "bong"} x={x + 300 * s} y={y + 50 * s} s={s} ng={-90} e="sad" mat={ngu ? "nham" : "mo"} mieng="sad" khongT khongP />
    {sot && <g transform={`translate(${x + 40 * s} ${y + 60 * s}) scale(${s})`}><ellipse cx={0} cy={0} rx={10} ry={6} fill="#E86A6A" opacity={0.5} /><ellipse cx={0} cy={62} rx={10} ry={6} fill="#E86A6A" opacity={0.5} /></g>}
    <path d={`M${x + 120 * s} ${y - 10 * s + th} Q${x + 260 * s} ${y - 50 * s + th} ${x + 420 * s} ${y - 20 * s} L${x + 440 * s} ${y + 120 * s} H${x + 110 * s}Z`} fill="#8AB8D8" stroke={L} strokeWidth={4 * s / 2} />
    {vach(6).map((_, i) => <circle key={i} cx={x + (150 + i * 45) * s} cy={y + (40 + (i % 2) * 30) * s} r={6 * s} fill="#F6F2E6" opacity={0.8} />)}
  </g>;
};
/** bàn con: vỉ thuốc đã bóc hết, nhiệt kế, cốc nước, đèn ngủ: gốc = giữa mặt bàn */
const BanCon: React.FC<{ x: number; y: number; s?: number; den?: boolean }> = ({ x, y, s = 1, den = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-150 0 V180 M150 0 V180" stroke={L} strokeWidth={18} /><path d="M-150 0 V180 M150 0 V180" stroke="#8A5A32" strokeWidth={10} /><rect x={-170} y={-20} width={340} height={26} fill="#9A6A3E" stroke={L} strokeWidth={6} />
    {den && <g transform="translate(110 -20)"><Quang x={0} y={-80} r={200} k={0.6} c="#FFC870" /><path d="M-24 0 H24 L16 -16 H-16Z" fill="#E8E0D0" stroke={L} strokeWidth={4} /><path d="M0 -16 V-70" stroke={L} strokeWidth={5} /><path d="M-40 -60 L-26 -110 H26 L40 -60Z" fill="#F6D890" stroke={L} strokeWidth={4} /></g>}
    <g transform="translate(-90 -26) rotate(-8)"><rect x={-44} y={-18} width={88} height={36} rx={6} fill="#D8DCE0" stroke={L} strokeWidth={3} />{vach(4).map((_, i) => <circle key={i} cx={-30 + i * 20} cy={0} r={7} fill="#F6F8FA" stroke="#9AA0A8" strokeWidth={2} />)}</g>
    <g transform="translate(-10 -24) rotate(4)"><rect x={-40} y={-6} width={80} height={12} rx={6} fill="#F6F8FA" stroke={L} strokeWidth={3} /><rect x={-40} y={-3} width={50} height={6} fill="#E84A4A" /></g>
    <g transform="translate(30 -20)"><path d="M-16 0 L-20 -56 H20 L16 0Z" fill="#DDEEF6" stroke={L} strokeWidth={3} opacity={0.9} /></g>
  </g>
);
/** cảnh nhìn từ trong buồng ra cửa: sân sau, rặng tre, xa xa mái chợ tôn và cột đèn đỏ đầu chợ. sang = buổi sáng */
const RaCua: React.FC<{ sang?: boolean }> = ({ sang }) => {
  const f = useCurrentFrame();
  return <g>
    <Nen c={sang ? ["#9AB8D0", "#D8E4EA", "#EEE6D6"] : ["#060A16", "#0E1428", "#1A1E34"]} y={1200} />
    {!sang && vach(26).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={r01(i, 3) * 700 + 200} r={2 + r01(i, 4) * 2} fill="#FFF8DC" opacity={0.5} />)}
    {/* đồng, rặng tre */}<path d="M-300 1000 H1380 V1300 H-300Z" fill={sang ? "#8AAA6A" : "#14202A"} />{vach(9).map((_, i) => <path key={i} d={`M${-100 + i * 150} 1000 q30 -260 ${-20 + (i % 3) * 30} -420`} stroke={sang ? "#4A7A3A" : "#0C1418"} strokeWidth={18} fill="none" />)}
    {/* MÁI CHỢ xa: dãy mái tôn thấp, cột đèn đỏ */}<g transform="translate(560 1000)">{vach(5).map((_, i) => <path key={i} d={`M${-260 + i * 110} 0 V-60 L${-210 + i * 110} -100 L${-160 + i * 110} -60 V0Z`} fill={sang ? "#9AA4AC" : "#2A3240"} stroke={L} strokeWidth={4} />)}<path d="M-280 -40 H300" stroke={sang ? "#6A747C" : "#1A202A"} strokeWidth={8} />
      <path d="M140 0 V-230" stroke={L} strokeWidth={10} /><circle cx={140} cy={-240} r={14} fill="#FF3A2A" /><Quang x={140} y={-240} r={140} k={sang ? 0.4 : 0.95 + 0.05 * Math.sin(f / 4)} c="#FF4A3A" /></g>
    <path d="M-300 1300 H1380 V2300 H-300Z" fill={sang ? "#B8A888" : "#2A2420"} />
  </g>;
};

const Buong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 4 · buồng đêm: Bông nằm sốt, mẹ ngồi mép giường quạt; trên bàn con, điện thoại đang gọi video với bố (mũ bảo hộ, công trường bên Hàn) */}
      {has("video") && <g><Vach gio="dem" /><Giuong x={120} y={1260} /><BongNam x={190} y={1100} s={1.3} sot /><Roi who="me" x={640} y={1460} s={1.9} quy e="sad" mieng="sad" nhin={-6} tham t={[560 + Math.sin(f / 5) * 20, 1170]} p={[700, 1300]} /><g transform={`translate(${560 + Math.sin(f / 5) * 20} 1170) rotate(${-20 + Math.sin(f / 5) * 12})`}><path d="M0 0 L-30 -90 Q0 -110 30 -90Z" fill="#E8D090" stroke={L} strokeWidth={4} /></g>
        <BanCon x={250} y={1540} s={1.1} den /><DienThoai x={430} y={1340} s={0.62} r={-6} sang={0.5}><ManVideo /></DienThoai><Oi k={0.5} /></g>}
      {/* 4b · cận bé Bông nằm, khăn ướt trên trán, má đỏ; tay mẹ áp trán */}
      {has("sot") && <g><g transform="translate(-200 -600) scale(1.6)"><Vach gio="dem" /><Giuong x={120} y={1260} /></g><BongNam x={330} y={1120} s={2.4} sot /><g transform="translate(560 1060)"><path d="M0 0 Q60 -10 120 -60" stroke={L} strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M0 0 Q60 -10 120 -60" stroke="#5E7894" strokeWidth={34} fill="none" strokeLinecap="round" /><ellipse cx={-14} cy={4} rx={30} ry={22} fill="#D6A47E" stroke={L} strokeWidth={4} /></g><Quang x={400} y={1150} r={500} k={0.2} c="#FFB070" /><Oi k={0.5} /></g>}
      {/* 4d · sáng sớm: mẹ ngồi mép giường, mắt đỏ, thâm quầng; Bông ngủ sau lưng */}
      {has("meDo") && <g><Vach gio="sang" /><Giuong x={120} y={1260} /><BongNam x={190} y={1100} s={1.3} /><Roi who="me" x={560} y={1900} s={3.2} quy e="sad" mat="xuong" mieng="sad" tham them={{ skin: "#D09A78" }} t={[470, 1660]} p={[650, 1660]} /><g fill="#D84A4A" opacity={0.35}><ellipse cx={540 - 15 * 3.2} cy={1900 - 300 * 3.2 + 2 * 3.2 + 76 * 3.2} rx={20} ry={8} /><ellipse cx={540 + 15 * 3.2} cy={1900 - 300 * 3.2 + 2 * 3.2 + 76 * 3.2} rx={20} ry={8} /></g><Oi k={0.3} /></g>}
      {/* 10 · thầy Sâm (khăn xếp, áo the) treo kiếm lên vách đầu giường, tay kia cầm tờ giấy vàng đang cháy; mẹ chắp tay sau */}
      {has("treo") && <g><Vach gio="toi" kiem={f > 30} /><Giuong x={120} y={1260} /><BongNam x={190} y={1100} s={1.3} sot />{f <= 30 && <KiemRan x={len(f, 0, 30, 340, 300)} y={len(f, 0, 30, 1180, 1110)} s={0.5} />}<Roi who="sam" x={580} y={1560} s={2.1} e="determined" mieng="neutral" nhin={-6} gt={-1} t={[DINH[0] + 10, f > 30 ? 860 : len(f, 0, 30, 800, 760)]} p={[580, 1120]} /><GiayChay x={580} y={1120} s={0.8} /><Roi who="me" x={800} y={1600} s={2.0} e="sad" mieng="sad" nhin={-6} t={[780, 1120]} p={[820, 1120]} /><Oi k={0.4} /></g>}
      {/* 10b · thầy chỉ lên thanh kiếm treo, dặn mẹ (kiếm chuôi rắn ngóc lên rõ) */}
      {has("dan") && <g><g transform="translate(-60 -300) scale(1.3)"><Vach gio="toi" kiem /><Giuong x={120} y={1260} /></g><Roi who="sam" x={660} y={1900} s={2.8} e="determined" mieng="neutral" nhin={-7} gt={-1} t={[330, 880]} p={[740, 1500]} /><Roi who="me" x={980} y={1960} s={2.7} e="sad" mieng="sad" nhin={-7} t={[940, 1500]} p={[1010, 1500]} /><Oi k={0.4} /></g>}
      {/* 11 · đêm: mẹ và Khuyên nằm chiếu dưới đất cạnh giường; Bông trên giường; đồng hồ gần ba giờ; kiếm treo đầu giường */}
      {has("ngu") && <g><Vach gio="dem" kiem /><DongHo x={600} y={430} s={0.7} h={2} m={50} /><Giuong x={120} y={1260} /><BongNam x={190} y={1100} s={1.3} sot /><path d="M-40 1440 H1120 L1180 1820 H-100Z" fill="#D8C08A" stroke={L} strokeWidth={5} /><BanCon x={980} y={1380} s={0.7} /><g><Roi who="me" x={760} y={1560} s={1.6} ng={-90} e="neutral" mat="nham" mieng="neutral" khongT khongP /><path d="M380 1490 Q560 1470 780 1500 L790 1630 H370Z" fill="#9A7AA8" stroke={L} strokeWidth={4} /><Roi who="khuyen" x={1080} y={1720} s={1.6} ng={-90} e="neutral" mat="nham" mieng="neutral" khongT khongP /><path d="M700 1650 Q880 1630 1100 1660 L1110 1790 H690Z" fill="#7AA48A" stroke={L} strokeWidth={4} /></g><Oi k={0.55} /></g>}
      {/* 12 · đêm thứ ba, canh ba: "keng", mẹ bật đèn; thanh kiếm nằm dưới nền, mũi quay thẳng ra cửa; mẹ, Khuyên bật dậy */}
      {has("keng") && <g><Vach gio={f > 8 ? "bat" : "dem"} /><DongHo x={600} y={430} s={0.7} h={3} m={0} /><Giuong x={120} y={1260} /><BongNam x={190} y={1100} s={1.3} sot /><KiemRan x={760} y={1470} s={0.46} r={-90} bong={0.5} /><Loe x={700} y={1470} a={0} s={0.8} /><Roi who="me" x={330} y={1720} s={2.0} quy e="surprised" mat="to" mieng="neutral" nhin={6} tham /><Roi who="khuyen" x={130} y={1740} s={1.9} quy e="surprised" mat="to" mieng="neutral" nhin={7} /><Oi k={0.35} /></g>}
      {/* 12b · cận vách: cái đinh vẫn còn nguyên trên vách; thanh kiếm nằm dưới nền */}
      {has("dinh") && <g><g transform="translate(-300 -700) scale(2)"><Vach gio="bat" dinh={false} /></g><g transform="translate(540 640) scale(3)"><circle r={9} fill="#9AA0A8" stroke={L} strokeWidth={3} /><path d="M-3 -3 l6 6" stroke="#E8ECF0" strokeWidth={2} /></g><Quang x={540} y={640} r={160} k={0.35} c="#FFFFFF" /><path d="M-300 1260 H1380 V2300 H-300Z" fill="#A8654E" /><path d="M-300 1260 H1380" stroke={L} strokeWidth={8} />{[1380, 1560].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#86503E" strokeWidth={5} />)}<KiemRan x={1000} y={1420} s={0.92} r={-90} bong={0.5} /><Oi k={0.35} /></g>}
      {/* 12c · từ sau chuôi kiếm nhìn theo mũi: ra cửa buồng, qua sân, tới mái chợ và ngọn đèn đỏ đầu chợ */}
      {has("cua") && <g><RaCua /><path fillRule="evenodd" d="M-300 -300 H1380 V1420 H-300Z M300 420 H780 V1400 H300Z" fill="#C8A296" stroke={L} strokeWidth={8} /><MaiTon y0={260} /><path d="M300 420 H780 V1400 H300Z" fill="none" stroke="#5A4A3A" strokeWidth={22} /><path d="M780 420 L900 380 V1460 L780 1400Z" fill="#5A4A3A" stroke={L} strokeWidth={6} />
        <rect x={340} y={300} width={200} height={24} rx={12} fill="#FFFDF6" stroke={L} strokeWidth={4} /><Quang x={440} y={500} r={700} k={0.35} c="#FFFBEA" /><path d="M-300 1400 H1380 V2300 H-300Z" fill="#A8654E" />{vach(9).map((_, i) => <path key={i} d={`M${-600 + i * 260} 2300 L${360 + i * 45} 1400`} stroke="#86503E" strokeWidth={4} />)}{[1460, 1560, 1720, 1960].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#86503E" strokeWidth={4} />)}
        <KiemRan x={540} y={1390} s={0.44} r={180} bong={0.6} /><Oi k={0.4} /></g>}
      {/* 12d · sáng ra: kiếm lại nằm dưới nền, mũi vẫn chỉ ra cửa; Khuyên ngồi xổm nhìn, tay còn sợi dây đỏ */}
      {has("sang") && <g><Vach gio="sang" /><Giuong x={120} y={1260} /><BongNam x={190} y={1100} s={1.3} sot /><KiemRan x={820} y={1480} s={0.46} r={-90} bong={0.4} /><Roi who="khuyen" x={420} y={1720} s={2.2} quy e="surprised" mieng="neutral" nhin={7} t={[540, 1420]} p={[580, 1430]} /><Oi k={0.3} /></g>}
      {/* 13 · mẹ áp điện thoại vào tai, mặt tái (giọng thầy qua điện thoại) */}
      {has("nghe") && <g><g transform="translate(-60 -300) scale(1.3)"><Vach gio="bat" /><Giuong x={120} y={1260} /></g><Roi who="me" x={540} y={2150} s={3.6} e="surprised" mat="to" mieng="sad" tham them={{ skin: "#D8B49A" }} nhin={-3} t={[400, 1600]} p={[740, 1220]} gp={1} /><g transform="translate(752 1190) rotate(14)"><rect x={-30} y={-60} width={60} height={120} rx={10} fill="#16181E" stroke={L} strokeWidth={5} /></g><Oi k={0.4} /></g>}
      {/* 27 · đêm: mẹ ngồi một mình trên giường, giơ điện thoại gọi video sang Hàn (mặt bố ở màn, quay về phía mẹ) */}
      {has("goi") && <g><Vach gio="dem" /><Giuong x={120} y={1260} /><Roi who="me" x={440} y={1560} s={2.4} quy e="sad" mieng="sad" mat="xuong" tham nhin={6} t={[600, 1250]} p={[680, 1250]} /><DienThoai x={640} y={1180} s={0.3} r={-8} sang={0.9}><ManVideo im /></DienThoai><Roi who="me" x={440} y={1560} s={2.4} quy chiTay t={[600, 1250]} p={[680, 1250]} /><Oi k={0.55} /></g>}
    </g>
  );
};

export const BUONG_BG: Record<string, BgTap> = {
  tranVuBuong: {
    label: "Buồng bé gái trong nhà cấp bốn mái tôn: vách vôi hồng đất, giường gỗ kê sát vách (bé nằm sốt, khăn ướt trên trán), màn tuyn vén, bàn con có vỉ thuốc, nhiệt kế, đèn ngủ; cửa buồng phải mở ra sân sau, xa là mái chợ và đèn đỏ đầu chợ; kiếm đồng rắn quấn treo vách đầu giường",
    variants: { video: "mẹ ngồi quạt, điện thoại gọi video với bố đội mũ bảo hộ", sot: "cận bé sốt khăn ướt", meDo: "sáng, mẹ mắt đỏ ngồi mép giường", treo: "thầy treo kiếm lên vách, đốt giấy vàng", dan: "thầy chỉ kiếm dặn mẹ", ngu: "đêm, mẹ và chị nằm chiếu dưới đất, đồng hồ gần ba giờ",
      keng: "canh ba, bật đèn, kiếm nằm dưới nền mũi ra cửa", dinh: "cận đinh còn nguyên, kiếm dưới nền", cua: "nhìn theo mũi kiếm ra cửa tới mái chợ, đèn đỏ", sang: "sáng, kiếm lại nằm dưới nền", nghe: "mẹ áp điện thoại vào tai, mặt tái", goi: "mẹ ngồi một mình gọi video đêm" },
    render: (v) => <Buong variant={v} />,
  },
};
