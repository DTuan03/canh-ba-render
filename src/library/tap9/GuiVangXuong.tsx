import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, Quang, R, r01, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { L, len, Ng, Roi, useNoi, vach, type P2 } from "./GuiVangNguoi";
import { AnhBa, BanTinh, BongDen, GiayNau, GO, GO_D, GoiVai, HopThiec, MuaPhun, Nhan, VoXanh } from "./GuiVangChung";

/* LÒ VÀNG ÔNG KIÊM ở đầu làng (dựng): gian xưởng nhỏ tường gạch mộc ám khói, bàn kim hoàn gỗ có tấm da hứng phoi, đèn khò lửa xanh cam,
 * chén nung, đe nhỏ, búa, kìm, dũa, khuôn thỏi, cân tiểu ly, bóng đèn tròn. KHÔNG tủ kính, không bày bán (khác tiệm vàng vang-duc-tuong).
 * Mặt bàn y ≈ 1120; người ngồi sau bàn vẽ trước bàn.
 * KHO HỢP TÁC XÃ (hồi tưởng, tông nâu ấm): bao thóc chất cao, cân bàn, cửa sổ hắt nắng, bà Nhuận trẻ ngồi bàn gỗ gẩy bàn tính.
 * ĐÁM TANG: rạp bạt xanh ở sân, bàn thờ vong khăn trắng, ảnh, hoa cúc trắng; trời xám. */
const Z = (cx: number, cy: number, k: number, tx = 540, ty = 900) => `translate(${tx - cx * k} ${ty - cy * k}) scale(${k})`;

/* ---------- đồ nghề thợ vàng ---------- */
const DenKho: React.FC<{ x: number; y: number; s?: number; r?: number; lua?: boolean }> = ({ x, y, s = 1, r = -30, lua = true }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><rect x={-14} y={0} width={28} height={140} rx={8} fill="#5A5A64" stroke={L} strokeWidth={5} /><path d="M-10 0 L-6 -60 H6 L10 0Z" fill="#B8B8C0" stroke={L} strokeWidth={4} /><path d="M0 140 q40 60 120 40" stroke="#C83A2A" strokeWidth={10} fill="none" />{lua && <g><Quang x={0} y={-120} r={160} k={0.8} c="#FF9A3A" /><path d={`M0 -60 Q${-14 + Math.sin(f) * 3} -110 0 ${-170 - Math.sin(f * 1.3) * 12} Q${14 + Math.sin(f) * 3} -110 0 -60Z`} fill="#5AB0FF" opacity={0.85} /><path d={`M0 -70 Q-6 -100 0 ${-130 - Math.sin(f * 1.7) * 8} Q6 -100 0 -70Z`} fill="#FFF0C0" /></g>}</g>; };
const ChenNung: React.FC<{ x: number; y: number; s?: number; nong?: boolean }> = ({ x, y, s = 1, nong }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-60 -40 Q-56 10 0 14 Q56 10 60 -40Z" fill="#D8D0C0" stroke={L} strokeWidth={5} /><ellipse cy={-40} rx={60} ry={14} fill={nong ? "#FFB030" : "#8A8070"} stroke={L} strokeWidth={4} />{nong && <g><Quang x={0} y={-40} r={120} k={0.8 + 0.1 * Math.sin(f / 3)} c="#FF9A2A" /><ellipse cy={-40} rx={40} ry={8} fill="#FFF0A0" /></g>}</g>; };
const DoNghe: React.FC = () => <g strokeLinejoin="round" strokeLinecap="round">
  {/* đe nhỏ */}<path d="M720 1100 H820 L800 1070 H740Z" fill="#4A4A54" stroke={L} strokeWidth={5} /><path d="M700 1076 H840 L830 1060 H710Z" fill="#6A6A74" stroke={L} strokeWidth={5} />
  {/* búa, kìm, dũa */}<path d="M600 1112 L680 1090" stroke={L} strokeWidth={10} /><path d="M600 1112 L680 1090" stroke="#8A5A34" strokeWidth={6} /><rect x={668} y={1076} width={30} height={20} fill="#5A5A64" stroke={L} strokeWidth={3} transform="rotate(-15 683 1086)" /><path d="M880 1110 L960 1080 M880 1114 L962 1096" stroke="#7A7A84" strokeWidth={6} /><path d="M330 1112 L420 1100" stroke="#9A9AA4" strokeWidth={7} />
  {/* cân tiểu ly */}<g transform="translate(960 1110)"><rect x={-60} y={-30} width={120} height={30} rx={4} fill="#E8E4D8" stroke={L} strokeWidth={4} /><rect x={-40} y={-26} width={50} height={18} fill="#9ADCA8" stroke={L} strokeWidth={2} /><ellipse cx={30} cy={-34} rx={24} ry={6} fill="#C8C8D0" stroke={L} strokeWidth={3} /></g>
  {/* khuôn thỏi */}<rect x={230} y={1084} width={90} height={26} fill="#3A3A40" stroke={L} strokeWidth={4} /><path d="M244 1090 h20 v10 h-20Z M276 1090 h20 v10 h-20Z" fill="#1A1A20" />
</g>;
/** gian xưởng: tường gạch mộc, kệ đồ nghề, bàn kim hoàn (mặt bàn y 1120), vẽ thành hai lớp để người ngồi sau bàn nằm giữa */
const XuongSau: React.FC<{ toi?: boolean }> = ({ toi }) => { const f = useCurrentFrame(); return <g>
  <rect x={-300} y={-300} width={1680} height={1560} fill={toi ? "#2A221E" : "#4A3A32"} />{vach(60).map((_, i) => <rect key={i} x={(i % 8) * 150 - 80 + (Math.floor(i / 8) % 2) * 75} y={140 + Math.floor(i / 8) * 70} width={142} height={62} fill={toi ? "#3A2E28" : "#6A4E40"} stroke="#241A16" strokeWidth={4} opacity={0.8} />)}
  <rect x={-300} y={-300} width={1680} height={440} fill="#1A1210" /><path d="M-300 140 H1380" stroke={L} strokeWidth={8} />
  {/* kệ gỗ đồ nghề, hộp nhựa, cuộn dây */}<g><R x={60} y={300} w={320} h={420} f={GO_D} k={6} />{vach(3).map((_, i) => <path key={i} d={`M60 ${420 + i * 110} H380`} stroke={L} strokeWidth={6} />)}{vach(8).map((_, i) => <rect key={i} x={80 + (i % 4) * 72} y={350 + Math.floor(i / 4) * 110} width={56} height={56} rx={6} fill={["#C8C0A8", "#8A9AA8", "#B88A5A", "#6A7A6A"][i % 4]} stroke={L} strokeWidth={3} />)}</g>
  {/* lịch tờ, quạt điện cũ */}<g><R x={760} y={260} w={120} h={160} f="#F4F0E4" k={5} /><rect x={760} y={260} width={120} height={34} fill="#C8202A" /><Chu x={820} y={380} s={54} c="#C8202A" a="middle" b={900}>12</Chu><g transform="translate(940 560)"><circle r={80} fill="none" stroke="#5A6A7A" strokeWidth={8} />{vach(3).map((_, i) => <ellipse key={i} rx={64} ry={20} fill="#8AA8C0" opacity={0.6} transform={`rotate(${i * 120 + f * 24})`} />)}<path d="M0 80 V200 M-50 200 H50" stroke="#5A6A7A" strokeWidth={14} /></g></g>
  <BongDen x={540} y={360} r={700} c="#FFC870" k={toi ? 0.8 : 1} />
</g>; };
const BanKimHoan: React.FC<{ chen?: boolean; kho?: boolean }> = ({ chen = true, kho = true }) => <g>
  <path d="M120 1120 H1000 L1040 1180 H80Z" fill="#7A4A2A" stroke={L} strokeWidth={8} strokeLinejoin="round" /><path d="M80 1180 H1040 V1500 H80Z" fill="#5A341E" stroke={L} strokeWidth={8} /><path d="M100 1240 H1020 M100 1440 H1020" stroke="#3A2010" strokeWidth={5} />
  <path d="M440 1180 Q540 1300 640 1180" fill="#8A6A4A" stroke={L} strokeWidth={5} />
  <DoNghe />{chen && <ChenNung x={470} y={1110} s={0.9} nong={kho} />}{kho && <DenKho x={380} y={1040} s={0.8} r={40} />}
  <rect x={-300} y={1500} width={1680} height={700} fill="#2A201C" />
</g>;

const Xuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Xuong", variant), xua = has("nau");
  const tr = has("ba") ? Z(820, 1130, 1.9, 540, 860) : has("hop") ? Z(560, 1050, 1.35) : has("nau") ? Z(560, 1000, 1.3) : Z(540, 1000, 1.15);
  return (
    <g>
      <g transform={tr}>
        <XuongSau toi={xua} />
        {/* 12 · ông Kiêm khắc tên vào lòng nhẫn; bà Nhuận ngồi chờ, tôi đứng cạnh */}
        {(has("khac") || has("ba")) && <g><Roi who="kiem" x={430} y={1290} s={2.0} quy e="neutral" mat="mo" mieng="neutral" nhin={3} cui={14} dau={6} t={[460, 1060]} p={[560, 1070]} /><BanKimHoan kho={false} /><Nhan x={500} y={1060} s={0.5} nghieng={0.2} /><path d="M560 1070 L520 1040" stroke="#C8C8D0" strokeWidth={6} strokeLinecap="round" /><Roi who="kiem" x={430} y={1290} s={2.0} quy chiTay t={[460, 1060]} p={[560, 1070]} /><Roi who="toi" x={1000} y={1560} s={2.0} e="neutral" mat="mo" mieng="neutral" nhin={-6} /><Roi who="nhuan" x={800} y={1600} s={2.1} quy e="happy" mat={has("ba") ? "cuoi" : "mo"} mieng="happy" o={has("ba") ? noi * 0.7 : 0} nhin={has("ba") ? 6 : -6} dau={has("ba") ? 8 : -4} /></g>}
        {/* 17c · hồi tưởng: thầy Uẩn đặt gói vàng lên bàn nấu, ông Kiêm soi chiếc nhẫn cưới */}
        {has("nau") && <g><Roi who="kiem" x={400} y={1290} s={2.0} quy e="sad" mat="to" mieng="neutral" nhin={6} t={[480, 1000]} p={[560, 1020]} /><BanKimHoan /><Nhan x={520} y={990} s={0.55} nghieng={0.2} /><Roi who="kiem" x={400} y={1290} s={2.0} quy chiTay t={[480, 1000]} p={[560, 1020]} /><Roi who="uan" x={820} y={1620} s={2.2} e="happy" mat="mo" mieng="neutral" nhin={-6} t={[700, 1140]} p={[900, 1300]} /><g transform="translate(690 1130)"><GoiVai x={0} y={0} s={0.5} />{vach(4).map((_, i) => <Nhan key={i} x={-60 + i * 36} y={-6} s={0.3} nghieng={0.85} />)}</g><rect x={-300} y={-300} width={1680} height={2600} fill="#6A4A2A" opacity={0.22} /></g>}
        {/* 20c · ông Kiêm và bố bên bàn, hộp thiếc mở, tờ giấy gửi nấu */}
        {has("hop") && <g><Roi who="kiem" x={360} y={1290} s={2.0} quy e="sad" mat="mo" mieng="neutral" nhin={6} t={[420, 1090]} p={[520, 1090]} /><BanKimHoan kho={false} chen={false} /><HopThiec x={480} y={1120} s={0.4} mo nhan={10} giay /><GiayNau x={700} y={1100} s={0.2} r={-8} /><Roi who="bo" x={860} y={1620} s={2.2} e="sad" mat="mo" mieng="neutral" nhin={-6} dau={-8} cui={6} t={[790, 1260]} p={[930, 1260]} /><VoXanh x={860} y={1260} s={0.28} r={4} /><Roi who="bo" x={860} y={1620} s={2.2} chiTay t={[790, 1260]} p={[930, 1260]} /></g>}
      </g>
      <Oi k={0.55} c="#0A0604" />
    </g>
  );
};

/* ================= KHO HỢP TÁC XÃ (hồi tưởng) ================= */
const Kho: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame(), go = Math.max(0, Math.sin(f / 3)) > 0.6;
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={1500} fill="#8A6A48" />{vach(40).map((_, i) => <rect key={i} x={(i % 7) * 170 - 80 + (Math.floor(i / 7) % 2) * 85} y={160 + Math.floor(i / 7) * 80} width={164} height={72} fill="#9A7A56" stroke="#6A4A30" strokeWidth={4} opacity={0.7} />)}
      <path d="M-300 0 H1380 V140 H-300Z" fill="#4A3020" stroke={L} strokeWidth={8} />
      <R x={330} y={170} w={420} h={90} f="#2A3A2E" k={6} /><Chu x={540} y={230} s={44} c="#F2EEDC" a="middle" b={800}>KHO HTX XÃ ĐÔNG</Chu>
      {/* cửa sổ, nắng xiên có bụi */}<R x={760} y={320} w={240} h={260} f="#FFF0C0" k={8} />{vach(4).map((_, i) => <path key={i} d={`M${790 + i * 54} 320 V580`} stroke="#4A3020" strokeWidth={10} />)}<path d="M760 580 L1000 320 L640 1400 L300 1400Z" fill="#FFE8A0" opacity={0.18} />{vach(18).map((_, i) => <circle key={i} cx={500 + r01(i, 2) * 400 + Math.sin(f / 30 + i) * 10} cy={500 + ((r01(i, 3) * 900 + f * 0.6) % 900)} r={3} fill="#FFF4C8" opacity={0.6} />)}
      {/* bao thóc chất cao */}{vach(12).map((_, i) => { const x = 40 + (i % 4) * 130, y = 1120 - Math.floor(i / 4) * 120; return <g key={i}><path d={`M${x} ${y} Q${x - 10} ${y - 110} ${x + 60} ${y - 116} Q${x + 130} ${y - 110} ${x + 120} ${y}Z`} fill="#D8C8A0" stroke={L} strokeWidth={5} /><path d={`M${x + 20} ${y - 60} h80`} stroke="#B8A478" strokeWidth={4} /></g>; })}
      <rect x={-300} y={1150} width={1680} height={1000} fill="#6A5038" /><path d="M-300 1150 H1380" stroke={L} strokeWidth={8} />
      {/* cân bàn */}<g transform="translate(900 1260)"><rect x={-120} y={0} width={240} height={40} fill="#4A5A5A" stroke={L} strokeWidth={5} /><path d="M80 0 V-260" stroke={L} strokeWidth={14} /><path d="M80 0 V-260" stroke="#6A7A7A" strokeWidth={8} /><path d="M20 -260 H160" stroke={L} strokeWidth={10} /><circle cx={130} cy={-260} r={14} fill="#6A7A7A" stroke={L} strokeWidth={4} /></g>
      {/* bàn gỗ, bà Nhuận trẻ gẩy bàn tính, sổ kho mở */}
      <Roi who="nhuanTre" x={470} y={1440} s={2.1} quy e="determined" mat="mo" mieng="neutral" nhin={2} cui={12} dau={4} t={[400, 1290 + (go ? -4 : 0)]} p={[560, 1300]} />
      <path d="M140 1310 H860 L900 1370 H100Z" fill="#7A4A2A" stroke={L} strokeWidth={7} /><path d="M120 1370 V1640 M880 1370 V1640" stroke={L} strokeWidth={22} /><path d="M120 1370 V1640 M880 1370 V1640" stroke={GO} strokeWidth={14} />
      <BanTinh x={420} y={1300} s={0.42} r={-2} so={((Math.floor(f / 12) * 7) % 90) + 3} /><g transform="translate(690 1300) rotate(4)"><path d="M-130 -40 H130 V36 H-130Z" fill="#F2E8CC" stroke={L} strokeWidth={4} /><path d="M0 -40 V36" stroke={L} strokeWidth={3} />{vach(4).map((_, i) => <path key={i} d={`M-110 ${-24 + i * 16} h90 M20 ${-24 + i * 16} h90`} stroke="#3A3A6A" strokeWidth={3} opacity={0.6} />)}</g>
      <Roi who="nhuanTre" x={470} y={1440} s={2.1} quy chiTay t={[400, 1290 + (go ? -4 : 0)]} p={[560, 1300]} />
      <rect x={-300} y={-300} width={1680} height={2600} fill="#A07840" opacity={0.18} /><Oi k={0.5} c="#2A1A08" />
    </g>
  );
};

/* ================= ĐÁM TANG ================= */
const Rap: React.FC<{ mua?: boolean }> = ({ mua }) => <g>
  <rect x={-300} y={-300} width={1680} height={1400} fill={mua ? "#8A949E" : "#A8B4BC"} />
  {/* nhà phía sau, mái ngói */}<path d="M-100 560 L540 330 L1180 560Z" fill="#7A4A3A" stroke={L} strokeWidth={8} /><rect x={-60} y={560} width={1200} height={540} fill="#D8CCA8" stroke={L} strokeWidth={8} />{[200, 880].map((x) => <R key={x} x={x - 70} y={680} w={140} h={220} f="#4A3A2E" k={6} />)}
  {/* rạp bạt xanh */}<path d="M-200 260 H1280 L1180 420 H-100Z" fill="#2E6AB8" stroke={L} strokeWidth={8} strokeLinejoin="round" />{vach(8).map((_, i) => <path key={i} d={`M${-150 + i * 190} 270 L${-60 + i * 170} 410`} stroke="#1E4A8A" strokeWidth={6} />)}{[0, 1080].map((x) => <path key={x} d={`M${x + (x ? -40 : 40)} 420 V1200`} stroke="#9AA0A8" strokeWidth={16} />)}
  {/* bàn thờ vong: khăn trắng, hoa cúc trắng, nến */}<g><path d="M300 1000 H780 V1040 H300Z" fill="#F2F0EA" stroke={L} strokeWidth={6} /><path d="M310 1040 H770 V1200 H310Z" fill="#E8E6E0" stroke={L} strokeWidth={6} />{[360, 720].map((x) => <g key={x}><path d={`M${x - 14} 1000 L${x - 20} 940 H${x + 20} L${x + 14} 1000Z`} fill="#DCE4EC" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <circle key={i} cx={x - 28 + i * 14} cy={920 - (i % 2) * 16} r={13} fill="#F8F8F2" stroke={L} strokeWidth={3} />)}</g>)}</g>
  <rect x={-300} y={1200} width={1680} height={1000} fill={mua ? "#5A5A5E" : "#8A8478"} /><path d="M-300 1200 H1380" stroke={L} strokeWidth={8} />
</g>;
const Tang: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), mua = has("ba") || has("bo");
  const tr = has("bo") ? Z(560, 1180, 1.9, 540, 900) : Z(540, 1100, 1.12);
  return (
    <g>
      <g transform={tr}>
        <Rap mua={mua} />
        {mua ? <AnhBa x={540} y={890} s={0.62} /> : <g transform="translate(540 890) scale(0.62)"><rect x={-110} y={-140} width={220} height={280} fill={GO_D} stroke={L} strokeWidth={6} /><rect x={-90} y={-120} width={180} height={240} fill="#C8BCA4" /><circle cy={-14} r={48} fill="#C8A484" stroke="#5A4434" strokeWidth={3} /><path d="M-50 -30 Q-40 -76 0 -74 Q40 -76 50 -30 Q30 -50 0 -50 Q-30 -50 -50 -30Z" fill="#D8D4CE" /><path d="M-80 120 Q-80 40 0 30 Q80 40 80 120Z" fill="#5A4A3A" /></g>}
        <g>{[-30, 0, 30].map((d) => <path key={d} d={`M${540 + d} 998 V960`} stroke="#C8302A" strokeWidth={4} />)}<path d={`M540 960 q${8 + Math.sin(f / 7) * 8} -40 0 -80`} stroke="#F4F0E6" strokeWidth={4} fill="none" opacity={0.5} /></g>
        {/* 8 · đám tang một cụ: thầy Uẩn thắp hương, nói nhỏ với người con trai; anh cúi đầu */}
        {has("cu") && <g><Ng who="k4" x={120} y={1330} size={480} back seed={3} /><Ng who="k5" x={960} y={1340} size={480} back seed={5} /><Roi who="uan" x={380} y={1640} s={2.2} e="happy" mat="mo" mieng="neutral" nhin={7} dau={8} t={[400, 1300]} p={[600, 1220]} /><Roi who="conCu" x={740} y={1660} s={2.2} e="sad" mat="nham" mieng="sad" nhin={-4} cui={18} dau={-8} t={[700, 1360]} p={[780, 1360]} /></g>}
        {/* 13 · đám tang bà, mưa phùn tháng Một: thầy Uẩn đặt tay lên vai bố */}
        {has("ba") && <g><Ng who="huyenTang" x={130} y={1360} size={480} p="idle" e="cry" seed={2} /><Ng who="toiTang" x={950} y={1360} size={500} e="sad" seed={6} /><Roi who="boTang" x={640} y={1660} s={2.2} e="sad" mat="nham" mieng="sad" cui={18} dau={-6} t={[590, 1380]} p={[700, 1380]} /><Roi who="uan" x={360} y={1640} s={2.2} e="happy" mat="mo" mieng="neutral" nhin={7} dau={8} t={[300, 1340]} p={[560, 1170]} /></g>}
        {/* 13b · cận bố cúi gằm, bàn tay thầy trên vai */}
        {has("bo") && <g><Roi who="boTang" x={620} y={1680} s={2.3} e="sad" mat="nham" mieng="sad" cui={22} dau={-4} t={[570, 1400]} p={[680, 1400]} /><Roi who="uan" x={300} y={1700} s={2.3} e="happy" mat="mo" mieng="neutral" nhin={8} dau={10} t={[250, 1400]} p={[540, 1160]} /></g>}
        {mua && <MuaPhun />}
      </g>
      <Oi k={0.35} c="#101418" />
    </g>
  );
};

export const XUONG_BG: Record<string, BgTap> = {
  guiVangXuong: {
    label: "Lò vàng ông Kiêm đầu làng (dựng): xưởng nhỏ tường gạch ám khói, bàn kim hoàn mặt bàn y≈1120, đèn khò, chén nung, đe, cân tiểu ly; không tủ kính (người vẽ sẵn)",
    variants: { khac: "ông Kiêm khắc tên vào nhẫn, bà Nhuận ngồi chờ, tôi đứng cạnh", ba: "cận bà Nhuận cười nói", nau: "hồi tưởng: thầy Uẩn đặt gói vàng lên bàn nấu, ông Kiêm soi nhẫn cưới", hop: "ông Kiêm, bố bên bàn, hộp thiếc mở, giấy gửi nấu", noi: "người vẽ sẵn mở miệng theo giọng cảnh" },
    render: (v) => <Xuong variant={v} />,
  },
  guiVangKho: { label: "Kho hợp tác xã ngày xưa (hồi tưởng, tông nâu): bao thóc, cân bàn, bà Nhuận trẻ gẩy bàn tính bên sổ kho (người vẽ sẵn)", render: (v) => <Kho variant={v} /> },
  guiVangTang: {
    label: "Đám tang ở sân: rạp bạt xanh, bàn thờ vong khăn trắng, ảnh, hoa cúc trắng (người vẽ sẵn)",
    variants: { cu: "đám tang một cụ: thầy Uẩn nói nhỏ với người con trai", ba: "đám tang bà Nhuận, mưa phùn, thầy đặt tay lên vai bố", bo: "cận bố cúi gằm" },
    render: (v) => <Tang variant={v} />,
  },
};
