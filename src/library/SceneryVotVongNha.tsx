import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { BienGo, clamp, DayTrang, Dan, Duoc, FONT, gioOf, MuaRoi, Nguoi, Quang, r01, SongCanh, useHas, useUid, VV_SONG } from "./SceneryVotVong";

/* "Vớt vong con tôi…" phần hai: nhà bà Dịu (ngõ, cổng, gian nhà, mảnh vườn), quán nước, nhà chú Hòa, ao tập bơi, bà Dịu ngồi bến bốn mùa, ảnh cận. */

const CayChuoi: React.FC<{ x: number; y: number; h: number; i?: number; lat?: boolean }> = ({ x, y, h, i = 0, lat }) => {
  const f = useCurrentFrame();
  const g = Math.sin(f / 24 + i) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${lat ? -1 : 1} 1)`}>
      <path d={`M-${h * 0.05} 0 Q-${h * 0.06} -${h * 0.4} -${h * 0.025} -${h * 0.6} H${h * 0.03} Q${h * 0.06} -${h * 0.4} ${h * 0.055} 0Z`} fill="#A8B868" stroke={LINE} strokeWidth={5} />
      {[-70, -38, -8, 24, 58, 96].map((a, k) => <g key={k} transform={`translate(0 ${-h * 0.58}) rotate(${a + g})`}><path d={`M0 0 Q${h * 0.11} -${h * 0.24} 0 -${h * 0.5} Q-${h * 0.11} -${h * 0.24} 0 0Z`} fill={k % 2 ? "#5E9E48" : "#7CBC56"} stroke={LINE} strokeWidth={4} /><path d={`M0 0 V-${h * 0.46}`} stroke="#3E7A34" strokeWidth={4} />{[0.14, 0.24, 0.34].map((t) => <path key={t} d={`M0 -${h * t} l${h * 0.06} -${h * 0.03} M0 -${h * t} l-${h * 0.06} -${h * 0.03}`} stroke="#3E7A34" strokeWidth={2.5} />)}</g>)}
    </g>
  );
};
const HoaGiay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: 46 }).map((_, i) => { const a = r01(i, 3) * 6.28, r = Math.sqrt(r01(i, 4)), px = Math.cos(a) * r * 190, py = Math.sin(a) * r * 86 + Math.sin(f / 18 + i) * 3; return i % 3 === 0 ? <ellipse key={i} cx={px} cy={py} rx={26} ry={15} fill={i % 2 ? "#4E8A3E" : "#6AA850"} stroke={LINE} strokeWidth={2.5} transform={`rotate(${i * 40} ${px} ${py})`} /> : <g key={i} transform={`translate(${px} ${py}) rotate(${i * 50})`}>{[0, 120, 240].map((t) => <ellipse key={t} cx={0} cy={-9} rx={9} ry={12} fill={i % 2 ? "#E0468A" : "#F07AAC"} stroke={LINE} strokeWidth={1.8} transform={`rotate(${t})`} />)}</g>; })}</g>;
};

/** SÂN nhìn ra CỔNG, ngoài cổng là đê và sông */
const Ngo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const gio = gioOf(has), dong = has("dong"), chieu = gio === "chieu";
  const id = useUid();
  const tuong = chieu ? "#D89A78" : "#F0DDA8", gach = chieu ? ["#B0705A", "#8A5048"] : ["#D8966E", "#B8744E"];
  const canh = (k: number) => { // cánh cổng song sắt; đóng thì kín, mở thì ép sát trụ
    const w = dong ? 168 : 46, x0 = k < 0 ? 372 : 708, d = k < 0 ? 1 : -1;
    return <g key={k}>{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${x0 + d * (i / 5) * w} 800 V1392`} stroke={LINE} strokeWidth={15} />)}{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${x0 + d * (i / 5) * w} 800 V1392`} stroke="#3E7A8A" strokeWidth={8} />)}{[830, 1100, 1360].map((y) => <g key={y}><path d={`M${x0} ${y} H${x0 + d * w}`} stroke={LINE} strokeWidth={19} /><path d={`M${x0} ${y} H${x0 + d * w}`} stroke="#4E92A4" strokeWidth={11} /></g>)}</g>;
  };
  return (
    <g>
      <SongCanh gio={gio} yH={620} yD={860} />
      {/* đê cỏ, đường đất ngoài cổng */}
      <path d="M-20 900 Q300 800 620 810 T1100 830 V1420 H-20Z" fill={chieu ? "#6E6A48" : "#8CC05A"} stroke={LINE} strokeWidth={5} /><path d="M420 1400 Q470 1060 560 900 Q600 850 640 820 L700 824 Q640 900 640 1060 L690 1400Z" fill={chieu ? "#C89A70" : "#EAD4A4"} stroke={LINE} strokeWidth={4} />
      {has("ngoai") && <Nguoi who={has("nguoiVe") ? "baoLon" : "baoLon"} x={540} y={1396} size={560} e="sad" p="hold" seed={3} />}
      {/* tường rào, trụ cổng, giàn hoa giấy */}
      {[[-20, 330], [750, 1100]].map(([a, b]) => <g key={a}><rect x={a} y={1010} width={b - a} height={390} fill={tuong} stroke={LINE} strokeWidth={6} /><rect x={a - 4} y={986} width={b - a + 8} height={32} fill={gach[0]} stroke={LINE} strokeWidth={5} />{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${a + 24 + i * 66} 1060 h36 v60 h-36Z`} fill={chieu ? "#8A5A5A" : "#C8A870"} stroke={LINE} strokeWidth={4} />)}<path d={`M${a} 1330 H${b} V1400 H${a}Z`} fill="#5E8A4A" opacity={0.28} /></g>)}
      {[330, 708].map((x) => <g key={x}><rect x={x} y={740} width={44} height={660} fill={gach[0]} stroke={LINE} strokeWidth={6} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${x} ${806 + i * 66} h44`} stroke={gach[1]} strokeWidth={4} />)}<path d={`M${x - 14} 742 L${x + 22} 694 L${x + 58} 742Z`} fill={gach[1]} stroke={LINE} strokeWidth={5} /></g>)}
      <path d="M330 742 Q540 620 752 742" stroke={LINE} strokeWidth={22} fill="none" /><path d="M330 742 Q540 620 752 742" stroke="#4E92A4" strokeWidth={13} fill="none" />
      {canh(-1)}{canh(1)}
      <HoaGiay x={330} y={716} s={1.05} /><HoaGiay x={590} y={668} s={0.8} /><HoaGiay x={800} y={760} s={0.9} />
      {/* sân gạch */}
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={gach[0]} /><stop offset="100%" stopColor={gach[1]} /></linearGradient></defs>
      <rect y={1396} width={W} height={H - 1396} fill={`url(#${id})`} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((r) => { const y = 1396 + 524 * Math.pow(r / 5, 1.5); return <g key={r}><path d={`M0 ${y} H${W}`} stroke={gach[1]} strokeWidth={4 + r} /></g>; })}
      {Array.from({ length: 11 }).map((_, k) => <path key={k} d={`M${540 + (k - 5) * 120} 1396 L${540 + (k - 5) * 230} ${H}`} stroke={gach[1]} strokeWidth={4} />)}
      {!chieu && <path d="M-20 1396 H500 L300 1920 H-20Z" fill="#5A2A3A" opacity={0.17} />}
      {/* bên trái: hiên nhà, chum nước; phải: giếng khoan, chậu rau, dây phơi */}
      <g><path d="M-20 560 L250 640 V690 L-20 640Z" fill="#B8503A" stroke={LINE} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${20 + i * 48} ${574 + i * 14} v54`} stroke="#8A3626" strokeWidth={5} />)}<rect x={-20} y={664} width={120} height={800} fill={chieu ? "#C88A70" : "#F8EAC0"} stroke={LINE} strokeWidth={6} /><rect x={186} y={668} width={34} height={790} fill="#8A623A" stroke={LINE} strokeWidth={5} /><rect x={-20} y={860} width={84} height={420} fill="#5E8AA0" stroke={LINE} strokeWidth={5} />{has("den") && <Quang x={60} y={1080} r={420} k={0.9} />}</g>
      <g transform="translate(140 1500)"><path d="M-70 -120 Q-96 -40 -52 20 H52 Q96 -40 70 -120Z" fill="#8A5238" stroke={LINE} strokeWidth={6} /><ellipse cy={-120} rx={74} ry={18} fill="#3E6A78" stroke={LINE} strokeWidth={6} /><path d="M-60 -70 Q0 -50 60 -70" stroke="#5E3424" strokeWidth={5} fill="none" /><path d="M20 -130 L80 -190" stroke={LINE} strokeWidth={14} /><path d="M20 -130 L80 -190" stroke="#C8A060" strokeWidth={8} /></g>
      <g transform="translate(960 1500)"><path d="M-12 0 V-210 H12 V0Z" fill="#4E7A8A" stroke={LINE} strokeWidth={5} /><path d={`M0 -200 Q60 -240 96 -180`} stroke={LINE} strokeWidth={18} fill="none" /><path d={`M0 -200 Q60 -240 96 -180`} stroke="#6AA0B0" strokeWidth={10} fill="none" /><path d="M-12 -150 H-50 V-120" stroke={LINE} strokeWidth={18} fill="none" /><path d="M-12 -150 H-50 V-120" stroke="#6AA0B0" strokeWidth={10} fill="none" /><path d="M-112 -44 H12 L-4 14 H-96Z" fill="#E86A4A" stroke={LINE} strokeWidth={5} /></g>
      {has("rau") && <g transform="translate(690 1740)"><ellipse rx={150} ry={44} fill="#B88A4E" stroke={LINE} strokeWidth={6} /><ellipse cy={-12} rx={132} ry={34} fill="#8A6434" />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-100 + i * 13} -14 q${-10 + (i % 5) * 5} -34 ${-20 + (i % 4) * 12} -56 q16 8 12 30`} stroke={i % 2 ? "#4E9A3E" : "#78BE50"} strokeWidth={9} fill="#5EAA46" strokeLinecap="round" />)}</g>}
      {gio === "trua" && Array.from({ length: 10 }).map((_, i) => { const u = ((f + i * 37) % 260) / 260; return <circle key={i} cx={300 + r01(i, 6) * 600 + Math.sin(u * 8 + i) * 20} cy={1500 - u * 700} r={3.5} fill="#FFFFFF" opacity={Math.sin(u * 3.14) * 0.6} />; })}
      {chieu && <rect width={W} height={H} fill="#FF9A50" opacity={0.08} />}
    </g>
  );
};

/** ảnh Tú: cậu con trai cười, áo đồng phục */
const AnhTu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-92} y={-120} width={184} height={236} rx={6} fill="#5A3418" stroke={LINE} strokeWidth={6} /><rect x={-74} y={-102} width={148} height={200} fill="#DCE8EA" stroke="#C8A050" strokeWidth={5} />
    <path d="M-62 98 Q-58 36 -20 30 H20 Q58 36 62 98Z" fill="#2F66B0" stroke={LINE} strokeWidth={4} /><path d="M-18 30 L0 56 L18 30 L28 40 L2 78 L-28 40Z" fill="#F4F4F0" stroke={LINE} strokeWidth={3} />
    <rect x={-10} y={14} width={20} height={22} fill="#D6A47C" /><circle cy={-22} r={46} fill="#D6A47C" stroke={LINE} strokeWidth={4} /><path d="M-46 -22 Q-50 -74 0 -74 Q50 -74 46 -22 Q40 -46 24 -50 Q4 -40 -16 -50 Q-38 -46 -46 -22Z" fill="#17131A" stroke={LINE} strokeWidth={3} />
    <path d="M-24 -18 q8 -8 15 0 M9 -18 q8 -8 15 0" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M-15 2 Q0 18 15 2" stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-70 -98 L-20 -98 L-70 -10Z" fill="#FFFFFF" opacity={0.28} />
  </g>
);
const QuatNho: React.FC<{ x: number; y: number; s?: number; quay?: boolean }> = ({ x, y, s = 1, quay = true }) => {
  const f = useCurrentFrame();
  const lia = quay ? Math.sin(f / 42) * 0.16 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={6} rx={84} ry={16} fill="#000" opacity={0.2} /><path d="M-70 0 Q-66 -28 0 -30 Q66 -28 70 0Z" fill="#2F86B8" stroke={LINE} strokeWidth={5} />{[-28, 0, 28].map((b) => <rect key={b} x={b - 9} y={-20} width={18} height={10} rx={3} fill="#F4F4F0" stroke={LINE} strokeWidth={2.5} />)}
      <rect x={-9} y={-90} width={18} height={66} fill="#F4F4F0" stroke={LINE} strokeWidth={4} />
      <g transform={`translate(0 -166) skewY(${lia * 20}) scale(${1 - Math.abs(lia)} 1)`}>
        <circle r={88} fill="#DDF2FA" opacity={0.75} stroke={LINE} strokeWidth={6} />
        <g transform={`rotate(${quay ? f * 47 : 20})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0 Q-40 -20 -30 -66 Q10 -84 28 -44 Q24 -14 0 0Z" fill="#4AA8D8" opacity={quay ? 0.62 : 1} stroke={LINE} strokeWidth={quay ? 1.5 : 4} transform={`rotate(${a})`} />)}</g>
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 0 L${Math.cos(i * 0.5236) * 86} ${Math.sin(i * 0.5236) * 86}`} stroke="#6A8A98" strokeWidth={2.6} />)}<circle r={58} fill="none" stroke="#6A8A98" strokeWidth={2.6} /><circle r={18} fill="#F4F4F0" stroke={LINE} strokeWidth={4} />
      </g>
      {quay && [0, 1, 2].map((i) => { const u = ((f * 1.4 + i * 22) % 66) / 66; return <path key={i} d={`M${-100 - u * 160} ${-210 + i * 42} q-30 ${-12} -60 0 t-56 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={(1 - u) * 0.6} />; })}
    </g>
  );
};
const BatCom: React.FC<{ x: number; y: number; s?: number; khoi?: boolean }> = ({ x, y, s = 1, khoi }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-46 -30 Q-40 18 -16 22 H16 Q40 18 46 -30Z" fill="#FBFBF6" stroke={LINE} strokeWidth={4.5} /><path d="M-40 -4 Q0 12 40 -4" stroke="#3A6AB0" strokeWidth={5} fill="none" /><path d="M-46 -30 Q-30 -66 0 -66 Q30 -66 46 -30Z" fill="#FFFFFF" stroke={LINE} strokeWidth={4} />{[-24, -8, 10, 24].map((a, i) => <ellipse key={a} cx={a} cy={-42 - (i % 2) * 10} rx={6} ry={3} fill="#DAD6C8" />)}<ellipse cy={-30} rx={46} ry={8} fill="none" stroke={LINE} strokeWidth={3} />{khoi && [0, 1].map((i) => <path key={i} d={`M${-10 + i * 20} -76 q${Math.sin(f / 9 + i) * 14} -30 ${Math.sin(f / 12 + i) * 8} -62`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.4} strokeLinecap="round" />)}</g>;
};
const MamGio: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={26} rx={330} ry={84} fill="#000" opacity={0.22} /><path d="M-320 0 Q-316 50 0 84 Q316 50 320 0Z" fill="#A8B0B8" stroke={LINE} strokeWidth={6} /><ellipse rx={320} ry={80} fill="#D8DEE2" stroke={LINE} strokeWidth={6} /><ellipse rx={280} ry={64} fill="none" stroke="#A8B0B8" strokeWidth={4} />
    <g transform="translate(-90 -14)"><ellipse rx={78} ry={25} fill="#FBFBF6" stroke={LINE} strokeWidth={4.5} /><path d="M-54 -4 Q-30 -40 10 -32 Q50 -30 54 -4 Q0 12 -54 -4Z" fill="#E0A050" stroke={LINE} strokeWidth={4} /><path d="M-30 -20 q14 -8 26 2 M8 -24 q14 0 24 10" stroke="#A86A28" strokeWidth={4} fill="none" /></g>
    <g transform="translate(90 -18)"><ellipse rx={74} ry={24} fill="#FBFBF6" stroke={LINE} strokeWidth={4.5} /><path d="M-50 -4 Q-20 -22 50 -8 L58 -20 L56 8 L48 0 Q-10 16 -50 -4Z" fill="#8A9AA4" stroke={LINE} strokeWidth={4} /><circle cx={-36} cy={-6} r={3.5} fill={LINE} /><path d="M-10 -14 l8 -8 M10 -14 l8 -8" stroke="#4E9A3E" strokeWidth={6} strokeLinecap="round" /></g>
    <g transform="translate(0 26)"><path d="M-62 -26 Q-54 18 0 20 Q54 18 62 -26Z" fill="#FBFBF6" stroke={LINE} strokeWidth={4.5} /><ellipse cy={-26} rx={62} ry={18} fill="#C8D070" stroke={LINE} strokeWidth={4} />{[-30, -6, 20].map((a) => <ellipse key={a} cx={a} cy={-26} rx={11} ry={5} fill="#4E9A3E" />)}</g>
    <BatCom x={-222} y={-6} s={1.08} khoi /><BatCom x={0} y={-66} s={1} khoi /><BatCom x={222} y={-6} s={1.08} khoi />
    {[-222, 0, 222].map((a, i) => <g key={a} transform={`translate(${a + (i === 1 ? 62 : a < 0 ? 56 : -56)} ${i === 1 ? -58 : 4}) rotate(${i === 1 ? 70 : a < 0 ? 60 : -60})`}>{[0, 10].map((b) => <rect key={b} x={b - 4} y={-52} width={6} height={92} rx={3} fill="#B8743A" stroke={LINE} strokeWidth={1.8} />)}</g>)}
  </g>
);

/** GIAN NHÀ bà Dịu */
const Nha: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  const id = useUid();
  const toi = has("gio");
  const t = toi ? ["#4E7A78", "#35585A"] : ["#A4CCBC", "#84B0A2"];
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={t[1]} /><stop offset="100%" stopColor={t[0]} /></linearGradient></defs>
      <rect width={W} height={1330} fill={`url(#${id})`} /><rect y={1010} width={W} height={320} fill={toi ? "#2E4A50" : "#5E9488"} /><path d={`M0 1010 H${W}`} stroke={LINE} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-10 + i * 340} y={0} width={42} height={160} fill="#6A4426" stroke={LINE} strokeWidth={5} />)}<rect x={-10} y={120} width={W + 20} height={54} fill="#7A5230" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${60 + r01(i, 12) * 900} ${240 + r01(i, 13) * 700} q20 14 12 40 q16 10 8 34`} stroke={t[1]} strokeWidth={5} fill="none" />)}
      {/* ban thờ */}
      <g transform={`translate(${has("tang") ? 540 : 290} ${has("tang") ? 760 : 620}) scale(${has("tang") ? 1.35 : 1})`}>
        {toi && <Quang x={0} y={-90} r={420} k={0.75} />}
        <path d="M-236 0 H236 L222 44 H-222Z" fill="#7A3A1E" stroke={LINE} strokeWidth={6} /><path d="M-190 44 L-160 130 M190 44 L160 130" stroke={LINE} strokeWidth={17} /><path d="M-190 44 L-160 130 M190 44 L160 130" stroke="#7A3A1E" strokeWidth={9} />
        <AnhTu x={0} y={-178} s={1.04} />
        <g transform="translate(0 0)"><path d="M-40 0 Q-46 -40 -32 -44 H32 Q46 -40 40 0Z" fill="#F4F1EA" stroke={LINE} strokeWidth={4.5} /><path d="M-38 -18 Q0 -8 38 -18" stroke="#3A6AB0" strokeWidth={5} fill="none" />{[-12, 0, 12].map((a, i) => <g key={a}><path d={`M${a} -44 L${a * 1.6} -112`} stroke="#A8281E" strokeWidth={4.5} /><circle cx={a * 1.6} cy={-114} r={4.5} fill="#FF9A40" /><path d={`M${a * 1.6} -118 Q${a * 1.6 + Math.sin(f / 13 + i) * 22} -190 ${a * 1.6 + Math.sin(f / 17 + i) * 26} -290`} stroke="#F4F4F0" strokeWidth={5} fill="none" opacity={0.35} /></g>)}</g>
        <g transform="translate(-150 0)"><path d="M-22 0 Q-30 -40 -10 -62 V-78 H10 V-62 Q30 -40 22 0Z" fill="#3A7AB0" stroke={LINE} strokeWidth={4} />{[-26, 0, 26].map((a, i) => <g key={a}><path d={`M0 -76 Q${a * 0.4} -110 ${a} -136`} stroke="#4E8A3E" strokeWidth={5} fill="none" /><circle cx={a} cy={-146} r={19} fill={i === 1 ? "#FFFFFF" : "#F6D84A"} stroke={LINE} strokeWidth={3.5} /><circle cx={a} cy={-146} r={6} fill="#E8A030" /></g>)}</g>
        <g transform="translate(150 0)"><ellipse cy={-6} rx={56} ry={13} fill="#FBFBF6" stroke={LINE} strokeWidth={4} />{[[-24, -26], [22, -26], [0, -32], [0, -58]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={20} fill={["#F0902A", "#F0B030", "#D8482A", "#F0902A"][i]} stroke={LINE} strokeWidth={3.5} />)}</g>
      </g>
      {/* cửa sổ nhìn ra vườn */}
      {!has("tang") && <g>
        <rect x={620} y={330} width={390} height={500} fill={toi ? "#2A3450" : "#BDE4F0"} stroke={LINE} strokeWidth={7} />
        {!toi && <g><rect x={624} y={620} width={382} height={206} fill="#8CC05A" /><svg x={624} y={334} width={382} height={492} viewBox="624 334 382 492"><CayChuoi x={720} y={790} h={440} /><CayChuoi x={920} y={760} h={380} i={3} lat />{[0, 1, 2].map((i) => <path key={i} d={`M624 ${730 + i * 34} H1006`} stroke="#8A6A3E" strokeWidth={9} />)}</svg></g>}
        {toi && <g><circle cx={900} cy={430} r={30} fill="#F0E8C0" opacity={0.9} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={650 + i * 70} cy={380 + r01(i, 5) * 120} r={3} fill="#FFF" opacity={0.6} />)}<path d="M624 826 V700 Q720 640 810 700 T1006 690 V826Z" fill="#141E28" /></g>}
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${676 + i * 56} 334 V826`} stroke={LINE} strokeWidth={9} />)}<path d="M620 580 H1010" stroke={LINE} strokeWidth={11} /><path d="M604 316 H1026 V342 H604Z M596 824 H1034 V852 H596Z" fill="#8A623A" stroke={LINE} strokeWidth={6} />
        {[[-1, 604], [1, 1026]].map(([k, x]) => <path key={k} d={`M${x} 342 L${x + k * 74} 366 V846 L${x} 826Z`} fill="#5E8AA0" stroke={LINE} strokeWidth={6} />)}
      </g>}
      {/* nền, chiếu */}
      <rect y={1330} width={W} height={H - 1330} fill={toi ? "#7A4A38" : "#C88A64"} stroke={LINE} strokeWidth={5} />{[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M0 ${1330 + 590 * Math.pow(r / 5, 1.5)} H${W}`} stroke={LINE} strokeWidth={4} opacity={0.3} />)}{Array.from({ length: 11 }).map((_, k) => <path key={k} d={`M${540 + (k - 5) * 130} 1330 L${540 + (k - 5) * 250} ${H}`} stroke={LINE} strokeWidth={4} opacity={0.3} />)}
      {has("tang") && <g><path d="M60 200 V900 Q110 960 60 1010 M1020 200 V900 Q970 960 1020 1010" stroke="#F4F1EA" strokeWidth={70} opacity={0.9} fill="none" /><path d="M0 174 Q270 280 540 180 Q810 280 1080 174" stroke="#F4F1EA" strokeWidth={54} fill="none" /></g>}
      {toi && <g><path d="M110 1440 H970 L1060 1900 H20Z" fill="#E2C68A" stroke={LINE} strokeWidth={6} />{Array.from({ length: 17 }).map((_, i) => <path key={i} d={`M${140 + i * 50} 1444 L${60 + i * 60} 1896`} stroke="#C0A060" strokeWidth={4} />)}<path d="M130 1462 H950 L1030 1878 H52Z" fill="none" stroke="#B8402E" strokeWidth={9} />
        <path d="M540 0 V230" stroke={LINE} strokeWidth={6} /><path d="M516 226 H564 L572 262 H508Z" fill="#3A3A40" stroke={LINE} strokeWidth={4} /><circle cx={540} cy={290} r={32} fill="#FFF0B8" stroke={LINE} strokeWidth={4} /><Quang x={540} y={300} r={760} k={1.1} c="#FFC870" />
        <QuatNho x={880} y={1480} s={1.35} /><MamGio x={500} y={1700} s={1.02} /></g>}
      {!toi && !has("tang") && <g><g transform="translate(560 1650)"><path d="M-330 -120 H330 L370 -60 H-370Z" fill="#A86A3A" stroke={LINE} strokeWidth={6} /><path d="M-370 -60 H370 V-30 H-370Z" fill="#7A4A26" stroke={LINE} strokeWidth={6} /><path d="M-330 -30 V200 M330 -30 V200" stroke={LINE} strokeWidth={34} /><path d="M-330 -30 V200 M330 -30 V200" stroke="#8A5830" strokeWidth={24} /><g transform="translate(150 -100)"><path d="M-34 0 Q-44 -50 0 -54 Q44 -50 34 0Z" fill="#F4F1EA" stroke={LINE} strokeWidth={4} /><path d="M34 -34 q26 -4 34 -24" stroke={LINE} strokeWidth={9} fill="none" /><circle cy={-58} r={7} fill="#3A6AB0" stroke={LINE} strokeWidth={3} /></g></g><path d="M640 852 L1010 852 L880 1330 H420Z" fill="#FFF8D0" opacity={0.16} /></g>}
      {toi && <rect width={W} height={H} fill="#2A1A10" opacity={0.1} />}
    </g>
  );
};

/** MẢNH VƯỜN sau nhà, đã cắm biển bán */
const Vuon: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <SongCanh gio="may" yH={560} yD={720} />
      <path d="M-20 740 Q400 690 1100 730 V1940 H-20Z" fill="#8AA860" stroke={LINE} strokeWidth={5} />
      <CayChuoi x={110} y={1010} h={640} /><CayChuoi x={300} y={930} h={480} i={2} lat /><CayChuoi x={960} y={1000} h={600} i={4} lat /><CayChuoi x={800} y={910} h={420} i={6} />
      {/* luống rau */}
      {[0, 1, 2, 3].map((r) => { const y = 1010 + r * 150 + r * r * 14, s = 0.7 + r * 0.22; return <g key={r}><path d={`M${-60} ${y + 60 * s} Q540 ${y + 20} ${W + 60} ${y + 60 * s} V${y + 100 * s} Q540 ${y + 60 * s} -60 ${y + 100 * s}Z`} fill="#8A6238" stroke={LINE} strokeWidth={4} />{Array.from({ length: 11 }).map((_, i) => { const x = 10 + i * 106 + (r % 2) * 40, g = Math.sin(f / 19 + i + r) * 4; return <g key={i} transform={`translate(${x} ${y + 54 * s - Math.sin((i / 10) * 3.14) * 22}) scale(${s})`}>{[-50, -20, 12, 44].map((a, k) => <ellipse key={a} cx={a * 0.5 + g} cy={-26} rx={17} ry={36} fill={k % 2 ? "#5EAA46" : "#86C85A"} stroke={LINE} strokeWidth={3} transform={`rotate(${a} 0 0)`} />)}</g>; })}</g>; })}
      {/* cọc tre, dây đỏ, biển */}
      {[[90, 1270], [390, 1200], [690, 1200], [1000, 1270]].map(([x, y]) => <path key={x} d={`M${x - 9} ${y} V${y - 220} H${x + 9} V${y}Z`} fill="#C8A060" stroke={LINE} strokeWidth={4} />)}<path d="M90 1090 Q240 1066 390 1010 Q540 1030 690 1010 Q850 1066 1000 1090" stroke="#D8281E" strokeWidth={9} fill="none" />
      <g transform={`translate(560 1330) rotate(${Math.sin(f / 30) * 0.8 - 2})`}><rect x={-12} y={-160} width={24} height={200} fill="#8A623A" stroke={LINE} strokeWidth={5} /><rect x={-190} y={-330} width={380} height={180} fill="#FFF8E4" stroke={LINE} strokeWidth={7} /><text y={-214} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill="#C0281E" textLength={330} lengthAdjust="spacingAndGlyphs">ĐÃ BÁN</text></g>
    </g>
  );
};

/** QUÁN NƯỚC ven đê lúc tối: bạt xanh, bóng điện, bàn gỗ thấp */
const Quan: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame();
  const den = Math.sin(f / 33) * 12;
  return (
    <g>
      <rect width={W} height={H} fill="#16161E" /><SongCanh gio="dem" yH={640} yD={900} duocXa={false} />
      <path d="M-20 900 H1100 V1940 H-20Z" fill="#4A382A" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={r01(i, 17) * W} cy={960 + r01(i, 18) * 900} rx={30 + r01(i, 19) * 60} ry={8} fill="#2E2219" opacity={0.6} />)}
      {/* tủ kính, kệ */}
      <g transform="translate(60 0)"><rect x={-100} y={640} width={360} height={520} fill="#5A3A22" stroke={LINE} strokeWidth={7} /><rect x={-78} y={664} width={316} height={220} fill="#A8C8B8" opacity={0.35} stroke={LINE} strokeWidth={5} /><path d="M-78 770 H238" stroke={LINE} strokeWidth={9} />
        {[[-50, "#D8382A"], [20, "#F0C030"], [90, "#3E9A5A"], [160, "#E86AA0"]].map(([x, c], i) => <g key={i} transform={`translate(${x} 764)`}><rect x={0} y={-66} width={50} height={66} rx={8} fill="#F4F4F0" opacity={0.85} stroke={LINE} strokeWidth={4} />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={12 + (k % 3) * 13} cy={-12 - Math.floor(k / 3) * 16} r={8} fill={c as string} stroke={LINE} strokeWidth={2} />)}<rect x={-3} y={-78} width={56} height={14} rx={4} fill={c as string} stroke={LINE} strokeWidth={3.5} /></g>)}
        {[-46, 16, 78, 140, 196].map((x, i) => <g key={x} transform={`translate(${x} 880)`}><path d="M0 0 V-52 Q4 -62 10 -66 V-86 H24 V-66 Q32 -62 34 -52 V0Z" fill={["#3A7A4A", "#8A4A2A", "#3A7A4A", "#D8A040", "#8A4A2A"][i]} stroke={LINE} strokeWidth={4} /><rect x={2} y={-38} width={30} height={22} fill="#F4E8C0" /></g>)}
        <rect x={-100} y={1000} width={360} height={14} fill="#3A2414" /></g>
      {/* mái bạt */}
      <path d="M-20 0 H1100 V330 Q1030 400 960 330 Q890 400 820 330 Q750 400 680 330 Q610 400 540 330 Q470 400 400 330 Q330 400 260 330 Q190 400 120 330 Q50 400 -20 330Z" fill="#2E5E9A" stroke={LINE} strokeWidth={7} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${120 + i * 280} 330 V0`} stroke="#E8E4D8" strokeWidth={64} opacity={0.75} />)}<path d="M-20 300 H1100" stroke={LINE} strokeWidth={4} opacity={0.5} />
      <path d="M1010 330 V1500" stroke={LINE} strokeWidth={34} /><path d="M1010 330 V1500" stroke="#B08A50" strokeWidth={24} />{[520, 800, 1080].map((y) => <path key={y} d={`M998 ${y} h24`} stroke="#7A5A2E" strokeWidth={6} />)}
      <g transform="translate(800 470)"><path d="M-110 0 H90 V110 H-110Z" fill="#FFF8E4" stroke={LINE} strokeWidth={5} transform="rotate(-2)" /><text x={-10} y={50} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill="#C0281E" transform="rotate(-2)" textLength={176} lengthAdjust="spacingAndGlyphs">NƯỚC CHÈ</text><text x={-10} y={92} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#2A4A8A" transform="rotate(-2)" textLength={170} lengthAdjust="spacingAndGlyphs">3.000 một cốc</text></g>
      <g transform={`translate(${540 + den} 0)`}><path d={`M${-den} 330 L0 560`} stroke={LINE} strokeWidth={6} /><path d="M-22 556 H22 L30 590 H-30Z" fill="#3A3A40" stroke={LINE} strokeWidth={4} /><circle cy={616} r={30} fill="#FFF0B8" stroke={LINE} strokeWidth={4} />{[0, 1, 2].map((i) => <circle key={i} cx={Math.cos(f / 7 + i * 2) * 62} cy={620 + Math.sin(f / 5 + i * 3) * 40} r={4} fill="#E8D8A0" />)}</g>
      <Quang x={540} y={640} r={900} k={1.25} c="#FFBE60" />
      {/* bàn thấp giữa, ấm giỏ, cốc, tờ giấy */}
      <g transform="translate(540 1690)"><path d="M-260 -70 H260 L310 20 H-310Z" fill="#9A6436" stroke={LINE} strokeWidth={7} /><path d="M-310 20 H310 V58 H-310Z" fill="#6E4422" stroke={LINE} strokeWidth={7} /><path d="M-270 58 V240 M270 58 V240" stroke={LINE} strokeWidth={32} /><path d="M-270 58 V240 M270 58 V240" stroke="#7E5028" strokeWidth={22} /><path d="M-230 -46 H240 M-270 -14 H280" stroke="#7E5028" strokeWidth={4} />
        <g transform="translate(-150 -34)"><path d="M-64 0 Q-78 -84 0 -90 Q78 -84 64 0Z" fill="#C8A060" stroke={LINE} strokeWidth={5} /><path d="M-66 -28 H66 M-70 -54 H70" stroke="#8A6A30" strokeWidth={5} /><path d="M-40 -84 Q0 -140 40 -84" stroke={LINE} strokeWidth={8} fill="none" /><circle cy={-92} r={10} fill="#F4F1EA" stroke={LINE} strokeWidth={4} /></g>
        <path d="M-34 -50 L104 -54 L126 2 L-36 6Z" fill="#FFFCEC" stroke={LINE} strokeWidth={4} /><path d="M-20 -36 H92 M-22 -22 H98 M-24 -8 H70" stroke="#3A4A8A" strokeWidth={4} />
        {[170, 226].map((x) => <g key={x} transform={`translate(${x} -24)`}><path d="M-20 -50 H20 L15 4 H-15Z" fill="#D8E0B0" opacity={0.9} stroke={LINE} strokeWidth={4} /><path d="M-17 -26 H17 L15 4 H-15Z" fill="#B8943A" /></g>)}
      </g>
    </g>
  );
};

/** NHÀ CHÚ HÒA: tủ đứng phủ bụi, trên nóc có cái hộp */
const NhaHoa: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={1380} fill="#E4C9A0" /><rect y={1080} width={W} height={300} fill="#B88A66" /><path d="M0 1080 H1080" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${30 + i * 80} 0 V1080`} stroke="#D4B488" strokeWidth={9} />)}
      {/* cửa mở, nắng xiên */}
      <rect x={-20} y={420} width={210} height={960} fill="#FFF6D0" stroke={LINE} strokeWidth={8} /><path d="M190 420 L300 470 V1440 L190 1380Z" fill="#6E8A5A" stroke={LINE} strokeWidth={7} /><path d="M190 420 L980 900 V1500 L190 1380Z" fill="#FFF8D8" opacity={0.28} />
      {/* tủ đứng */}
      <g><rect x={470} y={520} width={500} height={900} fill="#8A5430" stroke={LINE} strokeWidth={9} /><path d="M446 492 H994 V528 H446Z" fill="#A86A3E" stroke={LINE} strokeWidth={7} />{[494, 730].map((x) => <g key={x}><rect x={x} y={556} width={216} height={560} fill="#9E643A" stroke={LINE} strokeWidth={6} /><rect x={x + 26} y={590} width={164} height={226} fill="none" stroke="#6A3E20" strokeWidth={6} /><rect x={x + 26} y={850} width={164} height={226} fill="none" stroke="#6A3E20" strokeWidth={6} /></g>)}<circle cx={696} cy={840} r={11} fill="#E3B84A" stroke={LINE} strokeWidth={4} /><circle cx={746} cy={840} r={11} fill="#E3B84A" stroke={LINE} strokeWidth={4} />{[494, 730].map((x) => <g key={x}><rect x={x} y={1146} width={216} height={110} fill="#9E643A" stroke={LINE} strokeWidth={6} /><rect x={x + 82} y={1190} width={52} height={14} rx={6} fill="#E3B84A" stroke={LINE} strokeWidth={3.5} /></g>)}
        <path d="M446 490 Q560 478 700 490 T994 488 V498 H446Z" fill="#E8E0D0" opacity={0.9} /></g>
      {has("hop") && <g transform="translate(800 492) scale(1.5)"><path d="M-70 -100 H56 L74 -116 H-50Z" fill="#D8A868" stroke={LINE} strokeWidth={4} /><path d="M56 -100 L74 -116 V-16 L56 0Z" fill="#A8763E" stroke={LINE} strokeWidth={4} /><rect x={-70} y={-100} width={126} height={100} fill="#C8935A" stroke={LINE} strokeWidth={4.5} /><path d="M-10 -100 V0" stroke="#E8D8A8" strokeWidth={13} opacity={0.8} /><g transform="rotate(-4)"><rect x={-58} y={-70} width={78} height={40} fill="#FFF8E0" stroke={LINE} strokeWidth={3} /><text x={-19} y={-43} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#2A4A8A">Cho mẹ</text></g><path d="M-70 -102 Q-20 -112 56 -102 L74 -118 H-50Z" fill="#EDE6D8" opacity={0.85} /></g>}
      {/* ghế phủ vải, vali */}
      <rect y={1380} width={W} height={540} fill="#A8745A" stroke={LINE} strokeWidth={5} />{[0, 1, 2, 3].map((r) => <path key={r} d={`M0 ${1380 + 540 * Math.pow(r / 4, 1.5)} H${W}`} stroke="#7E5240" strokeWidth={5} />)}{Array.from({ length: 11 }).map((_, k) => <path key={k} d={`M${540 + (k - 5) * 130} 1380 L${540 + (k - 5) * 240} ${H}`} stroke="#7E5240" strokeWidth={4} />)}
      <path d="M190 1380 L980 1500 L760 1920 H-20 V1380Z" fill="#FFF0C0" opacity={0.22} />
      <g transform="translate(930 1640)"><path d="M-90 0 Q-100 -150 -60 -230 Q0 -252 60 -230 Q104 -150 110 0 Q60 20 20 0 Q-40 20 -90 0Z" fill="#F0ECE0" stroke={LINE} strokeWidth={6} /><path d="M-40 -220 Q-50 -100 -60 -10 M10 -230 Q4 -100 10 -4 M54 -216 Q70 -100 74 -6" stroke="#C8C0AE" strokeWidth={6} fill="none" /></g>
      <g transform="translate(110 1760)"><rect x={-90} y={-190} width={180} height={190} rx={16} fill="#3E5A8A" stroke={LINE} strokeWidth={6} /><path d="M-34 -190 V-236 H34 V-190" stroke={LINE} strokeWidth={11} fill="none" /><path d="M-60 -170 V-20 M0 -170 V-20 M60 -170 V-20" stroke="#2A4068" strokeWidth={7} /><circle cx={-60} cy={6} r={12} fill={LINE} /><circle cx={60} cy={6} r={12} fill={LINE} /></g>
      <path d="M1080 0 L960 0 Q1010 60 1080 130Z M470 520 q-40 -50 -90 -60 M0 0 H120 Q60 50 0 130Z" fill="#FFFFFF" opacity={0.3} />
      {Array.from({ length: 30 }).map((_, i) => { const u = (r01(i, 8) + f / 560) % 1, x = 220 + r01(i, 9) * 720; return <circle key={i} cx={x + Math.sin(f / 30 + i) * 20} cy={560 + u * 840} r={2.6 + r01(i, 10) * 3} fill="#FFFDF0" opacity={0.75 * Math.sin(u * 3.14)} />; })}
    </g>
  );
};

/** AO CẠN tập bơi: Bảo đứng nước ngang đùi, trẻ con ôm thân chuối */
const TapBoi: React.FC = () => {
  const f = useCurrentFrame();
  const id = useUid();
  const be = (who: string, x: number, y: number, i: number) => { const b = Math.sin(f / 10 + i) * 9; return <g key={who + i}><svg x={x - 110} y={y - 260 + b} width={220} height={206} overflow="hidden"><Nguoi who={who} x={110} y={352} size={380} e="happy" p={i % 2 ? "wave" : "hug"} seed={i} /></svg><ellipse cx={x} cy={y - 56 + b * 0.4} rx={96} ry={17} fill="#BDF0E4" stroke="#FFFFFF" strokeWidth={5} opacity={0.75} /></g>; };
  const chuoi = (x: number, y: number, i: number) => <g transform={`translate(${x} ${y + Math.sin(f / 10 + i) * 8}) rotate(${Math.sin(f / 14 + i) * 2 - 3})`}><rect x={-150} y={-28} width={300} height={56} rx={26} fill="#B4C878" stroke={LINE} strokeWidth={6} /><path d="M-110 -10 H110 M-90 10 H120" stroke="#8AA050" strokeWidth={5} /><ellipse cx={136} rx={18} ry={25} fill="#E4ECC0" stroke={LINE} strokeWidth={5} /><circle cx={136} r={8} fill="#B4C878" /></g>;
  return (
    <g>
      <SongCanh gio="trua" yH={480} yD={640} />
      <path d="M-20 640 Q300 570 620 600 T1100 600 V900 H-20Z" fill="#8CC85A" stroke={LINE} strokeWidth={6} />
      <CayChuoi x={80} y={830} h={540} /><CayChuoi x={1000} y={810} h={500} i={3} lat /><CayChuoi x={860} y={760} h={380} i={5} />
      {/* người lớn ngồi trông trên bờ, dãy dép con xếp ngay ngắn */}
      <Nguoi who="khach" x={270} y={850} size={330} p="sit" e="happy" seed={4} />
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${450 + i * 92} 812)`}>{[0, 30].map((k) => <g key={k}><rect x={k} y={-18} width={22} height={48} rx={11} fill={["#E86A7A", "#F0C030", "#4AA8D8", "#7AC05A"][i]} stroke={LINE} strokeWidth={4} /><path d={`M${k + 2} 4 L${k + 11} -10 L${k + 20} 4`} stroke={LINE} strokeWidth={4} fill="none" /></g>)}</g>)}
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#C8F0DC" /><stop offset="40%" stopColor="#7CD0BC" /><stop offset="100%" stopColor="#4AA8A0" /></linearGradient></defs>
      <path d="M-20 900 Q200 850 540 880 T1100 870 V1940 H-20Z" fill={`url(#${id})`} stroke={LINE} strokeWidth={7} />
      {/* đáy ao cạn nhìn thấy sỏi */}
      {Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={r01(i, 24) * W} cy={980 + r01(i, 25) * 900} rx={16 + r01(i, 26) * 24} ry={8 + r01(i, 27) * 8} fill="#E8DCA8" opacity={0.35} />)}
      {Array.from({ length: 34 }).map((_, i) => { const y = 930 + r01(i, 28) * 960, w = 60 + r01(i, 29) * 120, x = r01(i, 30) * 1080; return <path key={i} d={`M${x} ${y} q${w / 2} ${-12 + Math.sin(f / 9 + i) * 5} ${w} 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />; })}
      {/* hàng cọc tre ngăn vùng nông */}
      {Array.from({ length: 9 }).map((_, i) => <g key={i}><rect x={26 + i * 126} y={924 - Math.sin(i) * 8} width={18} height={100} fill="#D8B870" stroke={LINE} strokeWidth={4} /></g>)}<path d="M0 960 Q540 985 1080 960" stroke="#D8281E" strokeWidth={7} fill="none" />
      <svg x={290} y={820} width={460} height={560} overflow="hidden"><Nguoi who="baoLon" x={230} y={790} size={760} e="happy" p="spread" seed={7} /></svg>
      <ellipse cx={520} cy={1378} rx={170} ry={30} fill="#BDF0E4" stroke="#FFFFFF" strokeWidth={6} opacity={0.8} />
      {be("tre1", 190, 1330, 0)}{be("tre2", 880, 1350, 1)}{be("tre3", 560, 1740, 2)}
      {chuoi(190, 1312, 0)}{chuoi(560, 1722, 2)}
      {Array.from({ length: 10 }).map((_, i) => { const u = ((f * 1.5 + i * 8) % 40) / 40, a = -2.6 + r01(i, 35) * 2; return <circle key={i} cx={880 + Math.cos(a) * 150 * u} cy={1300 + Math.sin(a) * 170 * u + 120 * u * u} r={10 * (1 - u * 0.5)} fill="#F4FFFA" stroke="#5AB0A0" strokeWidth={3} opacity={1 - u} />; })}
    </g>
  );
};

/** BÀ DỊU NGỒI BẾN: nắng → mưa → đêm → sương, tóc bạc dần (moc: khung đổi cảnh) */
const NgoiBen: React.FC<{ variant?: string }> = ({ variant }) => {
  const f = useCurrentFrame();
  const n = Number((variant ?? "").match(/n(\d+)/)?.[1] ?? 46); // số khung mỗi mùa
  const canh: [string, "trua" | "mua" | "dem" | "may"][] = [["diuDen", "trua"], ["diuNon", "mua"], ["diuXam", "dem"], ["diu", "may"]];
  return (
    <g>
      {canh.map(([who, gio], i) => {
        const o = i === 0 ? 1 : interpolate(f, [i * n - 9, i * n + 9], [0, 1], clamp);
        if (o <= 0 || (i < 3 && f > (i + 1) * n + 12)) return null;
        const da = gio === "trua" ? ["#D9C6A6", "#9C8464"] : gio === "mua" ? ["#857C70", "#4C463E"] : gio === "dem" ? ["#3E3832", "#1E1A18"] : ["#C0BAAE", "#868074"];
        return (
          <g key={i} opacity={o}>
            <SongCanh gio={gio} yH={620} yD={1400} />
            {[0, 1, 2, 3].map((r) => <g key={r}><rect x={-20} y={1270 + r * 170} width={W + 40} height={174} fill={da[0]} stroke={LINE} strokeWidth={6} /><rect x={-20} y={1390 + r * 170} width={W + 40} height={54} fill={da[1]} opacity={0.65} />{[0, 1, 2].map((k) => <path key={k} d={`M${200 + k * 340 + (r % 2) * 150} ${1270 + r * 170} v170`} stroke={da[1]} strokeWidth={6} />)}</g>)}
            <path d="M900 1300 V1060 Q900 1036 926 1036 Q950 1036 950 1060 V1300Z" fill="#7A5E42" stroke={LINE} strokeWidth={6} />
            <Nguoi who={who} x={460} y={1640} size={900} p="sit" back seed={1} loc={gio === "dem" ? "brightness(0.45) saturate(0.8)" : gio === "mua" ? "brightness(0.8)" : undefined} />
            {gio === "dem" && <g><Quang x={860} y={1450} r={360} k={0.9} /><path d="M836 1470 H884 L876 1400 H844Z" fill="#B88A3E" stroke={LINE} strokeWidth={5} /><path d="M846 1400 Q836 1350 860 1334 Q884 1350 874 1400Z" fill="#FFE8B0" stroke={LINE} strokeWidth={5} /></g>}
            {gio === "mua" && <MuaRoi n={90} />}
            {gio === "may" && Array.from({ length: 6 }).map((_, k) => <ellipse key={k} cx={((k * 290 + f * 0.8) % 1500) - 200} cy={660 + k * 100} rx={330} ry={44} fill="#FFFFFF" opacity={0.3} />)}
          </g>
        );
      })}
    </g>
  );
};

/* ================== ẢNH CẬN ================== */
const DaM = "#E2BC98", DaB = "#C08A62", DaD = "#D2A27C";
/** nắm tay / bàn tay nhìn nghiêng: ngón hướng sang trái, cổ tay sang phải; gốc = giữa lòng tay */
const Tay: React.FC<{ x: number; y: number; r?: number; s?: number; lat?: boolean; da: string; ao: string; cau?: number; but?: boolean; gay?: boolean }> = ({ x, y, r = 0, s = 1, lat, da, ao, cau = 0.35, gay }) => {
  const ng = [0, 1, 2, 3].map((i) => { const y0 = -58 + i * 37, dai = [104, 122, 112, 84][i]; return `M-16 ${y0} Q${-70} ${y0 - 10} ${-dai * (1 - cau * 0.3)} ${y0 + cau * 66}`; });
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lat ? -s : s} ${s})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M60 -56 L420 -70 V96 L60 84Z" fill={da} stroke={LINE} strokeWidth={9} /><path d="M210 -92 L760 -120 V150 L206 116 Q190 10 210 -92Z" fill={ao} stroke={LINE} strokeWidth={9} /><path d="M236 -86 Q220 10 236 110" stroke="#000" strokeOpacity={0.25} strokeWidth={8} fill="none" />
      <path d="M-34 -78 Q50 -92 92 -50 Q116 10 90 80 Q40 106 -30 82 Q-52 0 -34 -78Z" fill={da} stroke={LINE} strokeWidth={9} />
      {ng.map((d, i) => <g key={i} fill="none"><path d={d} stroke={LINE} strokeWidth={45} /><path d={d} stroke={da} strokeWidth={29} /></g>)}
      <path d="M-40 -60 Q20 -70 40 -40 V50 Q10 78 -34 66Z" fill={da} />
      <path d="M50 -62 Q0 -116 -66 -92" stroke={LINE} strokeWidth={48} fill="none" /><path d="M50 -62 Q0 -116 -66 -92" stroke={da} strokeWidth={31} fill="none" />
      {gay && <path d="M0 -20 q24 8 40 2 M4 20 q22 8 40 0" stroke={LINE} strokeOpacity={0.3} strokeWidth={5} fill="none" />}
    </g>
  );
};
const MatGo: React.FC<{ c?: string[] }> = ({ c = ["#9A6436", "#7E5028"] }) => <g><rect width={W} height={H} fill={c[0]} />{Array.from({ length: 8 }).map((_, i) => <g key={i}><path d={`M-20 ${i * 260} Q540 ${i * 260 + 20} 1100 ${i * 260 - 10}`} stroke={LINE} strokeWidth={7} opacity={0.7} fill="none" /><path d={`M-20 ${i * 260 + 90} Q300 ${i * 260 + 60} 620 ${i * 260 + 110} T1100 ${i * 260 + 80} M-20 ${i * 260 + 170} Q400 ${i * 260 + 210} 1100 ${i * 260 + 160}`} stroke={c[1]} strokeWidth={6} fill="none" /></g>)}</g>;

/** giấy tính tiền: 120 triệu */
const So120: React.FC = () => {
  const f = useCurrentFrame();
  const dong = [["Thuyền", "25 triệu"], ["Đàn lễ", "35 triệu"], ["Lễ vật", "30 triệu"], ["Thợ, trống", "30 triệu"]];
  const viet = interpolate(f, [78, 104], [0, 1], clamp);
  return (
    <g>
      <MatGo /><Quang x={240} y={260} r={760} k={0.7} c="#FFE0A0" />
      <g transform="translate(520 830) rotate(-3)">
        <rect x={-372} y={-560} width={760} height={1080} fill="#000" opacity={0.25} transform="translate(20 26)" /><rect x={-372} y={-560} width={760} height={1080} fill="#FFFCEE" stroke={LINE} strokeWidth={7} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-372 ${-420 + i * 78} H388`} stroke="#A8C4E0" strokeWidth={4} />)}<path d="M-270 -560 V520" stroke="#E89A9A" strokeWidth={5} />
        <text x={20} y={-458} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill="#A8281E">LỄ VỚT VONG</text>
        {dong.map(([a, b], i) => <g key={a} opacity={interpolate(f, [6 + i * 15, 12 + i * 15], [0, 1], clamp)} fontFamily={FONT} fontWeight={700} fontSize={54} fill="#26386E"><text x={-240} y={-316 + i * 96}>{a}</text><text x={350} y={-316 + i * 96} textAnchor="end">{b}</text></g>)}
        <path d="M-240 60 H350" stroke="#26386E" strokeWidth={7} opacity={interpolate(f, [66, 72], [0, 1], clamp)} />
        <g opacity={viet}><text x={10} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={250} fill="#C0281E">120</text><text x={10} y={400} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill="#C0281E">TRIỆU</text><ellipse cx={10} cy={250} rx={320} ry={215} fill="none" stroke="#C0281E" strokeWidth={11} strokeDasharray={1720} strokeDashoffset={1720 * (1 - interpolate(f, [96, 122], [0, 1], clamp))} /></g>
      </g>
      <g transform={`translate(${Math.sin(f / 4) * (f < 124 ? 12 : 0)} ${interpolate(f, [0, 100, 124], [-330, 0, 70], clamp)})`}><path d="M700 1250 L860 1400" stroke={LINE} strokeWidth={34} strokeLinecap="round" /><path d="M700 1250 L860 1400" stroke="#2F66B0" strokeWidth={22} strokeLinecap="round" /><path d="M690 1240 L712 1262" stroke="#F4F4F0" strokeWidth={16} /><Tay x={880} y={1420} r={38} s={1.05} da={DaM} ao="#23202A" cau={0.9} /></g>
    </g>
  );
};

/** tờ kịch bản chép tay; nuoc: nước chè loang làm nhòe chữ "mẹ" */
const KichBan: React.FC<{ nuoc?: boolean }> = ({ nuoc }) => {
  const f = useCurrentFrame();
  const id = useUid();
  const l = nuoc ? interpolate(f, [12, 80], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) }) : 0;
  const rung = Math.sin(f * 1.7) * 5;
  return (
    <g>
      <defs><filter id={id}><feGaussianBlur stdDeviation={l * 11} /></filter></defs>
      <MatGo c={["#8A5A32", "#6E4422"]} /><Quang x={760} y={180} r={900} k={0.9} c="#FFC060" />
      <g transform="translate(520 760) rotate(2)">
        <rect x={-400} y={-480} width={800} height={930} fill="#000" opacity={0.3} transform="translate(20 24)" /><path d="M-400 -480 H400 L396 450 L-392 444Z" fill="#FFFCEC" stroke={LINE} strokeWidth={7} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-398 ${-350 + i * 96} H398`} stroke="#A8C4E0" strokeWidth={4} />)}
        <g fontFamily={FONT} fontWeight={700} fontSize={62} fill="#26386E"><text x={-350} y={-370} fontWeight={900} fill="#A8281E">1. Dây rung: ngã ra.</text><text x={-350} y={-274}>2. Khóc. Gọi</text><text x={46} y={-274} fontWeight={900} fontSize={84} filter={nuoc ? `url(#${id})` : undefined} opacity={1 - l * 0.45}>mẹ</text><text x={180} y={-274}>ba tiếng.</text><text x={-350} y={-178}>3. “Con ấm rồi.”</text><text x={-350} y={-82}>4. “Cúng thêm cho con</text><text x={-350} y={14}>cái nhà, cái xe.”</text><text x={-350} y={206} fontWeight={900} fill="#A8281E">Công: 2 triệu.</text></g>
        {nuoc && <g><path d={`M${220 * l + 60} ${-300 - 130 * l} Q${150 * l + 230} ${-260 - 80 * l} ${110 + 190 * l} ${-250 + 20 * l} Q${100 + 160 * l} ${-250 + 130 * l} ${80} ${-250 + 170 * l} Q${80 - 170 * l} ${-250 + 130 * l} ${70 - 150 * l} ${-270} Q${70 - 120 * l} ${-280 - 110 * l} ${220 * l + 60} ${-300 - 130 * l}Z`} fill="#B8862E" opacity={0.42} stroke="#8A5E1E" strokeWidth={6} strokeOpacity={0.5} /></g>}
      </g>
      {nuoc && <g transform={`translate(${rung} ${rung * 0.4})`}><g transform={`translate(800 470) rotate(${interpolate(f, [4, 16], [0, -58], clamp)})`}><path d="M-62 -110 H62 L48 70 H-48Z" fill="#E4ECC8" opacity={0.85} stroke={LINE} strokeWidth={8} /><path d="M-54 -10 H54 L48 70 H-48Z" fill="#B8862E" /><path d="M-40 -90 L-34 40" stroke="#FFF" strokeWidth={8} opacity={0.6} /></g><Tay x={860} y={500} r={-14} s={0.95} da={DaB} ao="#A8452E" cau={0.55} /></g>}
      {nuoc && Array.from({ length: 7 }).map((_, i) => { const u = interpolate(f, [8 + i * 2, 30 + i * 3], [0, 1], clamp); return <circle key={i} cx={720 - u * (90 + i * 40)} cy={430 + u * u * (200 + i * 60)} r={14 - i} fill="#C8963A" stroke={LINE} strokeWidth={3} opacity={u > 0 && u < 1 ? 1 : 0} />; })}
    </g>
  );
};

const NuocDen: React.FC = () => { const f = useCurrentFrame(); return <g><rect width={W} height={H} fill="#0C1614" />{[120, 420, 760, 980].map((x, k) => Array.from({ length: 15 }).map((_, i) => { const y = 120 + i * 124, w = (40 + i * 7) * (0.7 + 0.3 * Math.sin(f / 6 + i + k)); return <rect key={`${k}${i}`} x={x - w + Math.sin(f / 9 + i * 1.4 + k) * 16} y={y} width={w * 2} height={12} rx={6} fill={i % 2 ? "#F08A34" : "#B8521E"} opacity={0.42} />; }))}{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${((r01(i, 41) * 1300 + f) % 1300) - 150} ${r01(i, 42) * H} q90 -18 180 0`} stroke="#3A5248" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />)}</g>; };

/** áo đồng phục của Tú buộc ở đầu dây, đang thả xuống */
const AoBuocDay: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 140], [-70, 90], clamp), g = Math.sin(f / 17) * 3.4;
  return (
    <g>
      <NuocDen /><Quang x={120} y={420} r={720} k={0.95} /><Quang x={1000} y={300} r={560} k={0.7} />
      <g transform={`translate(540 ${y}) rotate(${g} 0 -200)`}>
        <DayTrang d="M0 -400 V400" w={26} />
        <g transform="translate(0 470)" stroke={LINE} strokeLinejoin="round">
          <path d="M-120 -60 L-300 90 L-372 400 L-268 430 L-206 190Z" fill="#285A9E" strokeWidth={9} /><path d="M120 -60 L300 90 L368 396 L264 428 L206 190Z" fill="#285A9E" strokeWidth={9} />
          <path d="M-360 350 L-372 400 L-268 430 L-256 378Z M358 350 L368 396 L264 428 L252 376Z" fill="#F4F4F0" strokeWidth={7} />
          <path d="M-130 -70 Q0 -110 130 -70 L214 180 L196 640 Q0 690 -196 640 L-214 180Z" fill="#2F66B0" strokeWidth={10} /><path d="M-196 110 L-170 40 Q0 96 170 40 L196 110 Q0 176 -196 110Z" fill="#F4F4F0" strokeWidth={7} /><path d="M0 80 V664" strokeWidth={8} /><path d="M-190 590 Q0 640 190 590 L196 640 Q0 690 -196 640Z" fill="#1E4A86" strokeWidth={7} />
          <rect x={66} y={220} width={88} height={62} rx={6} fill="#F4F4F0" strokeWidth={6} /><g fontFamily={FONT} stroke="none" fill="#26386E" textAnchor="middle"><text x={110} y={248} fontSize={22} fontWeight={800}>TÚ</text><text x={110} y={272} fontSize={20} fontWeight={700}>11A3</text></g>
          <path d="M-130 -70 Q-60 -20 0 40 Q60 -20 130 -70 Q60 -130 0 -130 Q-60 -130 -130 -70Z" fill="#F4F4F0" strokeWidth={8} />
          <path d="M-150 260 Q-120 420 -150 600 M150 330 Q120 460 140 600" stroke="#1E4A86" strokeWidth={9} fill="none" />
        </g>
        {/* nút buộc cổ áo */}
        {[0, 1, 2].map((i) => <g key={i} fill="none"><ellipse cy={380 + i * 26} rx={70 - i * 6} ry={20} stroke={LINE} strokeWidth={30} /><ellipse cy={380 + i * 26} rx={70 - i * 6} ry={20} stroke="#F8F4E8" strokeWidth={19} /></g>)}
      </g>
    </g>
  );
};

const SanVan: React.FC = () => <g><rect width={W} height={H} fill="#5E3A20" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M${i * 220 - 40} -20 L${540 + (i * 220 - 580) * 1.5} 1940`} stroke="#2E1A10" strokeWidth={13} /><path d={`M${i * 220 + 50} -20 L${540 + (i * 220 - 490) * 1.5} 1940 M${i * 220 + 120} -20 L${540 + (i * 220 - 420) * 1.5} 1940`} stroke="#70482A" strokeWidth={8} /></g>)}{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={130 + i * 210} cy={420 + (i % 2) * 900} r={12} fill="#2A1810" />)}</g>;
const HaiChan: React.FC<{ lui?: boolean; giat?: boolean }> = ({ lui, giat }) => {
  const f = useCurrentFrame();
  const l1 = lui ? interpolate(f, [92, 112], [0, 1], clamp) : 0, l2 = lui ? interpolate(f, [118, 140], [0, 1], clamp) : 0;
  const g = giat ? Math.max(0, Math.sin(f / 4.5)) : 0;
  const giay = (x: number, y: number, r: number, k: number, s = 1) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k * s} ${s})`}><ellipse cx={6} cy={70} rx={130} ry={40} fill="#000" opacity={0.32} /><path d="M-70 -300 H84 L96 -20 H-86Z" fill="#F4F1EA" stroke={LINE} strokeWidth={9} /><path d="M-92 -40 Q-104 50 -70 78 H80 Q118 60 100 -40 Q60 -66 4 -62 Q-60 -66 -92 -40Z" fill="#1E1A20" stroke={LINE} strokeWidth={9} /><path d="M-60 44 Q4 16 70 44" stroke="#5A5460" strokeWidth={8} fill="none" /><path d="M-52 -30 Q4 -50 62 -30 L56 -6 Q4 -22 -46 -6Z" fill="#F4F1EA" stroke={LINE} strokeWidth={6} /></g>;
  return (
    <g>
      <SanVan /><Quang x={90} y={260} r={760} k={0.9} />
      <g transform={`translate(0 ${-l1 * 60 - l2 * 60})`}>
        <path d="M180 -20 H900 L960 560 Q540 690 120 560Z" fill="#E2A526" stroke={LINE} strokeWidth={10} /><path d="M112 500 Q540 640 968 500 L976 576 Q540 712 104 576Z" fill="#A8281E" stroke={LINE} strokeWidth={8} />{[300, 470, 640, 790].map((x, i) => <path key={x} d={`M${x} 0 Q${x + (x - 540) * 0.1 + Math.sin(f / 15 + i) * 6} 300 ${x + (x - 540) * 0.2} 560`} stroke="#B47E14" strokeWidth={9} fill="none" />)}
      </g>
      {giay(390, 820 - l1 * 210, 0, 1, 1.12 - l1 * 0.1)}{giay(690 + g * 26, 830 - l2 * 210 - g * 34, giat ? -g * 13 : 0, -1, 1.12 - l2 * 0.1)}
    </g>
  );
};
/** chân thầy giật sợi cước buộc vào dây */
const ChanCuoc: React.FC = () => {
  const f = useCurrentFrame();
  const g = Math.max(0, Math.sin(f / 4.5));
  const r = g * Math.sin(f * 2) * 12;
  const cx = 718 + g * 26, cy = 862 - g * 34;
  return (
    <g>
      <HaiChan giat />
      <DayTrang d={`M-40 1480 Q300 ${1400 + r} 600 ${1500 - r} T1120 1420`} w={30} />
      <path d={`M${cx} ${cy + 30} Q${720 - g * 20} 1190 640 ${1490 - r}`} stroke="#10141A" strokeWidth={11} fill="none" opacity={0.5} /><path d={`M${cx} ${cy + 30} Q${720 - g * 20} 1190 640 ${1490 - r}`} stroke="#D8F4FF" strokeWidth={5.5} fill="none" />
      <ellipse cx={cx - 4} cy={cy + 24} rx={96} ry={17} fill="none" stroke="#D8F4FF" strokeWidth={5.5} />
      {[0, 1].map((i) => <ellipse key={i} cx={640} cy={1490 - r + i * 14} rx={26} ry={34} fill="none" stroke="#D8F4FF" strokeWidth={5} />)}
      <circle cx={640} cy={1490} r={120 + g * 14} fill="none" stroke="#FFD860" strokeWidth={9} strokeDasharray="30 18" opacity={interpolate(f, [34, 48], [0, 0.95], clamp)} />
      {[0, 1].map((i) => <path key={i} d={`M${860 + i * 34} ${740 + i * 20} q26 40 0 84`} stroke="#FFF0C0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={g} />)}
    </g>
  );
};
/** chân thầy đứng im rồi lùi, dây trắng tự giật, sợi cước đứt nằm đó */
const ChanLui: React.FC = () => {
  const f = useCurrentFrame();
  const r = Math.sin(f * 1.9) * 26;
  return (
    <g>
      <HaiChan lui />
      <path d="M330 1250 q70 -50 120 10 t120 -14 q40 40 90 4" stroke="#D8F4FF" strokeWidth={5.5} fill="none" opacity={0.85} />
      <DayTrang d={`M-40 1500 Q300 ${1440 + r} 560 ${1440 - r} T1120 1330`} w={32} sang={0.45} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${180 + i * 230} ${1380 - (i % 2) * 24} q16 -30 0 -58 M${210 + i * 230} ${1390 - (i % 2) * 24} q16 -30 0 -58`} stroke="#FFF0C0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f * 1.3 + i)} />)}
    </g>
  );
};

/** khăn trắng, tờ kịch bản, hai triệu bạc rơi trên bậc đá */
const KhanDat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#5A4436" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-20 ${240 + i * 470} Q500 ${220 + i * 470} 1100 ${250 + i * 470}`} stroke="#2C1E16" strokeWidth={13} fill="none" />)}{[[360, 0, 240], [820, 240, 710], [260, 710, 1180], [700, 1180, 1650], [400, 1650, 1940]].map(([x, a, b]) => <path key={a} d={`M${x} ${a} L${x + 14} ${b}`} stroke="#2C1E16" strokeWidth={11} />)}{Array.from({ length: 20 }).map((_, i) => <ellipse key={i} cx={r01(i, 51) * W} cy={r01(i, 52) * H} rx={20 + r01(i, 53) * 60} ry={10} fill={i % 2 ? "#3E2E24" : "#7A6250"} opacity={0.5} />)}
      <Quang x={90} y={500} r={900} k={1.1} /><Quang x={1040} y={1300} r={600} k={0.6} />
      <g transform="translate(660 600) rotate(12)"><path d="M-250 -300 H250 L246 300 L-244 296Z" fill="#F6EED8" stroke={LINE} strokeWidth={7} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-200 ${-210 + i * 84} h${[340, 390, 300, 380, 200][i]}`} stroke="#4A5A90" strokeWidth={11} strokeLinecap="round" />)}<text x={-190} y={252} fontFamily={FONT} fontWeight={900} fontSize={56} fill="#A8281E">Công: 2 triệu</text><path d="M40 -190 Q150 -220 170 -120 Q160 -40 60 -60 Q-20 -100 40 -190Z" fill="#B8862E" opacity={0.4} /></g>
      <g transform="translate(330 1080) rotate(-9)">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 44} ${-i * 34}) rotate(${i * 7})`}><rect x={-220} y={-96} width={440} height={192} rx={8} fill={i % 2 ? "#6EB0C4" : "#82C0D0"} stroke={LINE} strokeWidth={7} /><rect x={-196} y={-74} width={392} height={148} fill="none" stroke="#3E7E92" strokeWidth={5} /><circle cx={-110} r={50} fill="#A8D8E0" stroke="#3E7E92" strokeWidth={5} /><text x={84} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill="#25596A">500.000</text></g>)}</g>
      <path d={`M120 1400 Q260 1280 420 1380 Q600 1290 760 1400 Q940 1330 1010 ${1440 + Math.sin(f / 20) * 6} Q930 1540 780 1510 Q620 1600 470 1510 Q300 1590 160 1520 Q70 1470 120 1400Z`} fill="#F8F5EC" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><path d="M220 1400 Q380 1440 440 1500 M520 1370 Q600 1440 640 1530 M760 1420 Q820 1470 840 1500" stroke="#BFB8A8" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** dây trắng tự quấn vào cổ tay thầy */
const CoTay: React.FC = () => {
  const f = useCurrentFrame();
  const n = interpolate(f, [0, 46], [1, 5], clamp), gi = Math.sin(f * 1.5) * 7;
  return (
    <g>
      <NuocDen /><Quang x={960} y={260} r={760} k={1} />
      <g transform={`translate(${gi} ${gi * 0.6})`}>
        <Tay x={400} y={900} r={-18} s={1.45} da={DaM} ao="#E2A526" cau={0.12} gay />
        <g transform="translate(400 900) rotate(-18) scale(1.45)">{Array.from({ length: 5 }).map((_, i) => i < n ? <g key={i} opacity={Math.min(1, n - i)} fill="none"><path d={`M${112 + i * 21} -86 Q${94 + i * 21} 10 ${114 + i * 21} 104`} stroke={LINE} strokeWidth={27} strokeLinecap="round" /><path d={`M${112 + i * 21} -86 Q${94 + i * 21} 10 ${114 + i * 21} 104`} stroke="#F8F4E8" strokeWidth={18} strokeLinecap="round" /><path d={`M${112 + i * 21} -86 Q${94 + i * 21} 10 ${114 + i * 21} 104`} stroke="#B8AE98" strokeWidth={14} strokeDasharray="6 20" /></g> : null)}</g>
      </g>
      <DayTrang d={`M${600 + gi} ${1000 + gi} Q${520 + gi * 3} 1300 ${430 - gi} 1940`} w={30} sang={0.4} />
    </g>
  );
};
/** tay bà Dịu nắm chặt gấu áo */
const NamTay: React.FC<{ vat?: boolean }> = ({ vat }) => {
  const f = useCurrentFrame();
  const r = Math.sin(f * 1.6) * 3.5, mo = vat ? interpolate(f, [26, 60], [0, 1], clamp) : 0;
  return (
    <g>
      <rect width={W} height={H} fill="#1E1612" />{Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={90 + i * 160} cy={260 + (i % 2) * 70} rx={90} ry={130} fill="#2E221A" />)}<Quang x={60} y={620} r={860} k={1.05} /><Quang x={1040} y={420} r={620} k={0.7} />
      <path d="M210 -20 Q170 600 150 1360 Q540 1460 930 1360 Q910 600 870 -20Z" fill="#D9C6A2" stroke={LINE} strokeWidth={11} /><path d="M540 -20 V1400" stroke={LINE} strokeWidth={7} />{[180, 480, 780, 1080].map((y) => <circle key={y} cx={566} cy={y} r={15} fill="#8A7450" stroke={LINE} strokeWidth={5} />)}<path d="M150 1340 Q540 1440 930 1340 V1940 H150Z" fill="#3A3030" stroke={LINE} strokeWidth={10} />
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${540 + k * (250 + mo * 14) + r * k} ${1180 + mo * 30}) scale(${k} 1)`}>
          <path d="M30 -60 Q190 -420 240 -820 L90 -860 Q20 -480 -50 -110Z" fill="#D9C6A2" stroke={LINE} strokeWidth={10} /><path d="M120 -300 Q70 -180 -20 -120" stroke="#B09C74" strokeWidth={9} fill="none" />
          <path d="M-64 -70 Q0 -130 74 -60 Q104 20 60 92 Q-10 130 -70 84 Q-110 10 -64 -70Z" fill={DaD} stroke={LINE} strokeWidth={10} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${56 - i * 36} ${-22 + i * 4} Q${62 - i * 38} ${40 + mo * 22} ${40 - i * 34} ${76 + mo * 56}`} stroke={LINE} strokeWidth={43} fill="none" strokeLinecap="round" />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${56 - i * 36} ${-22 + i * 4} Q${62 - i * 38} ${40 + mo * 22} ${40 - i * 34} ${76 + mo * 56}`} stroke={DaD} strokeWidth={28} fill="none" strokeLinecap="round" />)}
          <path d="M-60 -30 Q-96 20 -40 60" stroke={LINE} strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M-60 -30 Q-96 20 -40 60" stroke={DaD} strokeWidth={27} fill="none" strokeLinecap="round" />
          {!vat && <path d="M-20 130 q10 60 -20 110 M20 136 q20 50 10 100" stroke="#B09C74" strokeWidth={10} fill="none" />}
        </g>
      ))}
      {vat && <path d={`M${330} 1330 Q540 ${1180 + mo * 190} ${750} 1330 L760 1400 Q540 ${1270 + mo * 180} 320 1400Z`} fill="#E6D6B4" stroke={LINE} strokeWidth={8} />}
    </g>
  );
};
/** bà Dịu lau mặt cho Bảo bằng chiếc khăn trắng */
const LauMat: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 60, 74, 100], [0, 0, 0, 1], clamp), x = Math.sin(f / 9) * 46 * (1 - k);
  return (
    <g>
      <rect width={W} height={H} fill="#241A14" />{Array.from({ length: 12 }).map((_, i) => <g key={i}><circle cx={40 + i * 94} cy={330 + (i % 3) * 46} r={56} fill="#3A2A20" /><rect x={-20 + i * 94} y={380 + (i % 3) * 46} width={120} height={400} rx={40} fill={i % 2 ? "#33261E" : "#2C2420"} /></g>)}<rect y={1150} width={W} height={780} fill="#4A382E" /><Quang x={70} y={460} r={760} k={1.2} /><Quang x={1020} y={520} r={700} k={1} />
      <Nguoi who="bao" x={440} y={2260} size={1720} e={k > 0.6 ? "sad" : "cry"} seed={1} loc="brightness(0.9) sepia(0.12)" />
      <g transform={`translate(${610 + x + k * 300} ${870 + Math.cos(f / 9) * 18 + k * 520})`}>
        <path d="M-130 -70 Q-60 -120 40 -84 Q110 -60 96 20 Q120 150 70 290 Q30 260 0 300 Q-40 250 -80 270 Q-70 120 -120 50 Q-160 0 -130 -70Z" fill="#F8F5EC" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><path d="M-40 40 Q-30 150 -44 240 M30 50 Q44 160 30 260" stroke="#BFB8A8" strokeWidth={8} fill="none" />
        <Tay x={30} y={-20} r={24} s={1.02} da={DaD} ao="#D9C6A2" cau={0.45} gay />
      </g>
    </g>
  );
};

/** Bảo dập đầu xuống đá: nhìn từ trước mặt, chỉ thấy đỉnh đầu, lưng và hai bàn tay chống đất */
const DapDau: React.FC = () => {
  const f0 = useCurrentFrame(), f = f0 - 82;
  // ba giây đầu: Bảo chớp mắt, lại là chính mình; rồi mới dập đầu
  if (f < 0) return <g>{VV_SONG.votVongBenNguoc.render("im")}<Nguoi who="bao" x={540} y={2130} size={1300} e={f0 < 30 ? "neutral" : "surprised"} seed={1} /></g>;
  const n = interpolate(f, [0, 16, 34, 46, 64, 76], [-190, -190, 0, -110, 0, 0], clamp); // ngẩng → dập → ngẩng → dập rồi ở lại
  const tay = (k: number) => <g key={k} transform={`translate(${540 + k * 330} 1270) scale(${k} 1)`} strokeLinecap="round"><path d="M-40 -60 Q40 -250 -60 -420" stroke={LINE} strokeWidth={150} fill="none" /><path d="M-40 -60 Q40 -250 -60 -420" stroke="#A8452E" strokeWidth={132} fill="none" /><ellipse cx={-34} cy={6} rx={78} ry={62} fill={DaB} stroke={LINE} strokeWidth={10} />{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${-80 + i * 32} 20 L${-104 + i * 42} ${100 - Math.abs(i - 1.5) * 12}`} stroke={LINE} strokeWidth={40} /><path d={`M${-80 + i * 32} 20 L${-104 + i * 42} ${100 - Math.abs(i - 1.5) * 12}`} stroke={DaB} strokeWidth={25} /></g>)}<path d="M-104 -4 L-150 40" stroke={LINE} strokeWidth={42} /><path d="M-100 -4 L-150 40" stroke={DaB} strokeWidth={27} /></g>;
  return (
    <g>
      <rect width={W} height={H} fill="#54433A" /><rect width={W} height={620} fill="#1C1614" />
      {Array.from({ length: 9 }).map((_, i) => <g key={i}><rect x={-30 + i * 130} y={250 + (i % 2) * 30} width={112} height={380} rx={36} fill={i % 2 ? "#2E2620" : "#28211E"} /></g>)}
      <path d="M-20 620 H1100" stroke={LINE} strokeWidth={9} />{[760, 1010, 1420].map((y, i) => <g key={y}><path d={`M-20 ${y} H1100`} stroke="#2E221C" strokeWidth={10 + i * 2} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${120 + k * 300 + (i % 2) * 140} ${y} l${(120 + k * 300 - 540) * 0.2} ${[250, 410, 520][i]}`} stroke="#2E221C" strokeWidth={10} />)}</g>)}
      <Quang x={60} y={620} r={720} k={1.1} /><Quang x={1020} y={620} r={720} k={1.1} />
      <ellipse cx={540} cy={1330} rx={470} ry={90} fill="#000" opacity={0.35} />
      <g transform={`translate(0 ${n * 0.45})`}><path d="M210 1230 Q190 760 400 640 Q540 590 680 640 Q890 760 870 1230 Q540 1320 210 1230Z" fill="#A8452E" stroke={LINE} strokeWidth={11} /><path d="M540 640 V900 M330 820 Q300 960 320 1120 M750 820 Q780 960 760 1120" stroke="#7E3020" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
      {tay(-1)}{tay(1)}
      <g transform={`translate(540 ${1120 + n})`}>
        <path d={`M-196 40 Q-214 -190 0 -206 Q214 -190 196 40 Q170 176 0 ${190} Q-170 176 -196 40Z`} fill="#17131A" stroke={LINE} strokeWidth={10} />
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 56 - 30} ${-168 + Math.abs(i) * 22} l${i * 14 + 20} -74 l${38 - i * 4} 78Z`} fill="#17131A" stroke={LINE} strokeWidth={6} strokeLinejoin="round" />)}
        {[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 14} -60 Q${i * 60} 20 ${i * 66} 130`} stroke="#4A4250" strokeWidth={9} fill="none" strokeLinecap="round" />)}<circle cy={-64} r={10} fill="#4A4250" />
        {[-1, 1].map((k) => <ellipse key={k} cx={k * 204} cy={30} rx={26} ry={40} fill={DaB} stroke={LINE} strokeWidth={9} />)}
      </g>
      {n > -8 && f > 30 && <g stroke="#E8D8B8" strokeWidth={9} strokeLinecap="round" opacity={0.5}>{[-1, 1].map((k) => <path key={k} d={`M${540 + k * 210} 1330 l${k * 46} 22 M${540 + k * 190} 1356 l${k * 30} 36`} />)}</g>}
    </g>
  );
};

/** hộp quạt phủ bụi: "Cho mẹ" */
const HopQuat: React.FC = () => {
  const f = useCurrentFrame();
  const mo = interpolate(f, [16, 52], [0, 1], clamp);
  return (
    <g>
      <MatGo c={["#B07A48", "#8A5A30"]} /><path d="M0 0 H620 L1080 900 V1920 H700Z" fill="#FFF4C8" opacity={0.26} />
      <ellipse cx={550} cy={1400} rx={460} ry={80} fill="#000" opacity={0.3} />
      <g transform="translate(540 900)" strokeLinejoin="round">
        {/* quạt ló ra khỏi nắp */}
        <g transform="translate(0 -330) scale(1.75)"><circle r={122} fill="#E4F4FA" stroke={LINE} strokeWidth={6} /><g transform={`rotate(${20 + f * 0.5})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 0 Q-54 -26 -40 -92 Q14 -114 38 -60 Q32 -20 0 0Z" fill="#4AA8D8" stroke={LINE} strokeWidth={5} transform={`rotate(${a})`} />)}</g>{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M0 0 L${Math.cos(i * 0.3927) * 120} ${Math.sin(i * 0.3927) * 120}`} stroke="#7A98A6" strokeWidth={3} />)}<circle r={82} fill="none" stroke="#7A98A6" strokeWidth={3} /><circle r={26} fill="#F4F4F0" stroke={LINE} strokeWidth={5} /></g>
        <path d="M-400 -240 L-470 -360 L-120 -330 L-60 -240Z M400 -240 L490 -350 L150 -330 L60 -240Z" fill="#DDB074" stroke={LINE} strokeWidth={9} />
        <rect x={-400} y={-240} width={800} height={720} fill="#C8935A" stroke={LINE} strokeWidth={11} /><path d="M-400 -240 H400 V-190 H-400Z" fill="#A8763E" opacity={0.55} /><path d="M-400 330 H400" stroke="#A8763E" strokeWidth={9} />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-370 + i * 57} -180 V470`} stroke="#B88448" strokeWidth={4} opacity={0.6} />)}
        <g transform="translate(0 110) rotate(-4)"><rect x={-270} y={-160} width={540} height={300} fill="#000" opacity={0.2} transform="translate(10 12)" /><rect x={-270} y={-160} width={540} height={300} fill="#FFFBE8" stroke={LINE} strokeWidth={7} /><path d="M-270 -60 H270 M-270 30 H270" stroke="#A8C4E0" strokeWidth={4} />
          <text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={136} fill="#2446A0" textLength={450} lengthAdjust="spacingAndGlyphs">Cho mẹ</text>
          {[[-270, -160, -38], [270, -160, 38], [-270, 140, 38], [270, 140, -38]].map(([x, y, r], i) => <rect key={i} x={x - 62} y={y - 20} width={124} height={40} fill="#F0E0A0" opacity={0.78} stroke="#B8A050" strokeWidth={3} transform={`rotate(${r} ${x} ${y})`} />)}</g>
        {/* lớp bụi, tay chú Hòa vừa lau một vệt */}
        <path d="M-400 -240 H400 V-120 Q200 -90 0 -124 T-400 -110Z" fill="#EFE8DA" opacity={0.62} /><path d="M-400 480 V250 Q-330 300 -250 380 Q-150 440 0 430 T400 400 V480Z" fill="#EFE8DA" opacity={0.5} />
      </g>
      <g transform={`translate(${interpolate(mo, [0, 1], [0, 330])} ${mo * 330})`} opacity={interpolate(f, [50, 70], [1, 0], clamp)}><Tay x={620} y={940} r={30} s={1.15} da="#B8845C" ao="#3E6E8A" cau={0.2} /></g>
      {Array.from({ length: 34 }).map((_, i) => { const u = (r01(i, 55) + f / 260) % 1; return <circle key={i} cx={120 + r01(i, 56) * 860 + Math.sin(f / 22 + i) * 24} cy={1250 - u * 900} r={3 + r01(i, 57) * 5} fill="#FFFDF0" opacity={0.7 * Math.sin(u * 3.14)} />; })}
    </g>
  );
};
/** ba cái bát trên mâm giỗ, nhìn gần; chỗ thứ ba để trống người */
const BaBat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#E2C68A" />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${i * 58} -20 L${540 + (i * 58 - 540) * 1.6} 1940`} stroke="#C0A060" strokeWidth={6} />)}<path d="M-20 190 H1100" stroke="#B8402E" strokeWidth={22} /><path d="M-20 240 H1100" stroke="#B8402E" strokeWidth={8} />
      <g transform="translate(500 940) scale(1.62)"><MamGio x={0} y={0} /></g>
      <Quang x={500} y={240} r={980} k={1.1} c="#FFC870" /><rect width={W} height={H} fill="#3A1E10" opacity={0.16} />
      <Quang x={872} y={860} r={270} k={0.5 + 0.12 * Math.sin(f / 16)} c="#FFE0A0" />
    </g>
  );
};
const BienCan: React.FC = () => (<g><SongCanh gio="trua" yH={760} yD={H} /><path d="M-20 1380 Q540 1290 1100 1390 V1940 H-20Z" fill="#8CC85A" stroke={LINE} strokeWidth={8} /><BienGo x={540} y={1480} s={2.35} /></g>);

const CAN: Record<string, [string, React.FC]> = {
  so120: ["giấy tính tiền lễ vớt vong, con số 120 triệu khoanh đỏ", So120], kichBan: ["tờ kịch bản chép tay cho người đóng vong", () => <KichBan />], kichBanNuoc: ["nước chè sánh ra, nhòe chữ “mẹ” trên kịch bản", () => <KichBan nuoc />],
  ao: ["áo đồng phục buộc ở đầu dây trắng, thả xuống nước đêm", AoBuocDay], chanCuoc: ["chân thầy cúng lén giật sợi cước buộc vào dây", ChanCuoc], chanLui: ["chân thầy đứng im rồi lùi, dây trắng tự giật", ChanLui],
  khanDat: ["khăn trắng, kịch bản, hai triệu bạc trên bậc đá", KhanDat], coTay: ["dây trắng tự quấn vào cổ tay thầy", CoTay], namTay: ["hai nắm tay bà Dịu", () => <NamTay />], vatAo: ["bà Dịu buông vạt áo đang nắm", () => <NamTay vat />], lauMat: ["bà Dịu lau mặt cho Bảo bằng khăn trắng rồi buông tay", LauMat],
  dapDau: ["Bảo dập đầu xuống đá, hai tay chống đất", DapDau],
  hop: ["hộp quạt phủ bụi dán giấy “Cho mẹ”", HopQuat], baBat: ["ba cái bát trên mâm giỗ", BaBat], bien: ["biển gỗ: Chỗ này nước xoáy. Đừng tắm.", BienCan],
};

export const VV_BACKGROUNDS: typeof VV_SONG = {
  ...VV_SONG,
  votVongNgo: { label: "(Vớt vong) Sân gạch nhà bà Dịu nhìn ra cổng sắt, giàn hoa giấy, ngoài là đê và sông (ngồi sân sit x≈0.4 y≈1760 size 620; đứng ở cổng x≈0.5 y≈1400 size 560)", variants: { trua: "trưa hè", chieu: "chiều tối", may: "ngày u ám", rau: "rổ rau muống", dong: "cổng đóng", ngoai: "Bảo đứng ngoài cổng", den: "đèn trong nhà hắt ra" }, render: (v) => <Ngo variant={v} /> },
  votVongNha: { label: "(Vớt vong) Gian nhà bà Dịu: ban thờ có ảnh Tú, cửa sổ song nhìn ra vườn (đứng y≈1700 size 700; sau bàn sit y≈1600)", variants: { tang: "ban thờ chính giữa, rèm trắng", gio: "đêm giỗ: chiếu, mâm ba bát, quạt nhỏ quay (ngồi sit x≈0.2 y≈1640)" }, render: (v) => <Nha variant={v} /> },
  votVongVuon: { label: "(Vớt vong) Mảnh vườn sau nhà: chuối, luống rau, cọc dây đỏ, biển ĐÃ BÁN (đứng y≈1800)", render: () => <Vuon /> },
  votVongQuan: { label: "(Vớt vong) Quán nước ven đê buổi tối: mái bạt, bóng điện, bàn thấp có tờ kịch bản (ngồi hai bên sit x≈0.22/0.8 y≈1640 size 680)", render: () => <Quan /> },
  votVongHoa: { label: "(Vớt vong) Nhà chú Hòa bỏ không cả năm: tủ đứng phủ bụi, ghế phủ vải, nắng xiên (đứng x≈0.3 y≈1720 size 800)", variants: { hop: "hộp quạt trên nóc tủ" }, render: (v) => <NhaHoa variant={v} /> },
  votVongTapBoi: { label: "(Vớt vong) Ao cạn: Bảo dạy trẻ con tập bơi, thân chuối, dãy dép xếp trên bờ (không đặt thêm người)", render: () => <TapBoi /> },
  votVongNgoi: { label: "(Vớt vong) Bà Dịu ngồi bến quay lưng: nắng, mưa, đêm, sương, tóc bạc dần", variants: { n46: "n<số>: số khung mỗi mùa" }, render: (v) => <NgoiBen variant={v} /> },
  votVongCan: { label: "(Vớt vong) Ảnh cận", variants: Object.fromEntries(Object.entries(CAN).map(([k, v]) => [k, v[0]])), render: (v) => { const C = CAN[(v ?? "so120").split(" ")[0]]?.[1] ?? So120; return <C />; } },
};
