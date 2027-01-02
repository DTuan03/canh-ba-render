import React from "react";
import { useCurrentFrame } from "remotion";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { DenDau, Glow } from "./Scenery12";

/* "Cái hòm khóa trong buồng" PHẦN 4 (phần cuối): đò sông Trà Lý lúc hoàng hôn, ảnh chị Nhài thời con gái,
 * bàn thờ mới cạnh gia tiên, bát hương nhỏ "Phúc", hai bát hương cạnh nhau (2010), đứa bé mới sinh, viết thư. */

const NenCan: React.FC<{ c: string }> = ({ c }) => <rect width={W} height={H} fill={c} />;

/* Khói hương bay thẳng */
const Khoi: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 300 }) => {
  const f = useCurrentFrame();
  return <path d={`M${x} ${y} q${Math.sin(f / 20) * 8} ${-h / 2} 0 ${-h}`} stroke="#EDEAE2" strokeWidth={4} fill="none" opacity={0.4} />;
};
const BatHuong: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 -40 Q-104 60 0 66 Q104 60 110 -40Z" fill="#D8C8A0" stroke={LINE} strokeWidth={5} />
    <ellipse cx={0} cy={-40} rx={110} ry={30} fill="#8A7A64" stroke={LINE} strokeWidth={5} />
    {[-40, 0, 40].map((dx) => <line key={dx} x1={dx} y1={-46} x2={dx} y2={-200} stroke="#B03A2A" strokeWidth={6} />)}
    {[-40, 0, 40].map((dx) => <circle key={dx} cx={dx} cy={-202} r={6} fill="#FF6A2A" />)}
    {[-40, 0, 40].map((dx) => <Khoi key={dx} x={dx} y={-206} h={260} />)}
    {label && (
      <g>
        <rect x={-46} y={-10} width={92} height={56} fill="#C83A2A" stroke={LINE} strokeWidth={3} />
        <text x={0} y={30} textAnchor="middle" fontSize={34} fontWeight={700} fill="#F8E8C0" fontFamily="serif">{label}</text>
      </g>
    )}
  </g>
);
const KhungAnh: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-170} width={260} height={340} fill="#5A3A20" stroke={LINE} strokeWidth={6} />
    <rect x={-106} y={-146} width={212} height={292} fill="#B8B0A4" />
    {/* cô gái tóc dài, cười */}
    <path d="M-70 146 Q-80 -40 0 -60 Q80 -40 70 146Z" fill="#2A2420" />
    <ellipse cx={0} cy={-40} rx={52} ry={62} fill="#E8DCD0" />
    <path d="M-52 -60 Q0 -110 52 -60 L60 40 L-60 40Z" fill="#2A2420" opacity={0.9} />
    <ellipse cx={0} cy={-36} rx={44} ry={54} fill="#E8DCD0" />
    <path d="M-20 -40 q6 -5 12 0 M8 -40 q6 -5 12 0" stroke="#2A2420" strokeWidth={4} fill="none" />
    <path d="M-16 -12 Q0 2 16 -12" stroke="#7A4A40" strokeWidth={4} fill="none" />
    <path d="M-60 146 Q-50 40 0 30 Q50 40 60 146Z" fill="#E8E0D0" />
  </g>
);

/* Đò ngang sông Trà Lý lúc hoàng hôn, người ngồi mũi đò */
const CDoSong: React.FC = () => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 14) * 5;
  return (
    <g>
      <defs>
        <linearGradient id="hoangHon17" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A3050" />
          <stop offset="0.55" stopColor="#E8906A" />
          <stop offset="1" stopColor="#F4C890" />
        </linearGradient>
      </defs>
      <rect width={W} height={1000} fill="url(#hoangHon17)" />
      <circle cx={760} cy={880} r={90} fill="#FFE0A0" opacity={0.9} />
      {/* bờ tre xa */}
      <path d="M0 960 Q120 820 240 900 Q360 780 480 900 Q600 800 720 920 Q860 820 1080 940 L1080 1000 L0 1000Z" fill="#2A2A30" />
      {/* nước */}
      <rect x={0} y={1000} width={W} height={920} fill="#5A5468" />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={((i * 173 + f * 2) % 1180) - 100} y1={1060 + i * 80} x2={((i * 173 + f * 2) % 1180) + 60} y2={1060 + i * 80} stroke="#F4C890" strokeWidth={4} opacity={0.4} />)}
      <path d="M700 1000 L820 1000 L900 1900 L620 1900Z" fill="#FFD8A0" opacity={0.15} />
      {/* con đò */}
      <g transform={`translate(0 ${bob})`}>
        <path d="M140 1460 Q540 1560 940 1460 L900 1540 Q540 1620 180 1540Z" fill="#2A1E18" stroke="#0A0A0E" strokeWidth={5} />
        {/* người lái đò đứng đuôi */}
        <path d="M820 1460 L840 1200 L880 1200 L900 1460Z" fill="#1A1A20" />
        <circle cx={860} cy={1170} r={36} fill="#1A1A20" />
        <path d="M790 1130 L930 1130 L860 1080Z" fill="#1A1A20" />
        <line x1={700} y1={1100} x2={980} y2={1620} stroke="#1A1A20" strokeWidth={10} />
        {/* người đàn bà ngồi mũi đò, cúi đầu */}
        <path d="M230 1470 Q230 1340 300 1310 L360 1320 Q390 1400 380 1470Z" fill="#1A1A20" />
        <circle cx={320} cy={1280} r={36} fill="#1A1A20" />
      </g>
      <rect width={W} height={H} fill="#FFB070" opacity={0.08} />
    </g>
  );
};

/* Ảnh chị Nhài thời con gái trên bàn thờ nhỏ nhà bà Sen, chưa có bát hương */
const CAnhNhai: React.FC = () => (
  <g>
    <NenCan c="#8A7458" />
    <rect x={0} y={1200} width={W} height={720} fill="#5A3A24" />
    <rect x={120} y={1180} width={840} height={40} fill="#6A2A1A" stroke={LINE} strokeWidth={5} />
    <KhungAnh x={540} y={880} s={1.5} />
    <rect x={360} y={1150} width={360} height={30} fill="#E8E0D0" opacity={0.6} />
    <DenDau x={860} y={1180} s={0.8} flame={1} />
    <Glow x={860} y={1080} r={600} k={0.6} />
  </g>
);

/* Bàn thờ mới cho chị Nhài ngay cạnh bàn thờ gia tiên; variant qua item: banThoNhai */
const CBanThoNhai: React.FC = () => (
  <g>
    <NenCan c="#D8C49A" />
    <rect x={0} y={1180} width={W} height={740} fill="#8A3A24" />
    {/* bàn thờ gia tiên bên trái (lớn), bàn thờ mới bên phải (nhỏ hơn) */}
    <rect x={40} y={1100} width={540} height={90} fill="#7A2A1A" stroke={LINE} strokeWidth={6} />
    <path d="M80 1100 L540 1100 L520 1040 L100 1040Z" fill="#B8862A" stroke={LINE} strokeWidth={4} />
    <BatHuong x={310} y={1030} s={1} />
    <rect x={620} y={1120} width={420} height={70} fill="#7A2A1A" stroke={LINE} strokeWidth={6} />
    <KhungAnh x={760} y={820} s={0.9} />
    <BatHuong x={880} y={1080} s={0.7} />
    <BatHuong x={980} y={1100} s={0.45} label="Phúc" />
    {/* khăn trắng gấp gọn */}
    <rect x={650} y={1095} width={70} height={24} fill="#EDEAE2" stroke={LINE} strokeWidth={3} />
    <Glow x={540} y={700} r={800} k={0.25} />
  </g>
);
/* Cận bát hương nhỏ dán giấy đỏ chữ "Phúc" */
const CBatHuongPhuc: React.FC = () => (
  <g>
    <NenCan c="#5A2A1A" />
    <rect x={0} y={1300} width={W} height={620} fill="#7A2A1A" />
    <BatHuong x={540} y={1260} s={2.4} label="Phúc" />
    <Glow x={540} y={600} r={700} k={0.4} />
  </g>
);
/* Năm 2010: hai bát hương đặt cạnh nhau */
const CHaiBatHuong: React.FC = () => (
  <g>
    <NenCan c="#3A2A20" />
    <rect x={0} y={1280} width={W} height={640} fill="#6A2A1A" />
    <BatHuong x={330} y={1240} s={1.6} />
    <BatHuong x={750} y={1240} s={1.6} />
    <Glow x={540} y={700} r={700} k={0.45} />
  </g>
);
/* Hai bàn tay già bế đứa bé mới sinh quấn tã */
const CBeSoSinh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenCan c="#D8E4E0" />
      <path d="M140 1300 Q540 1500 940 1300 L960 1620 Q540 1760 120 1620Z" fill="#5E4030" stroke={LINE} strokeWidth={6} />
      <ellipse cx={540} cy={1180} rx={330} ry={250} fill="#F4F0E6" stroke={LINE} strokeWidth={6} />
      <path d="M260 1180 Q540 1060 820 1180" stroke="#D8D2C4" strokeWidth={6} fill="none" />
      <ellipse cx={540} cy={1060} rx={150} ry={140} fill="#F0C8B0" stroke={LINE} strokeWidth={5} />
      <path d={`M490 1060 q15 ${8 + Math.sin(f / 20) * 2} 30 0 M560 1060 q15 8 30 0`} stroke={LINE} strokeWidth={5} fill="none" />
      <path d="M525 1120 Q540 1130 555 1120" stroke="#A0605A" strokeWidth={5} fill="none" />
      <path d="M400 940 Q540 880 680 940 Q620 900 540 900 Q460 900 400 940Z" fill="#F4F0E6" />
      {/* hai bàn tay già */}
      <path d="M180 1300 Q240 1220 320 1260 L340 1340 Q260 1360 180 1300Z" fill="#D8B090" stroke={LINE} strokeWidth={4} />
      <path d="M900 1300 Q840 1220 760 1260 L740 1340 Q820 1360 900 1300Z" fill="#D8B090" stroke={LINE} strokeWidth={4} />
      <Glow x={540} y={600} r={800} k={0.3} />
    </g>
  );
};
/* Thu bây giờ viết thư dưới đèn bàn, cạnh tấm ảnh con gái */
const CVietThu: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.min(1, f / 120);
  return (
    <g>
      <NenCan c="#2A2220" />
      <rect x={0} y={1000} width={W} height={920} fill="#6A4A30" />
      <g transform="rotate(-6 520 1360)">
        <rect x={200} y={1080} width={640} height={720} fill="#F4F0E6" stroke={LINE} strokeWidth={5} />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={240} y1={1150 + i * 62} x2={800} y2={1150 + i * 62} stroke="#C8D0E0" strokeWidth={3} />)}
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M250 ${1140 + i * 62} q60 -14 120 0 t120 0 t120 0 t110 0`} stroke="#1A2A6A" strokeWidth={4} fill="none" strokeDasharray="600" strokeDashoffset={600 - Math.max(0, Math.min(1, t * 8 - i)) * 600} />)}
      </g>
      {/* bàn tay cầm bút */}
      <g transform={`translate(${520 + Math.sin(f / 4) * 20} ${1180 + t * 420})`}>
        <path d="M0 0 L120 -160" stroke="#3A3A4A" strokeWidth={14} />
        <path d="M60 -80 Q140 -120 220 -60 L240 40 Q140 60 60 -20Z" fill="#E0B898" stroke={LINE} strokeWidth={4} />
      </g>
      {/* tấm ảnh con gái đang có bầu, khung nhỏ dựng bên cạnh */}
      <g transform="translate(900 920) rotate(6)">
        <rect x={-110} y={-150} width={220} height={300} fill="#F4F0E6" stroke={LINE} strokeWidth={5} />
        <rect x={-92} y={-132} width={184} height={230} fill="#B8C8D0" />
        <circle cx={0} cy={-70} r={34} fill="#3A2A20" />
        <ellipse cx={0} cy={-64} rx={26} ry={30} fill="#F0CCB0" />
        <path d="M-50 98 Q-50 -10 0 -24 Q60 -10 70 40 Q80 98 50 98Z" fill="#E8A0A8" />
      </g>
      <Glow x={300} y={900} r={700} k={0.6} />
    </g>
  );
};

const CLOSEUP17_LIST: Record<string, [string, React.FC]> = {
  doSong: ["đò ngang sông Trà Lý lúc hoàng hôn, người đàn bà ngồi mũi đò", CDoSong],
  anhNhai: ["ảnh chị Nhài thời con gái trên bàn thờ nhỏ, chưa có bát hương", CAnhNhai],
  banThoNhai: ["bàn thờ mới cho chị Nhài cạnh bàn thờ gia tiên, bát hương nhỏ 'Phúc'", CBanThoNhai],
  batHuongPhuc: ["bát hương nhỏ dán giấy đỏ chữ 'Phúc'", CBatHuongPhuc],
  haiBatHuong: ["hai bát hương đặt cạnh nhau trên bàn thờ (2010)", CHaiBatHuong],
  beSoSinh: ["hai bàn tay già bế đứa bé mới sinh quấn tã", CBeSoSinh],
  vietThu: ["người đàn bà viết thư tay dưới đèn, cạnh ảnh con gái đang có bầu", CVietThu],
};
export const CLOSEUP17 = Object.keys(CLOSEUP17_LIST);
export const CLOSEUP17_LABELS: Record<string, string> = Object.fromEntries(Object.entries(CLOSEUP17_LIST).map(([k, v]) => [k, v[0]]));
export const Closeup17: React.FC<{ item: string }> = ({ item }) => {
  const C = CLOSEUP17_LIST[item]?.[1];
  return C ? <C /> : null;
};
