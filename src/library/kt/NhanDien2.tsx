import React from "react";
import { FONT } from "../Overlays";

/* Ba phác avatar NGĂN KÉO NHÀ MÌNH, mỗi hướng một tính cách riêng, không dựa vào Canh Ba. */
const N = "#2B2430";
const Chu: React.FC<{ x: number; y: number; s: number; c: string; gian?: number; children: string }> = ({ x, y, s, c, gian = 2, children }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} letterSpacing={gian} fill={c}>{children}</text>
);
const V = { stroke: N, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* đồ vật nhỏ, tâm (0,0), khoảng 150 đơn vị */
const ChiaKhoa = () => <g {...V} fill="#F2B632"><path d="M-8 -6 H72 V26 H54 V8 H38 V20 H22 V8 H-8Z" /><circle cx={-38} cy={0} r={34} /><circle cx={-38} cy={0} r={13} fill="#FFF6E3" /></g>;
const CuonChi = () => <g {...V}><rect x={-30} y={-38} width={60} height={76} fill="#E4572E" /><path d="M-30 -18 L30 -26 M-30 2 L30 -6 M-30 22 L30 14" stroke="#B53A1A" strokeWidth={6} /><rect x={-44} y={-56} width={88} height={20} rx={8} fill="#E9C08A" /><rect x={-44} y={36} width={88} height={20} rx={8} fill="#E9C08A" /><path d="M30 26 q34 6 26 36" fill="none" stroke="#E4572E" strokeWidth={6} /></g>;
const Thu = () => <g {...V} transform="rotate(-6)"><rect x={-68} y={-44} width={136} height={90} rx={6} fill="#FFF6E3" /><path d="M-68 -40 L0 14 L68 -40" fill="none" /><circle cx={0} cy={14} r={14} fill="#E4572E" /></g>;
const BongDen = () => <g {...V}><path d="M-22 34 Q-22 16 -38 0 A46 46 0 1 1 38 0 Q22 16 22 34Z" fill="#FFD94F" /><rect x={-22} y={34} width={44} height={28} rx={6} fill="#9AA7B0" /><path d="M-12 32 V4 L0 -10 L12 4 V32" fill="none" strokeWidth={5} /></g>;
const Voi = () => <g {...V} fill="#C9D6DE"><path d="M-66 -10 H20 Q58 -10 58 30 V44 H26 V32 Q26 22 14 22 H-66Z" /><path d="M-26 -10 V-34 H-6 V-10" /><rect x={-52} y={-56} width={72} height={22} rx={11} fill="#E4572E" /><path d="M42 58 q-12 18 0 24 q12 -6 0 -24Z" fill="#4FB3D9" strokeWidth={5} /></g>;
const Cuc = () => <g {...V}><circle r={50} fill="#2A9D8F" /><circle r={33} fill="none" strokeWidth={4} opacity={0.5} />{[[-11, -11], [11, -11], [-11, 11], [11, 11]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5.5} fill={N} stroke="none" />)}</g>;

/** 1 · Tủ chữ: bốn ngăn kéo là bốn chữ, ngăn trên cùng mở, đồ thò ra. */
export const NkTuChu: React.FC = () => {
  const hang: [string, string, string][] = [["NGĂN", "#F2B632", "#C98A12"], ["KÉO", "#E4572E", "#B53A1A"], ["NHÀ", "#2A9D8F", "#1C7268"], ["MÌNH", "#F7E3BE", "#D9B983"]];
  return (
    <svg viewBox="0 0 1000 1000" width="100%" height="100%"><rect width={1000} height={1000} fill="#FBD9CF" />
      <ellipse cx={500} cy={918} rx={330} ry={22} fill={N} opacity={0.16} />
      <g {...V} strokeWidth={11}><path d="M270 880 V918 M730 880 V918" strokeWidth={26} /><rect x={222} y={296} width={556} height={596} rx={26} fill="#8A4B2A" /></g>
      <rect x={244} y={304} width={512} height={44} fill="#3B1D14" />
      <g transform="translate(330 246) rotate(-14) scale(1.05)"><Thu /></g><g transform="translate(646 232) rotate(12) scale(1.1)"><Voi /></g><g transform="translate(488 206) scale(1.25)"><BongDen /></g>
      {hang.map(([t, c, d], i) => { const mo = i === 0, y = 322 + i * 141, x = mo ? 200 : 244, w = mo ? 600 : 512, h = mo ? 148 : 126, yy = mo ? 306 : y + 6; return (
        <g key={t}>{mo && <rect x={236} y={yy + 40} width={528} height={h - 10} rx={14} fill={N} opacity={0.4} />}<rect x={x} y={yy} width={w} height={h} rx={16} fill={c} {...V} strokeWidth={10} /><path d={`M${x + 18} ${yy + h - 14} H${x + w - 18}`} stroke={d} strokeWidth={10} strokeLinecap="round" />
          {[x + 42, x + w - 42].map((k) => <circle key={k} cx={k} cy={yy + h / 2} r={15} fill="#FFF6E3" {...V} strokeWidth={7} />)}<Chu x={501} y={yy + h / 2 + (mo ? 48 : 40)} s={mo ? 104 : 88} c={i === 3 ? N : "#FFFDF5"}>{t}</Chu></g>); })}
    </svg>);
};

/** 2 · Nhìn từ trên xuống: ngăn kéo chia ô, đồ vật xếp ngay ngắn, tên là tấm nhãn ở giữa. */
export const NkNhinXuong: React.FC = () => {
  const o: [number, number, string, React.ReactNode][] = [[290, 266, "#FFE3B0", <ChiaKhoa key="a" />], [500, 266, "#CDE8E1", <CuonChi key="b" />], [710, 266, "#FBD0C2", <Cuc key="c" />], [290, 734, "#CFE3F2", <BongDen key="d" />], [500, 734, "#FBD0C2", <Thu key="e" />], [710, 734, "#FFE3B0", <Voi key="f" />]];
  return (
    <svg viewBox="0 0 1000 1000" width="100%" height="100%"><rect width={1000} height={1000} fill="#1F6F78" />
      <rect x={160} y={176} width={690} height={690} rx={40} fill="#0E3D43" opacity={0.6} />
      <rect x={155} y={155} width={690} height={690} rx={40} fill="#C98548" {...V} strokeWidth={12} /><rect x={181} y={181} width={638} height={638} rx={22} fill="#8B5229" />
      {o.map(([x, y, c, d], i) => <g key={i}><rect x={x - 97} y={y - 76} width={194} height={166} rx={14} fill={c} /><rect x={x - 97} y={y - 76} width={194} height={18} rx={9} fill="#000" opacity={0.12} /><g transform={`translate(${x} ${y + 10}) scale(1.02)`}>{d}</g></g>)}
      <rect x={193} y={370} width={614} height={274} rx={14} fill="#FFF8E7" /><rect x={193} y={370} width={614} height={18} rx={9} fill="#000" opacity={0.1} />
      <Chu x={501} y={496} s={96} c="#D9432A">NGĂN KÉO</Chu><Chu x={501} y={608} s={96} c="#1F4E57">NHÀ MÌNH</Chu></svg>);
};

/** 3 · Nhãn hộp diêm xưa: hộp diêm là ngăn kéo tí hon. In ba màu, tia nắng, nhà mái ngói. */
export const NkNhanDiem: React.FC = () => {
  const D = "#C8321F", K = "#FBEBC8", X = "#17474A", G = "#F0A92B";
  return (
    <svg viewBox="0 0 1000 1000" width="100%" height="100%"><defs><clipPath id="ndTron"><circle cx={500} cy={500} r={432} /></clipPath><clipPath id="ndGiua"><rect x={0} y={352} width={1000} height={300} /></clipPath></defs>
      <rect width={1000} height={1000} fill={D} /><circle cx={500} cy={500} r={462} fill={K} /><circle cx={500} cy={500} r={444} fill={D} /><circle cx={500} cy={500} r={432} fill={K} />
      <g clipPath="url(#ndTron)">
        <g clipPath="url(#ndGiua)"><rect y={352} width={1000} height={300} fill={G} /><g fill={K}>{[...Array(18)].map((_, i) => { const a = (Math.PI * (i + 0.25)) / 18, b = (Math.PI * (i + 0.75)) / 18; return <path key={i} d={`M500 640 L${500 - Math.cos(a) * 700} ${640 - Math.sin(a) * 700} L${500 - Math.cos(b) * 700} ${640 - Math.sin(b) * 700}Z`} />; })}</g><circle cx={500} cy={600} r={172} fill={D} />
          <g fill={X}><path d="M0 652 V612 Q120 570 250 606 Q380 640 500 606 Q640 572 760 606 Q880 636 1000 596 V652Z" /><path d="M368 632 V520 H632 V632Z" /><path d="M326 530 Q362 520 392 440 H608 Q638 520 674 530Z" /><path d="M226 628 Q232 540 220 470" fill="none" stroke={X} strokeWidth={13} />{[-165, -130, -95, -60, -25, 10].map((a) => <path key={a} d={`M220 470 q${Math.cos((a * Math.PI) / 180) * 34} ${Math.sin((a * Math.PI) / 180) * 34 - 12} ${Math.cos((a * Math.PI) / 180) * 66} ${Math.sin((a * Math.PI) / 180) * 46 + 10}`} fill="none" stroke={X} strokeWidth={12} strokeLinecap="round" />)}</g>
          <g fill={K}><rect x={396} y={546} width={48} height={44} /><rect x={556} y={546} width={48} height={44} /><path d="M396 466 H604 M384 490 H616 M370 512 H630" stroke={G} strokeWidth={5} /></g>
          <rect x={466} y={542} width={68} height={92} fill={G} />
          <g fill="none" stroke={X} strokeWidth={8} strokeLinecap="round"><path d="M716 440 q18 -18 34 0 q16 -18 34 0 M786 398 q13 -13 25 0 q12 -13 25 0" /></g></g>
        <rect y={346} width={1000} height={10} fill={D} /><rect y={648} width={1000} height={10} fill={D} />
        <Chu x={502} y={316} s={108} c={D} gian={3}>NGĂN KÉO</Chu><Chu x={502} y={776} s={108} c={X} gian={3}>NHÀ MÌNH</Chu>
        <g fill={G}>{[[500, 140], [440, 158], [560, 158], [500, 868], [440, 850], [560, 850]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${i % 3 ? 0.65 : 1})`} d="M0 -26 L7 -8 L26 -8 L11 4 L16 22 L0 11 L-16 22 L-11 4 L-26 -8 L-7 -8Z" />)}</g>
      </g></svg>);
};

const DenNgu = () => <g {...V}><path d="M-46 0 L-26 -56 H26 L46 0Z" fill="#F2B632" /><path d="M0 0 V46" strokeWidth={12} /><rect x={-34} y={42} width={68} height={16} rx={8} fill="#2A9D8F" /></g>;
/** Bìa Facebook 1640×624 cùng bộ với Tủ chữ. Mọi thứ quan trọng nằm trong x 270–1370 (điện thoại cắt hai bên). */
export const NkBiaTuChu: React.FC = () => {
  const o: [string, string, string, number, number][] = [["NGĂN", "#F2B632", "#C98A12", 0, 0], ["KÉO", "#E4572E", "#B53A1A", 1, 0], ["NHÀ", "#2A9D8F", "#1C7268", 0, 1], ["MÌNH", "#F7E3BE", "#D9B983", 1, 1]];
  const do_: [number, number, number, number, React.ReactNode][] = [[372, 158, -10, 0.95, <Thu key="a" />], [510, 134, 6, 1.05, <BongDen key="b" />], [640, 152, -6, 0.95, <CuonChi key="c" />], [770, 146, 10, 0.95, <Voi key="d" />], [905, 150, -12, 0.9, <Cuc key="e" />], [1050, 150, 24, 0.95, <ChiaKhoa key="f" />], [1210, 146, 4, 1.05, <DenNgu key="g" />]];
  return (
    <svg viewBox="0 0 1640 624" width="100%" height="100%"><rect width={1640} height={624} fill="#FBD9CF" />
      <g fill="#F6C6B8">{[...Array(14)].map((_, i) => <rect key={i} x={i * 120 + 20} width={56} height={520} />)}</g>
      <rect y={520} width={1640} height={104} fill="#E9A98F" /><rect y={520} width={1640} height={8} fill={N} />
      <ellipse cx={820} cy={562} rx={560} ry={16} fill={N} opacity={0.18} />
      <g {...V} strokeWidth={11}><path d="M330 500 V554 M1310 500 V554" strokeWidth={26} /><rect x={290} y={196} width={1060} height={318} rx={26} fill="#8A4B2A" /></g>
      <rect x={312} y={204} width={1016} height={40} fill="#3B1D14" />
      {do_.map(([x, y, g, k, d], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${g}) scale(${k})`}>{d}</g>)}
      {o.map(([t, c, d, i, j]) => { const mo = j === 0, w = mo ? 532 : 496, h = mo ? 146 : 130, x = mo ? (i ? 826 : 282) : (i ? 832 : 312), y = mo ? 208 : 368; return (
        <g key={t}>{mo && <rect x={x + 14} y={y + 30} width={w - 28} height={h - 8} rx={14} fill={N} opacity={0.4} />}<rect x={x} y={y} width={w} height={h} rx={16} fill={c} {...V} strokeWidth={10} /><path d={`M${x + 18} ${y + h - 14} H${x + w - 18}`} stroke={d} strokeWidth={10} strokeLinecap="round" />
          {[x + 44, x + w - 44].map((k) => <circle key={k} cx={k} cy={y + h / 2} r={15} fill="#FFF6E3" {...V} strokeWidth={7} />)}<Chu x={x + w / 2} y={y + h / 2 + (mo ? 45 : 40)} s={mo ? 100 : 88} c={t === "MÌNH" ? N : "#FFFDF5"} gian={4}>{t}</Chu></g>); })}
      <text x={820} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={N}>Mỗi tập, mở một ngăn</text></svg>);
};
