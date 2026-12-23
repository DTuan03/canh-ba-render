import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/PatrickHand";
import { H, W } from "./Backgrounds";
import { LINE } from "./Character";
import { Chen } from "./ChauLucDo";
import { Glow } from "./Scenery12";

/* Ảnh cận của tập "canh-hau-chau-luc" (15/12/2026). Đăng ký ở SceneryChauLuc.tsx (bg chauLucCan). */
const { fontFamily: TAY } = loadFont("normal", { subsets: ["vietnamese", "latin"], weights: ["400"] });
const FV = "Be Vietnam Pro, Arial";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const DA = "#DDB08A", DA_T = "#B98660";

const NenGo: React.FC<{ c?: string; v?: string; y?: number }> = ({ c = "#7A4426", v = "#5A2E18", y = 0 }) => (
  <g>
    <rect y={y} width={W} height={H - y} fill={c} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${y + 60 + i * 150} Q300 ${y + 20 + i * 150} 560 ${y + 70 + i * 150} T1080 ${y + 50 + i * 150}`} stroke={v} strokeWidth={5 + (i % 3) * 3} fill="none" opacity={0.6} />)}
    {[[240, 420], [830, 980], [300, 1560]].map(([a, b], i) => <g key={i} fill="none" stroke={v} strokeWidth={5} opacity={0.6}><ellipse cx={a} cy={y + b} rx={56} ry={22} /><ellipse cx={a} cy={y + b} rx={28} ry={10} /></g>)}
  </g>
);

/** Hai bàn tay già khum dưới và hai bên chiếc chén. Vẽ lớp SAU (lòng bàn tay) rồi chén, rồi lớp TRƯỚC (ngón). (x,y) = đáy chén */
const TayKhum: React.FC<{ x: number; y: number; s?: number; tay: string; vien?: string; tre?: boolean; im?: boolean; children: React.ReactNode }> = ({ x, y, s = 1, tay, vien = "#E8D8B8", tre, im, children }) => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 5) * (tre || im ? 0 : 1.5);
  const ben = (d: 1 | -1) => (
    <g transform={`scale(${d} 1)`}>
      <path d="M560 780 L300 330 Q250 270 330 220 L470 250 L800 700Z" fill={tay} stroke={LINE} strokeWidth={8} />
      <path d="M262 318 L368 196 L420 232 L318 372Z" fill={vien} stroke={LINE} strokeWidth={7} />
<path d="M290 330 Q160 260 40 110 Q-10 60 30 20 Q160 60 244 -30 L250 -262 Q318 -332 388 -268 Q440 -80 376 240Z" fill={DA} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
      {!tre && <path d="M300 220 Q240 190 200 130 M326 160 Q290 130 270 80" stroke={DA_T} strokeWidth={6} fill="none" strokeLinecap="round" />}
    </g>
  );
  const ngon = (d: 1 | -1) => (
    <g transform={`scale(${d} 1)`}>
      {[[-250, 236, -10], [-168, 222, 2], [-88, 200, 12], [-18, 166, 22]].map(([yy, dai, g], i) => (
        <g key={i} transform={`translate(330 ${yy}) rotate(${g * 0.6})`}>
<path d={`M44 -30 Q${-dai * 0.5} -46 ${-dai} -34 Q${-dai - 40} -8 ${-dai} 26 Q${-dai * 0.5} 34 34 40 Q64 4 44 -30Z`} fill={DA} />
          <path d={`M20 -38 Q${-dai * 0.5} -46 ${-dai} -34 Q${-dai - 40} -8 ${-dai} 26 Q${-dai * 0.5} 34 16 40`} fill="none" stroke={LINE} strokeWidth={7} strokeLinecap="round" />
          <path d={`M${-dai - 14} -24 Q${-dai - 32} -6 ${-dai - 12} 14 L${-dai + 16} 10 Q${-dai + 22} -8 ${-dai + 14} -24Z`} fill="#F2D4BE" stroke={DA_T} strokeWidth={4} />
          {!tre && <path d={`M${-dai * 0.5} -30 q10 30 0 54 M${-dai * 0.5 + 16} -28 q8 28 0 50`} stroke={DA_T} strokeWidth={5} fill="none" />}
        </g>
      ))}
    </g>
  );
  return (
    <g transform={`translate(${x + r} ${y}) scale(${s})`}>
      {ben(1)}{ben(-1)}
      {children}
      {ngon(1)}{ngon(-1)}
    </g>
  );
};

const NenToi: React.FC<{ a: string; b: string; id: string }> = ({ a, b, id }) => (
  <g>
    <defs><radialGradient id={id} cx="50%" cy="45%" r="75%"><stop offset="0%" stopColor={a} /><stop offset="100%" stopColor={b} /></radialGradient></defs>
    <rect width={W} height={H} fill={`url(#${id})`} />
  </g>
);
const Bokeh: React.FC<{ c: string; n?: number }> = ({ c, n = 12 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={(i * 233 + 70) % W} cy={120 + ((i * 149) % 640)} r={34 + (i % 4) * 18} fill={c} opacity={0.14 + Math.sin(f / 14 + i) * 0.05} />)}</g>;
};

/* 2 · chén cuối, đêm hầu, trong tay Chầu (tay áo chàm, viền xanh) */
const ChenCuoi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenToi id="clcCuoi" a="#7A4A34" b="#2A1A22" />
      <Bokeh c="#FFC25A" n={16} />
      <Glow x={240} y={500} r={560} k={1} /><Glow x={880} y={420} r={480} k={0.9} />
      <circle cx={540} cy={860} r={430} fill="#D8ECFF" opacity={0.2 + Math.sin(f / 10) * 0.04} />
      <TayKhum x={540} y={1150} s={1} tay="#1F5A78" vien="#57C29A" tre><Chen x={0} y={0} s={6.2} nut={1} nuoc /></TayKhum>
    </g>
  );
};
/* 33 · chén cuối trong tay mẹ, nứt dần */
const ChenNut: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenToi id="clcNut" a="#6A4438" b="#241620" />
      <Bokeh c="#FFC25A" />
      <Glow x={160} y={380} r={520} k={1} />
      <TayKhum x={540} y={1150} tay="#8A6A86"><Chen x={f > 8 && f < 70 ? Math.sin(f * 2.6) * 4 : 0} y={0} s={6.2} nut={interpolate(f, [10, 66], [0, 0.8], clamp)} nuoc /></TayKhum>
      {/* nước rỉ qua kẽ */}
      {[430, 548, 660].map((x, i) => { const t = interpolate(f, [50 + i * 10, 110 + i * 10], [0, 1], clamp); return <path key={x} d={`M${x} 1170 q8 ${60 * t} 0 ${150 * t}`} stroke="#CFE8F6" strokeWidth={12} strokeLinecap="round" fill="none" opacity={t > 0 ? 0.85 : 0} />; })}
      <rect width={W} height={H} fill="#EAF4FF" opacity={interpolate(f, [8, 12, 26], [0, 0.3, 0], clamp)} />
    </g>
  );
};
/* 13 · chén nứt đôi đứng trên giá, sáng sớm */
const ChenDoi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenToi id="clcDoi" a="#5E8088" b="#22383E" />
      {[180, 900].map((x) => <g key={x} opacity={0.75}><Chen x={x - (x < 540 ? 70 : -70)} y={1130} s={4.2} /></g>)}
      <path d="M1080 0 L1080 500 L240 1300 L0 1300 L0 900Z" fill="#FFF0C8" opacity={0.2} />
      <Chen x={540} y={1166} s={6} tach={5 + Math.sin(f / 30) * 0.4} />
      <path d={`M540 300 L540 1180`} stroke="#FFF6DC" strokeWidth={7} opacity={0.5} />
      <rect y={1150} width={W} height={90} fill="#8F5230" stroke={LINE} strokeWidth={7} />
      <rect y={1166} width={W} height={14} fill="#C98A58" />
      <rect y={1240} width={W} height={680} fill="#2A1A14" />
      {[110, 330, 750, 970].map((x) => <g key={x} opacity={0.5}><Chen x={x} y={1860} s={3.4} /></g>)}
      <path d="M60 0 L220 0 L100 900 L60 900Z M760 0 L820 0 L560 1200 L540 1200Z" fill="#FFF" opacity={0.08} />
      {/* bụi sứ li ti */}
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={420 + i * 22} cy={1146 - (i % 3) * 3} r={3 + (i % 3)} fill="#FFF" />)}
    </g>
  );
};
/* tờ giấy trắng gấp tư */
const GapTu: React.FC<{ x: number; y: number; r?: number; s?: number; hien?: boolean }> = ({ x, y, r = 0, s = 1, hien }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-150 -104 L154 -110 L150 106 L-146 110Z" fill="#000" opacity={0.2} transform="translate(8 12)" />
    <path d="M-150 -104 L154 -110 L150 106 L-146 110Z" fill="#FBFAF4" stroke={LINE} strokeWidth={5} />
    <path d="M-148 2 L152 -2 M2 -107 L2 108" stroke="#CFC8B8" strokeWidth={5} />
    <path d="M150 106 L96 108 L152 58Z" fill="#E4DECF" stroke={LINE} strokeWidth={4} />
    {hien && <path d="M-120 -70 H-30 M-120 -46 H-50" stroke="#B8C0CC" strokeWidth={6} />}
  </g>
);
/* 14 · ngăn kéo, tay bà đặt hai nửa chén lên lớp giấy trắng */
const NganKeo: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 34], [-46, 0], clamp);
  return (
    <g>
      <NenGo />
      <rect x={70} y={420} width={940} height={960} rx={14} fill="#2A140A" stroke={LINE} strokeWidth={9} />
      <rect x={110} y={460} width={860} height={860} fill="#5A3420" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={110} x2={970} y1={640 + i * 190} y2={640 + i * 190} stroke="#43250F" strokeWidth={5} />)}
      {/* ba góc giấy so le, chỉ thấy là giấy trắng */}
      <GapTu x={520} y={905} r={-7} s={2.05} /><GapTu x={548} y={890} r={5} s={2.0} /><GapTu x={536} y={880} r={-1} s={1.95} />
      <Chen x={420} y={930} s={2.5} tach={0} o={0} />
      <g transform="translate(470 960) rotate(-72)"><clipPath id="clcNk1"><rect x={-260} y={-400} width={260} height={460} /></clipPath><g clipPath="url(#clcNk1)"><Chen x={0} y={0} s={3.1} /></g><path d="M0 -180 L-22 -142 L18 -105 L-16 -68 L12 -31 L0 12" stroke="#FFF" strokeWidth={9} fill="none" /></g>
      <g transform={`translate(700 ${900 + t}) rotate(64)`}><clipPath id="clcNk2"><rect x={0} y={-400} width={260} height={460} /></clipPath><g clipPath="url(#clcNk2)"><Chen x={0} y={0} s={3.1} /></g><path d="M0 -180 L-22 -142 L18 -105 L-16 -68 L12 -31 L0 12" stroke="#FFF" strokeWidth={9} fill="none" /></g>
      {/* tay bà */}
      <g transform={`translate(0 ${t})`}>
        <path d="M1120 340 L900 560 L990 690 L1120 640Z" fill="#8A6A86" stroke={LINE} strokeWidth={8} />
        <path d="M930 520 Q820 560 740 690 Q700 760 716 800 Q742 812 776 752 Q770 830 786 856 Q816 862 830 770 Q836 840 858 850 Q890 846 884 760 Q980 720 1010 640Z" fill={DA} stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
        <path d="M850 620 q30 20 60 10 M830 680 q30 20 60 10 M880 590 q24 14 50 6" stroke={DA_T} strokeWidth={6} fill="none" />
        {/* chìa khóa buộc dây */}
        <path d={`M1000 560 Q960 700 ${990 + Math.sin(f / 9) * 8} 800`} stroke="#C8302A" strokeWidth={9} fill="none" />
        <g transform={`translate(${990 + Math.sin(f / 9) * 8} 800) rotate(${Math.sin(f / 9) * 8})`}><circle cy={26} r={28} fill="none" stroke="#D9B255" strokeWidth={14} /><path d="M0 54 V150 M0 112 H28 M0 140 H24" stroke="#D9B255" strokeWidth={14} /></g>
      </g>
      <path d="M0 0 L420 0 L980 1920 L560 1920Z" fill="#FFF0C8" opacity={0.12} />
      <rect y={1320} x={110} width={860} height={60} fill="#8F5230" stroke={LINE} strokeWidth={7} />
      <circle cx={540} cy={1480} r={46} fill="#D9B255" stroke={LINE} strokeWidth={8} /><path d="M540 1462 a12 12 0 0 1 7 21 l5 26 h-24 l5 -26 a12 12 0 0 1 7 -21Z" fill="#2A1608" />
    </g>
  );
};
/* 8 · tờ giấy gấp tư kẹp giữa xấp hóa đơn gỗ */
const GiayHoaDon: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [6, 50], [-130, 0], clamp);
  const hd = (x: number, y: number, r: number, c: string) => (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-330} y={-420} width={660} height={860} fill={c} stroke={LINE} strokeWidth={6} />
      <text x={0} y={-330} fontSize={54} fontWeight={800} textAnchor="middle" fill="#2F5A8A" fontFamily={FV}>HÓA ĐƠN GỖ</text>
      {Array.from({ length: 8 }).map((_, i) => <g key={i}><line x1={-290} x2={290} y1={-260 + i * 78} y2={-260 + i * 78} stroke="#8AA0B8" strokeWidth={4} /><path d={`M-270 ${-226 + i * 78} q20 -20 40 0 t40 0 t40 0 M60 ${-226 + i * 78} h${90 + (i % 3) * 40}`} stroke="#4A5A78" strokeWidth={6} fill="none" /></g>)}
      <path d="M-100 -260 V290 M110 -260 V290" stroke="#8AA0B8" strokeWidth={4} />
    </g>
  );
  return (
    <g>
      <NenGo c="#B88A58" v="#946838" />
      {hd(560, 1010, 7, "#F4DCE0")}{hd(530, 1000, -3, "#E4EEF6")}
      <g transform={`translate(0 ${t})`}><GapTu x={640} y={640} r={-8} s={1.5} hien /></g>
      {hd(500, 1080, -6, "#FFF6DC")}
      {/* bàn tay anh Toản (áo ca rô xanh), bút, máy tính */}
      <g transform={`translate(0 ${t * 0.8})`}>
        <path d="M1120 260 L880 420 L980 580 L1120 520Z" fill="#3A6A8A" stroke={LINE} strokeWidth={8} />
        <path d="M900 400 Q800 430 740 520 Q690 590 704 620 Q740 640 790 580 L800 640 Q840 660 856 590 Q880 640 910 620 L960 560Z" fill="#C98F68" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
      </g>
      <g transform="translate(180 620) rotate(-14)"><rect x={-110} y={-150} width={220} height={300} rx={20} fill="#3A3F48" stroke={LINE} strokeWidth={7} /><rect x={-86} y={-124} width={172} height={64} fill="#B8D4B0" /><text x={76} y={-76} fontSize={46} textAnchor="end" fontFamily="monospace" fill="#22301E">0</text>{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-84 + (i % 4) * 46} y={-36 + Math.floor(i / 4) * 56} width={34} height={40} rx={6} fill={i % 4 === 3 ? "#E8863A" : "#D8DCE0"} />)}</g>
      <path d="M120 1620 L520 1500 L530 1526 L140 1650Z" fill="#2F5A8A" stroke={LINE} strokeWidth={6} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${(i * 151) % W} ${1480 + ((i * 67) % 400)} l16 6`} stroke="#F0D29A" strokeWidth={7} strokeLinecap="round" />)}
      <path d="M1080 0 L1080 700 L200 1920 L0 1920 L0 1500Z" fill="#FFF3C0" opacity={0.16} />
    </g>
  );
};
/* 19 · bàn tay bấu thành giường, nhìn qua khe cửa */
const TayBau: React.FC = () => {
  const f = useCurrentFrame();
  const g = Math.sin(f * 1.7) * 2.4;
  return (
    <g>
      <rect width={W} height={H} fill="#15222A" />
      <rect x={250} width={600} height={H} fill="#4E6A72" />
      {/* tường buồng, màn tuyn, trăng qua song */}
      {[0, 1, 2].map((i) => <path key={i} d={`M${560 + i * 90} 160 h60 l-90 420 h-60Z`} fill="#BFE0FF" opacity={0.28} />)}
      <path d="M250 260 Q550 420 850 240 V1010 H250Z" fill="#DCE8EC" opacity={0.22} />
      {[300, 380, 470, 560, 650, 740, 810].map((x, i) => <path key={x} d={`M${x} ${300 + (i % 3) * 30} Q${x + 14} 700 ${x - 6} 1010`} stroke="#EAF4F8" strokeWidth={4} fill="none" opacity={0.35} />)}
      {/* chăn bông, gối */}
      <path d="M250 900 Q420 800 620 860 Q760 830 850 880 V1130 H250Z" fill="#A85A66" stroke={LINE} strokeWidth={7} />
      {[[340, 960], [500, 930], [660, 950], [780, 970], [420, 1050], [590, 1040], [740, 1060]].map(([x, y], i) => <g key={i}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={x} cy={y - 18} rx={9} ry={15} fill="#F2C8B8" transform={`rotate(${r} ${x} ${y})`} />)}<circle cx={x} cy={y} r={8} fill="#E8B84A" /></g>)}
      {/* thành giường gỗ */}
      <rect x={250} y={1110} width={600} height={130} fill="#7C492D" stroke={LINE} strokeWidth={8} />
      <path d="M260 1150 H840 M260 1200 H840" stroke="#5A3018" strokeWidth={6} />
      <rect x={250} y={1240} width={600} height={680} fill="#26363E" />
      {/* bàn tay: mu tay, bốn ngón bấu gập qua thành, khớp trắng */}
      <g transform={`translate(${g} 0)`}>
        <path d="M850 900 L700 960 L690 1070 L850 1060Z" fill="#8A6A86" stroke={LINE} strokeWidth={8} />
        <path d="M720 950 Q560 930 440 1000 Q380 1040 388 1110 L690 1120 Q730 1060 720 950Z" fill={DA} stroke={LINE} strokeWidth={8} />
        <path d="M640 970 Q560 980 500 1040 M660 1010 Q600 1020 560 1070" stroke="#7E8CA8" strokeWidth={8} fill="none" opacity={0.7} />
        {[400, 474, 548, 622].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 34} 1100 Q${x - 38} 1060 ${x} 1056 Q${x + 38} 1060 ${x + 34} 1100 L${x + 28} ${1208 - i * 6} Q${x} ${1236 - i * 6} ${x - 28} ${1208 - i * 6}Z`} fill={DA} stroke={LINE} strokeWidth={7} />
            <ellipse cx={x} cy={1094} rx={25} ry={20} fill="#FBEDE0" />
            <path d={`M${x - 16} ${1180 - i * 6} h32 v22 q-16 14 -32 0Z`} fill="#F2E0D0" stroke={DA_T} strokeWidth={4} />
          </g>
        ))}
        {[[-30, 1034], [40, 1024], [-74, 1066]].map(([x, y], i) => <path key={i} d={`M${380 + x - 20} ${y} l-30 -20`} stroke="#EAF4FF" strokeWidth={7} strokeLinecap="round" opacity={0.5 + Math.sin(f / 3 + i) * 0.4} />)}
      </g>
      {/* hai cánh cửa che hai bên, tay anh Toản nắm cánh phải */}
      <rect x={-10} width={280} height={H} fill="#4A2C1A" stroke={LINE} strokeWidth={9} />
      <rect x={830} width={270} height={H} fill="#3E2416" stroke={LINE} strokeWidth={9} />
      {[40, 900].map((x) => [180, 760, 1340].map((y) => <rect key={`${x}${y}`} x={x} y={y} width={150} height={460} fill="none" stroke="#6A4028" strokeWidth={8} />))}
      <circle cx={866} cy={1010} r={20} fill="#D9B255" stroke={LINE} strokeWidth={6} />
      <path d="M270 0 V1920" stroke="#9CC4D8" strokeWidth={6} opacity={0.5} />
    </g>
  );
};
/* 21 · chén tách đôi ngay trên tay, nước trào */
const ChenTay: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 20], [0, 9], clamp);
  return (
    <g>
      <NenToi id="clcTay" a="#46656E" b="#16262E" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${640 + i * 130} 60 h80 l-130 560 h-80Z`} fill="#BFE0FF" opacity={0.2} />)}
      {/* vỉ thuốc, cốc trên bàn mờ */}
      <g transform="translate(230 560) rotate(-12)" opacity={0.85}><rect x={-120} y={-70} width={240} height={140} rx={12} fill="#C8D2D8" stroke={LINE} strokeWidth={6} />{Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={-84 + (i % 4) * 56} cy={-30 + Math.floor(i / 4) * 60} r={20} fill={i < 3 ? "#8A98A0" : "#F2F6F8"} stroke={LINE} strokeWidth={4} />)}</g>
      <TayKhum x={540} y={1130} tay="#8A6A86"><Chen x={0} y={0} s={6} tach={t} nuoc /></TayKhum>
      {Array.from({ length: 12 }).map((_, i) => {
        const k = interpolate(f, [12 + (i % 5) * 5, 60 + (i % 5) * 8], [0, 1], clamp), x = 360 + i * 33;
        return <g key={i} opacity={k > 0 && k < 1 ? 0.95 : k >= 1 ? 0.5 : 0}><path d={`M${x} ${1140 + k * 40} q10 ${40 + k * 130} 0 ${80 + k * (180 + (i % 4) * 60)}`} stroke="#CFE8F6" strokeWidth={13 - (i % 3) * 3} fill="none" strokeLinecap="round" /><circle cx={x} cy={1230 + k * (330 + (i % 4) * 40)} r={10} fill="#E6F6FF" /></g>;
      })}
      <path d={`M${540 - t * 2} 640 L${540 + t * 2} 640 L540 1160Z`} fill="#E6F6FF" opacity={t / 12} />
      <rect width={W} height={H} fill="#EAF4FF" opacity={interpolate(f, [8, 11, 26], [0, 0.4, 0], clamp)} />
    </g>
  );
};

/* ---------- ngăn kéo tự trượt ra: mười tám chén vỡ, ba tờ giấy ---------- */
const NganMo: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [4, 44], [-620, 0], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return (
    <g>
      <NenGo c="#6E3A20" v="#4A2412" />
      <rect x={60} y={120} width={960} height={300} fill="#1A0C06" stroke={LINE} strokeWidth={9} />
      <g transform={`translate(0 ${t})`}>
        <path d="M110 400 H970 L1030 1450 H50Z" fill="#5A3420" stroke={LINE} strokeWidth={9} />
        {[560, 780, 1010, 1240].map((y, i) => <line key={y} x1={100 - i * 12} x2={980 + i * 12} y1={y} y2={y} stroke="#43250F" strokeWidth={5} />)}
        {/* ba tờ giấy giống hệt, so le */}
        <GapTu x={250} y={1090} r={-9} s={0.98} hien /><GapTu x={540} y={1110} r={2} s={0.98} hien /><GapTu x={828} y={1090} r={8} s={0.98} hien />
        {/* mười tám chiếc chén tách đôi: 6 + 6 + 6 */}
        {Array.from({ length: 18 }).map((_, i) => {
          const r = Math.floor(i / 6), c = i % 6;
          const x = 180 + c * 144 + (r % 2 ? 14 : -8), y = [560, 720, 890][r] + ((i * 37) % 24);
          return <Chen key={i} x={x} y={y} s={1.08} tach={12} r={((i * 47) % 50) - 25} />;
        })}
        <path d="M50 1290 H1030 V1480 H50Z" fill="#8F5230" stroke={LINE} strokeWidth={9} />
        <rect x={90} y={1318} width={900} height={134} rx={14} fill="none" stroke="#B97A4A" strokeWidth={7} />
        <circle cx={540} cy={1384} r={42} fill="#D9B255" stroke={LINE} strokeWidth={8} /><path d="M540 1366 a12 12 0 0 1 7 21 l5 26 h-24 l5 -26 a12 12 0 0 1 7 -21Z" fill="#2A1608" />
      </g>
      <Glow x={160} y={500} r={620} k={1} /><Glow x={940} y={420} r={560} k={0.9} />
      <rect y={1480} width={W} height={440} fill="#1A0C06" opacity={0.35} />
    </g>
  );
};

/* ---------- ba tờ giấy hẹn mổ ---------- */
const GiayHen: React.FC<{ ngay: string; lan: string; ten: string; cuoi?: boolean; so: 1 | 2 | 3 }> = ({ ngay, lan, ten, cuoi, so }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 16], [0, 1], clamp);
  const viet = interpolate(f, [26, 70], [0, 1], clamp);
  return (
    <g>
      <NenGo c="#4A2616" v="#33180C" />
      {/* các tờ đã mở nằm dưới, tờ sau đè lên tờ trước */}
      {so > 1 && <g transform="translate(540 900) rotate(-9)"><rect x={-420} y={-600} width={840} height={1150} fill="#E4DFD0" stroke={LINE} strokeWidth={6} /></g>}
      {so > 2 && <g transform="translate(560 890) rotate(6)"><rect x={-420} y={-600} width={840} height={1150} fill="#ECE8DA" stroke={LINE} strokeWidth={6} /></g>}
      <g transform={`translate(540 ${880 + (1 - t) * 120}) rotate(${(so - 2) * 1.6}) scale(${0.86 + t * 0.14})`} opacity={t}>
        <rect x={-436} y={-616} width={880} height={1210} fill="#000" opacity={0.3} />
        <rect x={-450} y={-630} width={880} height={1210} fill="#FBFAF4" stroke={LINE} strokeWidth={7} />
        <path d="M-450 -24 H430 M-10 -630 V580" stroke="#DAD4C4" strokeWidth={7} />
        <path d="M-396 -566 h54 v-40 h44 v40 h0" stroke="none" fill="none" />
        <g transform="translate(-360 -540)"><circle r={42} fill="#FFF" stroke="#2F6AA8" strokeWidth={8} /><path d="M-8 -26 h16 v18 h18 v16 h-18 v18 h-16 v-18 h-18 v-16 h18Z" fill="#C8302A" /></g>
        <text x={-296} y={-546} fontSize={36} fontWeight={700} fill="#2F4A78" fontFamily={FV}>BỆNH VIỆN · KHOA NGOẠI</text>
        <text x={-296} y={-504} fontSize={30} fill="#5A6A88" fontFamily={FV}>Hà Nội</text>
        <text x={-10} y={-380} fontSize={92} fontWeight={900} textAnchor="middle" fill="#1C2A44" fontFamily={FV}>GIẤY HẸN MỔ</text>
        <text x={-390} y={-270} fontSize={44} fill="#2A3448" fontFamily={FV}>Bệnh nhân: <tspan fontWeight={800}>Hoàng Thị Vân</tspan></text>
        <text x={-390} y={-196} fontSize={44} fill="#2A3448" fontFamily={FV}>Tuổi: 68 · Quê: Lạng Giang</text>
        <text x={-390} y={-110} fontSize={44} fill="#2A3448" fontFamily={FV}>Lần hẹn: <tspan fontWeight={800}>{lan}</tspan></text>
        <text x={-390} y={10} fontSize={48} fill="#2A3448" fontFamily={FV}>Ngày mổ:</text>
        <text x={-390} y={102} fontSize={78} fontWeight={900} fill={cuoi ? "#C8201A" : "#1C2A44"} fontFamily={FV}>{ngay}</text>
        {!cuoi && <path d="M-400 78 Q-80 60 250 84" stroke="#3A3F4A" strokeWidth={10} fill="none" strokeLinecap="round" />}
        {cuoi && (
          <g>
            <text x={-390} y={172} fontSize={46} fontWeight={700} fill="#1C2A44" fontFamily={FV}>6 giờ sáng</text>
            <ellipse cx={-160} cy={92} rx={290} ry={118} fill="none" stroke="#D8201A" strokeWidth={10} pathLength={1} strokeDasharray={`${interpolate(f, [60, 90], [0, 1], clamp)} 1.1`} />
            <g transform="translate(252 30) rotate(-9)" opacity={interpolate(f, [92, 98], [0, 1], clamp)}><text y={0} fontSize={84} textAnchor="middle" fill="#D8201A" fontFamily={TAY}>LẦN CUỐI</text><path d="M-140 22 Q0 8 144 18 M-120 42 Q0 30 130 38" stroke="#D8201A" strokeWidth={8} fill="none" /></g>
          </g>
        )}
        {/* dấu đỏ */}
        <g transform="translate(260 240) rotate(-14)" opacity={0.72}><circle r={88} fill="none" stroke="#D8302A" strokeWidth={9} /><circle r={64} fill="none" stroke="#D8302A" strokeWidth={4} /><path d="M0 -36 l11 24 26 3 -19 18 5 26 -23 -13 -23 13 5 -26 -19 -18 26 -3Z" fill="#D8302A" /></g>
        <path d="M150 260 q30 -70 60 -10 t50 -20 t70 10" stroke="#2F4AA8" strokeWidth={7} fill="none" />
        {/* dòng bút chì của mẹ */}
        <line x1={-400} x2={380} y1={366} y2={366} stroke="#C8C2B2" strokeWidth={4} />
        <clipPath id={`clcBut${so}`}><rect x={-420} y={370} width={830 * viet} height={200} /></clipPath>
        <g clipPath={`url(#clcBut${so})`}>
          <text x={-390} y={494} fontSize={94} fill="#4A4A52" fontFamily={TAY}>{ten} bảo: để con lo.</text>
        </g>
      </g>
      {/* mảnh chén bên mép */}
      <Chen x={110} y={1650} s={2} tach={14} r={-20} /><Chen x={960} y={1690} s={2} tach={14} r={26} />
      <Glow x={60} y={300} r={560} k={0.9} /><Glow x={1020} y={360} r={520} k={0.8} />
    </g>
  );
};

/* 51 · chén sắp rời, chỉ còn một sợi men; nền ghế xe, đèn đường lướt */
const ChenSapRoi: React.FC = () => {
  const f = useCurrentFrame();
  const x = ((f * 9) % 1700) - 300;
  return (
    <g>
      <NenToi id="clcRoi" a="#4A4460" b="#16142A" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={1200 - ((f * 12 + i * 330) % 1400)} cy={300 + (i % 2) * 130} r={50 + i * 10} fill="#FFC86A" opacity={0.3} />)}
      <path d={`M${x} 0 h240 l-400 1920 h-240Z`} fill="#FFE0A0" opacity={0.12} />
      <TayKhum x={540} y={1130} tay="#8A6A86"><Chen x={Math.sin(f * 2.3) * 2} y={0} s={6} tach={interpolate(f, [8, 30], [0.8, 4.4], clamp)} /></TayKhum>
      <path d="M528 1148 Q540 1156 552 1148" stroke="#FFF" strokeWidth={9} fill="none" strokeLinecap="round" />
      <rect width={W} height={H} fill="#EAF4FF" opacity={interpolate(f, [6, 9, 22], [0, 0.35, 0], clamp)} />
    </g>
  );
};
/* 53 · chén đứng yên, nắng đầu ngày */
const ChenYen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <NenToi id="clcYen" a="#F2B88A" b="#6A5078" />
      <path d="M0 620 Q300 560 560 610 T1080 590 V900 H0Z" fill="#7A6288" opacity={0.6} />
      <circle cx={820} cy={560} r={90} fill="#FFF0C0" /><circle cx={820} cy={560} r={220} fill="#FFE0A0" opacity={0.35} />
      <path d={`M820 560 L-100 1200 L200 1920 L1080 1920Z`} fill="#FFE6B0" opacity={0.16 + Math.sin(f / 24) * 0.02} />
      <TayKhum x={540} y={1130} tay="#8A6A86" im><Chen x={0} y={0} s={6} tach={4.4} /></TayKhum>
      <path d="M528 1148 Q540 1156 552 1148" stroke="#FFF" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M560 660 Q760 660 846 724" stroke="#FFF3C0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={interpolate(f, [10, 60], [0, 0.95], clamp)} />
      {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={(i * 91 + f * 0.5) % W} cy={420 + ((i * 113) % 700)} r={4} fill="#FFF6DC" opacity={0.6} />)}
    </g>
  );
};

export const CAN_LIST: Record<string, [string, React.FC]> = {
  chenCuoi: ["chiếc chén men lam nứt dọc trong hai tay người ngồi đồng (tay áo chàm), đêm hầu", ChenCuoi],
  chenDoi: ["chiếc chén nứt đôi vẫn đứng trên giá tủ, sáng sớm", ChenDoi],
  nganKeo: ["ngăn kéo: tay bà già đặt hai nửa chén lên lớp giấy trắng gấp tư, chìa khóa buộc dây", NganKeo],
  giayHoaDon: ["tay đàn ông kẹp tờ giấy gấp tư vào xấp hóa đơn gỗ, máy tính, mùn cưa", GiayHoaDon],
  tayBau: ["qua khe cửa buồng: bàn tay già bấu thành giường, khớp trắng", TayBau],
  chenTay: ["chiếc chén tách đôi ngay trên tay bà già, nước trào, vỉ thuốc, đêm", ChenTay],
  chenNut: ["chiếc chén trong tay bà già đang nứt dần, đêm hầu", ChenNut],
  nganMo: ["ngăn kéo tự trượt ra: mười tám chiếc chén vỡ đôi trên ba tờ giấy gấp tư giống hệt", NganMo],
  to1: ["giấy hẹn mổ lần một, ngày gạch bỏ, bút chì: Toản bảo: để con lo.", () => <GiayHen so={1} lan="thứ nhất" ngay="10 tháng 10" ten="Toản" />],
  to2: ["giấy hẹn mổ lần hai, ngày gạch bỏ, bút chì: Thủy bảo: để con lo.", () => <GiayHen so={2} lan="thứ hai" ngay="28 tháng 10" ten="Thủy" />],
  to3: ["giấy hẹn mổ lần ba, ngày 19 khoanh đỏ, LẦN CUỐI, bút chì: Tiến bảo: để con lo.", () => <GiayHen so={3} lan="thứ ba" ngay="19 tháng 11" ten="Tiến" cuoi />],
  chenSapRoi: ["trong xe đêm: chiếc chén gần rời đôi, còn dính một sợi men", ChenSapRoi],
  chenYen: ["chiếc chén gần rời đôi đứng yên trong tay, nắng đầu ngày", ChenYen],
};
