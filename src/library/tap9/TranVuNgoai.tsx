import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Chu, DiaGao, KiemRan, Nen, Oi, Quang, r01, Troi, useHas, XapTien } from "./TranVuChung";
import { L, Roi, useNoi, vach } from "./TranVuNguoi";

/* NGOÀI TRỜI: xóm ven đồng Sóc Sơn (dựng; chỉ làm nền), nhà Khuyên mái tôn, gian xem bói của cô Doan ở đầu chợ, sân nhà thầy Sâm, phòng bệnh viện tỉnh.
 * Bảng màu ban ngày: xanh lúa, tôn xanh xám, đồi Sóc xa; đầu chợ: rèm đỏ, ngọn đèn đỏ treo cột (cùng ngọn đèn mũi kiếm chỉ tới). */

/* ---------- đồ ngoài trời ---------- */
const Doi: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => <g><path d={`M-300 ${y} Q-60 ${y - 260} 200 ${y - 120} Q420 ${y - 330} 700 ${y - 150} Q900 ${y - 260} 1380 ${y - 60} V${y + 40} H-300Z`} fill={toi ? "#1A2234" : "#7A9AAA"} opacity={0.9} /><path d={`M-300 ${y} Q100 ${y - 120} 500 ${y - 60} Q900 ${y - 140} 1380 ${y - 20} V${y + 40} H-300Z`} fill={toi ? "#202A3A" : "#6A8A7A"} /></g>;
/** nhà cấp bốn mái tôn: gốc = giữa chân tường, rộng w. ton: màu tôn · vua: vết vá, lỗ thủng */
export const NhaTon: React.FC<{ x: number; y: number; w?: number; h?: number; ton?: string; tuong?: string; toi?: boolean; thung?: boolean; den?: boolean }> = ({ x, y, w = 520, h = 300, ton = "#6A8494", tuong = "#E8D8B0", toi, thung, den }) => (
  <g strokeLinejoin="round">
    <path d={`M${x - w / 2} ${y} V${y - h} H${x + w / 2} V${y}Z`} fill={toi ? "#4A4252" : tuong} stroke={L} strokeWidth={6} />
    <path d={`M${x - w / 2 - 60} ${y - h + 10} L${x - w / 2 + 40} ${y - h - 140} H${x + w / 2 - 40} L${x + w / 2 + 60} ${y - h + 10}Z`} fill={toi ? "#2A3440" : ton} stroke={L} strokeWidth={6} />
    {vach(Math.floor(w / 30)).map((_, i) => <path key={i} d={`M${x - w / 2 - 50 + i * 32} ${y - h + 6} L${x - w / 2 + 44 + i * 30} ${y - h - 136}`} stroke={toi ? "#1E2630" : "#526A78"} strokeWidth={5} />)}
    {thung && <g><path d={`M${x - 80} ${y - h - 70} l40 -6 l6 30 l-44 6Z`} fill="#8A5A3A" stroke={L} strokeWidth={3} /><path d={`M${x + 60} ${y - h - 40} l26 -4 l4 22 l-28 4Z`} fill="#2A2026" stroke={L} strokeWidth={3} /><path d={`M${x + 150} ${y - h - 100} l30 -4 l4 26 l-32 4Z`} fill="#A8764A" stroke={L} strokeWidth={3} /></g>}
    <rect x={x - 60} y={y - h + 80} width={120} height={h - 80} fill={toi ? (den ? "#E8C070" : "#1E1A24") : "#5A7A6A"} stroke={L} strokeWidth={5} />
    {[x - w / 2 + 70, x + w / 2 - 150].map((c) => <rect key={c} x={c} y={y - h + 90} width={80} height={90} fill={toi ? (den ? "#E8C070" : "#22202A") : "#6A8A9A"} stroke={L} strokeWidth={4} />)}
  </g>
);
export const CayNhan: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-40 0 Q-30 -200 -14 -380 L20 -380 Q34 -200 50 0Z" fill="#5A4234" stroke={L} strokeWidth={7} />
    {vach(11).map((_, i) => <circle key={i} cx={-260 + r01(i, 2) * 520 + Math.sin(f / 30 + i) * 4} cy={-400 - r01(i, 3) * 260} r={90 + r01(i, 4) * 50} fill={toi ? ["#1A2A24", "#22322A"][i % 2] : ["#3E6A3A", "#4E7A42", "#2E5A30"][i % 3]} stroke={L} strokeWidth={5} />)}</g>;
};
const Ruong: React.FC<{ y: number; toi?: boolean }> = ({ y, toi }) => <g><path d={`M-300 ${y} H1380 V${y + 520} H-300Z`} fill={toi ? "#16241E" : "#8ABA5A"} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${y + 20 + i * 38} Q540 ${y + 10 + i * 40} 1380 ${y + 24 + i * 38}`} stroke={toi ? "#1E3028" : "#6A9A40"} strokeWidth={4} fill="none" />)}</g>;
/** thanh kiếm treo trong cửa sổ một nhà (lóe vàng): gốc = giữa cửa */
const KiemCuaSo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => { const f = useCurrentFrame(); return <g><Quang x={x} y={y} r={50 * s} k={0.6 + 0.3 * Math.sin(f / 6 + x)} c="#FFD870" /><KiemRan x={x} y={y + 40 * s} s={0.12 * s} bong={0.6} /></g>; };

/* ---------- XÓM ---------- */
const Xom: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), toi = has("dem");
  return (
    <g>
      {/* 2 · xóm ven đồng ban ngày, đồi Sóc xa; nhà nào cũng thấy lóe một thanh kiếm đồng treo trong nhà · dem: xóm đêm vắng (cảnh lời mời) */}
      {(has("ngay") || has("dem")) && <g><Troi g={toi ? "dem" : "ngay"} y={1000} mx={toi ? 820 : 860} my={toi ? 300 : 240} /><Doi y={820} toi={toi} /><Ruong y={820} toi={toi} />
        {[[160, 1120, 0.6, "#6A8494"], [470, 1100, 0.55, "#7A5A4A"], [800, 1130, 0.62, "#5A7A9A"], [300, 1330, 0.85, "#6A8494"], [760, 1360, 0.9, "#8A6A5A"]].map(([x, y, s, t], i) => <g key={i}><NhaTon x={x as number} y={y as number} w={520 * (s as number)} h={300 * (s as number)} ton={t as string} toi={toi} den={toi && i % 2 === 0} />{!toi && <KiemCuaSo x={(x as number) - 160 * (s as number) + 40 * (s as number)} y={(y as number) - 300 * (s as number) + 140 * (s as number)} s={s as number} />}</g>)}
        <CayNhan x={60} y={1480} s={1.2} toi={toi} /><CayNhan x={1050} y={1500} s={1.1} toi={toi} /><path d="M-300 1480 Q540 1440 1380 1500 V2300 H-300Z" fill={toi ? "#2A2622" : "#C8B48A"} />{vach(8).map((_, i) => <circle key={i} cx={r01(i, 5) * 1080} cy={1560 + r01(i, 6) * 200} r={6} fill={toi ? "#3A3430" : "#A8946A"} />)}
        {toi && <g><Quang x={300} y={1250} r={200} k={0.5} c="#FFC870" /><Oi k={0.5} /></g>}{!toi && <Oi k={0.2} />}</g>}
      {/* 14 · mẹ cầm cuốn sổ ghi nợ, đứng ở cổng nhà họ hàng; bà cụ trong nhà xua tay khó xử */}
      {has("vay") && <g><Troi g="chieu" y={900} mx={900} my={300} /><Doi y={820} /><Ruong y={820} /><NhaTon x={620} y={1320} w={760} h={420} ton="#8A6A5A" tuong="#E2CFA6" /><CayNhan x={1060} y={1500} s={1.1} /><path d="M-300 1320 H1380 V2300 H-300Z" fill="#B8A888" />{vach(6).map((_, i) => <path key={i} d={`M${-300 + i * 300} 1320 V1500`} stroke="#8A7A5A" strokeWidth={10} />)}<path d="M-300 1400 H1380" stroke="#8A7A5A" strokeWidth={10} />
        <Roi who="k3" x={780} y={1560} s={2.0} e="sad" mieng="sad" nhin={-6} t={[700, 1260]} p={[860, 1320]} /><Roi who="me" x={330} y={1700} s={2.3} e="sad" mieng="sad" tham nhin={6} t={[400, 1340]} p={[460, 1330]} /><g transform="translate(430 1320) rotate(-10)"><rect x={-56} y={-70} width={112} height={140} rx={6} fill="#2E6A4A" stroke={L} strokeWidth={5} /><rect x={-46} y={-60} width={92} height={120} fill="#F4F0E2" /><path d="M-36 -36 H36 M-36 -10 H36 M-36 16 H20" stroke="#4A5A8A" strokeWidth={4} /></g><Roi who="me" x={330} y={1700} s={2.3} chiTay t={[400, 1340]} p={[460, 1330]} /><Oi k={0.25} /></g>}
      {/* 26b · chuồng bò trống: máng cỏ khô, sợi thừng thòng, cọc buộc · 26c · ông cụ đứng nhìn chuồng, tay chắp sau lưng */}
      {(has("chuongTrong") || has("chuong")) && <g><Troi g="som" y={900} /><Doi y={860} /><path d="M-300 1260 H1380 V2300 H-300Z" fill="#B8A07A" />
        <g strokeLinejoin="round"><path d="M80 1300 V700 L540 560 L1000 700 V1300Z" fill="#5A4A3A" stroke={L} strokeWidth={8} /><path d="M40 720 L540 520 L1040 720" stroke="#8A6A4A" strokeWidth={30} fill="none" /><path d="M140 1300 V760 H940 V1300Z" fill="#2E2620" />{vach(9).map((_, i) => <path key={i} d={`M${160 + i * 95} 760 V1300`} stroke="#6A5A44" strokeWidth={16} />)}<path d="M140 1000 H940" stroke="#6A5A44" strokeWidth={18} />
          <path d="M300 1300 V1180 H760 V1300" fill="#7A5A3A" stroke={L} strokeWidth={6} /><path d="M320 1200 H740" stroke="#C8B06A" strokeWidth={10} opacity={0.6} />{vach(5).map((_, i) => <path key={i} d={`M${340 + i * 80} 1200 l20 -14`} stroke="#C8B06A" strokeWidth={4} />)}
          <path d="M560 760 Q590 900 560 1040 Q540 1080 570 1110" stroke="#C8A870" strokeWidth={8} fill="none" /><path d="M560 760 Q590 900 560 1040 Q540 1080 570 1110" stroke={L} strokeWidth={2} fill="none" /></g>
        {vach(10).map((_, i) => <path key={i} d={`M${200 + r01(i, 2) * 700} ${1280 + r01(i, 3) * 20} l${-10 + r01(i, 4) * 20} -18`} stroke="#C8B06A" strokeWidth={4} />)}
        {has("chuong") && <Roi who="cu" x={820} y={1660} s={2.4} e="sad" mieng="sad" nhin={-7} t={[760, 1500]} p={[880, 1500]} tSau pSau />}<Oi k={0.3} /></g>}
    </g>
  );
};

/* ---------- NHÀ KHUYÊN, ngoài ---------- */
const Ngoai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Ngoai", variant);
  return (
    <g>
      {/* 2b · nhà Khuyên ban ngày: mái tôn vá chằng vá đụp, có chỗ thủng; sân gạch, cây nhãn */}
      {has("nha") && <g><Troi g="ngay" y={1000} /><Doi y={880} /><Ruong y={880} /><NhaTon x={540} y={1380} w={820} h={480} ton="#6A8494" tuong="#E8D2A0" thung /><CayNhan x={60} y={1520} s={1.3} /><path d="M-300 1380 H1380 V2300 H-300Z" fill="#B8644A" />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1440 + i * 70} H1380`} stroke="#94503A" strokeWidth={4} />)}<g transform="translate(860 1420)"><rect x={-40} y={0} width={80} height={60} fill="#3E7AB8" stroke={L} strokeWidth={4} /></g><Oi k={0.2} /></g>}
      {/* 14b · Khuyên đứng ngoài ngõ nhìn lên mái tôn thủng; xa xa phía chợ */}
      {has("ngo") && <g><Troi g="chieu" y={1000} mx={240} my={340} /><Doi y={900} /><Ruong y={900} /><NhaTon x={660} y={1300} w={760} h={420} ton="#6A8494" tuong="#E8D2A0" thung /><g transform="translate(140 1000)">{vach(4).map((_, i) => <path key={i} d={`M${-110 + i * 70} 0 V-50 L${-70 + i * 70} -80 L${-30 + i * 70} -50 V0Z`} fill="#9AA4AC" stroke={L} strokeWidth={3} />)}<path d="M-140 0 V-170" stroke={L} strokeWidth={6} /><circle cx={-140} cy={-176} r={9} fill="#FF3A2A" /></g><path d="M-300 1300 H1380 V2300 H-300Z" fill="#B8A888" /><Roi who="khuyen" x={420} y={1720} s={2.4} e="sad" mieng="sad" nhin={4} dau={-8} t={[360, 1420]} p={[480, 1420]} /><Oi k={0.25} /></g>}
      {/* 14c · tối, Khuyên ngồi bậc hiên, áp điện thoại gọi bà Mến; đèn tuýp hiên, muỗi bay */}
      {has("goi") && <g><Nen c={["#0A0E1A", "#141A2A", "#1E2232"]} y={1300} /><NhaTon x={540} y={1300} w={1300} h={700} ton="#2A3440" toi den /><path d="M-300 1300 H1380 V2300 H-300Z" fill="#3A3230" /><path d="M-300 1300 H1380 V1360 H-300Z" fill="#5A504A" stroke={L} strokeWidth={5} /><rect x={380} y={560} width={260} height={22} rx={11} fill="#F6FAFF" stroke={L} strokeWidth={4} /><Quang x={510} y={700} r={700} k={0.4} c="#E6F2FF" />
        <Roi who="khuyen" x={540} y={1640} s={2.4} quy e="sad" mieng="sad" nhin={3} t={[470, 1440]} p={[668, 1130]} gp={1} /><g transform="translate(676 1110) rotate(12)"><rect x={-24} y={-48} width={48} height={96} rx={8} fill="#16181E" stroke={L} strokeWidth={4} /></g>{vach(6).map((_, i) => <circle key={i} cx={420 + Math.sin(f / 9 + i * 2) * 120} cy={660 + Math.cos(f / 11 + i) * 80} r={3} fill="#1A1A20" />)}<Oi k={0.45} /></g>}
      {/* 15b · cận Khuyên áp điện thoại, đáp "Dạ, Đức Thánh Trấn Vũ ạ." */}
      {has("nghe") && <g><Nen c={["#0A0E1A", "#141A2A", "#1E2232"]} y={1300} /><g transform="translate(-300 -500) scale(1.6)"><NhaTon x={540} y={1300} w={1300} h={700} ton="#2A3440" toi den /></g><Quang x={560} y={500} r={700} k={0.35} c="#E6F2FF" /><Roi who="khuyen" x={500} y={2260} s={4.0} quy e="sad" mieng="sad" o={noi} nhin={4} t={[300, 2000]} p={[728, 1360]} gp={1} /><g transform="translate(740 1330) rotate(14)"><rect x={-36} y={-70} width={72} height={140} rx={12} fill="#16181E" stroke={L} strokeWidth={5} /></g><Oi k={0.45} /></g>}
    </g>
  );
};

/* ---------- GIAN XEM BÓI CỦA CÔ DOAN Ở ĐẦU CHỢ ---------- */
const GianCho: React.FC<{ toi?: boolean }> = ({ toi }) => {
  const f = useCurrentFrame();
  return <g>
    <Nen c={toi ? ["#1A1220", "#2A1A26", "#3A2228"] : ["#F2D8B0", "#E8C49A", "#D8A87A"]} y={1300} />
    {/* chợ phía sau: dãy sạp mái tôn, người mua bán mờ */}<g opacity={0.9}>{vach(6).map((_, i) => <g key={i}><path d={`M${-200 + i * 260} 760 L${-60 + i * 260} 640 L${80 + i * 260} 760Z`} fill={toi ? "#2A2A36" : "#8A9AA6"} stroke={L} strokeWidth={4} /><rect x={-180 + i * 260} y={760} width={240} height={260} fill={toi ? "#1E1A24" : "#B8A488"} stroke={L} strokeWidth={4} />{vach(3).map((__, k) => <circle key={k} cx={-140 + i * 260 + k * 70} cy={980} r={26} fill={["#E8A040", "#6AAA4A", "#E86A4A"][(i + k) % 3]} stroke={L} strokeWidth={3} />)}</g>)}</g>
    {/* cột đèn đỏ đầu chợ */}<path d="M940 1300 V560" stroke={L} strokeWidth={16} /><circle cx={940} cy={560} r={24} fill="#FF3A2A" stroke={L} strokeWidth={4} /><Quang x={940} y={560} r={toi ? 260 : 140} k={toi ? 0.95 : 0.5} c="#FF4A3A" />
    {/* gian nhỏ của cô Doan: khung gỗ, rèm đỏ hai bên, bảng tên không chữ Hán */}<g strokeLinejoin="round"><rect x={-40} y={440} width={880} height={860} fill={toi ? "#3A2026" : "#6A3A30"} stroke={L} strokeWidth={8} /><path d="M-60 440 L400 330 L860 440Z" fill={toi ? "#2A2A34" : "#7A8A96"} stroke={L} strokeWidth={6} />
      {[[-20, 1], [820, -1]].map(([x, q]) => <path key={x} d={`M${x} 460 Q${x + q * 120} 700 ${x + q * 40} 1300 L${x} 1300Z`} fill="#C8242A" stroke={L} strokeWidth={5} />)}<path d="M-20 460 H820" stroke="#C8242A" strokeWidth={40} />{vach(10).map((_, i) => <path key={i} d={`M${i * 82} 480 q10 ${20 + Math.sin(f / 10 + i) * 4} 0 40`} stroke="#E8484A" strokeWidth={6} fill="none" />)}
      <rect x={190} y={520} width={420} height={70} rx={8} fill="#F2E2B0" stroke={L} strokeWidth={5} /><Chu x={400} y={568} s={40} c="#8A1A1A" a="middle" b={800} w={380}>XEM TAY · XEM QUẺ</Chu>
      <rect x={40} y={620} width={700} height={680} fill={toi ? "#2A161C" : "#4A2A24"} /><Quang x={380} y={900} r={420} k={0.5} c="#FF9A50" />
      {/* bàn thờ nhỏ góc: bát hương, đèn đỏ */}<g transform="translate(640 820)"><rect x={-80} y={0} width={160} height={24} fill="#8A3A1E" stroke={L} strokeWidth={4} /><path d="M-24 0 Q-26 -30 0 -32 Q26 -30 24 0Z" fill="#C8962E" stroke={L} strokeWidth={3} /><Quang x={-56} y={-20} r={60} k={0.7} c="#FF5A4A" /><circle cx={-56} cy={-16} r={10} fill="#FF3A2A" /></g></g>
  </g>;
};
/** bàn xem: khăn đỏ, đĩa gạo, ba đồng xu, cuốn lịch vạn niên: gốc = giữa mép trước mặt bàn, rộng 620 */
const BanXem: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-310 0 L-270 -90 H270 L310 0Z" fill="#B82428" stroke={L} strokeWidth={6} /><rect x={-310} y={0} width={620} height={200} fill="#8A1A1E" stroke={L} strokeWidth={6} />{vach(14).map((_, i) => <path key={i} d={`M${-300 + i * 44} 200 v18`} stroke="#F2C23C" strokeWidth={5} />)}<DiaGao x={-60} y={-40} s={0.8} /><g transform="translate(190 -46) rotate(-6)"><rect x={-56} y={-26} width={112} height={52} fill="#F2E6C0" stroke={L} strokeWidth={4} /><path d="M-40 -8 H40 M-40 8 H30" stroke="#8A3A2A" strokeWidth={3} /></g></g>
);
const Cho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Cho", variant), go = Math.floor(f / 6) % 2;
  return (
    <g>
      {/* 5 · cô Doan cúi xem lòng bàn tay mẹ; Khuyên đứng sau mẹ cầm điện thoại */}
      {has("xem") && <g><GianCho /><Roi who="doan" x={300} y={1380} s={1.9} e="neutral" mat="xuong" mieng="neutral" cui={8} t={[380, 1120]} p={[470, 1110]} /><BanXem x={380} y={1300} s={0.9} /><Roi who="me" x={660} y={1720} s={2.2} quy flip e="sad" mieng="sad" nhin={-6} t={[470, 1120]} /><Roi who="khuyen" x={900} y={1640} s={2.3} e="neutral" mat="xuong" mieng="neutral" t={[840, 1300]} p={[900, 1300]} /><g transform="translate(870 1290)"><rect x={-28} y={-50} width={56} height={100} rx={9} fill="#16181E" stroke={L} strokeWidth={4} /><rect x={-22} y={-42} width={44} height={84} rx={4} fill="#EEF3F5" /></g><Roi who="khuyen" x={900} y={1640} s={2.3} chiTay t={[840, 1300]} p={[900, 1300]} /><Oi k={0.25} /></g>}
      {/* 5b · Khuyên cận, bấm chuyển khoản hộ mẹ (màn sáng hắt lên mặt); mẹ, cô Doan sau lưng mờ */}
      {has("chuyen") && <g><g transform="translate(-200 -400) scale(1.4)"><GianCho /><Roi who="doan" x={300} y={1380} s={1.9} e="neutral" mieng="neutral" nhin={4} /><BanXem x={380} y={1300} s={0.9} /></g><Roi who="khuyen" x={620} y={2200} s={3.8} e="neutral" mat="xuong" mieng="neutral" t={[540, 1700]} p={[690, 1690]} /><g transform="translate(620 1680) rotate(6)"><rect x={-56} y={-100} width={112} height={200} rx={14} fill="#16181E" stroke={L} strokeWidth={6} /><rect x={-46} y={-88} width={92} height={176} rx={6} fill="#EEF3F5" /><rect x={-46} y={-88} width={92} height={26} fill="#1E7A8A" /><circle cx={0} cy={-30} r={14} fill="#2EAA6A" /><rect x={-34} y={0} width={68} height={14} rx={3} fill="#1E7A8A" opacity={0.5 + go * 0.5} /></g><Quang x={620} y={1500} r={300} k={0.3} c="#CDE6FF" /><Roi who="khuyen" x={620} y={2200} s={3.8} chiTay t={[540, 1700]} p={[690, 1690]} /><Oi k={0.3} /></g>}
      {/* 6 · cô Doan nhắm mắt, tay gõ nhẹ xuống bàn, phán (mẹ ngồi quay lưng trái) */}
      {has("phan") && <g><g transform="translate(-100 -260) scale(1.25)"><GianCho /></g><Roi who="doan" x={600} y={1500} s={2.4} e="sad" mat="nham" mieng="sad" o={noi} t={[520, 1230]} p={[700, 1240 - Math.max(0, Math.sin(f / 6)) * 24]} /><BanXem x={600} y={1400} s={1.1} /><Roi who="me" x={170} y={1900} s={2.6} quy lung /><Oi k={0.35} /></g>}
      {/* 6b · cận cô Doan, mắt mở nhìn thẳng mẹ, nói nhỏ như điều sợ */}
      {has("gan") && <g><g transform="translate(-260 -700) scale(1.8)"><GianCho /></g><Roi who="doan" x={520} y={2360} s={4.6} e="sad" mieng="sad" o={noi} nhin={-6} /><Oi k={0.4} /></g>}
      {/* 6c · cô Doan chỉ tay về phía sông (bên kia sông Cà Lồ), mẹ ngước theo */}
      {has("chi") && <g><g transform="translate(-100 -260) scale(1.25)"><GianCho /></g><Roi who="doan" x={460} y={1500} s={2.4} e="determined" mieng="neutral" o={noi} nhin={6} t={[400, 1240]} p={[860, 900]} /><BanXem x={460} y={1400} s={1.1} /><Roi who="me" x={900} y={1880} s={2.5} quy flip e="sad" mieng="sad" nhin={-4} dau={6} /><Oi k={0.35} /></g>}
      {/* 25c · (kể lại) chập tối, cô Doan ngồi gian xem áp điện thoại thì thầm: con bé nhà ấy sốt đêm */}
      {has("goi") && <g><GianCho toi /><BanXem x={400} y={1420} s={1.0} /><Roi who="doan" x={400} y={1500} s={2.3} quy e="neutral" mieng="neutral" o={Math.max(0, Math.sin(f / 3)) * 0.6} nhin={6} t={[330, 1300]} p={[476, 1100]} gp={1} /><g transform="translate(486 1080) rotate(14)"><rect x={-24} y={-48} width={48} height={96} rx={8} fill="#16181E" stroke={L} strokeWidth={4} /></g><path d="M480 1040 h-30" stroke="#F2E6C0" strokeWidth={0} /><Oi k={0.5} /></g>}
    </g>
  );
};

/* ---------- SÂN NHÀ THẦY SÂM (ban ngày): người trong xóm xếp hàng, thầy (áo cánh thường, không khăn) đếm tiền trả; gara trống chỗ để ô tô ---------- */
const San: React.FC<{ variant?: string }> = ({ variant }) => (
  <g>
    <Troi g="som" y={900} /><g strokeLinejoin="round"><path d="M180 1260 V480 H1040 V1260Z" fill="#E8DCC8" stroke={L} strokeWidth={8} /><path d="M140 480 H1080 V430 H140Z" fill="#B84A3A" stroke={L} strokeWidth={6} /><path d="M180 860 H1040" stroke={L} strokeWidth={6} />{[300, 560, 820].map((x) => <rect key={x} x={x} y={560} width={140} height={200} fill="#7A9AB0" stroke={L} strokeWidth={5} />)}
      <rect x={600} y={940} width={400} height={320} fill="#3A3A40" stroke={L} strokeWidth={6} />{vach(8).map((_, i) => <path key={i} d={`M600 ${970 + i * 36} H1000`} stroke="#5A5A62" strokeWidth={6} />)}<rect x={250} y={960} width={240} height={300} fill="#6A4A2A" stroke={L} strokeWidth={6} /></g>
    <path d="M-300 1260 H1380 V2300 H-300Z" fill="#C8C0B0" />{vach(7).map((_, i) => <path key={i} d={`M-300 ${1320 + i * 90} H1380`} stroke="#A8A090" strokeWidth={4} />)}
    <Roi who="samThuong" x={560} y={1500} s={2.1} e="sad" mat="xuong" mieng="sad" nhin={4} t={[500, 1400]} p={[640, 1400]} />
    <g transform="translate(560 1440)"><rect x={-140} y={-20} width={280} height={24} fill="#8A5A32" stroke={L} strokeWidth={5} /><path d="M-120 4 V150 M120 4 V150" stroke="#6A4022" strokeWidth={14} /><XapTien x={-50} y={-50} s={0.6} r={-8} /><XapTien x={70} y={-44} s={0.6} r={6} /></g>
    {[["k4", 840, 1640, 2.0], ["k3", 960, 1580, 1.8], ["k6", 1060, 1530, 1.6], ["k8", 160, 1620, 1.9], ["k2", 50, 1560, 1.7]].map(([w, x, y, s], i) => <Roi key={i} who={w as string} x={x as number} y={y as number} s={s as number} e="sad" mieng="sad" nhin={(x as number) > 540 ? -6 : 6} />)}
    <Oi k={0.25} />
  </g>
);

/* ---------- BỆNH VIỆN TỈNH: phòng bệnh nhi, bé Bông ngồi dậy trên giường sau mổ, mẹ gọt cam ---------- */
const Vien: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return <g>
    <Nen c={["#DDE8EC", "#E8F0F2", "#EEF2F2"]} y={1300} /><path d="M-300 300 H1380 V1300 H-300Z" fill="#CFE0E4" stroke={L} strokeWidth={6} /><path d="M-300 1060 H1380 V1300 H-300Z" fill="#A8C8D0" />
    <rect x={620} y={440} width={380} height={420} fill="#BFE0F0" stroke={L} strokeWidth={8} /><path d="M810 440 V860 M620 650 H1000" stroke={L} strokeWidth={6} /><Quang x={810} y={650} r={500} k={0.4} c="#FFFFFF" />
    <g transform="translate(160 700)"><path d="M0 0 V600" stroke="#9AA4AC" strokeWidth={8} /><path d="M-30 0 H30" stroke="#9AA4AC" strokeWidth={8} /><rect x={-24} y={10} width={48} height={80} rx={8} fill="#E8F4FA" stroke={L} strokeWidth={4} /><path d="M0 90 Q20 300 120 520" stroke="#9AA4AC" strokeWidth={3} fill="none" /></g>
    <path d="M-300 1300 H1380 V2300 H-300Z" fill="#D8DEE0" />{vach(8).map((_, i) => <path key={i} d={`M${-300 + i * 220} 2300 L${200 + i * 100} 1300`} stroke="#C0C8CA" strokeWidth={4} />)}
    <g strokeLinejoin="round"><rect x={120} y={1160} width={760} height={120} fill="#F6F8FA" stroke={L} strokeWidth={6} /><rect x={100} y={1280} width={800} height={40} fill="#9AA4AC" stroke={L} strokeWidth={5} /><path d="M120 1320 V1460 M880 1320 V1460" stroke="#7A848C" strokeWidth={14} /><rect x={120} y={980} width={30} height={300} fill="#9AA4AC" stroke={L} strokeWidth={4} /></g>
    <Roi who="bongVien" x={380} y={1340} s={1.6} ngoi e="happy" mieng="happy" nhin={6} t={[330, 1170]} p={[440, 1180]} /><path d="M330 1220 Q480 1180 620 1230 L640 1290 H320Z" fill="#E8F2F8" stroke={L} strokeWidth={4} />
    <Roi who="me" x={760} y={1600} s={2.2} quy flip e="neutral" mieng="neutral" nhin={-6} t={[640, 1300]} p={[700, 1310]} /><g transform={`translate(660 1290) rotate(${Math.sin(f / 8) * 6})`}><circle r={26} fill="#F2A030" stroke={L} strokeWidth={4} /><path d="M-10 -20 q10 -10 20 0" stroke="#5A8A3A" strokeWidth={5} fill="none" /></g><Roi who="me" x={760} y={1600} s={2.2} quy flip chiTay t={[640, 1300]} p={[700, 1310]} />
    <Oi k={0.15} />
  </g>;
};

export const NGOAI_BG: Record<string, BgTap> = {
  tranVuXom: { label: "Xóm ven đồng (dựng, nền vùng đồi Sóc Sơn): nhà mái tôn, cây nhãn, ruộng lúa, đồi xa; nhà nào cũng lóe một thanh kiếm đồng treo trong nhà", outdoor: true, variants: { ngay: "ban ngày", dem: "đêm vắng, vài ô cửa sáng", vay: "người mẹ cầm sổ nợ đứng cổng nhà họ hàng", chuongTrong: "chuồng bò trống", chuong: "ông cụ đứng nhìn chuồng bò trống" }, render: (v) => <Xom variant={v} /> },
  tranVuNgoai: { label: "Nhà cấp bốn mái tôn vá, có chỗ thủng; sân gạch, cây nhãn", outdoor: true, variants: { nha: "ban ngày", ngo: "chiều, cô gái đứng ngõ nhìn mái tôn, xa là mái chợ", goi: "tối, cô gái ngồi bậc hiên gọi điện", nghe: "cận cô gái áp điện thoại", noi: "mở miệng theo giọng" }, render: (v) => <Ngoai variant={v} /> },
  tranVuCho: { label: "Gian xem bói nhỏ ở đầu chợ quê: rèm đỏ, bảng XEM TAY · XEM QUẺ, bàn khăn đỏ đĩa gạo đồng xu; cột đèn đỏ đầu chợ", variants: { xem: "bà thầy bói xem tay người mẹ, cô gái đứng sau", chuyen: "cận cô gái bấm chuyển khoản", phan: "bà thầy bói nhắm mắt gõ bàn phán", gan: "cận bà thầy bói", chi: "bà thầy bói chỉ tay về phía sông", goi: "chập tối, bà thầy bói áp điện thoại thì thầm", noi: "mở miệng theo giọng" }, render: (v) => <Cho variant={v} /> },
  tranVuSan: { label: "Sân nhà hai tầng của thầy (ban ngày): người trong xóm xếp hàng, thầy đếm tiền trả trên bàn, gara trống", outdoor: true, variants: { tra: "trả tiền" }, render: (v) => <San variant={v} /> },
  tranVuVien: { label: "Phòng bệnh nhi viện tỉnh: bé gái ngồi dậy trên giường sau mổ, mẹ gọt cam, cửa sổ sáng", variants: { vien: "mặc định" }, render: (v) => <Vien variant={v} /> },
};
