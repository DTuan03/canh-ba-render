import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { GiaKiem, KiemCam, Nen, Nen1, Oi, Quang, r01, TuongTranVu, useHas, XapTien } from "./TranVuChung";
import { L, Roi, useNoi, vach } from "./TranVuNguoi";

/* ĐIỆN THẦY SÂM (dựng): tầng một nhà hai tầng bên kia sông Cà Lồ, sơn đỏ, viền đèn led đỏ nhấp nháy quanh khám; trên ban một pho tượng Trấn Vũ đồng vàng
 * cao chừng gang tay (tóc xõa, chống kiếm trên lưng rùa); vách phải một giá gỗ dựng chín thanh kiếm rắn quấn trên rùa gỗ; bộ bàn ghế gỗ, ấm chén.
 * Bảng màu: đỏ son, vàng đồng chóe, led đỏ hồng; khác gian nhà Khuyên xanh xám. */
const Led: React.FC<{ d: string }> = ({ d }) => { const f = useCurrentFrame(); return <g><path d={d} stroke="#FF3A5A" strokeWidth={10} fill="none" opacity={0.9} /><path d={d} stroke="#FFC0D0" strokeWidth={3} fill="none" strokeDasharray="6 18" strokeDashoffset={-f * 3} /></g>; };
const DienNen: React.FC<{ toi?: boolean }> = ({ toi }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <Nen c={["#2A0A10", "#3A1018", "#4A1A1E"]} y={1300} />
      <path d="M-800 200 H1900 V1320 H-800Z" fill={toi ? "#5A1E22" : "#8A2A28"} stroke={L} strokeWidth={8} />
      {vach(8).map((_, i) => <path key={i} d={`M${-200 + i * 200} 200 V1320`} stroke="#6A1A1E" strokeWidth={4} opacity={0.5} />)}
      {/* trần thạch cao, đèn chùm */}<path d="M-800 200 H1900 V260 H-800Z" fill="#E8D8B8" stroke={L} strokeWidth={6} /><g transform="translate(540 260)"><path d="M0 0 V60" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <g key={i}><path d={`M0 60 Q${-120 + i * 60} 90 ${-120 + i * 60} 120`} stroke="#E8C060" strokeWidth={5} fill="none" /><circle cx={-120 + i * 60} cy={130} r={12} fill="#FFF2C0" /></g>)}<Quang x={0} y={120} r={260} k={0.5} c="#FFE2A0" /></g>
      {/* khám thờ giữa: viền led đỏ, rèm vàng, tượng Trấn Vũ đồng nhỏ */}<g strokeLinejoin="round"><rect x={300} y={420} width={480} height={500} fill="#5A0E14" stroke={L} strokeWidth={8} /><Led d="M310 430 H770 V910 H310Z" /><path d="M300 420 L540 330 L780 420Z" fill="#C8962E" stroke={L} strokeWidth={6} />
        {[[310, 1], [770, -1]].map(([x, q]) => <path key={x} d={`M${x} 440 Q${x + q * 80} 600 ${x + q * 20} 900 L${x} 900Z`} fill="#F2C23C" stroke={L} strokeWidth={4} />)}
        <Quang x={540} y={720} r={220} k={0.6} c="#FFB050" /><TuongTranVu x={540} y={880} s={0.36} mau="dong" sang={0.4} /></g>
      {/* ban thờ dưới khám: bát hương đồng, đôi hạc, đỉnh, nến điện */}<g strokeLinejoin="round"><rect x={220} y={920} width={640} height={60} fill="#8A2A1E" stroke={L} strokeWidth={6} /><path d="M220 980 H860 V1320 H220Z" fill="#6A1A14" stroke={L} strokeWidth={6} />{vach(4).map((_, i) => <rect key={i} x={250 + i * 150} y={1010} width={130} height={280} fill="none" stroke="#C8962E" strokeWidth={4} />)}
        <g transform="translate(540 920)"><path d="M-50 0 Q-56 -60 0 -62 Q56 -60 50 0Z" fill="#C8962E" stroke={L} strokeWidth={5} />{[-14, 0, 14].map((c, i) => <path key={c} d={`M${c} -62 V-120 q${Math.sin(f / 15 + i) * 12} -40 0 -80`} stroke="#E8ECF0" strokeWidth={3} fill="none" opacity={0.4} />)}</g>
        <Nen1 x={300} y={920} s={0.9} /><Nen1 x={780} y={920} s={0.9} /></g>
      {/* giá kiếm vách phải */}<GiaKiem x={1150} y={1300} s={0.62} />
      {/* vách trái: tủ kính bày đồ lễ, tranh vẽ phong cảnh */}<g strokeLinejoin="round"><rect x={-120} y={560} width={300} height={760} fill="#4A1E18" stroke={L} strokeWidth={6} /><rect x={-100} y={580} width={260} height={720} fill="#7AA4B8" opacity={0.35} />{vach(3).map((_, i) => <path key={i} d={`M-100 ${780 + i * 180} H160`} stroke="#C8962E" strokeWidth={5} />)}{vach(6).map((_, i) => <circle key={i} cx={-60 + (i % 3) * 80} cy={750 + Math.floor(i / 3) * 180} r={22} fill={["#E8C040", "#D8302A", "#F2E6C0"][i % 3]} stroke={L} strokeWidth={3} />)}</g>
      {/* nền gạch men đỏ bóng */}<path d="M-800 1320 H1900 V2300 H-800Z" fill="#9A3A2E" />{vach(12).map((_, i) => <path key={i} d={`M${-800 + i * 230} 2300 L${200 + i * 70} 1320`} stroke="#7A2A22" strokeWidth={4} />)}{[1420, 1560, 1760].map((y) => <path key={y} d={`M-800 ${y} H1900`} stroke="#7A2A22" strokeWidth={4} />)}<path d="M-800 1340 H1900" stroke="#FFFFFF" strokeWidth={10} opacity={0.15} />
      {vach(10).map((_, i) => <circle key={i} cx={r01(i, 2) * 1080} cy={300 + ((f * 0.6 + r01(i, 3) * 1000) % 1000)} r={3} fill="#FFD8A0" opacity={0.4} />)}
    </g>
  );
};
/** bộ bàn trà gỗ thấp: ấm tử sa, chén, đĩa: gốc = giữa mặt bàn, rộng 520 */
const BanTra: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g strokeLinejoin="round"><path d={`M${x - 230} ${y} V${y + 170} M${x + 230} ${y} V${y + 170}`} stroke={L} strokeWidth={26} /><path d={`M${x - 230} ${y} V${y + 170} M${x + 230} ${y} V${y + 170}`} stroke="#6A3A1E" strokeWidth={16} /><path d={`M${x - 270} ${y - 30} H${x + 270} V${y + 14} H${x - 270}Z`} fill="#7A4220" stroke={L} strokeWidth={7} />
    <ellipse cx={x} cy={y - 34} rx={120} ry={18} fill="#C8B490" stroke={L} strokeWidth={4} />{[x - 60, x, x + 60].map((c) => <path key={c} d={`M${c - 16} ${y - 34} L${c - 12} ${y - 60} H${c + 12} L${c + 16} ${y - 34}Z`} fill="#F4F0E4" stroke={L} strokeWidth={3} />)}
    {rot > 0 && <path d={`M${x - 20} ${y - 66} q-4 ${20 * rot} 0 30`} stroke="#C89A5A" strokeWidth={5} fill="none" opacity={0.8} />}
  </g>
);
const AmTra: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round"><ellipse rx={46} ry={34} fill="#8A3A22" stroke={L} strokeWidth={5} /><path d="M40 -6 Q70 -20 80 -40" stroke={L} strokeWidth={12} fill="none" /><path d="M40 -6 Q70 -20 80 -40" stroke="#8A3A22" strokeWidth={7} fill="none" /><path d="M-44 0 Q-74 -10 -60 20" stroke="#8A3A22" strokeWidth={8} fill="none" /><ellipse cy={-32} rx={20} ry={6} fill="#6A2A18" stroke={L} strokeWidth={3} /></g>;

const Dien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Dien", variant);
  return (
    <g>
      {/* 7 · toàn điện, máy đẩy dần vào pho tượng đồng nhỏ trên ban */}
      {has("toan") && <g><DienNen /><BanTra x={540} y={1560} /><Oi k={0.4} /></g>}
      {/* 7b · cận giá kiếm: chín thanh, chuôi rắn quấn, đế rùa gỗ */}
      {has("gia") && <g><g transform="translate(-200 -300) scale(1.3)"><DienNen /></g><rect x={-300} y={-300} width={1680} height={2600} fill="#2A0A10" opacity={0.35} /><GiaKiem x={540} y={1560} s={1.32} /><Quang x={540} y={1000} r={600} k={0.3} c="#FFD890" /><Oi k={0.4} /></g>}
      {/* 8 · thầy Sâm (khăn xếp, áo the, râu dê) rót nước mời, cười ngọt; mẹ ngồi co ro bên phải */}
      {has("rot") && <g><g transform="translate(-100 -200) scale(1.2)"><DienNen /></g><BanTra x={560} y={1560} rot={1} /><Roi who="sam" x={300} y={1720} s={2.4} quy e="happy" mieng="happy" o={noi} nhin={6} t={[330, 1420]} p={[470, 1460]} /><AmTra x={490} y={1470} r={-24} /><Roi who="sam" x={300} y={1720} s={2.4} quy chiTay t={[330, 1420]} p={[470, 1460]} /><Roi who="me" x={850} y={1760} s={2.3} quy flip e="sad" mieng="sad" nhin={-4} cui={6} t={[790, 1520]} p={[850, 1520]} /><Oi k={0.4} /></g>}
      {/* 8b · thầy cầm một thanh kiếm từ giá, giơ lên khoe: rắn, rùa */}
      {has("kiem") && <g><g transform="translate(-300 -500) scale(1.5)"><DienNen /></g><Roi who="sam" x={480} y={2100} s={3.4} e="happy" mieng="happy" o={noi} nhin={4} t={[330, 1560]} p={[700, 1300]} /><KiemCam hx={700} hy={1300} s={0.8} r={-140} bong={0.7} /><Roi who="sam" x={480} y={2100} s={3.4} chiTay t={[330, 1560]} p={[700, 1300]} /><Oi k={0.4} /></g>}
      {/* 8c · cận mẹ: mắt mở to, hai tay chắp chặt, tin hết */}
      {has("me") && <g><g transform="translate(-540 -800) scale(2)"><DienNen /></g><Roi who="me" x={540} y={2300} s={4.2} quy e="sad" mat="to" mieng="sad" tham nhin={-4} t={[500, 1840]} p={[580, 1840]} /><Oi k={0.45} /></g>}
      {/* 9b · mẹ đặt ba xấp tiền mặt lên bàn trước thầy; thầy cười */}
      {has("tien") && <g><g transform="translate(-100 -200) scale(1.2)"><DienNen /></g><BanTra x={560} y={1580} /><XapTien x={520} y={1520} s={0.7} r={-6} /><XapTien x={620} y={1500} s={0.7} r={4} /><XapTien x={len2(f, 600, 720)} y={1480} s={0.7} r={-2} /><Roi who="sam" x={260} y={1720} s={2.4} quy e="happy" mieng="happy" mat="cuoi" nhin={6} /><Roi who="me" x={860} y={1760} s={2.3} quy flip e="sad" mieng="sad" nhin={-6} t={[len2(f, 720, 700), 1470]} /><Oi k={0.4} /></g>}
      {/* 13b · đêm, thầy áp điện thoại nói gấp; led đỏ nhấp nháy */}
      {has("dt") && <g><g transform="translate(-300 -500) scale(1.5)"><DienNen toi /></g><Roi who="sam" x={480} y={2200} s={3.8} e="angry" mieng="neutral" o={noi} nhin={-4} t={[340, 1800]} p={[716, 1320]} gp={1} /><g transform="translate(726 1300) rotate(14)"><rect x={-32} y={-62} width={64} height={124} rx={10} fill="#16181E" stroke={L} strokeWidth={5} /></g><Oi k={0.5} /></g>}
    </g>
  );
};
const len2 = (f: number, a: number, b: number) => a + (b - a) * Math.min(1, f / 30);

export const DIEN_BG: Record<string, BgTap> = {
  tranVuDien: {
    label: "Điện thờ tư gia sơn đỏ, viền led đỏ (dựng): khám có pho tượng Trấn Vũ đồng vàng nhỏ (tóc xõa, chống kiếm trên lưng rùa), giá gỗ chín thanh kiếm rắn quấn trên rùa gỗ, bàn trà gỗ",
    variants: { toan: "toàn điện", gia: "cận giá kiếm", rot: "thầy rót nước mời, người mẹ ngồi co ro", kiem: "thầy giơ kiếm khoe", me: "cận người mẹ tin", tien: "người mẹ đặt tiền mặt lên bàn", dt: "đêm, thầy áp điện thoại", noi: "mở miệng theo giọng" },
    render: (v) => <Dien variant={v} />,
  },
};
