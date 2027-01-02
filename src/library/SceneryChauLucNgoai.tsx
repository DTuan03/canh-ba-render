import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Chen } from "./ChauLucDo";
import { Glow } from "./Scenery12";

/* Cảnh ngoài nhà của tập "canh-hau-chau-luc" (15/12/2026). Đăng ký ở SceneryChauLuc.tsx. */
const FV = "Be Vietnam Pro, Arial";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Troi: React.FC<{ id: string; a: string; b: string; h?: number }> = ({ id, a, b, h = H }) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></linearGradient></defs>
    <rect width={W} height={h} fill={`url(#${id})`} />
  </g>
);
const May: React.FC<{ x: number; y: number; s?: number; c?: string; v?: number }> = ({ x, y, s = 1, c = "#FFF", v = 0.2 }) => {
  const f = useCurrentFrame();
  return <path d="M-130 20 Q-140 -24 -84 -24 Q-60 -78 -4 -56 Q42 -92 78 -42 Q138 -42 134 20Z" transform={`translate(${x + f * v} ${y}) scale(${s})`} fill={c} opacity={0.85} />;
};

/* ---------- BÃI GỖ ---------- */
export const ChauLucBai: React.FC = () => {
  const f = useCurrentFrame();
  const khuc = (x: number, y: number, r: number, i: number) => (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r={r} fill="#7A4A2A" stroke={LINE} strokeWidth={5} />
      <circle cx={x} cy={y} r={r * 0.84} fill={i % 3 ? "#E2AE70" : "#D6985A"} />
      {[0.62, 0.4, 0.18].map((k) => <circle key={k} cx={x + r * 0.05} cy={y} r={r * k} fill="none" stroke="#A86A38" strokeWidth={4} />)}
      <path d={`M${x} ${y} l${r * 0.6} ${-r * 0.3}`} stroke="#A86A38" strokeWidth={3} />
    </g>
  );
  return (
    <g>
      <Troi id="clBaiT" a="#6FB4DC" b="#F4E6BE" h={1200} />
      <circle cx={880} cy={250} r={84} fill="#FFF3B8" />
      <circle cx={880} cy={250} r={150} fill="#FFF3B8" opacity={0.3} />
      <May x={180} y={300} /><May x={560} y={420} s={0.7} />
      {/* đồi bạch đàn xa */}
      <path d="M0 880 Q200 740 460 820 Q700 720 1080 850 V1200 H0Z" fill="#8DB48A" />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`translate(${20 + i * 70} ${850 + ((i * 37) % 50)})`}>
          <line y2={-120} stroke="#D8CFC0" strokeWidth={6} /><ellipse cy={-140} rx={24} ry={58} fill="#5F9468" />
        </g>
      ))}
      {/* lán tôn xẻ gỗ */}
      <rect x={40} y={830} width={26} height={380} fill="#6B4A34" stroke={LINE} strokeWidth={4} />
      <rect x={404} y={830} width={26} height={380} fill="#6B4A34" stroke={LINE} strokeWidth={4} />
      <path d="M-20 840 L220 720 L480 840 L480 872 L-20 872Z" fill="#C86A48" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={10 + i * 44} y1={868} x2={120 + i * 20} y2={772} stroke="#9A4A30" strokeWidth={4} />)}
      <rect x={96} y={1040} width={290} height={40} fill="#7E8C92" stroke={LINE} strokeWidth={4} />
      {[120, 344].map((x) => <rect key={x} x={x} y={1080} width={22} height={130} fill="#5E6A70" stroke={LINE} strokeWidth={4} />)}
      <g transform={`rotate(${f * 9} 240 1036)`}>
        <circle cx={240} cy={1036} r={66} fill="#D4DCE0" stroke={LINE} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M232 972 l14 -12 l4 14Z" fill="#AEB8BE" transform={`rotate(${i * 30} 240 1036)`} />)}
      </g>
      <circle cx={240} cy={1036} r={14} fill="#5E6A70" />
      {/* xe tải chở gỗ */}
      <g transform="translate(560 0)">
        <rect x={10} y={1090} width={420} height={36} fill="#4A5258" stroke={LINE} strokeWidth={5} />
        {[[60, 1052], [134, 1052], [208, 1052], [282, 1052], [97, 988], [171, 988], [245, 988], [134, 924], [208, 924]].map(([x, y], i) => khuc(x, y, 38, i))}
        {[16, 320].map((x) => <rect key={x} x={x} y={890} width={12} height={206} fill="#38424A" />)}
        <path d="M340 1126 V890 H440 Q486 900 500 1000 L520 1020 V1126Z" fill="#2F7AA8" stroke={LINE} strokeWidth={6} />
        <path d="M370 920 H432 Q458 930 468 1000 H370Z" fill="#CFE6F0" stroke={LINE} strokeWidth={4} />
        {[80, 170, 440].map((x) => <g key={x}><circle cx={x} cy={1150} r={52} fill="#2A2A30" stroke={LINE} strokeWidth={5} /><circle cx={x} cy={1150} r={22} fill="#B8BEC4" /></g>)}
      </g>
      <rect y={1196} width={W} height={H - 1196} fill="#D9B27C" />
      <path d="M0 1200 Q300 1180 560 1210 T1080 1196 V1260 Q700 1250 400 1270 T0 1250Z" fill="#C2945C" />
      {/* đống gỗ gần, trái */}
      <g>{[[40, 1420], [150, 1420], [260, 1420], [94, 1326], [204, 1326]].map(([x, y], i) => khuc(x, y, 58, i))}</g>
      {/* mùn cưa, vết bánh xe, vỏ cây */}
      <path d="M0 1640 Q500 1560 1080 1650 M0 1700 Q500 1620 1080 1712" stroke="#A87E4A" strokeWidth={14} fill="none" opacity={0.6} strokeDasharray="40 16" />
      {Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${(i * 137) % W} ${1500 + ((i * 83) % 400)} l${10 + (i % 4) * 6} ${4 - (i % 3) * 4}`} stroke={i % 2 ? "#F0D29A" : "#8A5A30"} strokeWidth={6} strokeLinecap="round" />)}
      {Array.from({ length: 14 }).map((_, i) => { const t = ((f * 2 + i * 20) % 90) / 90; return <circle key={i} cx={280 + t * 260} cy={1010 - t * 120 + i * 6} r={4} fill="#F6DDA6" opacity={1 - t} />; })}
      <path d="M1080 300 L1080 900 L300 1920 L0 1920 L0 1700Z" fill="#FFF3C0" opacity={0.14} />
    </g>
  );
};

/* ---------- CỔNG CƠ QUAN ---------- */
export const ChauLucCoQuan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Troi id="clCqT" a="#79BCE6" b="#EAF4F0" h={1300} />
      <May x={160} y={240} s={0.8} /><May x={720} y={180} />
      {/* nhà hai tầng vàng */}
      <rect x={120} y={520} width={840} height={720} fill="#F0C460" stroke={LINE} strokeWidth={6} />
      <rect x={90} y={486} width={900} height={46} fill="#E0A840" stroke={LINE} strokeWidth={6} />
      <path d="M420 486 L540 410 L660 486Z" fill="#F0C460" stroke={LINE} strokeWidth={6} />
      <path d="M540 428 l8 18 19 2 -14 13 4 19 -17 -10 -17 10 4 -19 -14 -13 19 -2Z" fill="#D8352E" />
      {[590, 850].map((y) => [170, 330, 660, 820].map((x) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={100} height={156} fill="#7FB0B8" stroke={LINE} strokeWidth={5} />
          <path d={`M${x} ${y} L${x + 60} ${y} L${x} ${y + 90}Z`} fill="#D6EEF2" opacity={0.7} />
          <line x1={x + 50} y1={y} x2={x + 50} y2={y + 156} stroke={LINE} strokeWidth={4} />
          <path d={`M${x - 22} ${y} L${x - 2} ${y} L${x - 2} ${y + 156} L${x - 22} ${y + 146}Z M${x + 122} ${y} L${x + 102} ${y} L${x + 102} ${y + 156} L${x + 122} ${y + 146}Z`} fill="#3F8A6A" stroke={LINE} strokeWidth={4} />
        </g>
      )))}
      <rect x={470} y={900} width={140} height={340} fill="#5A8A90" stroke={LINE} strokeWidth={6} />
      <line x1={540} y1={900} x2={540} y2={1240} stroke={LINE} strokeWidth={5} />
      {/* cột cờ */}
      <line x1={886} y1={1240} x2={886} y2={300} stroke="#D8DCE0" strokeWidth={10} />
      <path d={`M886 310 Q940 ${296 + Math.sin(f / 8) * 10} 990 ${314 + Math.sin(f / 8) * 8} T1050 312 V392 Q990 ${390 + Math.sin(f / 8 + 1) * 8} 886 392Z`} fill="#D8352E" stroke={LINE} strokeWidth={4} />
      <path d="M962 330 l6 14 15 2 -11 10 3 15 -13 -8 -13 8 3 -15 -11 -10 15 -2Z" fill="#FFE24A" />
      {/* tường rào, trụ cổng, băng rôn */}
      <rect y={1120} width={290} height={170} fill="#E8B850" stroke={LINE} strokeWidth={5} />
      <rect x={790} y={1120} width={290} height={170} fill="#E8B850" stroke={LINE} strokeWidth={5} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={(i < 5 ? 14 : 820 - 250) + i * 50} y={1050} width={10} height={76} fill="#3F6A7A" />)}
      {[290, 730].map((x) => <g key={x}><rect x={x} y={860} width={62} height={430} fill="#F4D27A" stroke={LINE} strokeWidth={6} /><rect x={x - 12} y={836} width={86} height={30} fill="#D89A3A" stroke={LINE} strokeWidth={5} /></g>)}
      <path d={`M352 800 Q540 ${824 + Math.sin(f / 20) * 5} 730 800 L730 884 Q540 ${908 + Math.sin(f / 20) * 5} 352 884Z`} fill="#D8352E" stroke={LINE} strokeWidth={5} />
      <text x={541} y={865} fontSize={37} fontWeight={800} textAnchor="middle" fill="#FFE24A" fontFamily={FV}>THI ĐUA QUÝ BỐN</text>
      {/* cánh cổng sắt đẩy */}
      <g stroke="#3F6A7A" strokeWidth={8} fill="none">
        <path d="M600 1020 H730 M600 1270 H730" />
        {[606, 636, 666, 696, 724].map((x) => <line key={x} x1={x} y1={1000} x2={x} y2={1280} />)}
      </g>
      <rect y={1284} width={W} height={60} fill="#C8C2B4" stroke={LINE} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 130} y={1300} width={64} height={44} fill={i % 2 ? "#D8352E" : "#F4F0E6"} opacity={0.75} />)}
      <rect y={1344} width={W} height={H - 1344} fill="#A7A39C" />
      {[1420, 1530, 1690].map((y, i) => <path key={y} d={`M0 ${y} Q540 ${y - 14} 1080 ${y}`} stroke="#8C8880" strokeWidth={4 + i} fill="none" />)}
      {/* cây bàng lớn trước cổng, bóng râm */}
      <ellipse cx={170} cy={1500} rx={330} ry={64} fill="#5E5A58" opacity={0.4} />
      <path d="M96 1500 Q126 1120 84 700 L150 700 Q168 1120 200 1500Z" fill="#7A5A44" stroke={LINE} strokeWidth={6} />
      {[[60, 700, 190], [230, 640, 150], [60, 540, 160], [280, 780, 110]].map(([x, y, r], i) => <ellipse key={i} cx={x + Math.sin(f / 30 + i) * 4} cy={y} rx={r} ry={r * 0.52} fill={i % 2 ? "#5FA65A" : "#468C4E"} stroke={LINE} strokeWidth={5} />)}
      {[[30, 670], [140, 710], [230, 620], [80, 520], [290, 770]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q20 -34 44 -8 q-12 26 -44 8Z`} fill={i % 2 ? "#D86A3A" : "#8CC870"} stroke={LINE} strokeWidth={3} />)}
      {/* xe ôm đợi */}
      <g transform="translate(900 1500)">
        {[-76, 76].map((x) => <g key={x}><circle cx={x} r={44} fill="none" stroke="#2A2A30" strokeWidth={14} /><circle cx={x} r={10} fill="#888" /></g>)}
        <path d="M-80 -20 Q-60 -84 10 -76 L60 -76 L76 -10 L20 4 L-40 0Z" fill="#C8382E" stroke={LINE} strokeWidth={5} />
        <path d="M-90 -86 Q-40 -110 20 -84 L20 -70 L-84 -70Z" fill="#2A2A30" stroke={LINE} strokeWidth={4} />
        <path d="M60 -76 L46 -134 L86 -146" stroke={LINE} strokeWidth={8} fill="none" />
        <path d="M-70 -112 Q-40 -152 -10 -112Z" fill="#3F8A6A" stroke={LINE} strokeWidth={4} />
      </g>
      <path d="M700 0 L1080 0 L1080 500 L420 1920 L0 1920Z" fill="#FFF6D0" opacity={0.1} />
    </g>
  );
};

/* ---------- NGÕ TRỌ VEN ĐƯỜNG TÀU / ĐƯỜNG TÀU CHIỀU ---------- */
export const ChauLucNgo: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  if (variant.includes("chieu")) {
    // đường ray chạy tít về mặt trời
    const tl = (y: number) => (y - 900) / (H - 900);
    return (
      <g>
        <Troi id="clNgoC" a="#5A5A96" b="#FFB25C" h={930} />
        <circle cx={540} cy={850} r={120} fill="#FFE7A0" />
        <circle cx={540} cy={850} r={230} fill="#FFD27A" opacity={0.35} />
        <May x={200} y={420} c="#E89A86" /><May x={800} y={330} s={1.2} c="#C87E90" /><May x={620} y={580} s={0.7} c="#FFC890" />
        <path d="M0 900 Q160 800 330 880 Q420 850 480 900 H600 Q760 810 900 870 Q1010 830 1080 880 V960 H0Z" fill="#5A4A72" />
        <rect y={900} width={W} height={H - 900} fill="#B8824E" />
        {/* ruộng hai bên */}
        <path d="M0 930 L470 910 L120 1920 H0Z" fill="#8E8A44" /><path d="M1080 930 L610 910 L960 1920 H1080Z" fill="#A08E48" />
        {Array.from({ length: 26 }).map((_, i) => { const y = 960 + i * i * 1.35, k = tl(y), d = i % 2 ? 1 : -1; return <path key={i} d={`M${540 + d * (110 + k * 420 + (i % 3) * 40)} ${y} q${4 + Math.sin(f / 14 + i) * 6} ${-30 - k * 60} ${14 * d} ${-40 - k * 90}`} stroke="#D8B45C" strokeWidth={4 + k * 8} fill="none" strokeLinecap="round" />; })}
        {/* nền đá */}
        <path d="M500 905 L580 905 L930 1920 L150 1920Z" fill="#8A7670" />
        {Array.from({ length: 15 }).map((_, i) => { const y = 915 + Math.pow(i, 2.05) * 4.4, k = tl(y); return <rect key={i} x={540 - 36 - k * 300} y={y} width={72 + k * 600} height={7 + k * 30} fill="#5A3E34" stroke="#3A2622" strokeWidth={2 + k * 3} />; })}
        <path d="M522 905 L528 905 L356 1920 L318 1920Z M552 905 L558 905 L762 1920 L724 1920Z" fill="#E8C8A0" stroke="#4A3430" strokeWidth={3} />
        {/* cột điện báo */}
        {[[820, 1500, 1], [708, 1210, 0.55], [650, 1060, 0.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-10} y={-760} width={20} height={760} fill="#4A3644" /><rect x={-80} y={-720} width={160} height={14} fill="#4A3644" /></g>)}
        <path d="M0 620 Q500 800 740 780 Q700 870 692 800 M740 780 Q1000 700 1080 600" stroke="#3A2A3A" strokeWidth={4} fill="none" opacity={0.6} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${250 + i * 70 + f * 0.6} ${560 + (i % 2) * 36} q12 ${-14 + Math.sin(f / 5 + i) * 8} 24 0 q12 ${-14 + Math.sin(f / 5 + i) * 8} 24 0`} stroke="#3A2A4A" strokeWidth={5} fill="none" />)}
        <rect width={W} height={H} fill="#FF9A4A" opacity={0.08} />
      </g>
    );
  }
  return (
    <g>
      <Troi id="clNgoN" a="#8FC4DC" b="#E6EEDC" h={1000} />
      <May x={240} y={260} /><May x={800} y={340} s={0.7} />
      <path d="M0 780 Q300 700 600 770 T1080 740 V1230 H0Z" fill="#9AC09A" />
      <path d="M740 1060 Q900 1020 1080 1050 V1230 H740Z" fill="#7FAE78" stroke={LINE} strokeWidth={4} />
      {/* dãy phòng trọ */}
      <rect x={-10} y={640} width={770} height={580} fill="#E6D2B4" stroke={LINE} strokeWidth={6} />
      <path d="M-20 650 L-20 590 L790 560 L810 650Z" fill="#8FA0A8" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={10 + i * 50} y1={588 - i * 1.6} x2={12 + i * 50} y2={648} stroke="#6A7A84" strokeWidth={4} />)}
      {[40, 400].map((x, k) => (
        <g key={x}>
          <rect x={x} y={790} width={150} height={430} fill={k ? "#4E8AA0" : "#3A2A22"} stroke={LINE} strokeWidth={6} />
          {!k && <g><rect x={x + 10} y={800} width={130} height={410} fill="#6A5440" /><rect x={x + 10} y={1080} width={130} height={130} fill="#C86A7A" stroke={LINE} strokeWidth={4} /><circle cx={x + 74} cy={850} r={16} fill="#FFE9A0" /></g>}
          <rect x={x + 180} y={800} width={130} height={150} fill="#8FB8C0" stroke={LINE} strokeWidth={5} />
          {[0, 1, 2].map((i) => <line key={i} x1={x + 212 + i * 33} y1={800} x2={x + 212 + i * 33} y2={950} stroke={LINE} strokeWidth={4} />)}
          <text x={x + 75} y={770} fontSize={34} fontWeight={800} fill="#8A3A2A" textAnchor="middle" fontFamily={FV}>{k ? "P.5" : "P.4"}</text>
        </g>
      ))}
      {/* dây phơi đồ trẻ con */}
      <path d="M200 1000 Q420 1040 640 996" stroke={LINE} strokeWidth={4} fill="none" />
      {[[270, "#F2B8C4"], [350, "#FFF"], [430, "#B8DCE8"], [520, "#F6E08A"]].map(([x, c], i) => <path key={i} d={`M${Number(x) - 26} 1020 h52 l8 18 -14 8 v36 h-40 v-36 l-14 -8Z`} transform={`rotate(${Math.sin(f / 14 + i) * 5} ${x} 1016)`} fill={String(c)} stroke={LINE} strokeWidth={4} />)}
      <rect y={1216} width={W} height={60} fill="#C0B49C" stroke={LINE} strokeWidth={4} />
      {/* đường tàu chạy ngang */}
      <rect y={1276} width={W} height={160} fill="#8C8078" />
      {Array.from({ length: 60 }).map((_, i) => <ellipse key={i} cx={(i * 91) % W} cy={1290 + ((i * 53) % 136)} rx={12} ry={7} fill={i % 2 ? "#A89C92" : "#6E645E"} />)}
      {Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${i * 78} 1296 h34 l-10 120 h-42Z`} fill="#6A4A3A" stroke={LINE} strokeWidth={3} />)}
      {[1308, 1388].map((y) => <g key={y}><rect y={y} width={W} height={14} fill="#B8BEC4" stroke={LINE} strokeWidth={4} /><rect y={y + 2} width={W} height={4} fill="#F0F4F6" /></g>)}
      <rect y={1436} width={W} height={H - 1436} fill="#C8B48E" />
      {[1500, 1620, 1780].map((y) => <path key={y} d={`M0 ${y} q270 -22 540 0 t540 0`} stroke="#A8946E" strokeWidth={6} fill="none" opacity={0.6} />)}
      {/* đèn tín hiệu, barie */}
      <g transform="translate(920 1460)">
        <rect x={-14} y={-760} width={28} height={760} fill="#E8E4DA" stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-14} y={-700 + i * 170} width={28} height={80} fill="#D8352E" />)}
        <path d="M-96 -800 L96 -680 M96 -800 L-96 -680" stroke={LINE} strokeWidth={44} /><path d="M-96 -800 L96 -680 M96 -800 L-96 -680" stroke="#F4F0E6" strokeWidth={34} />
        <rect x={-80} y={-640} width={160} height={74} rx={20} fill="#2A2A30" stroke={LINE} strokeWidth={5} />
        {[-38, 38].map((x, i) => <circle key={x} cx={x} cy={-603} r={24} fill={Math.floor(f / 12) % 2 === i ? "#FF4A3A" : "#5A1E1A"} />)}
        <g transform={`rotate(${64 + Math.sin(f / 20) * 2} -20 -190)`}><rect x={-620} y={-206} width={620} height={26} fill="#F4F0E6" stroke={LINE} strokeWidth={5} transform="rotate(0)" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-600 + i * 120} y={-204} width={56} height={22} fill="#D8352E" />)}</g>
        <rect x={-46} y={-240} width={70} height={110} fill="#E8B83A" stroke={LINE} strokeWidth={5} />
      </g>
      <path d="M0 200 L0 800 L800 1920 L1080 1920 L1080 1700Z" fill="#FFF4CC" opacity={0.13} />
    </g>
  );
};

/* ---------- NHÀ VEN ĐƯỜNG TÀU, ĐÊM ---------- */
export const ChauLucNha: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const has = (k: string) => variant.split(/\s+/).includes(k);
  const xe = has("xe"), rem = has("rem") || xe;
  return (
    <g>
      <Troi id="clNhaT" a="#12234A" b="#3E6A94" h={1300} />
      {Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 127) % 760} r={i % 5 ? 2.4 : 4} fill="#E6F0FF" opacity={0.5 + Math.sin(f / 13 + i) * 0.35} />)}
      <circle cx={850} cy={270} r={84} fill="#F2F6FF" /><circle cx={850} cy={270} r={170} fill="#CFE0FF" opacity={0.18} />
      <circle cx={826} cy={250} r={16} fill="#D4DEF0" /><circle cx={876} cy={294} r={12} fill="#D4DEF0" />
      <May x={240} y={330} c="#5E82AC" /><May x={680} y={450} s={0.8} c="#4E729C" />
      <path d="M0 860 Q220 740 480 830 Q740 730 1080 840 V1200 H0Z" fill="#24466A" />
      {/* tre, cau sau nhà */}
      {[[70, 900], [980, 880], [130, 940]].map(([x, y], i) => (
        <g key={i} transform={`rotate(${Math.sin(f / 40 + i) * 1.4} ${x} 1200)`}>
          <path d={`M${x} 1200 Q${x - 8} 1000 ${x} ${y - 290}`} stroke="#2E4A58" strokeWidth={20} fill="none" />
          {[-70, -35, 0, 35, 70].map((r) => <path key={r} d={`M${x} ${y - 290} q60 -70 136 -8 q-70 -14 -136 8Z`} transform={`rotate(${r - 90 + 60} ${x} ${y - 290})`} fill="#2F6A66" stroke="#16303A" strokeWidth={4} />)}
        </g>
      ))}
      {/* nhà ba gian */}
      <path d="M130 910 L260 690 H820 L950 910Z" fill="#8A4434" stroke={LINE} strokeWidth={7} />
      {Array.from({ length: 5 }).map((_, r) => <path key={r} d={`M${236 - r * 24} ${742 + r * 38} ${Array.from({ length: 13 }).map(() => `q${(608 + r * 48) / 52} 22 ${(608 + r * 48) / 26} 0 t${(608 + r * 48) / 26} 0`).join(" ")}`} stroke="#B4604A" strokeWidth={5} fill="none" opacity={0.8} />)}
      <path d="M244 690 Q540 660 836 690 L826 664 H254Z" fill="#6A3226" stroke={LINE} strokeWidth={5} />
      <rect x={170} y={910} width={740} height={330} fill="#5F8A8C" stroke={LINE} strokeWidth={7} />
      <rect x={170} y={1170} width={740} height={70} fill="#3E6266" />
      {[190, 400, 660, 870].map((x) => <rect key={x} x={x - 14} y={910} width={28} height={330} fill="#6A4432" stroke={LINE} strokeWidth={5} />)}
      {/* cửa giữa */}
      {rem ? (
        <g>
          <rect x={432} y={950} width={200} height={290} fill="#FFC86A" stroke={LINE} strokeWidth={6} />
          <path d="M432 950 h200 v40 q-25 26 -50 0 q-25 26 -50 0 q-25 26 -50 0 q-25 26 -50 0Z" fill="#B8302A" stroke={LINE} strokeWidth={4} />
          <rect x={500} y={1060} width={64} height={120} fill="#7E1E22" opacity={0.6} />
          <path d="M432 950 L386 930 V1262 L432 1240Z M632 950 L680 930 V1262 L632 1240Z" fill="#7C492D" stroke={LINE} strokeWidth={5} />
          <Glow x={532} y={1120} r={560} k={1.3} />
        </g>
      ) : (
        [432, 532].map((x) => <g key={x}><rect x={x} y={950} width={100} height={290} fill="#7C492D" stroke={LINE} strokeWidth={5} /><rect x={x + 18} y={974} width={64} height={110} fill="#2A4654" stroke={LINE} strokeWidth={4} /></g>)
      )}
      {/* cửa sổ: trái tối, phải sáng */}
      {[[236, false], [706, true]].map(([x, s], i) => (
        <g key={i}>
          <rect x={Number(x)} y={980} width={128} height={140} fill={s ? "#FFD98A" : "#1E3646"} stroke={LINE} strokeWidth={6} />
          {[0, 1, 2].map((k) => <line key={k} x1={Number(x) + 32 + k * 32} y1={980} x2={Number(x) + 32 + k * 32} y2={1120} stroke={LINE} strokeWidth={5} />)}
          {s ? <Glow x={770} y={1050} r={330} k={1.3} /> : null}
        </g>
      ))}
      <rect x={140} y={1240} width={800} height={34} fill="#8A8C90" stroke={LINE} strokeWidth={5} />
      <rect y={1274} width={W} height={H - 1274} fill="#4A6274" />
      <path d="M690 1274 L880 1274 L1010 1640 L640 1640Z" fill="#FFD98A" opacity={0.2} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M0 ${1320 + i * i * 12} H1080`} stroke="#3A5060" strokeWidth={4} />)}
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${540 + (i - 4) * 130} 1274 L${540 + (i - 4) * 330} 1920`} stroke="#3A5060" strokeWidth={4} />)}
      {/* bể nước, chậu quất, chum */}
      <g transform="translate(110 1340)"><path d="M-74 0 Q-92 -90 -50 -120 H50 Q92 -90 74 0Z" fill="#7A5244" stroke={LINE} strokeWidth={5} /><ellipse cy={-120} rx={54} ry={14} fill="#2A3A44" stroke={LINE} strokeWidth={5} /></g>
      <g transform="translate(980 1330)"><path d="M-50 0 L-62 -70 H62 L50 0Z" fill="#B8583A" stroke={LINE} strokeWidth={5} /><circle cy={-140} r={84} fill="#2F7A5A" stroke={LINE} strokeWidth={5} />{[[-30, -170], [30, -150], [-10, -110], [40, -190], [-50, -130]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={13} fill="#F2A23A" stroke={LINE} strokeWidth={3} />)}</g>
      {!xe && (
        <g>
          {/* đường tàu trước sân */}
          <path d="M0 1560 H1080 V1780 H0Z" fill="#5A5C64" />
          {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 92 - 10} 1590 h44 l-12 160 h-54Z`} fill="#3E3436" stroke={LINE} strokeWidth={3} />)}
          {[1604, 1712].map((y) => <g key={y}><rect y={y} width={W} height={18} fill="#9AB0C4" stroke={LINE} strokeWidth={4} /><rect y={y + 2} width={W} height={5} fill="#EAF4FF" /></g>)}
          {Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M${i * 47} 1800 q${6 + Math.sin(f / 16 + i) * 5} -34 14 -52`} stroke="#3A7A70" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        </g>
      )}
      {xe && (
        <g transform="translate(790 1590)">
          {/* ô tô bạc, đầu quay trái, cửa sau mở */}
          <ellipse cx={20} cy={78} rx={330} ry={36} fill="#000" opacity={0.35} />
          <path d="M-300 40 V-30 Q-290 -64 -190 -76 L-110 -176 Q-90 -196 -50 -196 H190 Q250 -190 280 -110 L300 -60 V40Z" fill="#C8D2DC" stroke={LINE} strokeWidth={7} />
          <path d="M-166 -80 L-92 -162 Q-82 -172 -60 -172 H10 V-80Z" fill="#FFE3A0" stroke={LINE} strokeWidth={5} />
          <path d="M34 -172 H180 Q216 -168 240 -80 H34Z" fill="#FFE3A0" stroke={LINE} strokeWidth={5} />
          <path d="M34 -80 V34 H196 L216 -80Z" fill="#6A4A3A" stroke={LINE} strokeWidth={5} />
          <path d="M34 -176 L-30 -150 V64 L34 36Z" fill="#AEBAC6" stroke={LINE} strokeWidth={6} />
          <path d="M-280 -10 H30 M220 -10 H300" stroke="#8C9AA8" strokeWidth={6} />
          {[-190, 200].map((x) => <g key={x}><circle cx={x} cy={44} r={58} fill="#23232A" stroke={LINE} strokeWidth={6} /><circle cx={x} cy={44} r={28} fill="#AAB4BE" /></g>)}
          <ellipse cx={-288} cy={-26} rx={18} ry={24} fill="#FFFBE0" stroke={LINE} strokeWidth={4} />
          <path d="M-292 -44 L-1000 -170 V150 L-292 -6Z" fill="#FFF3B8" opacity={0.3 + Math.sin(f / 4) * 0.03} />
          <Glow x={-290} y={-26} r={300} k={1.4} />
          <path d="M296 -30 v34" stroke="#FF4A3A" strokeWidth={14} />
          {[0, 1, 2].map((i) => { const t = ((f + i * 14) % 42) / 42; return <circle key={i} cx={320 + t * 80} cy={50 - t * 30} r={12 + t * 26} fill="#DDE6F0" opacity={0.35 * (1 - t)} />; })}
        </g>
      )}
    </g>
  );
};

/* ---------- TRONG XE, GHẾ SAU ---------- */
export const ChauLucXe: React.FC<{ variant?: string }> = ({ variant = "" }) => {
  const f = useCurrentFrame();
  const sang = variant.includes("sang");
  const xoc = Math.sin(f / 3) * 2;
  return (
    <g>
      <rect width={W} height={H} fill="#2E2A34" />
      {/* kính sau: đường cao tốc lùi xa */}
      <defs>
        <clipPath id="clXeK"><path d="M190 430 Q540 370 890 430 L960 840 Q540 800 120 840Z" /></clipPath>
        <linearGradient id="clXeT" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sang ? "#4A6AA0" : "#14264A"} /><stop offset="100%" stopColor={sang ? "#F6B47A" : "#3C6490"} /></linearGradient>
      </defs>
      <g clipPath="url(#clXeK)">
        <rect x={100} y={360} width={880} height={300} fill="url(#clXeT)" />
        <path d="M100 650 Q300 590 540 640 T980 620 V860 H100Z" fill={sang ? "#4E5E70" : "#1C3450"} />
        <path d="M520 645 H560 L860 860 H220Z" fill="#4A5260" />
        {[0, 1, 2, 3].map((i) => { const t = 1 - ((f * 1.6 + i * 25) % 100) / 100; return <rect key={i} x={540 - 4 - t * 8} y={650 + t * t * 200} width={8 + t * 16} height={8 + t * 40} fill="#F4E8C0" />; })}
        {[-1, 1].map((d) => [0, 1, 2].map((i) => { const t = 1 - ((f * 1.6 + i * 33) % 100) / 100, x = 540 + d * (40 + t * t * 420), y = 640 - t * t * 210; return <g key={`${d}${i}`}><line x1={x} y1={650 + t * 120} x2={x} y2={y} stroke="#8A94A4" strokeWidth={3 + t * 8} /><circle cx={x - d * 10} cy={y} r={5 + t * 16} fill="#FFD98A" /><circle cx={x - d * 10} cy={y} r={14 + t * 50} fill="#FFC86A" opacity={0.22} /></g>; }))}
        {[0, 1].map((i) => { const t = ((f * 0.5 + i * 50) % 100) / 100; return <g key={i} opacity={Math.sin(t * Math.PI)}>{[-7, 7].map((d) => <circle key={d} cx={620 + i * 60 + d} cy={680 + t * 20} r={5} fill="#FFF6D0" />)}</g>; })}
      </g>
      <path d="M190 430 Q540 370 890 430 L960 840 Q540 800 120 840Z" fill="none" stroke="#17141C" strokeWidth={22} />
      {/* trần, tay nắm, đèn trần */}
      <path d="M0 0 H1080 V330 Q540 250 0 330Z" fill="#CBC1B0" stroke={LINE} strokeWidth={6} />
      <path d="M0 250 Q540 170 1080 250" stroke="#A89E8E" strokeWidth={7} fill="none" />
      <rect x={470} y={190} width={140} height={52} rx={16} fill="#FFF3CC" stroke={LINE} strokeWidth={5} />
      <path d="M450 246 L60 1500 H1020 L630 246Z" fill="#FFE9B0" opacity={0.15} />
      {[110, 970].map((x) => <path key={x} d={`M${x - 46} ${318 + xoc} q46 70 92 0`} stroke="#8E8474" strokeWidth={16} fill="none" strokeLinecap="round" />)}
      {/* cửa hai bên */}
      {[[0, 1], [W, -1]].map(([x, d]) => (
        <g key={x} transform={`translate(${x} 0) scale(${d} 1)`}>
          <path d="M0 400 L84 450 L60 900 L0 930Z" fill={sang ? "#C89A88" : "#264468"} stroke="#17141C" strokeWidth={14} />
          <path d={`M0 ${560 + ((f * 5) % 60)} L70 ${530 + ((f * 5) % 60)}`} stroke="#FFD98A" strokeWidth={8} opacity={0.6} />
          <path d="M0 930 L60 900 L110 1500 L80 1920 H0Z" fill="#4A4450" stroke={LINE} strokeWidth={6} />
          <rect x={14} y={1070} width={62} height={20} rx={8} fill="#B8B0A4" />
        </g>
      ))}
      {/* ghế sau: lưng ghế, tựa đầu, dây an toàn */}
      <path d="M96 900 Q540 840 984 900 L1010 1560 H70Z" fill="#8A4A3C" stroke={LINE} strokeWidth={7} />
      {[270, 540, 810].map((x) => <rect key={x} x={x - 90} y={800 + xoc} width={180} height={120} rx={36} fill="#9C5848" stroke={LINE} strokeWidth={6} />)}
      {[385, 695].map((x) => <path key={x} d={`M${x} 890 V1540`} stroke="#6A3428" strokeWidth={8} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M100 ${1010 + i * 160} Q540 ${970 + i * 160} 980 ${1010 + i * 160}`} stroke="#A86656" strokeWidth={5} fill="none" opacity={0.7} />)}
      <path d="M50 1520 Q540 1460 1030 1520 L1080 1760 H0Z" fill="#7A3E32" stroke={LINE} strokeWidth={7} />
      <path d="M0 1760 H1080 V1920 H0Z" fill="#3A343E" />
      {/* lưng hai ghế trước, dưới cùng */}
      {[170, 910].map((x) => <g key={x}><path d={`M${x - 190} 1920 V1790 Q${x - 180} 1730 ${x - 110} 1730 H${x + 110} Q${x + 180} 1730 ${x + 190} 1790 V1920Z`} fill="#5A3430" stroke={LINE} strokeWidth={7} /><path d={`M${x - 120} 1800 H${x + 120}`} stroke="#7A4A40" strokeWidth={7} /></g>)}
      {sang && <path d="M120 840 L960 840 L1080 1920 H300Z" fill="#FFC48A" opacity={0.16} />}
    </g>
  );
};

/* ---------- NGOÀI CỬA PHÒNG MỔ, RẠNG SÁNG ---------- */
export const ChauLucVien: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#DCE9E4" />
      <rect y={0} width={W} height={210} fill="#C6D8D4" />
      {[230, 850].map((x) => <g key={x}><rect x={x - 130} y={110} width={260} height={36} fill="#FFFEF4" stroke="#9AB0AC" strokeWidth={5} /><path d={`M${x - 130} 146 L${x - 260} 900 H${x + 260} L${x + 130} 146Z`} fill="#FFF" opacity={0.18} /></g>)}
      {/* ốp gạch men chân tường */}
      <rect y={960} width={W} height={380} fill="#8FBDB4" />
      {Array.from({ length: 4 }).map((_, r) => <line key={r} y1={960 + r * 95} y2={960 + r * 95} x1={0} x2={W} stroke="#B8D8D0" strokeWidth={5} />)}
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 95} x2={i * 95} y1={960} y2={1340} stroke="#B8D8D0" strokeWidth={5} />)}
      {/* cửa phòng mổ */}
      <rect x={330} y={420} width={420} height={920} fill="#4E7E86" stroke={LINE} strokeWidth={8} />
      {[344, 544].map((x) => (
        <g key={x}>
          <rect x={x} y={436} width={192} height={900} fill="#7FB2B4" stroke={LINE} strokeWidth={5} />
          <circle cx={x + 96} cy={650} r={60} fill="#F6F8E8" stroke={LINE} strokeWidth={7} />
          <path d={`M${x + 60} 690 L${x + 130} 606`} stroke="#FFF" strokeWidth={10} opacity={0.8} />
          <rect x={x} y={1200} width={192} height={130} fill="#B8C4C6" stroke={LINE} strokeWidth={4} />
        </g>
      ))}
      {[516, 552].map((x) => <rect key={x} x={x} y={820} width={14} height={120} rx={6} fill="#E8ECEC" stroke={LINE} strokeWidth={4} />)}
      {/* đèn */}
      <rect x={350} y={280} width={380} height={112} rx={16} fill="#B81E1E" stroke={LINE} strokeWidth={8} />
      <text x={540} y={358} fontSize={62} fontWeight={900} textAnchor="middle" fill="#FFF3D8" fontFamily={FV}>ĐANG MỔ</text>
      <rect x={300} y={230} width={480} height={212} rx={60} fill="#FF5A4A" opacity={0.16 + Math.sin(f / 10) * 0.05} />
      {/* đồng hồ 6 giờ */}
      <circle cx={180} cy={560} r={88} fill="#FFF" stroke={LINE} strokeWidth={9} />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={180} y1={490} x2={180} y2={502} stroke={LINE} strokeWidth={5} transform={`rotate(${i * 30} 180 560)`} />)}
      <line x1={180} y1={560} x2={180} y2={606} stroke={LINE} strokeWidth={10} strokeLinecap="round" />
      <line x1={180} y1={560} x2={180} y2={496} stroke={LINE} strokeWidth={6} strokeLinecap="round" />
      <line x1={180} y1={576} x2={180} y2={500} stroke="#D8352E" strokeWidth={3} transform={`rotate(${f * 0.2} 180 560)`} />
      {/* cửa sổ rạng đông bên phải */}
      <defs><linearGradient id="clVienS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6A8AC0" /><stop offset="100%" stopColor="#FFC488" /></linearGradient></defs>
      <rect x={830} y={430} width={200} height={420} fill="url(#clVienS)" stroke={LINE} strokeWidth={8} />
      <path d="M830 760 h40 v-50 h46 v34 h40 v-70 h40 v60 h34 V850 H830Z" fill="#4A5A80" />
      <circle cx={958} cy={690} r={34} fill="#FFF0B8" opacity={0.9} />
      <path d="M930 430 V850 M830 640 H1030" stroke={LINE} strokeWidth={6} />
      <path d="M830 850 L1030 850 L640 1920 L200 1920Z" fill="#FFC890" opacity={0.2} />
      <rect y={1340} width={W} height={H - 1340} fill="#B8CCC8" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M0 ${1380 + i * i * 22} H1080`} stroke="#9AB4AE" strokeWidth={4} />)}
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${540 + (i - 4) * 140} 1340 L${540 + (i - 4) * 340} 1920`} stroke="#9AB4AE" strokeWidth={4} />)}
      <path d="M430 1340 H650 L720 1920 H360Z" fill="#FFF" opacity={0.2} />
      {/* ghế chờ một hàng */}
      <path d="M150 1560 V1700 M930 1560 V1700 M540 1560 V1700" stroke="#7A868A" strokeWidth={18} />
      {[250, 540, 830].map((x) => <g key={x}><rect x={x - 125} y={1280} width={250} height={190} rx={28} fill="#3F8AA8" stroke={LINE} strokeWidth={6} /><rect x={x - 130} y={1500} width={260} height={56} rx={22} fill="#4F9ABA" stroke={LINE} strokeWidth={6} /></g>)}
      <rect x={110} y={1552} width={860} height={18} fill="#8E9A9E" stroke={LINE} strokeWidth={4} />
      {/* chăn, túi đồ */}
      <g transform="translate(985 1740)"><path d="M-70 0 L-84 -110 H60 L50 0Z" fill="#D86A5A" stroke={LINE} strokeWidth={5} /><path d="M-50 -110 q36 -66 78 0" stroke={LINE} strokeWidth={7} fill="none" /><path d="M-76 -108 q60 -40 130 0" fill="#F2C8A0" stroke={LINE} strokeWidth={5} /></g>
    </g>
  );
};

/* ---------- BA CĂN NHÀ, MỘT VẦNG TRĂNG ---------- */
export const ChauLucBaNha: React.FC = () => {
  const f = useCurrentFrame();
  const bat = [96, 116, 136];
  const song = interpolate(f, [8, 96], [0, 1], clamp);
  const cua = (x: number, y: number, w: number, h: number, i: number) => {
    const o = interpolate(f, [bat[i], bat[i] + 4], [0, 1], clamp);
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill="#16283A" stroke={LINE} strokeWidth={6} />
        <rect x={x} y={y} width={w} height={h} fill="#FFD98A" stroke={LINE} strokeWidth={6} opacity={o} />
        <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={LINE} strokeWidth={5} />
        <g opacity={o}><Glow x={x + w / 2} y={y + h / 2} r={280} k={1.5} /></g>
      </g>
    );
  };
  return (
    <g>
      <Troi id="clBnT" a="#0E1E44" b="#355E8E" />
      {Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={(i * 197) % W} cy={(i * 89) % 700} r={i % 6 ? 2.4 : 4} fill="#E6F0FF" opacity={0.5 + Math.sin(f / 13 + i) * 0.3} />)}
      <circle cx={540} cy={300} r={120} fill="#F4F8FF" /><circle cx={540} cy={300} r={240} fill="#CFE0FF" opacity={0.16} />
      <circle cx={505} cy={270} r={22} fill="#D6E0F2" /><circle cx={580} cy={336} r={16} fill="#D6E0F2" />
      {/* tiếng chén lan từ nhà mẹ: vòng sóng */}
      {[0, 1, 2].map((i) => { const t = interpolate(f, [10 + i * 16, 100 + i * 16], [0, 1], clamp); return <circle key={i} cx={540} cy={1420} r={60 + t * 900} fill="none" stroke="#DCEBFF" strokeWidth={8 * (1 - t) + 1} opacity={0.55 * (1 - t) * (song > 0 ? 1 : 0)} />; })}
      {/* đồi lớp sau: nhà chị Thủy (tầng), trái cao */}
      <path d="M-20 1010 Q200 860 480 960 Q760 1060 1100 900 V1920 H-20Z" fill="#2A4E78" />
      <g>
        <rect x={120} y={690} width={230} height={290} fill="#8C86B0" stroke={LINE} strokeWidth={6} />
        <rect x={100} y={666} width={270} height={34} fill="#6A6494" stroke={LINE} strokeWidth={6} />
        <rect x={146} y={860} width={70} height={120} fill="#4A4668" stroke={LINE} strokeWidth={5} />
        {cua(240, 730, 86, 84, 0)}
        <rect x={148} y={740} width={60} height={66} fill="#16283A" stroke={LINE} strokeWidth={5} />
        <rect x={130} y={826} width={210} height={14} fill="#C8C4E0" stroke={LINE} strokeWidth={4} />
      </g>
      {/* nhà trọ út Tiến, phải, cạnh cột đèn tàu */}
      <path d="M560 1140 Q800 1010 1100 1080 V1920 H560Z" fill="#24466C" />
      <g>
        <rect x={720} y={900} width={280} height={200} fill="#A88E74" stroke={LINE} strokeWidth={6} />
        <path d="M696 906 L706 856 L1020 836 L1030 906Z" fill="#6E8290" stroke={LINE} strokeWidth={6} />
        {cua(890, 946, 80, 74, 1)}
        <rect x={756} y={950} width={76} height={150} fill="#4A6A80" stroke={LINE} strokeWidth={5} />
        <line x1={1046} y1={1110} x2={1046} y2={790} stroke="#8A9AAA" strokeWidth={10} /><circle cx={1046} cy={790} r={14} fill="#FF5A4A" opacity={0.6 + Math.sin(f / 8) * 0.4} />
      </g>
      {/* ruộng, đường tàu lượn nối ba nhà */}
      <path d="M-20 1300 Q300 1180 620 1260 T1100 1220 V1920 H-20Z" fill="#1E3C5A" />
      <path d="M1100 1130 Q700 1180 760 1290 Q800 1380 300 1330 Q60 1300 -20 1380" stroke="#8FA8C4" strokeWidth={9} fill="none" strokeDasharray="16 10" />
      {/* nhà mẹ, gần, giữa */}
      <g>
        <path d="M270 1500 L360 1330 H720 L810 1500Z" fill="#8A4434" stroke={LINE} strokeWidth={7} />
        {[0, 1, 2].map((r) => <path key={r} d={`M${340 - r * 22} ${1376 + r * 44} H${740 + r * 22}`} stroke="#B4604A" strokeWidth={6} strokeDasharray="26 8" />)}
        <rect x={300} y={1500} width={480} height={230} fill="#5F8A8C" stroke={LINE} strokeWidth={7} />
        <rect x={360} y={1540} width={110} height={190} fill="#7C492D" stroke={LINE} strokeWidth={5} />
        <line x1={415} y1={1540} x2={415} y2={1730} stroke={LINE} strokeWidth={5} />
        {cua(560, 1556, 130, 110, 2)}
        <rect x={270} y={1728} width={540} height={26} fill="#8A8C90" stroke={LINE} strokeWidth={5} />
      </g>
      <path d="M-20 1752 H1100 V1920 H-20Z" fill="#17324A" />
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${i * 44} 1800 q${6 + Math.sin(f / 16 + i) * 6} -30 12 -56`} stroke="#2F6A72" strokeWidth={9} fill="none" strokeLinecap="round" />)}
    </g>
  );
};

/* ---------- HỒI MÔN (mấy chục năm trước) ---------- */
export const ChauLucHoiMon: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Troi id="clHmT" a="#A8D4E4" b="#FBE9D2" h={1300} />
      <path d="M0 760 L170 520 L300 660 L480 440 L660 680 L820 500 L1080 740 V1200 H0Z" fill="#8FB8C0" />
      <path d="M0 900 Q260 740 520 860 T1080 820 V1200 H0Z" fill="#6E9E86" />
      {/* nhà gỗ, hiên, cột */}
      <path d="M-20 560 L-20 330 L420 330 L560 620Z" fill="#7A5238" stroke={LINE} strokeWidth={7} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 50 - 10} y1={336} x2={i * 62 - 10} y2={Math.min(612, 566 + i * 6)} stroke="#5A3822" strokeWidth={7} />)}
      <rect x={-10} y={590} width={440} height={720} fill="#A8714A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={i * 56} y1={594} x2={i * 56} y2={1306} stroke="#8A5634" strokeWidth={5} />)}
      <rect x={130} y={760} width={190} height={550} fill="#3E2416" stroke={LINE} strokeWidth={6} />
      <rect x={130} y={700} width={190} height={52} fill="#C8302A" stroke={LINE} strokeWidth={5} />
      <text x={225} y={739} fontSize={36} fontWeight={800} textAnchor="middle" fill="#FFE39A" fontFamily={FV}>VU QUY</text>
      {[76, 340].map((x) => <g key={x}><rect x={x} y={780} width={42} height={330} fill="#C8302A" stroke={LINE} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${x + 21} ${812 + i * 78} l12 18 -12 18 -12 -18Z`} fill="#FFE39A" />)}</g>)}
      {[440].map((x) => <rect key={x} x={x} y={600} width={34} height={720} fill="#6A4028" stroke={LINE} strokeWidth={6} />)}
      {/* đèn lồng, dây hoa giấy */}
      <path d="M474 640 Q760 760 1080 600" stroke={LINE} strokeWidth={4} fill="none" />
      {Array.from({ length: 12 }).map((_, i) => { const t = (i + 1) / 13; const x = 474 + 606 * t, y = 640 * (1 - t) * (1 - t) + 2 * 760 * t * (1 - t) + 600 * t * t; return <path key={i} d={`M${x - 18} ${y} h36 l-18 44Z`} fill={["#E85A5A", "#FFE08A", "#7AC0A0"][i % 3]} stroke={LINE} strokeWidth={3} transform={`rotate(${Math.sin(f / 12 + i) * 7} ${x} ${y})`} />; })}
      {/* cây mận trắng */}
      <path d="M1000 1330 Q960 1080 900 960 Q860 900 770 860 M930 1010 Q990 900 1070 860" stroke="#5A3E38" strokeWidth={28} fill="none" strokeLinecap="round" />
      {Array.from({ length: 44 }).map((_, i) => <circle key={i} cx={740 + ((i * 67) % 350)} cy={780 + ((i * 41) % 210)} r={18 + (i % 3) * 7} fill={i % 4 ? "#FFFFFF" : "#F6D6E0"} stroke="#D8B8C4" strokeWidth={2.5} />)}
      <rect y={1306} width={W} height={H - 1306} fill="#D8B48A" />
      <path d="M-10 1300 H520 V1350 H-10Z" fill="#8A5634" stroke={LINE} strokeWidth={6} />
      <path d="M0 1420 Q500 1370 1080 1430" stroke="#B8905E" strokeWidth={8} fill="none" />
      {/* mâm chén đặt trên ghế đẩu giữa hai người */}
      <g transform="translate(540 1560)">
        <path d="M-90 0 L-110 190 M90 0 L110 190 M-40 10 L-46 200 M40 10 L46 200" stroke="#6A4028" strokeWidth={20} />
        <rect x={-140} y={-20} width={280} height={36} rx={8} fill="#8A5634" stroke={LINE} strokeWidth={6} />
        <ellipse cy={-30} rx={170} ry={30} fill="#C8302A" stroke={LINE} strokeWidth={6} />
        {[[-104, -34], [-36, -28], [36, -28], [104, -34], [-70, -88], [0, -84], [70, -88], [-34, -142], [34, -142], [0, -196]].map(([x, y], i) => <Chen key={i} x={x} y={y} s={0.72} />)}
        <path d="M-60 -40 Q0 -300 60 -40" stroke="none" fill="none" />
      </g>
      {Array.from({ length: 16 }).map((_, i) => { const t = ((f * 0.9 + i * 27) % 260) / 260; return <ellipse key={i} cx={(820 - t * 500 + i * 43) % W} cy={860 + t * 950} rx={9} ry={6} fill="#FFF" transform={`rotate(${f * 3 + i * 30} ${(820 - t * 500 + i * 43) % W} ${860 + t * 950})`} />; })}
      <path d="M1080 200 L1080 800 L300 1920 L0 1920 L0 1800Z" fill="#FFF3CC" opacity={0.15} />
    </g>
  );
};
