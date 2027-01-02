import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { ChongTre, Chu, DienThoai, GO, HoaCuc, KhanGap, Oi, Quang, Troi, useHas, vach } from "./KhanPhuChung";
import { DO_KHAN, L, Roi, useNoi } from "./KhanPhuNguoi";

/* NHÀ QUÊ (dựng, làng ven sông Nam Định): SÂN NHÀ HÀNG XÓM gạch, chõng tre, dàn mướp, chum nước, cây cau, rổ rá; BẾP nhà Nhi: bếp ga hai lò, chạn gỗ, nồi, rổ rau, can nước mắm, lịch;
 * CỔNG nhà: trụ gạch, cánh sắt xanh, ngõ chiều; SÂN NHÀ BÀ tháng Chạp: dây phơi khăn áo hầu (áo đỏ, áo vàng, khăn đỏ), bà lưng còng. */
const GACH = "#B8705A", VOI = "#D8C49A";

/** sân nhà hàng xóm: chõng tre giữa, dàn mướp trên, chum, cau, hàng rào dâm bụt; g: chieu | ngay */
const San: React.FC<{ g?: "chieu" | "ngay" | "lanh" }> = ({ g = "chieu" }) => {
  const f = useCurrentFrame(), lanh = g === "lanh";
  return <g strokeLinejoin="round">
    <Troi g={lanh ? "som" : g === "chieu" ? "chieu" : "ngay"} y={1000} mx={300} my={300} /><rect x={600} y={940} width={800} height={100} fill={lanh ? "#A8705A" : GACH} />
    {/* nhà ngói sau, tường vôi */}<rect x={-300} y={560} width={1100} height={460} fill={lanh ? "#C8B890" : VOI} stroke={L} strokeWidth={5} /><path d="M-320 580 Q250 540 820 580 L760 420 Q250 400 -260 420Z" fill="#9A3A28" stroke={L} strokeWidth={5} />{vach(16).map((_, i) => <path key={i} d={`M${-240 + i * 66} 424 L${-300 + i * 70} 570`} stroke="#6A2418" strokeWidth={4} />)}
    <rect x={120} y={700} width={160} height={320} fill="#5A3A22" stroke={L} strokeWidth={4} /><rect x={420} y={720} width={120} height={160} fill="#3A4A5A" stroke={L} strokeWidth={4} />{[0, 1, 2].map((i) => <path key={i} d={`M${450 + i * 30} 720 V880`} stroke="#2A1A10" strokeWidth={5} />)}
    {/* cau, hàng rào dâm bụt phải */}
    {[900, 1000].map((x, i) => <g key={x}><path d={`M${x} 1020 Q${x + 10} 700 ${x + 4} 300`} stroke={L} strokeWidth={14} fill="none" /><path d={`M${x} 1020 Q${x + 10} 700 ${x + 4} 300`} stroke="#9A8A6A" strokeWidth={8} fill="none" />{vach(6).map((_, k) => <path key={k} d={`M${x + 4} 300 q${Math.cos(k + i) * 90} ${-30 + Math.sin(k) * 40} ${Math.cos(k + i) * 150} ${30 + Math.sin(k) * 50}`} stroke={lanh ? "#3E6A3E" : "#3E8A3E"} strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>)}
    {vach(8).map((_, i) => <circle key={i} cx={840 + (i % 4) * 70} cy={930 - Math.floor(i / 4) * 70 + Math.sin(f / 20 + i) * 3} r={52} fill={i % 2 ? "#3E7A3A" : "#2E6A2E"} stroke={L} strokeWidth={4} />)}{[870, 980].map((x) => <circle key={x} cx={x} cy={900} r={13} fill="#E83A3A" stroke={L} strokeWidth={3} />)}
    {/* dàn mướp trên sân */}<path d="M-100 360 H700" stroke="#8A6A3A" strokeWidth={10} />{[0, 240, 480].map((c) => <path key={c} d={`M${c} 360 V1020`} stroke="#8A6A3A" strokeWidth={8} />)}{vach(14).map((_, i) => <path key={i} d={`M${-60 + i * 56} 360 q20 40 0 80 q-20 40 10 90`} stroke="#3E8A3E" strokeWidth={5} fill="none" />)}{vach(16).map((_, i) => <ellipse key={i} cx={-40 + i * 50} cy={400 + (i % 3) * 40} rx={34} ry={24} fill="#4E9A48" stroke={L} strokeWidth={2.4} />)}{[160, 420].map((x) => <path key={x} d={`M${x} 440 Q${x - 10} 540 ${x} 620 Q${x + 24} 540 ${x} 440Z`} fill="#6AA850" stroke={L} strokeWidth={3} />)}
    {/* sân gạch */}<rect x={-300} y={1020} width={1680} height={1300} fill={lanh ? "#A8705A" : GACH} />{vach(10).map((_, i) => <path key={i} d={`M-300 ${1050 + i * i * 10} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}{vach(8).map((_, i) => <path key={i} d={`M${i * 180 - 200} 1020 L${i * 220 - 400} 2300`} stroke="#000" strokeOpacity={0.08} strokeWidth={4} />)}
    <ellipse cx={-40} cy={1240} rx={90} ry={110} fill="#7A4A2A" stroke={L} strokeWidth={5} /><ellipse cx={-40} cy={1140} rx={70} ry={20} fill="#3A2A1A" stroke={L} strokeWidth={4} />
    <g transform="translate(1060 1300)"><ellipse rx={80} ry={30} fill="#C8A040" stroke={L} strokeWidth={4} />{vach(5).map((_, i) => <path key={i} d={`M${-60 + i * 30} -10 q10 -40 20 -60`} stroke="#3E8A3E" strokeWidth={6} fill="none" />)}</g>
    {g === "chieu" && <Quang x={300} y={300} r={800} k={0.3} c="#FFD080" />}
  </g>;
};
/** bếp quê: bếp ga hai lò trên bệ gạch, chạn gỗ, nồi treo, rổ rau, lịch, cửa sổ nhỏ */
const Bep: React.FC = () => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={1800} fill="#B8A882" />{[[300, 500, 120], [800, 900, 90]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill="#4A3A2A" opacity={0.18} />)}
    <rect x={-300} y={-300} width={1680} height={330} fill="#5A4A3A" /><path d="M-300 30 H1380" stroke={GO} strokeWidth={30} />
    <rect x={700} y={300} width={240} height={260} fill="#9CC8D8" stroke={L} strokeWidth={6} /><path d="M820 300 V560 M700 430 H940" stroke="#5A3A20" strokeWidth={10} /><Quang x={820} y={430} r={300} k={0.35} c="#FFF6D0" />
    {/* chạn gỗ trái: bát đĩa, lọ */}
    <g transform="translate(140 1100)"><rect x={-130} y={-640} width={260} height={640} fill="#6A4A2A" stroke={L} strokeWidth={5} />{[-500, -340, -180].map((yy) => <rect key={yy} x={-120} y={yy} width={240} height={10} fill="#3A2414" />)}{[-600, -440, -280].map((yy, i) => <g key={yy}>{[-80, -20, 40].map((c) => <ellipse key={c} cx={c + 20} cy={yy + 90} rx={26} ry={9} fill={["#F2EEE4", "#DDE8EE", "#F2E8D0"][i]} stroke={L} strokeWidth={2.4} />)}</g>)}<rect x={-120} y={-160} width={240} height={160} fill="#8A6A3A" stroke={L} strokeWidth={4} /><path d="M-60 -160 V0 M60 -160 V0" stroke="#3A2414" strokeWidth={4} /></g>
    {/* bệ bếp gạch men, bếp ga hai lò, nồi, ấm */}
    <rect x={320} y={1000} width={760} height={120} fill="#E8E4DA" stroke={L} strokeWidth={5} />{vach(8).map((_, i) => <path key={i} d={`M${340 + i * 90} 1000 V1120`} stroke="#C8C4BA" strokeWidth={3} />)}<rect x={320} y={1120} width={760} height={380} fill="#9A5A3A" stroke={L} strokeWidth={5} />{vach(5).map((_, i) => <path key={i} d={`M320 ${1190 + i * 70} H1080`} stroke="#6A3A20" strokeWidth={3} />)}
    <g transform="translate(700 1000)"><rect x={-260} y={-60} width={520} height={60} rx={8} fill="#3A3A40" stroke={L} strokeWidth={4} />{[-140, 120].map((c) => <g key={c}><circle cx={c} cy={-40} r={60} fill="#2A2A30" stroke={L} strokeWidth={4} />{vach(8).map((_, k) => <path key={k} d={`M${c + Math.cos(k * 0.8) * 30} ${-40 + Math.sin(k * 0.8) * 12} l${Math.cos(k * 0.8) * 24} ${Math.sin(k * 0.8) * 10}`} stroke="#6A6A70" strokeWidth={3} />)}</g>)}{[-40, 0, 40].map((c) => <circle key={c} cx={c} cy={-28} r={10} fill="#8A8A90" stroke={L} strokeWidth={2} />)}
      <g transform="translate(-140 -60)"><path d="M-80 0 Q-86 -90 -60 -100 H60 Q86 -90 80 0Z" fill="#8A8A90" stroke={L} strokeWidth={4} /><ellipse cy={-100} rx={70} ry={14} fill="#6A6A70" stroke={L} strokeWidth={3} /><path d="M-80 -40 H-110 M80 -40 H110" stroke={L} strokeWidth={8} />{[0, 1].map((i) => <path key={i} d={`M${-20 + i * 40} -110 q${Math.sin(f / 10 + i) * 14} -40 0 -90`} stroke="#FFF" strokeWidth={6} fill="none" opacity={0.3} />)}</g>
      <g transform="translate(120 -60)"><path d="M-50 0 Q-56 -70 -30 -76 H30 Q56 -70 50 0Z" fill="#C8A040" stroke={L} strokeWidth={4} /><path d="M50 -50 q30 -10 30 30" stroke={L} strokeWidth={8} fill="none" /><path d="M-20 -76 Q0 -110 20 -76" stroke={L} strokeWidth={6} fill="none" /></g></g>
    {/* rổ rau, can nước mắm, lịch, nồi treo */}
    <g transform="translate(1000 1000)"><path d="M-70 0 Q-76 -40 -50 -46 H50 Q76 -40 70 0Z" fill="#B88A48" stroke={L} strokeWidth={4} />{vach(6).map((_, i) => <ellipse key={i} cx={-40 + i * 16} cy={-56 - (i % 2) * 14} rx={22} ry={12} fill="#4E9A48" stroke={L} strokeWidth={2} />)}</g>
    <g transform="translate(420 1000)"><rect x={-30} y={-110} width={60} height={110} rx={6} fill="#E8C050" stroke={L} strokeWidth={3} /><rect x={-12} y={-130} width={24} height={20} fill="#B8241E" /><Chu x={0} y={-50} s={14} c="#B8241E" a="middle" b={800}>MẮM</Chu></g>
    <g transform="translate(560 540)"><rect x={-50} y={-90} width={100} height={130} fill="#F2E8D0" stroke={L} strokeWidth={3} /><rect x={-50} y={-90} width={100} height={30} fill="#B8242A" /><Chu x={0} y={0} s={44} c="#1E1E22" a="middle" b={900}>14</Chu></g>
    {[1000, 1080].map((x) => <g key={x} transform={`translate(${x} 320)`}><path d="M0 0 V60" stroke={L} strokeWidth={4} /><path d="M-40 60 Q-44 130 -30 140 H30 Q44 130 40 60Z" fill="#8A8A90" stroke={L} strokeWidth={3} /></g>)}
    <rect x={-300} y={1500} width={1680} height={1200} fill="#8A6A4A" />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1530 + i * i * 16} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
  </g>;
};
/** cổng nhà Nhi nhìn từ ngõ: trụ gạch, cánh sắt xanh mở, sân và nhà sau; ngõ bê tông, tường rào hoa giấy */
const Cong: React.FC = () => <g strokeLinejoin="round">
  <Troi g="chieu" y={1100} mx={200} my={360} />
  <rect x={-300} y={700} width={1680} height={420} fill="#D8C8A0" stroke={L} strokeWidth={5} />{vach(7).map((_, i) => <path key={i} d={`M-300 ${760 + i * 50} H1380`} stroke="#B8A878" strokeWidth={3} />)}
  {vach(10).map((_, i) => <circle key={i} cx={-200 + (i * 160) % 1500} cy={690 - (i % 3) * 40} r={40 + (i % 3) * 10} fill={i % 2 ? "#E84A8A" : "#3E8A3E"} stroke={L} strokeWidth={3} />)}
  {[-1, 1].map((q) => <g key={q}><rect x={540 + q * 300 - 50} y={440} width={100} height={680} fill="#E6C880" stroke={L} strokeWidth={6} />{vach(10).map((_, i) => <path key={i} d={`M${540 + q * 300 - 50} ${480 + i * 64} h100`} stroke="#B8955A" strokeWidth={3} />)}<path d={`M${540 + q * 300 - 70} 440 H${540 + q * 300 + 70} L${540 + q * 300 + 50} 380 H${540 + q * 300 - 50}Z`} fill="#A8442E" stroke={L} strokeWidth={5} /></g>)}
  <rect x={290} y={740} width={500} height={380} fill="#C8A878" /><path d="M300 740 H780 V1120 H300Z" fill="#9A7A5A" opacity={0.3} /><rect x={340} y={560} width={400} height={300} fill="#D8C49A" stroke={L} strokeWidth={4} /><path d="M320 570 L540 480 L760 570Z" fill="#9A3A28" stroke={L} strokeWidth={4} /><rect x={500} y={700} width={80} height={160} fill="#5A3A22" stroke={L} strokeWidth={3} />
  {[-1, 1].map((q) => <path key={q} d={`M${540 + q * 250} 1120 V560 L${540 + q * 150} 580 V1100Z`} fill="#3E7A6E" stroke={L} strokeWidth={5} />)}
  <rect x={-300} y={1120} width={1680} height={1200} fill="#9A9A90" />{vach(6).map((_, i) => <path key={i} d={`M-300 ${1160 + i * i * 20} H1380`} stroke="#000" strokeOpacity={0.1} strokeWidth={4} />)}<path d="M-300 1300 Q300 1280 1380 1320" stroke="#6A6A60" strokeWidth={4} fill="none" />
</g>;

/** hiên nhà bà (tháng Chạp sau tang, sáng lạnh): nhìn từ sân vào: tường vôi, cửa chính mở thấy ban thờ vong (ảnh thờ, cúc trắng, nhang), hai cột hiên, bậc thềm y≈1500, ghế gỗ, ấm chén, chậu cúc */
const Hien: React.FC = () => {
  const f = useCurrentFrame();
  return <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={2600} fill="#C8B890" />{[[200, 600, 120], [900, 900, 90]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill="#5A4A2A" opacity={0.12} />)}
    <rect x={-300} y={-300} width={1680} height={340} fill="#6A3A28" /><path d="M-300 40 H1380" stroke="#4A2418" strokeWidth={40} />{vach(24).map((_, i) => <path key={i} d={`M${-280 + i * 70} -300 V40`} stroke="#4A2418" strokeWidth={4} />)}
    <rect x={-300} y={40} width={1680} height={50} fill={GO} stroke={L} strokeWidth={4} />
    {/* cửa chính mở: trong nhà tối, ban thờ vong */}
    <rect x={330} y={300} width={420} height={1200} fill="#3A2A1C" stroke={L} strokeWidth={6} /><rect x={300} y={280} width={40} height={1240} fill="#5A3A22" stroke={L} strokeWidth={4} /><rect x={740} y={280} width={40} height={1240} fill="#5A3A22" stroke={L} strokeWidth={4} /><path d="M300 280 H780" stroke="#5A3A22" strokeWidth={40} />
    <g><rect x={400} y={900} width={280} height={60} fill="#6A2A18" stroke={L} strokeWidth={4} /><rect x={420} y={960} width={240} height={300} fill="#4A1E12" stroke={L} strokeWidth={4} /><AnhThoNho /><HoaCuc x={430} y={900} s={0.45} trang /><HoaCuc x={650} y={900} s={0.45} trang />
      <rect x={520} y={860} width={40} height={40} fill="#D8C8A0" stroke={L} strokeWidth={3} />{[530, 540, 550].map((x) => <path key={x} d={`M${x} 860 V820`} stroke="#B8322C" strokeWidth={3} />)}{[0, 1].map((i) => { const t = ((f + i * 50) % 100) / 100; return <ellipse key={i} cx={540 + Math.sin(f / 12 + i) * 10} cy={810 - t * 200} rx={8 + t * 20} ry={12 + t * 14} fill="#F0F0EA" opacity={0.3 * (1 - t)} />; })}
      {[470, 610].map((x) => <g key={x}><rect x={x - 8} y={850} width={16} height={50} fill="#E8D8B0" stroke={L} strokeWidth={2} /><path d={`M${x} 850 q${-5 + Math.sin(f / 4 + x) * 3} -14 0 -26 q5 12 0 26`} fill="#F6B53C" /><Quang x={x} y={840} r={90} k={0.5} c="#FFB060" /></g>)}</g>
    {/* cột hiên, câu đối đỏ, lịch */}
    {[120, 980].map((x) => <g key={x}><rect x={x - 30} y={90} width={60} height={1420} fill="#7A3A26" stroke={L} strokeWidth={5} /><rect x={x - 22} y={400} width={44} height={400} fill="#B8241E" stroke={L} strokeWidth={3} />{vach(5).map((_, i) => <circle key={i} cx={x} cy={450 + i * 80} r={9} fill="#E8C24A" />)}</g>)}
    <g transform="translate(220 560)"><rect x={-60} y={-110} width={120} height={160} fill="#F2E8D0" stroke={L} strokeWidth={3} /><rect x={-60} y={-110} width={120} height={40} fill="#B8242A" /><Chu x={0} y={-82} s={18} c="#FFF" a="middle" b={800}>THÁNG CHẠP</Chu><Chu x={0} y={0} s={54} c="#1E1E22" a="middle" b={900}>29</Chu></g>
    <g transform="translate(880 700)"><path d="M-90 40 Q0 -70 90 40Z" fill="#E1C68A" stroke={L} strokeWidth={4} /><path d="M-70 36 Q0 -40 70 36" stroke="#C4A766" strokeWidth={3} fill="none" /></g>
    {/* nền hiên gạch, bậc thềm, sân dưới */}
    <rect x={-300} y={1500} width={1680} height={120} fill="#9A8A78" stroke={L} strokeWidth={4} /><rect x={-300} y={1620} width={1680} height={90} fill="#8A7A68" stroke={L} strokeWidth={4} /><rect x={-300} y={1710} width={1680} height={700} fill="#A8705A" />{vach(5).map((_, i) => <path key={i} d={`M-300 ${1740 + i * i * 16} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
    {/* ghế gỗ, ấm chén, chậu cúc vàng, đôi dép */}
    <g transform="translate(820 1500)"><rect x={-110} y={-20} width={220} height={20} fill={GO} stroke={L} strokeWidth={3} />{[-100, 90].map((c) => <path key={c} d={`M${c} 0 V-120`} stroke="#4A2E1C" strokeWidth={10} />)}<rect x={-100} y={-120} width={200} height={14} fill={GO} stroke={L} strokeWidth={3} /><g transform="translate(0 -120)"><path d="M-40 0 Q-46 -40 -20 -46 H20 Q46 -40 40 0Z" fill="#C8A040" stroke={L} strokeWidth={3} /><path d="M40 -30 q24 -8 24 20" stroke={L} strokeWidth={6} fill="none" />{[-70, 70].map((c) => <path key={c} d={`M${c - 14} 0 Q${c - 16} -22 ${c} -24 Q${c + 16} -22 ${c + 14} 0Z`} fill="#F2EEE4" stroke={L} strokeWidth={2.4} />)}</g></g>
    <g transform="translate(1100 1700)"><path d="M-70 0 Q-80 -80 -50 -90 H50 Q80 -80 70 0Z" fill="#B86A48" stroke={L} strokeWidth={4} />{vach(7).map((_, i) => <g key={i} transform={`translate(${-50 + i * 17} ${-120 - (i % 2) * 24})`}>{vach(8).map((_, k) => <ellipse key={k} cx={0} cy={-10} rx={4} ry={11} fill="#E8C050" transform={`rotate(${k * 45})`} />)}<circle r={5} fill="#B8802A" /></g>)}</g>
    <g transform="translate(60 1700)">{[0, 46].map((c) => <path key={c} d={`M${c} 0 Q${c - 16} -40 ${c + 4} -80 Q${c + 24} -40 ${c} 0Z`} fill="#4A3A5A" stroke={L} strokeWidth={3} />)}</g>
    <path d="M-300 -300 L400 -300 L-300 1200Z" fill="#E8F0F4" opacity={0.12} />
  </g>;
};
const AnhThoNho: React.FC = () => <g transform="translate(540 900) scale(0.42)" strokeLinejoin="round"><rect x={-110} y={-280} width={220} height={280} fill="#3A2414" stroke={L} strokeWidth={5} /><rect x={-92} y={-262} width={184} height={244} fill="#C8C0B0" /><g opacity={0.75}><path d="M-60 -18 Q-62 -110 0 -118 Q62 -110 60 -18Z" fill="#5A4A40" /><circle cy={-170} r={42} fill="#B89A80" /><path d="M-46 -178 Q-40 -232 0 -232 Q40 -232 46 -178 Q0 -190 -46 -178Z" fill="#D8D4CE" /></g><rect x={-110} y={-40} width={220} height={40} fill="#1E1E22" /></g>;

const NhaBg: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant);
  return (
    <g>
      {/* 9 · sân nhà hàng xóm chiều: hai bà cụ ngồi chõng tre, bà Hợi giơ điện thoại sang, bà Tịnh nhìn rất lâu */}
      {has("san") && !has("sanGan") && !has("sanBa") && <g><San /><ChongTre x={540} y={1560} s={1.1} />
        <Roi who="hoi" x={760} y={1356} s={1.3} ngoi e="happy" mieng="happy" mat="mo" nhin={-8} flip t={[600, 1160]} p={[640, 1150]} gt={-1} gp={1} /><DienThoai x={610} y={1140} s={0.4} r={-80} man="clip" /><Roi who="hoi" x={760} y={1356} s={1.3} ngoi chiTay flip t={[600, 1160]} p={[640, 1150]} gt={-1} gp={1} />
        <Roi who="ba" x={340} y={1356} s={1.3} ngoi e="neutral" mieng="neutral" mat="mo" nhin={8} cui={8} dau={8} t={[380, 1200]} p={[460, 1200]} gt={-1} gp={1} />
        <Oi k={0.35} /></g>}
      {/* 9b · cận bà Tịnh nhìn màn hình: cái khăn của mình trên màn hình, mặt bà lặng, không nói */}
      {has("sanGan") && <g><g transform="translate(-200 -600) scale(1.6)"><San /></g>
        <Roi who="ba" x={640} y={2300} s={3.1} e="sad" mieng="neutral" mat="mo" nhin={-8} cui={10} dau={6} t={[400, 1900]} p={[860, 1900]} />
        <DienThoai x={300} y={1760} s={1.2} r={-70} man="clip" /><path d="M110 1690 Q60 1760 120 1840" stroke={L} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M110 1690 Q60 1760 120 1840" stroke="#CE9C74" strokeWidth={18} fill="none" strokeLinecap="round" />
        <Oi k={0.5} /></g>}
      {/* 5c · sân nhà bà, bà ngồi nhặt rau lưng còng (tiền cảnh), cửa buồng sau lưng hé thấy Nhi ôm khăn đỏ lén lấy */}
      {has("sanBa") && <g><San g="ngay" />
        <g transform="translate(240 760)"><rect x={-120} y={-60} width={160} height={320} fill="#2A1A10" /><Roi who="nhi" x={-40} y={250} s={0.78} e="neutral" mieng="neutral" mat="mo" nhin={6} t={[-70, 120]} p={[-10, 118]} /><KhanGap x={-40} y={130} s={0.42} /><Roi who="nhi" x={-40} y={250} s={0.78} chiTay t={[-70, 120]} p={[-10, 118]} /></g>
        <Roi who="ba" x={640} y={1700} s={1.9} quy e="neutral" mieng="neutral" mat="xuong" cui={24} dau={18} nhin={-4} t={[520, 1540]} p={[700, 1540]} /><g transform="translate(560 1560)"><path d="M-110 0 Q-116 -60 -70 -66 H70 Q116 -60 110 0Z" fill="#B88A48" stroke={L} strokeWidth={4} />{vach(9).map((_, i) => <ellipse key={i} cx={-70 + i * 18} cy={-78 - (i % 2) * 16} rx={26} ry={14} fill="#4E9A48" stroke={L} strokeWidth={2} />)}</g><Roi who="ba" x={640} y={1700} s={1.9} quy chiTay t={[520, 1540]} p={[700, 1540]} />
        <Oi k={0.35} /></g>}
      {/* 10 · bếp: chị Liên áp điện thoại gọi, gắt, tay kia chống hông */}
      {has("bep") && !has("bepGan") && <g><Bep />
        <Roi who="lien" x={560} y={1640} s={1.6} e="angry" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={-4} dau={-4} t={[440, 1380]} p={[650, 1170]} gp={1} /><DienThoai x={672} y={1128} s={0.38} r={-16} man="goi" />
        <Oi k={0.4} /></g>}
      {/* 10b · cận chị Liên: "Bà càng không nói mẹ càng sợ", mặt lo hơn giận */}
      {has("bepGan") && <g><g transform="translate(-200 -800) scale(1.8)"><Bep /></g>
        <Roi who="lien" x={560} y={2400} s={3.3} e="sad" mieng="sad" mat="mo" o={has("noi") ? noi : 0} nhin={-5} dau={-5} t={[360, 2000]} p={[785, 1420]} gp={1} /><DienThoai x={822} y={1350} s={0.8} r={-14} man="goi" />
        <Oi k={0.5} /></g>}
      {/* 10d · cuối tuần: Nhi xách túi về đến cổng, chị Liên đứng khoanh tay ở cổng */}
      {has("cong") && <g><Cong />
        <Roi who="lien" x={700} y={1180} s={1.1} e="angry" mieng="neutral" mat="mo" nhin={-6} t={[660, 1000]} p={[740, 1000]} gt={-1} gp={1} />
        <Roi who="nhi" x={300} y={1720} s={1.8} lung flip={false} t={[220, 1560]} p={[400, 1620]} /><g transform="translate(400 1700)"><path d="M-40 -90 Q0 -110 40 -90 L50 10 H-50Z" fill="#3A4A6A" stroke={L} strokeWidth={4} /><path d="M-30 -90 Q0 -130 30 -90" stroke={L} strokeWidth={6} fill="none" /></g>
        <Oi k={0.35} /></g>}
      {/* 18b · chiều tháng Chạp lạnh: bà phơi khăn áo hầu trên dây ngoài sân, lưng còng, tay vuốt khăn đỏ */}
      {has("phoi") && <g><San g="lanh" />
        <path d="M-100 1100 Q540 1140 1180 1100" stroke="#2A2A2E" strokeWidth={5} fill="none" />
        {[[160, "#B8241E", "#E8C85A"], [420, "#C8A030", "#B8241E"], [880, "#F4F0E6", "#E8D8A0"]].map(([x, c, v], i) => <g key={i} transform={`translate(${x} ${1120 + (i % 2) * 8})`}><path d="M-16 0 V-26 H16 V0" stroke="#3A3A3E" strokeWidth={5} fill="none" /><path d={`M-110 0 L-130 ${360 + Math.sin(f / 20 + i) * 6} H130 L110 0 L60 14 H-60Z`} fill={c as string} stroke={L} strokeWidth={4} /><path d="M-90 60 H90 M-100 140 H100" stroke={v as string} strokeWidth={5} /><path d="M-60 14 Q0 40 60 14" stroke={L} strokeWidth={3} fill="none" /></g>)}
        <g transform="translate(660 1120)"><path d="M-16 0 V-26 H16 V0" stroke="#3A3A3E" strokeWidth={5} fill="none" /><path d={`M-120 0 Q0 10 120 0 L${126 + Math.sin(f / 16) * 6} 260 Q0 280 ${-126 - Math.sin(f / 16) * 6} 260Z`} fill={DO_KHAN} stroke={L} strokeWidth={4} /><path d="M-100 80 Q0 96 100 80" stroke="#8A1612" strokeWidth={3} fill="none" /><path d="M-120 250 Q0 268 120 250" stroke="#E8C24A" strokeWidth={4} fill="none" /></g>
        <Roi who="ba" x={700} y={1760} s={1.6} e="neutral" mieng="neutral" mat="xuong" nhin={-4} cui={6} dau={8} flip t={[630, 1492]} p={[740, 1480]} />
        <Oi k={0.45} /></g>}
      {/* 21 · hiên nhà sau tang: bà Mến ngồi ghế gỗ bên phải, Nhi khăn tang ngồi bậc thềm ôm khăn gấp tư, hỏi "con có căn không ạ?" */}
      {(has("hien") && !has("hienMen") && !has("hienNhi") && !has("hienXa")) && <g><Hien />
        <Roi who="men" x={820} y={1500} s={1.35} ngoi e="neutral" mieng="neutral" mat="mo" nhin={-8} dau={-2} flip t={[760, 1330]} p={[860, 1330]} gt={1} gp={-1} />
        <Roi who="nhiTang" x={420} y={1710} s={1.45} ngoi e="sad" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={8} dau={4} t={[380, 1520]} p={[470, 1520]} gt={-1} gp={1} /><KhanGap x={430} y={1540} s={0.6} /><Roi who="nhiTang" x={420} y={1710} s={1.45} ngoi chiTay t={[380, 1520]} p={[470, 1520]} gt={-1} gp={1} />
        <Oi k={0.4} /></g>}
      {/* 21b, 21d · cận bà Mến trên ghế hiên, nói ("Bà không xem căn. Con muốn gì?" / "Thế thì chưa chắc là căn.") */}
      {(has("hienMen") || has("hienMen2")) && <g><g transform={has("hienMen2") ? "translate(-600 -900) scale(1.9)" : "translate(-700 -700) scale(1.7)"}><Hien /></g>
        <Roi who="men" x={has("hienMen2") ? 480 : 560} y={2420} s={3.1} e="neutral" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={has("hienMen2") ? -4 : -6} dau={has("hienMen2") ? 2 : -2} flip t={[has("hienMen2") ? 300 : 380, 2060]} p={[has("hienMen2") ? 660 : 740, 2080]} gt={1} gp={-1} />
        <Oi k={0.5} /></g>}
      {/* 21c · cận Nhi khăn tang ôm khăn gấp tư, nói "Con muốn đội khăn của bà con một lần." */}
      {has("hienNhi") && <g><g transform="translate(-200 -900) scale(1.9)"><Hien /></g>
        <Roi who="nhiTang" x={560} y={2450} s={3.2} e="sad" mieng="neutral" mat="mo" o={has("noi") ? noi : 0} nhin={6} dau={4} t={[380, 2100]} p={[760, 2090]} gt={-1} gp={1} /><KhanGap x={570} y={2130} s={1.3} /><Roi who="nhiTang" x={560} y={2450} s={3.2} chiTay t={[380, 2100]} p={[760, 2090]} gt={-1} gp={1} />
        <Oi k={0.5} /></g>}
      {/* 21e · hiên nhìn xa: hai bà cháu ngồi, bà Mến nói, sân lạnh */}
      {has("hienXa") && <g><g transform="translate(140 260) scale(0.75)"><Hien />
        <Roi who="men" x={820} y={1500} s={1.35} ngoi e="neutral" mieng="neutral" mat="mo" nhin={-8} dau={-2} flip t={[760, 1330]} p={[860, 1330]} gt={1} gp={-1} />
        <Roi who="nhiTang" x={420} y={1710} s={1.45} ngoi e="neutral" mieng="neutral" mat="xuong" nhin={8} dau={6} t={[380, 1520]} p={[470, 1520]} gt={-1} gp={1} /><KhanGap x={430} y={1540} s={0.6} /><Roi who="nhiTang" x={420} y={1710} s={1.45} ngoi chiTay t={[380, 1520]} p={[470, 1520]} gt={-1} gp={1} /></g>
        <rect x={-300} y={-300} width={1680} height={560} fill="#C8B890" /><rect x={-300} y={1700} width={1680} height={700} fill="#A8705A" />{vach(5).map((_, i) => <path key={i} d={`M-300 ${1740 + i * i * 16} H1380`} stroke="#000" strokeOpacity={0.12} strokeWidth={4} />)}
        <rect x={-300} y={-300} width={1680} height={2600} fill="#E8F0F4" opacity={0.08} /><Oi k={0.45} /></g>}
      {/* lời mời · sân nhà hàng xóm chiều, chõng trống, không người */}
      {has("vang") && <g><San /><ChongTre x={540} y={1560} s={1.1} /><Oi k={0.4} /></g>}
    </g>
  );
};

export const NHA_BG: Record<string, BgTap> = {
  khanPhuNha: {
    label: "Nhà quê (dựng): sân hàng xóm chõng tre dàn mướp (người ngồi chõng y≈1356), bếp nhà Nhi (người đứng y≈1640), cổng nhà, sân nhà bà phơi khăn áo",
    outdoor: true,
    variants: { san: "hai bà cụ chõng tre, bà Hợi giơ điện thoại", sanGan: "cận bà Tịnh nhìn màn hình", sanBa: "bà nhặt rau ngoài sân, Nhi lén lấy khăn sau cửa", bep: "chị Liên gọi điện trong bếp", bepGan: "cận chị Liên", cong: "Nhi về đến cổng, mẹ khoanh tay", phoi: "bà phơi khăn áo tháng Chạp", hien: "hiên nhà sau tang: bà Mến ghế, Nhi bậc thềm ôm khăn", hienMen: "cận bà Mến nói", hienNhi: "cận Nhi nói", hienMen2: "cận bà Mến nói (lần hai)", hienXa: "hiên nhìn xa", vang: "sân chiều vắng (lời mời)", noi: "người chính mở miệng theo giọng" },
    render: (v) => <NhaBg variant={v} />,
  },
};
