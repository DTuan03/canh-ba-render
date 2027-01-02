import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Bao, BuiBay, Chu, KhanTay, Nen, Oi, Quang, R, r01, To, Troi, useHas } from "./DoiTienChung";
import { L, len, Roi, useNoi, vach } from "./DoiTienNguoi";

/* NHÀ ỐNG CỦA BÀ THÌA VÀ LANH ven đường làng (dựng): gian trước lát gạch men, tường sơn xanh cốm, ban thờ nhỏ treo vách có ảnh bố Lanh,
 * lịch tờ, quạt cây, ti vi cũ, bộ bàn ghế gỗ, cửa xếp sắt mở ra đường; buồng trong có giường, màn tuyn.
 * Bảng màu: xanh cốm nhạt, gỗ nâu, đèn tuýp trắng ban ngày; đêm đèn ngủ vàng cam. */

/** ảnh thờ bố Lanh (người đàn ông trẻ, áo sơ mi trắng): gốc = tâm */
const AnhBo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-60} y={-78} width={120} height={156} fill="#4A2A18" stroke={L} strokeWidth={6} /><rect x={-48} y={-66} width={96} height={132} fill="#D8D2C2" /><path d="M-34 66 Q-32 22 0 18 Q32 22 34 66Z" fill="#F2F0EA" stroke="#5A5048" strokeWidth={2} /><circle cy={-10} r={24} fill="#C8B49A" stroke="#5A5048" strokeWidth={2} /><path d="M-24 -18 Q-22 -40 0 -40 Q22 -40 24 -18 Q12 -30 0 -28 Q-12 -30 -24 -18Z" fill="#2A2420" /><path d="M-9 -10 h6 m6 0 h6 M-6 6 h12" stroke="#5A5048" strokeWidth={2} /></g>
);
/** gian trước nhà nhìn vào trong: toi (đêm đèn ngủ) */
const Phong: React.FC<{ toi?: boolean; ban?: boolean; thang?: string; ngay?: number }> = ({ toi, ban = true, thang = "THÁNG MƯỜI", ngay = 12 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={toi ? ["#10141A", "#182028", "#1E262E"] : ["#B8D2A8", "#C4DAB2", "#B0C89C"]} y={1300} />
      <path d="M-300 -300 H1380 V260 H-300Z" fill={toi ? "#0E1216" : "#E8E8E0"} /><path d="M-300 260 H1380" stroke={L} strokeWidth={8} />
      {/* ban thờ nhỏ treo vách, ảnh bố */}<g transform="translate(540 640)"><rect x={-180} y={60} width={360} height={30} fill="#7A3A1E" stroke={L} strokeWidth={5} /><path d="M-160 90 L-130 160 M160 90 L130 160" stroke="#5A2A14" strokeWidth={12} /><AnhBo x={0} y={-30} s={0.95} /><g transform="translate(110 60)"><path d="M-26 0 Q-28 -30 0 -32 Q28 -30 26 0Z" fill="#C8962E" stroke={L} strokeWidth={4} />{[-6, 6].map((c) => <path key={c} d={`M${c} -32 V-80`} stroke="#B8282A" strokeWidth={3} />)}</g><g transform="translate(-120 60)"><ellipse cy={-6} rx={30} ry={8} fill="#D8A84A" stroke={L} strokeWidth={3} />{vach(3).map((_, i) => <circle key={i} cx={-14 + i * 14} cy={-20} r={10} fill={["#E8A020", "#5AA040", "#E8C030"][i]} stroke={L} strokeWidth={2} />)}</g>{toi && <Quang x={0} y={0} r={200} k={0.4} c="#FF6A4A" />}</g>
      {/* lịch tờ: tháng Chạp */}<g transform="translate(860 520)"><R x={-70} y={0} w={140} h={170} f="#F6F2E6" k={4} /><rect x={-70} y={0} width={140} height={40} fill="#C8282E" /><Chu x={0} y={30} s={20} c="#FFF" a="middle" b={800} w={thang.length > 10 ? 124 : undefined}>{thang}</Chu><Chu x={0} y={130} s={70} c="#C8282E" a="middle" b={800}>{ngay}</Chu></g>
      {/* cửa sổ song sắt trái */}<g><rect x={30} y={460} width={220} height={330} fill={toi ? "#0A0E18" : "#9ACBE8"} stroke={L} strokeWidth={8} />{vach(6).map((_, i) => <path key={i} d={`M${60 + i * 32} 464 V786`} stroke="#3A4450" strokeWidth={7} />)}</g>
      {/* ti vi cũ trên kệ */}<g transform="translate(860 1100)"><rect x={-130} y={0} width={260} height={150} fill="#6A4A2A" stroke={L} strokeWidth={5} /><rect x={-110} y={-150} width={220} height={150} rx={12} fill="#2A2A30" stroke={L} strokeWidth={5} /><rect x={-94} y={-136} width={188} height={120} rx={8} fill={toi ? "#14181E" : "#3A4A5A"} /></g>
      {/* quạt cây */}<g transform="translate(140 1250)"><path d="M0 0 V-300" stroke="#E8E4DA" strokeWidth={8} /><ellipse rx={60} ry={12} fill="#E8E4DA" stroke={L} strokeWidth={4} /><circle cy={-360} r={70} fill="#DDE4EA" stroke={L} strokeWidth={5} opacity={0.9} /><g transform={`translate(0 -360) rotate(${toi ? 0 : f * 30})`}>{[0, 120, 240].map((a) => <ellipse key={a} cy={-30} rx={16} ry={30} fill="#7AB4D8" transform={`rotate(${a})`} opacity={0.75} />)}</g></g>
      {/* nền gạch men */}<path d="M-300 1260 H1380 V2300 H-300Z" fill={toi ? "#1E2226" : "#D8D2C4"} />{vach(9).map((_, i) => <path key={i} d={`M-300 ${1280 + i * i * 12} H1380`} stroke={toi ? "#14181C" : "#B8B2A4"} strokeWidth={3} />)}{vach(14).map((_, i) => <path key={`d${i}`} d={`M${540 + (i - 7) * 90} 1260 L${540 + (i - 7) * 320} 2300`} stroke={toi ? "#14181C" : "#B8B2A4"} strokeWidth={3} />)}
      {ban && <g transform="translate(540 1420)"><path d="M-220 0 L-180 -60 H180 L220 0Z" fill="#8A5A32" stroke={L} strokeWidth={5} /><rect x={-220} y={0} width={440} height={24} fill="#6A4228" stroke={L} strokeWidth={5} />{[-190, 190].map((c) => <path key={c} d={`M${c} 24 V150`} stroke="#5A3420" strokeWidth={16} />)}<g transform="translate(120 -40)"><ellipse rx={50} ry={12} fill="#E8E4DA" stroke={L} strokeWidth={3} /><path d="M-14 -10 V-60 H14 V-10" fill="#C8302A" stroke={L} strokeWidth={3} /></g></g>}
      {!toi && <Quang x={540} y={200} r={700} k={0.25} c="#F2F8FF" />}
    </g>
  );
};
/** buồng trong ban đêm: giường gỗ, màn tuyn buông, đèn ngủ */
const Buong: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#0E1014", "#181A20", "#22242A"]} y={1300} />
      <path d="M-300 1200 H1380 V2300 H-300Z" fill="#1A1C20" />
      <g transform="translate(860 520)"><circle r={30} fill="#FFC870" /><Quang x={0} y={0} r={500} k={0.55 + 0.04 * Math.sin(f / 9)} c="#FFA850" /></g>
      {/* giường */}<g transform="translate(540 1500)"><rect x={-480} y={-80} width={960} height={80} fill="#5A3420" stroke={L} strokeWidth={6} /><rect x={-500} y={0} width={1000} height={60} fill="#4A2A18" stroke={L} strokeWidth={6} />{[-480, 480].map((c) => <path key={c} d={`M${c} -80 V-700`} stroke="#4A2A18" strokeWidth={22} />)}
        <path d="M-470 -90 Q0 -110 470 -90 V-70 H-470Z" fill="#7A6A8A" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <path key={i} d={`M${-440 + i * 160} -94 q60 -20 120 0`} stroke="#5A4A6A" strokeWidth={4} fill="none" />)}</g>
      {/* gối, chăn */}<g transform="translate(300 1400)"><ellipse rx={130} ry={40} fill="#E8E0D0" stroke={L} strokeWidth={5} /></g>
    </g>
  );
};
/** màn tuyn trắng buông trùm giường (lớp trên) */
const Man: React.FC = () => <g opacity={0.35}><path d="M40 760 H1040 V1430 H40Z" fill="#E8EEF4" />{vach(30).map((_, i) => <path key={i} d={`M${50 + i * 34} 760 V1430`} stroke="#FFF" strokeWidth={2} />)}{vach(20).map((_, i) => <path key={`n${i}`} d={`M40 ${780 + i * 34} H1040`} stroke="#FFF" strokeWidth={2} />)}</g>;
/** xe tải nhỏ thùng bạt xanh nhìn ngang (đầu xe bên trái): gốc = giữa đáy */
const XeTai: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-120} y={-360} width={520} height={260} fill="#3E7AB8" stroke={L} strokeWidth={6} />{vach(6).map((_, i) => <path key={i} d={`M${-100 + i * 84} -356 V-104`} stroke="#2E5A8A" strokeWidth={4} />)}
    <path d="M-360 -100 V-280 Q-350 -330 -300 -330 H-130 V-100Z" fill="#E8E4DA" stroke={L} strokeWidth={6} /><path d="M-330 -200 V-280 Q-320 -310 -290 -310 H-200 V-200Z" fill="#9AC4E0" stroke={L} strokeWidth={4} />
    <rect x={-380} y={-110} width={800} height={40} fill="#3A3A40" stroke={L} strokeWidth={5} />{[-260, 260].map((c) => <g key={c}><circle cx={c} cy={-50} r={60} fill="#1A1A1E" stroke={L} strokeWidth={6} /><circle cx={c} cy={-50} r={26} fill="#8A8E96" /></g>)}
  </g>
);

const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant), vo = Math.max(0, Math.sin(f / 4)) * 14;
  return (
    <g>
      {/* 4 · tháng Mười: Lanh ngồi bệt cạnh túi đồ mang về từ nhà máy (áo công nhân thò ra), ánh chiều qua cửa sổ */}
      {has("lanh") && <g><Phong ban={false} /><Quang x={140} y={620} r={500} k={0.4} c="#FFD8A0" />
        <g transform="translate(720 1640)"><path d="M-120 0 Q-140 -160 -60 -220 H80 Q150 -160 130 0Z" fill="#E8E8F0" stroke={L} strokeWidth={5} opacity={0.92} /><path d="M-50 -220 Q-30 -300 0 -220 M40 -220 Q60 -300 80 -220" stroke={L} strokeWidth={6} fill="none" /><path d="M-60 -200 Q0 -260 70 -200 L60 -140 H-50Z" fill="#4A78A8" stroke={L} strokeWidth={4} /><rect x={-20} y={-190} width={40} height={30} fill="#3E6E9E" stroke={L} strokeWidth={3} /></g>
        <Roi who="lanhNha" x={380} y={1760} s={2.5} ngoi e="sad" mat="xuong" mieng="sad" nhin={5} cui={6} t={[300, 1600]} p={[470, 1600]} /><Oi k={0.35} /></g>}
      {/* 4b · chú Ổn (áo da) sang, đặt bao tải nhỏ lên bàn; bà Thìa ngồi ghế; Lanh đứng nhìn */}
      {has("on") && <g><Phong /><Roi who="ba" x={180} y={1640} s={1.9} e="neutral" mieng="neutral" nhin={6} ng={-4} cui={6} /><Roi who="lanhNha" x={360} y={1660} s={2.0} e="neutral" mieng="neutral" nhin={6} />
        <Bao x={len(f, 0, 30, 760, 640)} y={len(f, 0, 30, 1320, 1370)} s={0.55} /><Roi who="on" x={820} y={1720} s={2.35} flip e="happy" mat="cuoi" mieng="happy" nhin={-6} p={[len(f, 0, 30, 760, 640), 1260]} gp={-1} /><Oi k={0.3} /></g>}
      {/* 4c · cận chú Ổn cười, vỗ vỗ bao tiền trên bàn */}
      {has("onGan") && <g><g transform="translate(-300 -500) scale(1.45)"><Phong /></g><Bao x={700} y={1720} s={1.1} /><Roi who="on" x={340} y={2220} s={4.0} e="happy" mat="cuoi" mieng="happy" o={noi} nhin={6} t={[200, 1700]} p={[660, 1520 - vo]} gp={1} /><Oi k={0.35} /></g>}
      {/* 17c · đêm: bà Thìa ngủ trong màn, gói khăn tay bốn triệu đặt cạnh gối */}
      {has("ngu") && <g><Buong /><g transform="translate(800 1380) rotate(-90)"><Roi who="ba" x={0} y={0} s={1.5} e="neutral" mat="nham" mieng="neutral" t={[60, -170]} p={[70, -220]} /></g><KhanTay x={260} y={1300} s={0.45} /><path d="M380 1400 Q700 1330 1000 1400 L1000 1430 H380Z" fill="#8A6A7A" stroke={L} strokeWidth={4} /><Man /><Oi k={0.55} /></g>}
      {/* 18 · bữa tối: mâm cơm dưới nền, bà gắp thức ăn cho Lanh; Lanh cúi mặt không nói */}
      {has("com") && <g><g transform="translate(0 -100)"><Phong toi ban={false} thang="THÁNG CHẠP" ngay={18} /></g><Quang x={540} y={700} r={700} k={0.5} c="#FFD8A0" />
        <g transform="translate(540 1600)"><ellipse rx={300} ry={70} fill="#B8862A" stroke={L} strokeWidth={6} />{[[-140, -10, "#E8E4DA"], [0, -24, "#5AA040"], [130, -6, "#C8783A"], [-60, 20, "#E8E4DA"]].map(([x, y, c], i) => <g key={i}><ellipse cx={x as number} cy={y as number} rx={60} ry={18} fill="#F2F0EA" stroke={L} strokeWidth={3} /><ellipse cx={x as number} cy={(y as number) - 6} rx={44} ry={12} fill={c as string} /></g>)}</g>
        <Roi who="ba" x={250} y={1760} s={2.2} ngoi e="neutral" mieng="neutral" nhin={6} ng={-4} cui={4} p={[460, 1540]} gp={1} /><Roi who="lanhNha" x={830} y={1760} s={2.2} ngoi flip e="sad" mat="xuong" mieng="sad" nhin={-3} cui={10} t={[720, 1560]} /><Oi k={0.45} /></g>}
      {/* 25b · trước nhà: người mua lái chiếc xe tải đi; chú Ổn đứng cúi đầu bên cửa xếp */}
      {has("xe") && <g><Troi g="som" y={1200} /><g opacity={0.85}>{vach(6).map((_, i) => <rect key={i} x={-100 + i * 200} y={640 - r01(i, 2) * 140} width={180} height={600} fill={["#C8C0A8", "#B8C4B0", "#D2B8A0"][i % 3]} stroke={L} strokeWidth={5} />)}</g><path d="M-300 1200 H1380 V2300 H-300Z" fill="#8A8A88" /><path d="M-300 1300 H1380" stroke="#C8C4B8" strokeWidth={8} />
        <XeTai x={len(f, 0, 240, 600, 200)} y={1500} s={0.95} /><Roi who="on" x={880} y={1760} s={2.3} flip e="sad" mat="xuong" mieng="sad" cui={12} nhin={-2} tham /><Oi k={0.35} /></g>}
      {/* 27 · bà Thìa xếp quần áo vào bọc vải, dọn sang nhà Lanh */}
      {has("don") && <g><Phong ban={false} thang="THÁNG GIÊNG" ngay={8} /><g transform="translate(560 1560)"><path d="M-180 0 Q-200 -120 -100 -160 Q0 -190 100 -160 Q200 -120 180 0 Q0 20 -180 0Z" fill="#5A6A9A" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <circle key={i} cx={-120 + i * 60} cy={-80 + (i % 2) * 30} r={16} fill="#F2E6C8" opacity={0.7} />)}<path d="M-60 -170 Q0 -230 60 -170" stroke="#5A6A9A" strokeWidth={22} fill="none" /></g>
        <Roi who="ba" x={330} y={1760} s={2.4} quy e="neutral" mat="xuong" mieng="neutral" nhin={5} ng={-6} cui={6} t={[420, 1480]} p={[480, 1460]} /><Roi who="lanhNha" x={850} y={1720} s={2.3} flip e="sad" mieng="neutral" nhin={-6} p={[700, 1440]} /><Oi k={0.3} /></g>}
      {/* 27b · hôm Lanh vào nhà máy mới: bà vuốt phẳng tờ hai nghìn cháy góc, dúi vào túi áo công nhân của Lanh */}
      {has("tui") && <g><g transform="translate(-300 -500) scale(1.45)"><Phong ban={false} thang="THÁNG GIÊNG" ngay={8} /></g>
        <Roi who="lanhCN" x={760} y={2100} s={3.4} flip e="sad" mieng="sad" nhin={-6} cui={6} /><g transform="translate(690 1490) rotate(-4)"><To x={0} y={len(f, 10, 60, -40, 20)} m="2" s={0.42} r={-80} chay /><rect x={-40} y={0} width={80} height={90} fill="#3E6E9E" stroke={L} strokeWidth={4} /></g>
        <Roi who="ba" x={280} y={2120} s={3.4} e="sad" mieng="sad" nhin={6} ng={-3} cui={6} t={[330, 1700]} p={[680, len(f, 10, 60, 1430, 1490)]} gp={1} /><Oi k={0.3} /></g>}
      <BuiBay n={10} c={has("ngu") || has("com") ? "#FFD8A0" : "#FFFFFF"} />
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  doiTienNha: {
    label: "Nhà ống ven đường làng của bà cụ và cháu gái (tường xanh cốm, ban thờ nhỏ có ảnh người bố, lịch tháng Chạp, ti vi cũ, quạt cây); buồng đêm giường màn tuyn; trước nhà xe tải; người vẽ sẵn",
    variants: { lanh: "cô gái mất việc ngồi bệt cạnh túi đồ nhà máy", on: "người áo da đặt bao tiền lên bàn, bà cụ và cô gái nhìn", onGan: "cận người áo da cười vỗ bao tiền", ngu: "đêm bà cụ ngủ trong màn, gói khăn tay cạnh gối", com: "mâm cơm tối, bà gắp cho cháu, cháu cúi mặt",
      xe: "trước nhà, xe tải bị lái đi, người áo da cúi đầu", don: "bà cụ xếp đồ vào bọc vải dọn nhà", tui: "bà cụ dúi tờ tiền vào túi áo công nhân của cháu", noi: "người chính mở miệng theo giọng cảnh" },
    render: (v) => <Nha variant={v} />,
  },
};
