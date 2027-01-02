import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AnhTho, Chu, KetTien, NhaMa, Oi, OTo, PhongBi, Quang, r01, RapBat, Troi, useHas, XeBaGac } from "./NhaMaChung";
import { KH, L, len, Roi, vach } from "./NhaMaNguoi";

/* ĐÁM NHÀ ÔNG CHIÊM (xã bên, dựng): nhà mái bằng hai tầng sơn vàng, gian giữa mở cửa thấy bàn thờ vong (ảnh ông cụ, nến, vòng hoa), rạp bạt xanh căng kín sân,
 * bàn ghế nhựa đỏ, vòng hoa trắng; nhà mã ba tầng đặt giữa sân, ô tô, két bên cạnh. XƯỞNG MÃ: mái tôn, khung tre, giấy màu cuộn, thợ dán. */
/** sân đám nhìn vào nhà: gio "ngay" | "chieu" */
const San: React.FC<{ gio: "ngay" | "chieu"; ghe?: boolean }> = ({ gio, ghe = true }) => {
  const f = useCurrentFrame(), chieu = gio === "chieu";
  return (
    <g strokeLinejoin="round">
      <Troi g={chieu ? "chieu" : "ngay"} y={900} mx={chieu ? 160 : 900} my={chieu ? 520 : 200} />
      {/* nhà mái bằng hai tầng */}
      <rect x={-200} y={220} width={1480} height={980} fill={chieu ? "#D8B474" : "#EAD08A"} stroke={L} strokeWidth={6} /><rect x={-220} y={200} width={1520} height={40} fill="#C8A868" stroke={L} strokeWidth={5} />
      {[[60, 330], [760, 330]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={240} height={220} fill="#5A7A9A" stroke={L} strokeWidth={6} />{vach(4).map((_, k) => <path key={k} d={`M${x + 20 + k * 60} ${y} V${y + 220}`} stroke="#3A4A5A" strokeWidth={6} />)}</g>)}
      <rect x={-210} y={620} width={1500} height={30} fill="#B89858" stroke={L} strokeWidth={4} />
      {/* gian giữa mở: bàn thờ vong, ảnh ông cụ, nến, khung trắng */}
      <rect x={300} y={700} width={480} height={500} fill="#3A2A22" stroke={L} strokeWidth={6} />
      <Quang x={540} y={880} r={300} k={0.6} c="#FFC060" />
      <g transform="translate(540 870)"><AnhTho x={0} y={0} s={0.7} /><rect x={-150} y={90} width={300} height={30} fill="#F2EEE4" stroke={L} strokeWidth={3} />{[-110, 110].map((c) => <g key={c}><rect x={c - 8} y={30} width={16} height={60} fill="#F2EEE4" stroke={L} strokeWidth={2} /><circle cx={c} cy={24} r={6} fill="#FFB040" /></g>)}</g>
      {/* vòng hoa trắng hai bên cửa */}
      {[220, 860].map((c, i) => <g key={c} transform={`translate(${c} 920)`}><circle r={90} fill="none" stroke="#F2F2EA" strokeWidth={34} /><circle r={90} fill="none" stroke="#C8C8BE" strokeWidth={4} strokeDasharray="10 16" /><rect x={-40} y={60} width={80} height={140} fill="#F2F2EA" stroke={L} strokeWidth={3} /><path d={`M-26 ${90} h52 M-26 ${120} h44 M-26 ${150} h48`} stroke="#3A3A3A" strokeWidth={4} />{vach(6).map((_, k) => <circle key={k} cx={Math.cos(k + i) * 90} cy={Math.sin(k + i) * 90} r={14} fill="#F6E8A8" stroke={L} strokeWidth={2} />)}</g>)}
      {/* sân gạch */}
      <path d="M-300 1200 H1380 V2300 H-300Z" fill={chieu ? "#A89070" : "#C0AE90"} />{vach(12).map((_, i) => <path key={i} d={`M-300 ${1240 + i * i * 9} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
      <RapBat y0={150} nghieng={30} />
      {/* cột khung rạp */}
      {[-20, 1100].map((c) => <rect key={c} x={c - 10} y={160} width={20} height={1500} fill="#9AA0A8" stroke={L} strokeWidth={3} />)}
      {/* bàn ghế nhựa đỏ */}
      {ghe && vach(5).map((_, i) => <g key={i} transform={`translate(${30 + i * 240} ${1330 + (i % 2) * 20})`}><path d="M-40 0 V-60 H40 V0 M-40 -60 V-110 H40 V-60" fill="none" stroke="#C8282A" strokeWidth={10} /></g>)}
      {chieu && <rect x={-300} y={-300} width={1680} height={2600} fill="#6A3A20" opacity={0.12} />}
      {vach(6).map((_, i) => <circle key={i} cx={r01(i, 3) * 1080} cy={300 + r01(i, 4) * 900 + Math.sin(f / 20 + i) * 10} r={3} fill="#FFF" opacity={0.25} />)}
    </g>
  );
};
/** bàn tay nắm (vẽ trong ảnh cận): gốc = nắm tay, r xoay */
const Tay: React.FC<{ x: number; y: number; s?: number; r?: number; da?: string; ao?: string }> = ({ x, y, s = 1, r = 0, da = "#C89068", ao = "#56683E" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-60 120 L-50 400 H60 L70 120Z" fill={ao} stroke={L} strokeWidth={6} /><path d="M-56 -40 Q-70 60 -50 130 H60 Q76 60 60 -40 Q30 -70 0 -64 Q-30 -70 -56 -40Z" fill={da} stroke={L} strokeWidth={6} />{[-36, -12, 12, 36].map((c) => <path key={c} d={`M${c} -50 Q${c - 4} -10 ${c} 20`} stroke={L} strokeWidth={4} fill="none" />)}<path d="M-56 -10 Q-90 -20 -84 20 Q-70 40 -50 30" fill={da} stroke={L} strokeWidth={5} /></g>
);

const DamBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return (
    <g>
      {/* 2 · ban ngày, sân nhà có tang: nhà lầu ba tầng giấy cao quá đầu người, ô tô giấy, két giấy; người khăn tang đứng quanh */}
      {has("ngay") && <g><San gio="ngay" /><NhaMa x={540} y={1640} s={0.95} may={false} /><OTo x={170} y={1700} s={0.6} /><KetTien x={930} y={1700} s={0.62} />
        <Roi who="a1" x={110} y={1900} s={1.6} lung /><Roi who="a3" x={330} y={1960} s={1.65} lung /><Roi who="a5" x={800} y={1950} s={1.65} lung /><Roi who="a8" x={1000} y={1900} s={1.6} lung /><Oi k={0.25} /></g>}
      {/* 2c · chiều, đám nhà khác: nhà mã có máy khâu giấy trên ban công; Lượm đứng mép phải ngẩng nhìn */}
      {has("thay") && <g><San gio="chieu" /><NhaMa x={480} y={1700} s={1.0} so="chiem" /><Roi who="luom" x={930} y={1880} s={1.9} e="surprised" mat="to" mieng="neutral" nhin={-7} dau={-6} /><Oi k={0.35} /></g>}
      {/* 13 · chiều, rạp bạt xanh: Lượm và một thợ khiêng nhà mã từ xe ba gác xuống, nắm chân cột tầng một */}
      {has("khieng") && <g><San gio="chieu" />
        <XeBaGac x={250} y={1620} s={0.8} flip />
        <Roi who="luom" x={330} y={1780} s={1.75} e="determined" mieng="neutral" nhin={6} t={[420, 1430]} p={[470, 1460]} gt={-1} />
        <NhaMa x={600} y={1560 - Math.max(0, 40 - f * 0.6)} s={0.66} so="chiem" />
        <Roi who="tho2" x={890} y={1780} s={1.7} flip e="determined" mieng="neutral" nhin={-6} t={[730, 1460]} p={[770, 1430]} gp={1} />
        <Roi who="a4" x={60} y={1940} s={1.5} lung /><Oi k={0.35} /></g>}
      {/* 13b · cận hai bàn tay nắm chân cột đỏ tầng một nhà mã, không chạm mái */}
      {has("cot") && <g><g transform="translate(-660 -1760) scale(2.6)"><San gio="chieu" ghe={false} /><NhaMa x={540} y={1460} s={0.9} so="chiem" /></g>
        <Tay x={-20} y={1500} s={1.5} r={40} /><Tay x={1060} y={1500} s={1.5} r={-40} da="#B88460" ao="#6A4A2E" />
        <Oi k={0.45} /></g>}
      {/* 14 · từ sau lưng Lượm nhìn ngược lên nhà mã: ban công tầng hai có cái máy khâu giấy */}
      {has("ngang") && <g><g transform="translate(-300 -260) scale(1.4)"><San gio="chieu" ghe={false} /></g><NhaMa x={620} y={1900} s={1.42} so="chiem" />
        <Roi who="luom" x={230} y={2400} s={3.4} lung dau={-8} /><Quang x={560} y={1430} r={240} k={0.25} c="#FFF0C0" /><Oi k={0.4} /></g>}
      {/* 15 · con trai ông Chiêm (áo sô, khăn sô) chắp tay vái cái nhà mã, khóc */}
      {has("vai") && <g><g transform="translate(-200 -300) scale(1.3)"><San gio="chieu" /></g><NhaMa x={860} y={1800} s={0.95} so="chiem" />
        <Roi who="chiem" x={380} y={2000} s={2.6} e="cry" mat="khoc" mieng="sad" nhin={6} cui={Math.max(0, Math.sin(f / 18)) * 12} t={[396, 1500]} p={[444, 1500]} />
        <Oi k={0.4} /></g>}
      {/* 15b · Lượm đứng lùi sau lưng con trai ông Chiêm, cúi mặt */}
      {has("lui") && <g><g transform="translate(-200 -300) scale(1.3)"><San gio="chieu" /></g>
        <Roi who="luom" x={350} y={1820} s={1.9} e="sad" mat="xuong" mieng="neutral" nhin={2} />
        <Roi who="chiem" x={760} y={2400} s={3.6} lung cui={6} />
        <Oi k={0.45} /></g>}
      {/* 28b · trước cổng sắt nhà ông Chiêm: con trai ném phong bì ra đường, Lượm đứng ngoài */}
      {has("cong") && <g><Troi g="ngay" y={1100} mx={900} my={240} />
        <rect x={-300} y={500} width={1680} height={720} fill="#E2CC90" stroke={L} strokeWidth={6} /><rect x={-300} y={470} width={1680} height={40} fill="#B89858" stroke={L} strokeWidth={4} />
        <path d="M-300 1220 H1380 V2300 H-300Z" fill="#7A7A7E" /><path d="M-300 1500 H1380" stroke="#E8E8E0" strokeWidth={10} strokeDasharray="60 50" />
        {/* cổng sắt hé */}<g><rect x={200} y={640} width={20} height={600} fill="#3A3A40" /><rect x={860} y={640} width={20} height={600} fill="#3A3A40" />
          <g>{vach(8).map((_, i) => <path key={i} d={`M${220 + i * 34} 660 V1220`} stroke="#3A3A40" strokeWidth={8} />)}<path d="M220 700 H480 M220 1180 H480" stroke="#3A3A40" strokeWidth={12} /></g>
          <g>{vach(6).map((_, i) => <path key={i} d={`M${680 + i * 34} 660 V1220`} stroke="#3A3A40" strokeWidth={8} />)}<path d="M660 700 H860 M660 1180 H860" stroke="#3A3A40" strokeWidth={12} /></g></g>
        <Roi who="chiem" x={570} y={1230} s={1.6} e="angry" mieng="sad" nhin={4} p={[700, 680 + len(f, 0, 20, 160, 0)]} gp={1} />
        <PhongBi x={700 + len(f, 10, 50, 0, 260)} y={680 + len(f, 10, 30, 0, -80) + len(f, 30, 60, 0, 720)} s={0.6} r={f * 9} />
        <Roi who="luom" x={300} y={1880} s={2.4} lung />
        <Oi k={0.25} /></g>}
    </g>
  );
};

/* ---------- XƯỞNG MÃ ---------- */
const XuongBg: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  return (
    <g strokeLinejoin="round">
      <rect x={-300} y={-300} width={1680} height={1560} fill="#6A5A48" />
      {/* mái tôn, xà */}<path d="M-300 -300 H1380 V260 H-300Z" fill="#7A8A94" />{vach(30).map((_, i) => <path key={i} d={`M${-300 + i * 60} -300 V260`} stroke="#5E6E78" strokeWidth={14} />)}<path d="M-300 250 H1380" stroke="#4A3220" strokeWidth={30} />
      <Quang x={540} y={200} r={1000} k={0.5} c="#FFE6B0" />
      {/* giấy màu cuộn treo, đồ mã treo vách */}
      {vach(8).map((_, i) => <rect key={i} x={-120 + i * 160} y={280} width={44} height={260 + (i % 3) * 60} fill={["#E8302A", "#F2C84A", "#3A8AD8", "#E86AA0", "#5AB84A", "#F4F0E0", "#C8282A", "#8A4AC8"][i]} stroke={L} strokeWidth={3} />)}
      {vach(5).map((_, i) => <g key={i} transform={`translate(${80 + i * 220} 700) rotate(${Math.sin(f / 40 + i) * 2})`}><path d="M-60 0 L-80 30 L-60 40 V180 H60 V40 L80 30 L60 0 Q0 24 -60 0Z" fill={["#C8282A", "#3A6AB8", "#F2C84A", "#5A8A4A", "#8A4A8A"][i]} stroke={L} strokeWidth={4} /><path d="M-40 60 H40 M-40 100 H40" stroke="#F2C84A" strokeWidth={4} /></g>)}
      <path d="M-300 1100 H1380 V2300 H-300Z" fill="#7A6A54" />{vach(30).map((_, i) => <rect key={i} x={-200 + r01(i, 2) * 1400} y={1200 + r01(i, 3) * 700} width={30} height={14} fill={["#E8302A", "#F2C84A", "#3A8AD8", "#F4F0E0"][i % 4]} transform={`rotate(${r01(i, 4) * 90} ${-200 + r01(i, 2) * 1400} ${1200 + r01(i, 3) * 700})`} />)}
      {/* nhà mã đang làm: khung tre lộ tầng ba, tầng một, hai đã dán giấy */}
      <NhaMa x={560} y={1640} s={1.0} />
      <g stroke="#C8A868" strokeWidth={8}><path d="M440 1000 V860 H680 V1000 M440 860 L560 780 L680 860" fill="none" /></g>
      <rect x={430} y={980} width={260} height={30} fill="#7A8A94" opacity={0.6} />
      {/* thợ dán (trái), Lượm chỉ tay lên ban công (phải) */}
      <Roi who="tho1" x={150} y={1760} s={1.8} e="neutral" mat="xuong" mieng="neutral" nhin={6} t={[250, 1300]} p={[330, 1290]} />
      <Roi who="luom" x={920} y={1800} s={1.85} flip e="sad" mieng="neutral" nhin={-6} dau={-4} t={[760, 1330]} />
      <Oi k={0.4} />
    </g>
  );
};

export const DAM_BG: Record<string, BgTap> = {
  nhaMaDam: {
    label: "Sân đám tang nhà một ông cụ ở xã bên (dựng): nhà mái bằng hai tầng, gian giữa mở thấy bàn thờ vong có ảnh, vòng hoa trắng, rạp bạt xanh, ghế nhựa đỏ; nhà mã ba tầng giữa sân; người vẽ sẵn",
    variants: { ngay: "ban ngày, nhà mã, ô tô, két giữa sân, người khăn tang", thay: "chiều, nhà mã có máy khâu giấy, người con đứng mép phải ngẩng nhìn", khieng: "khiêng nhà mã từ xe ba gác xuống", cot: "cận hai bàn tay nắm chân cột tầng một",
      ngang: "từ sau lưng nhìn ngược lên nhà mã", vai: "con trai người mất áo sô chắp tay vái nhà mã, khóc", lui: "người con đứng lùi sau lưng con trai người mất", cong: "cổng sắt, ném phong bì ra đường" },
    render: (v) => <DamBg variant={v} />,
  },
  nhaMaXuong: {
    label: "Xưởng làm hàng mã mái tôn: giấy màu cuộn treo, quần áo giấy treo vách, nhà mã ba tầng đang dán dở (khung tre lộ), thợ dán, người đặt hàng chỉ lên ban công; người vẽ sẵn",
    variants: { xuong: "xưởng mã, đặt làm thêm máy khâu giấy trên ban công" },
    render: (v) => <XuongBg variant={v} />,
  },
};
export { Chu };
