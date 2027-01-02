import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Candle, Cloud, FLOOR_Y, H, Lantern, Pillar, W } from "../Backgrounds";
import { FONT } from "../Overlays";

/** Bối cảnh, ảnh cận riêng của tập "Tôi lên đền xin cho mẹ quên" (`xin-cho-me-quen`, loạt 10 tập 28/12/2026, C98). Khóa bắt đầu bằng "meQuen".
 *  Dựng theo khung kênh mẫu: nền phẳng ít đồ (mẫu `PhangCanh.tsx`), người đứng y≈1660, cỡ 560–680. Script dựng: scripts/build-xin-cho-me-quen.py */
const LINE = "#2B2233";
const S = { stroke: LINE, strokeWidth: 5, strokeLinejoin: "round" as const };
const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; i?: boolean; a?: "start" | "middle" }> = ({ x, y, s, c = LINE, children, w = 800, i, a = "middle" }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} fontStyle={i ? "italic" : undefined}>{children}</text>
);
const Toi: React.FC<{ o?: number; c?: string }> = ({ o = 0.55, c = "#0B0A1A" }) => <rect width={W} height={H} fill={c} opacity={o} />;
const Trang: React.FC<{ x?: number; y?: number; r?: number }> = ({ x = 860, y = 300, r = 64 }) => <circle cx={x} cy={y} r={r} fill="#EFE4BC" />;
const Mua: React.FC<{ n?: number; o?: number }> = ({ n = 46, o = 0.5 }) => {
  const f = useCurrentFrame();
  return <g>{Array.from({ length: n }).map((_, i) => { const y = (i * 131 + f * 36) % 1920; return <line key={i} x1={(i * 97) % 1080} y1={y} x2={((i * 97) % 1080) - 12} y2={y + 64} stroke="#C8D8E8" strokeWidth={4} opacity={o} />; })}</g>;
};
const Suong: React.FC<{ y: number; k: number; o?: number }> = ({ y, k, o = 0.5 }) => {
  const f = useCurrentFrame();
  return <ellipse cx={540 + Math.sin(f / 70 + k * 2) * 160 + (k % 2 ? 230 : -230)} cy={y} rx={460} ry={52} fill="#E8ECF0" opacity={o} />;
};
const Chieu: React.FC<{ y?: number; c?: string }> = ({ y = FLOOR_Y, c = "#C9A86A" }) => (
  <g>
    <rect y={y} width={W} height={H - y} fill={c} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} x2={W} y1={y + 40 + i * 58} y2={y + 40 + i * 58} stroke="#A8864E" strokeWidth={3} />)}
    <line x1={0} x2={W} y1={y} y2={y} stroke={LINE} strokeWidth={5} />
  </g>
);

/** Quạt lông trắng đầu hồng: khép (dựng đứng) hay mở; gốc (0,0) = cán */
const QuatKhep: React.FC<{ s?: number; mo?: boolean }> = ({ s = 1, mo }) => (
  <g transform={`scale(${s})`} {...S} strokeWidth={3}>
    {mo ? (
      <g>
        {[-60, -40, -20, 0, 20, 40, 60].map((a) => <path key={a} d="M0 0 L0 -150" stroke="#F6F3EE" strokeWidth={22} strokeLinecap="round" transform={`rotate(${a})`} />)}
        {[-60, -40, -20, 0, 20, 40, 60].map((a) => <circle key={a} cx={0} cy={-150} r={13} fill="#F2A3B8" transform={`rotate(${a})`} />)}
      </g>
    ) : (
      <g><path d="M-12 0 L-22 -60 L-16 -100 L-24 -140 Q0 -186 24 -140 L16 -100 L22 -60 L12 0Z" fill="#F6F3EE" /><path d="M-8 -40 L8 -40 M-10 -80 L10 -80 M-12 -120 L12 -120" stroke="#D8D2C8" strokeWidth={3} /><ellipse cx={0} cy={-162} rx={14} ry={18} fill="#F2A3B8" /></g>
    )}
    <rect x={-8} y={0} width={16} height={46} rx={6} fill="#C98A3E" />
  </g>
);

/** Ban Cô (hồng): khám, mặt ban, gầm tối. to = bản cận (gầm rộng, dùng cho cảnh cúi xuống gầm, chui vào gầm) */
const BanCo: React.FC<{ dem?: boolean; to?: boolean; bia?: boolean }> = ({ dem, to, bia }) => {
  const f = useCurrentFrame();
  if (to)
    return (
      <g>
        <rect x={150} y={1040} width={780} height={620} fill="url(#meQuenGam)" />
        <g {...S}>
          <rect x={60} y={960} width={960} height={80} fill="#7A3A22" />
          <rect x={80} y={1040} width={920} height={34} fill="#5A2A18" />
          <rect x={100} y={1040} width={56} height={620} fill="#5A2A18" /><rect x={924} y={1040} width={56} height={620} fill="#5A2A18" />
          <path d="M80 1074 h920 l-18 60 h-884Z" fill="#F2A3B8" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={120 + i * 118} y={1134} width={34} height={28} fill="#E3B23C" strokeWidth={3} />)}
          <path d="M470 960 Q480 880 540 880 Q600 880 610 960Z" fill="#8A5A2A" />
          {[500, 540, 580].map((x, i) => <path key={x} d={`M${x} 880 q${Math.sin(f / 18 + i) * 16} -70 ${Math.sin(f / 12 + i) * 24} -140`} stroke="#BBB" strokeWidth={4} fill="none" opacity={0.6} />)}
          <ellipse cx={300} cy={950} rx={90} ry={22} fill="#E8DCC0" /><circle cx={270} cy={920} r={30} fill="#E3B23C" /><circle cx={320} cy={915} r={30} fill="#D96A3E" />
          <ellipse cx={780} cy={950} rx={90} ry={22} fill="#E8DCC0" /><circle cx={760} cy={918} r={32} fill="#8DB85A" /><circle cx={810} cy={922} r={26} fill="#E3B23C" />
        </g>
        <Candle x={160} y={930} seed={1} /><Candle x={920} y={930} seed={4} />
        {dem && <ellipse cx={540} cy={760} rx={520} ry={300} fill="#FFC56A" opacity={0.1} />}
      </g>
    );
  return (
    <g>
      <g {...S}>
        {!bia && <path d="M250 330 h580 l40 60 h-660Z" fill="#8E2A1E" />}
        {!bia && <rect x={300} y={240} width={480} height={100} rx={8} fill="#E3B23C" />}
        <rect x={290} y={390} width={500} height={420} fill="#3A1A22" strokeWidth={6} />
        <path d="M300 390 h120 Q400 600 430 810 h-130Z" fill="#F2A3B8" />
        <path d="M780 390 h-120 Q680 600 650 810 h130Z" fill="#F2A3B8" />
        <rect x={430} y={390} width={220} height={420} fill="#F8CDD8" />
      </g>
      {!bia && <Chu x={540} y={312} s={62} c="#8E2A1E">CÔ CHÍN</Chu>}
      <g transform="translate(540 720)"><QuatKhep s={1.25} mo /></g>
      {[[470, 440], [610, 470]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={k * 14 - 20} cy={Math.sin(k + f / 40) * 10} r={9} fill="#F48FB0" stroke={LINE} strokeWidth={2} />)}</g>)}
      <g {...S}>
        <rect x={230} y={1000} width={620} height={60} fill="#7A3A22" />
        <path d="M230 1060 h620 l-14 46 h-592Z" fill="#F2A3B8" />
        <rect x={286} y={1106} width={508} height={154} fill="#160C10" />
        <rect x={250} y={1106} width={36} height={154} fill="#5A2A18" /><rect x={794} y={1106} width={36} height={154} fill="#5A2A18" />
        <path d="M500 1000 Q508 940 540 940 Q572 940 580 1000Z" fill="#8A5A2A" />
        {[525, 540, 555].map((x, i) => <path key={x} d={`M${x} 940 q${Math.sin(f / 18 + i) * 12} -50 ${Math.sin(f / 12 + i) * 18} -100`} stroke="#BBB" strokeWidth={3} fill="none" opacity={0.6} />)}
        <ellipse cx={390} cy={992} rx={54} ry={14} fill="#E8DCC0" /><circle cx={375} cy={972} r={20} fill="#E3B23C" /><circle cx={405} cy={970} r={20} fill="#D96A3E" />
        <ellipse cx={690} cy={992} rx={54} ry={14} fill="#E8DCC0" /><circle cx={676} cy={972} r={22} fill="#8DB85A" /><circle cx={708} cy={974} r={18} fill="#E3B23C" />
      </g>
      <Candle x={300} y={972} seed={1} /><Candle x={780} y={972} seed={4} />
    </g>
  );
};

/** Người vẽ phẳng nhìn thẳng, tỉ lệ như dàn nhân vật (đầu to ~1/3): x,y = chân; h = cao.
 *  tayT / tayP = vị trí bàn tay trái / phải (tọa độ tương đối chân, mặc định buông); quat = tay phải cầm quạt lông khép; bun = búi tóc bạc; khan = khăn vấn */
const Nguoi: React.FC<{ x: number; y: number; h: number; ao: string; toc: string; khan?: string; quan?: string; bare?: boolean; vien?: string; quat?: boolean; bun?: boolean; tayT?: [number, number]; tayP?: [number, number]; ma?: boolean; cuoi?: boolean; dai?: string }> = ({ x, y, h, ao, toc, khan, quan = "#2F2A33", bare, vien, quat, bun, tayT, tayP, ma, cuoi, dai }) => {
  const r = h * 0.15, cy = -h + r + h * 0.02, vai = -h + 2 * r - h * 0.01, da = "#F2D3B8";
  const T = tayT ?? [-h * 0.19, -h * 0.4], P = tayP ?? [h * 0.19, -h * 0.4];
  const robe = !!vien;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* chân, bàn chân */}
      {!robe && <><rect x={-h * 0.14} y={-h * 0.3} width={h * 0.12} height={h * 0.3} fill={quan} {...S} strokeWidth={3} /><rect x={h * 0.02} y={-h * 0.3} width={h * 0.12} height={h * 0.3} fill={quan} {...S} strokeWidth={3} /></>}
      <ellipse cx={-h * 0.08} cy={0} rx={h * 0.07} ry={h * 0.025} fill={bare ? da : "#5B3A29"} {...S} strokeWidth={3} />
      <ellipse cx={h * 0.08} cy={0} rx={h * 0.07} ry={h * 0.025} fill={bare ? da : "#5B3A29"} {...S} strokeWidth={3} />
      {/* thân (áo cánh tới hông, hay áo dài tới gần chân) */}
      <path d={robe ? `M${-h * 0.15} ${vai} L${h * 0.15} ${vai} L${h * 0.23} ${-h * 0.02} L${-h * 0.23} ${-h * 0.02}Z` : `M${-h * 0.15} ${vai} L${h * 0.15} ${vai} L${h * 0.19} ${-h * 0.28} L${-h * 0.19} ${-h * 0.28}Z`} fill={ao} {...S} strokeWidth={4} />
      {robe && vien && <path d={`M${-h * 0.225} ${-h * 0.04} L${h * 0.225} ${-h * 0.04}`} stroke={vien} strokeWidth={h * 0.02} />}
      {robe && vien && <path d={`M0 ${vai} L${h * 0.1} ${vai + h * 0.12}`} stroke={vien} strokeWidth={h * 0.018} fill="none" />}
      {dai && <rect x={-h * 0.18} y={-h * 0.42} width={h * 0.36} height={h * 0.035} fill={dai} {...S} strokeWidth={3} />}
      {/* tay */}
      <path d={`M${-h * 0.13} ${vai + h * 0.03} Q${(T[0] - h * 0.13) / 2 - h * 0.04} ${(T[1] + vai) / 2} ${T[0]} ${T[1]}`} stroke={ao} strokeWidth={h * 0.075} fill="none" strokeLinecap="round" />
      <path d={`M${h * 0.13} ${vai + h * 0.03} Q${(P[0] + h * 0.13) / 2 + h * 0.04} ${(P[1] + vai) / 2} ${P[0]} ${P[1]}`} stroke={ao} strokeWidth={h * 0.075} fill="none" strokeLinecap="round" />
      <circle cx={T[0]} cy={T[1]} r={h * 0.04} fill={da} {...S} strokeWidth={3} />
      <circle cx={P[0]} cy={P[1]} r={h * 0.04} fill={da} {...S} strokeWidth={3} />
      {quat && <g transform={`translate(${P[0]} ${P[1] + h * 0.02})`}><QuatKhep s={h / 640} /></g>}
      {/* đầu, tóc, khăn, mặt */}
      <circle cx={0} cy={cy} r={r} fill={da} {...S} strokeWidth={4} />
      <path d={`M${-r} ${cy - r * 0.05} Q${-r * 0.9} ${cy - r * 1.18} 0 ${cy - r * 1.12} Q${r * 0.9} ${cy - r * 1.18} ${r} ${cy - r * 0.05} Q${r * 0.6} ${cy - r * 0.55} 0 ${cy - r * 0.6} Q${-r * 0.6} ${cy - r * 0.55} ${-r} ${cy - r * 0.05}Z`} fill={toc} {...S} strokeWidth={3} />
      {bun && <circle cx={0} cy={cy - r * 1.12} r={r * 0.32} fill={toc} {...S} strokeWidth={3} />}
      {khan && <path d={`M${-r * 1.02} ${cy - r * 0.3} Q0 ${cy - r * 1.4} ${r * 1.02} ${cy - r * 0.3} Q0 ${cy - r * 0.78} ${-r * 1.02} ${cy - r * 0.3}Z`} fill={khan} {...S} strokeWidth={3} />}
      <circle cx={-r * 0.36} cy={cy + r * 0.02} r={r * 0.08} fill={LINE} /><circle cx={r * 0.36} cy={cy + r * 0.02} r={r * 0.08} fill={LINE} />
      {ma && <><circle cx={-r * 0.55} cy={cy + r * 0.32} r={r * 0.16} fill="#F2A3B8" opacity={0.7} /><circle cx={r * 0.55} cy={cy + r * 0.32} r={r * 0.16} fill="#F2A3B8" opacity={0.7} /></>}
      <path d={cuoi ? `M${-r * 0.22} ${cy + r * 0.42} q${r * 0.22} ${r * 0.2} ${r * 0.44} 0` : `M${-r * 0.18} ${cy + r * 0.46} h${r * 0.36}`} stroke={LINE} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ---------- Đền bà Mến: gian thờ ban Cô, cổng đền ---------- */
const Den: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), gam = v.includes("gam"), hau = v.includes("hau"), bia = v.includes("bia");
  if (v.includes("cong")) {
    return (
      <g>
        <rect width={W} height={H} fill="#1A2244" />
        <Trang x={820} y={300} r={70} />
        {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 173) % 1080} cy={(i * 97) % 700} r={2 + (i % 3)} fill="#F4EBCC" opacity={0.5 + ((i * 7) % 5) / 10} />)}
        <path d="M0 1200 Q540 1150 1080 1200 V1920 H0Z" fill="#4B4A5C" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1270 + i * i * 30 + i * 50} y2={1270 + i * i * 30 + i * 50} stroke="#3A3848" strokeWidth={4} />)}
        <g {...S}>
          <rect x={60} y={560} width={150} height={640} fill="#8E3A2C" /><rect x={870} y={560} width={150} height={640} fill="#8E3A2C" />
          <path d="M20 560 h230 l-20 -60 h-190Z" fill="#6E2A1E" /><path d="M830 560 h230 l-20 -60 h-190Z" fill="#6E2A1E" />
          <rect x={210} y={600} width={660} height={90} fill="#C44232" />
          <path d="M180 600 Q540 520 900 600 L900 560 Q540 470 180 560Z" fill="#6E2A1E" />
          <rect x={210} y={690} width={40} height={510} fill="#5A2A18" /><rect x={830} y={690} width={40} height={510} fill="#5A2A18" />
        </g>
        <Chu x={540} y={662} s={44} c="#F7E4B4">ĐỀN CÔ</Chu>
        <Lantern x={135} y={640} seed={0} /><Lantern x={945} y={640} seed={2} />
        <Suong y={1250} k={0} o={0.18} />
        {v.includes("mua") && <Mua />}
      </g>
    );
  }
  return (
    <g>
      <defs>
        <radialGradient id="meQuenGam" cx="50%" cy="20%" r="80%"><stop offset="0%" stopColor="#3A1C24" /><stop offset="100%" stopColor="#0E0608" /></radialGradient>
      </defs>
      <rect width={W} height={FLOOR_Y} fill="#6E2F3A" />
      {[160, 920].map((x) => <rect key={x} x={x} y={0} width={14} height={FLOOR_Y} fill="#5E2733" />)}
      <Chieu c={hau ? "#D8B878" : "#C9A86A"} />
      {hau && <g {...S}><rect x={120} y={1300} width={840} height={560} fill="#B8322C" opacity={0.85} /><rect x={150} y={1330} width={780} height={500} fill="none" stroke="#E3B23C" strokeWidth={8} /></g>}
      {!gam && <><Pillar x={18} /><Pillar x={992} /></>}
      <BanCo dem={dem} to={gam} bia={bia} />
      {!gam && <><Lantern x={120} y={300} seed={0} /><Lantern x={960} y={300} seed={2} /></>}
      {bia && (
        <g>
          <rect x={860} y={330} width={220} height={930} fill="#141B3A" {...S} />
          <circle cx={1010} cy={420} r={42} fill="#EFE4BC" />
          <path d="M860 1100 Q960 1080 1080 1100 V1260 H860Z" fill="#3A3848" />
          <Nguoi x={965} y={1250} h={520} ao="#6B4E3D" toc="#E8E4DC" bun bare />
        </g>
      )}
      {dem && <Toi o={0.5} />}
      {dem && <ellipse cx={540} cy={900} rx={520} ry={420} fill="#FFC56A" opacity={0.1} />}
      {v.includes("tay") && (() => { const d = interpolate(f, [20, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); return (
        <g transform={`translate(${-170 + d * 170} 1365) scale(0.8)`} {...S} strokeWidth={4}>
          <path d="M-220 -70 L60 -50 L60 50 L-220 70Z" fill="#6B4E3D" />
          <path d="M60 -52 Q150 -70 190 -30 Q200 20 170 50 Q120 70 60 52Z" fill="#E8C6A8" />
          {[-30, -10, 10, 30].map((k, i) => <rect key={k} x={170 + (i % 2) * 6} y={k - 9} width={46} height={18} rx={9} fill="#E8C6A8" />)}
        </g>); })()}
    </g>
  );
};

const San: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem");
  return (
    <g>
      <rect width={W} height={H} fill="#EDD9B0" />
      <circle cx={200} cy={330} r={70} fill="#F5DC93" /><Cloud x={560} y={220} s={0.8} /><Cloud x={120} y={520} s={0.6} />
      <path d="M0 860 Q300 820 560 850 T1080 830 V940 H0Z" fill="#6FA3B8" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${(i * 211) % 900} ${870 + i * 12} q40 -10 80 0`} stroke="#D6EAF0" strokeWidth={4} fill="none" transform={`translate(${Math.sin(f / 26 + i) * 14} 0)`} />)}
      <path d="M0 920 Q540 880 1080 930 V1300 H0Z" fill="#8FAE72" {...S} />
      <g {...S}>
        <rect x={60} y={620} width={520} height={320} fill="#D98A3E" /><path d="M0 640 Q320 420 640 640 L600 660 H40Z" fill="#B03326" />
        <rect x={230} y={740} width={180} height={200} fill="#6B2119" /><rect x={120} y={690} width={400} height={50} fill="#E3B23C" />
        <path d="M800 1300 Q780 900 820 560" strokeWidth={46} stroke="#6E4A30" fill="none" />
        {[-160, -110, -60, -10, 40, 90].map((a) => <path key={a} d="M0 0 Q120 -90 300 -30 Q140 -20 0 0Z" transform={`translate(820 560) rotate(${a + Math.sin(f / 28) * 2})`} fill="#4E8A50" strokeWidth={4} />)}
        {[[700, 480], [900, 520], [760, 420], [960, 640], [850, 700]].map(([x, y], i) => <path key={i} d="M0 0 q-14 -22 0 -40 q14 18 0 40Z" transform={`translate(${x} ${y + Math.sin(f / 20 + i) * 4})`} fill="#D9442E" strokeWidth={3} />)}
      </g>
      <Chu x={320} y={728} s={40} c="#7A2018">ĐỀN</Chu>
      <rect y={1300} width={W} height={620} fill="#B9AE98" />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} x2={W} y1={1360 + i * i * 26 + i * 50} y2={1360 + i * i * 26 + i * 50} stroke="#978C78" strokeWidth={4} />)}
      <line x1={0} x2={W} y1={1300} y2={1300} stroke={LINE} strokeWidth={5} />
      <g {...S}><rect x={760} y={1690} width={320} height={34} fill="#8A5A3A" /><rect x={790} y={1724} width={26} height={160} fill="#6E4128" /><rect x={1030} y={1724} width={26} height={160} fill="#6E4128" /></g>
      {dem && <Toi o={0.6} />}{dem && <Trang x={200} y={330} r={70} />}
    </g>
  );
};

/* ---------- Nhà ngói ba gian (bà Thoán): trong nhà, hiên, cổng, giường, tủ ---------- */
const Nha: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), cua = v.includes("cua") || v.includes("mua"), mua = v.includes("mua");
  if (v.includes("cong")) {
    return (
      <g>
        <rect width={W} height={H} fill={dem ? "#1A2244" : "#EADCAC"} />
        {dem ? <Trang x={840} y={300} r={66} /> : <circle cx={840} cy={300} r={66} fill="#F8E3A0" />}
        <path d="M0 980 Q540 930 1080 980 V1300 H0Z" fill={dem ? "#2E3C3A" : "#86A860"} />
        {[80, 180, 920, 1010].map((x, i) => <path key={x} d={`M${x} 980 Q${x - 40} 700 ${x + 20} 520 Q${x + 60} 700 ${x + 30} 980Z`} fill={dem ? "#223030" : "#4E8A50"} transform={`translate(${Math.sin(f / 30 + i) * 6} 0)`} />)}
        <rect y={1300} width={W} height={620} fill={dem ? "#3C3A48" : "#B9AE98"} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} x2={W} y1={1360 + i * i * 26 + i * 50} y2={1360 + i * i * 26 + i * 50} stroke={dem ? "#2C2A36" : "#978C78"} strokeWidth={4} />)}
        <line x1={0} x2={W} y1={1300} y2={1300} stroke={LINE} strokeWidth={5} />
        <g {...S}>
          <rect x={120} y={700} width={110} height={600} fill="#B48A5E" /><rect x={850} y={700} width={110} height={600} fill="#B48A5E" />
          <path d="M100 700 h150 l-10 -40 h-130Z" fill="#8E6A48" /><path d="M830 700 h150 l-10 -40 h-130Z" fill="#8E6A48" />
          <rect x={230} y={880} width={120} height={420} fill="#6E4128" /><rect x={730} y={880} width={120} height={420} fill="#6E4128" />
          {[260, 300, 760, 800].map((x) => <line key={x} x1={x} x2={x} y1={900} y2={1280} stroke="#4A2A1E" strokeWidth={4} />)}
          <path d="M350 1300 Q540 1200 730 1300" fill="none" strokeWidth={4} stroke="#8A8070" />
        </g>
        {dem && <Suong y={1250} k={1} o={0.16} />}
        {mua && <Mua />}
        {mua && <ellipse cx={540} cy={1500} rx={300} ry={40} fill="#8FA3B8" opacity={0.35} />}
      </g>
    );
  }
  if (v.includes("hien")) {
    return (
      <g>
        <rect width={W} height={H} fill={dem ? "#1A2244" : "#EED9A8"} />
        {!dem && <circle cx={880} cy={280} r={66} fill="#F8E3A0" />}
        <g {...S}>
          <rect x={0} y={520} width={W} height={740} fill="#E6D2A6" />
          <path d="M-20 540 L1100 540 L1100 480 L-20 480Z" fill="#A8432C" />
          <rect x={120} y={540} width={44} height={720} fill="#8A5A3A" /><rect x={916} y={540} width={44} height={720} fill="#8A5A3A" />
          <rect x={430} y={700} width={220} height={560} fill="#4A2A1E" />
          <rect x={230} y={720} width={130} height={130} fill="#8DB8CE" /><rect x={720} y={720} width={130} height={130} fill="#8DB8CE" />
          <path d="M230 785 h130 M295 720 v130 M720 785 h130 M785 720 v130" />
        </g>
        <rect y={FLOOR_Y} width={W} height={120} fill="#B86A4A" /><line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
        <rect y={1380} width={W} height={540} fill="#B9AE98" /><line x1={0} x2={W} y1={1380} y2={1380} stroke={LINE} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={0} x2={W} y1={1440 + i * i * 30 + i * 50} y2={1440 + i * i * 30 + i * 50} stroke="#978C78" strokeWidth={4} />)}
        {v.includes("tui") && <g transform="translate(125 1250)" {...S}><path d="M-110 0 L110 0 L96 -120 L-96 -120Z" fill="#5F7FA0" /><path d="M-60 -120 Q-50 -190 0 -190 Q50 -190 60 -120" fill="none" strokeWidth={14} /><rect x={-70} y={-90} width={140} height={34} rx={6} fill="#B5605E" /></g>}
        {dem && <Toi o={0.55} />}
      </g>
    );
  }
  if (v.includes("giuong")) {
    return (
      <g>
        <rect width={W} height={FLOOR_Y} fill="#8A7054" /><rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#6E5A44" /><line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
        <g transform="translate(640 340)"><rect width={330} height={380} fill="#1C2850" {...S} /><circle cx={240} cy={90} r={42} fill="#F2E4B4" /><path d="M165 0 V380 M0 190 H330" {...S} fill="none" /></g>
        <g {...S}>
          <rect x={340} y={1330} width={700} height={70} rx={10} fill="#8A5A3A" />
          <rect x={356} y={1290} width={668} height={52} rx={14} fill="#F6F1E4" />
          <rect x={366} y={1240} width={200} height={66} rx={26} fill="#FFFFFF" />
          <rect x={362} y={1400} width={34} height={180} fill="#6E4128" /><rect x={984} y={1400} width={34} height={180} fill="#6E4128" />
        </g>
        <Toi o={0.5} />
      </g>
    );
  }
  if (v.includes("tu")) {
    return (
      <g>
        <rect width={W} height={FLOOR_Y} fill="#7A6248" /><rect y={FLOOR_Y} width={W} height={H - FLOOR_Y} fill="#5E4A38" /><line x1={0} x2={W} y1={FLOOR_Y} y2={FLOOR_Y} stroke={LINE} strokeWidth={5} />
        <g {...S}>
          <rect x={160} y={360} width={760} height={900} fill="#6E4128" />
          <rect x={200} y={400} width={320} height={820} fill="#2A1810" /><rect x={560} y={400} width={320} height={820} fill="#8A5434" />
          <path d="M560 400 L470 360 L470 1200 L560 1220Z" fill="#B98550" />
          {[["#B5605E", 560], ["#5F7FA0", 720], ["#E8DCC0", 880]].map(([c, y]) => <rect key={y} x={210} y={y as number} width={300} height={70} rx={6} fill={c as string} strokeWidth={3} />)}
          <path d="M230 1200 L320 1080 L470 1080 L500 1200Z" fill="#8E6A48" />
          <path d="M330 1090 Q345 1030 400 1030 Q450 1030 460 1090" fill="none" strokeWidth={8} />
        </g>
        <Toi o={0.35} />
        <ellipse cx={540} cy={900} rx={420} ry={520} fill="#FFC56A" opacity={0.1} />
      </g>
    );
  }
  return (
    <g>
      <rect width={W} height={FLOOR_Y} fill="#E6D2A6" />
      {[150, 930].map((x) => <rect key={x} x={x - 22} y={0} width={44} height={FLOOR_Y} fill="#8A5A3A" {...S} />)}
      <g {...S}>
        <rect x={300} y={420} width={480} height={34} fill="#8A5A3A" />
        <rect x={420} y={280} width={240} height={140} fill="#7A3A22" /><rect x={450} y={305} width={180} height={90} fill="#D8C8A8" />
        <path d="M510 420 Q516 380 540 380 Q564 380 570 420Z" fill="#8A5A2A" />
        {[530, 540, 550].map((x, i) => <path key={x} d={`M${x} 380 q${Math.sin(f / 18 + i) * 10} -40 ${Math.sin(f / 12 + i) * 14} -80`} stroke="#BBB" strokeWidth={3} fill="none" opacity={0.55} />)}
        <rect x={300} y={454} width={28} height={260} fill="#8A5A3A" /><rect x={752} y={454} width={28} height={260} fill="#8A5A3A" />
      </g>
      {!dem && <><Candle x={360} y={400} seed={2} /><Candle x={720} y={400} seed={5} /></>}
      {dem && [360, 720].map((x) => <rect key={x} x={x - 8} y={372} width={16} height={46} fill="#D8D2C4" {...S} strokeWidth={3} />)}
      <g {...S}>
        <rect x={700} y={560} width={300} height={700} fill={cua ? (dem ? "#141B3A" : "#B9D8E8") : "#6E4128"} />
        {cua && dem && <circle cx={920} cy={660} r={38} fill="#EFE4BC" />}
        {cua && <path d="M700 1120 Q850 1090 1000 1120 V1260 H700Z" fill={dem ? "#3C3A48" : "#B9AE98"} />}
        {cua ? <><path d="M700 560 L640 540 L640 1280 L700 1260Z" fill="#5A2A18" /><path d="M1000 560 L1060 540 L1060 1280 L1000 1260Z" fill="#5A2A18" /></> : <><path d="M850 560 V1260 M700 760 H1000 M700 1000 H1000" /><rect x={760} y={900} width={180} height={22} fill="#C98A3E" /></>}
      </g>
      <g {...S}><rect x={0} y={1080} width={420} height={40} fill="#8A5A3A" /><rect x={30} y={1120} width={30} height={140} fill="#6E4128" /><rect x={360} y={1120} width={30} height={140} fill="#6E4128" /></g>
      <Chieu c="#B86A4A" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1300 + i * i * 10 + i * 44} y2={1300 + i * i * 10 + i * 44} stroke="#9C5439" strokeWidth={4} />)}
      <g {...S}><rect x={780} y={1690} width={300} height={30} fill="#8A5A3A" /><rect x={810} y={1720} width={24} height={150} fill="#6E4128" /><rect x={1040} y={1720} width={24} height={150} fill="#6E4128" /></g>
      <defs><clipPath id="meQuenCua"><rect x={700} y={560} width={300} height={700} /></clipPath></defs>
      {mua && <g clipPath="url(#meQuenCua)"><Mua n={30} /></g>}
      {dem && <Toi o={0.56} />}
      {dem && !cua && <ellipse cx={540} cy={1500} rx={400} ry={260} fill="#FFC56A" opacity={0.08} />}
    </g>
  );
};

/* ---------- Giàn giáo công trường, bờ sông sương mù ---------- */
const Gian: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#DCE8F0" /><circle cx={880} cy={260} r={70} fill="#F8E3A0" /><Cloud x={160} y={240} color="#F2F4F6" />
      <rect x={0} y={700} width={W} height={1220} fill="#C8604A" />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} x2={W} y1={700 + i * 90} y2={700 + i * 90} stroke="#A94A38" strokeWidth={5} />)}
      {Array.from({ length: 14 }).map((_, i) => Array.from({ length: 5 }).map((_, j) => <line key={`${i}-${j}`} x1={(i % 2) * 108 + j * 216} x2={(i % 2) * 108 + j * 216} y1={700 + i * 90} y2={790 + i * 90} stroke="#A94A38" strokeWidth={5} />))}
      <g {...S}>
        {[120, 540, 960].map((x) => <rect key={x} x={x - 14} y={300} width={28} height={1620} fill="#7A8794" />)}
        <rect x={60} y={1000} width={960} height={30} fill="#B98550" /><rect x={60} y={1030} width={960} height={14} fill="#8E6A48" />
        <rect x={60} y={1640} width={960} height={30} fill="#B98550" />
        <path d="M120 640 H960 M120 1300 H960" strokeWidth={12} stroke="#7A8794" />
      </g>
      <Cloud x={700 + Math.sin(f / 60) * 20} y={420} s={0.6} color="#F2F4F6" />
    </g>
  );
};
const Bai: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#D5DDE2" />
      <rect y={760} width={W} height={200} fill="#9FB6C2" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${(i * 211) % 900} ${800 + i * 24} q40 -8 80 0`} stroke="#C8DAE2" strokeWidth={4} fill="none" transform={`translate(${Math.sin(f / 26 + i) * 14} 0)`} />)}
      <rect y={960} width={W} height={960} fill="#7E9A5E" />
      {Array.from({ length: 22 }).map((_, i) => { const x = (i * 97) % 1080, h = 320 + (i % 4) * 90, y = 1000 + (i % 3) * 110; return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d={`M0 ${h} L0 0`} stroke="#4E7A3A" strokeWidth={9} />
          {[0.3, 0.55, 0.8].map((p) => <path key={p} d={`M0 ${h * p} Q${40 + Math.sin(f / 24 + i) * 8} ${h * p - 90} 110 ${h * p - 60}`} stroke="#5E8A44" strokeWidth={8} fill="none" />)}
          {[0.42, 0.68].map((p) => <path key={p} d={`M0 ${h * p} Q${-40 - Math.sin(f / 24 + i) * 8} ${h * p - 80} -100 ${h * p - 50}`} stroke="#5E8A44" strokeWidth={8} fill="none" />)}
        </g>); })}
      <Suong y={900} k={0} o={0.55} /><Suong y={1040} k={1} o={0.5} /><Suong y={1200} k={2} o={0.42} /><Suong y={1500} k={3} o={0.35} />
      <rect width={W} height={H} fill="#E8ECF0" opacity={0.22} />
    </g>
  );
};

/* ---------- Cận: túi vải, tờ giấy, cảnh thiêng Cô dắt bà tới ban ---------- */
const AoTreCon: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = -8 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...S}>
    <path d="M-150 -40 L-60 -100 L-30 -70 L30 -70 L60 -100 L150 -40 L120 20 L90 0 L100 170 L-100 170 L-90 0 L-120 20Z" fill="#6FA3C8" />
    <path d="M60 -100 L150 -40 L120 20 L96 -4 L70 -60Z" fill="#4A7FA8" />
    <path d="M86 -70 L118 -24 L98 -6 L76 -40 L60 -62Z" fill="#2A1A14" />
    <path d="M60 -62 l8 -10 M72 -46 l10 -8 M88 -28 l8 -10" stroke="#C9A86A" strokeWidth={3} />
    <path d="M-30 -70 Q0 -40 30 -70" fill="none" />
  </g>
);
const ToGiay: React.FC<{ x: number; y: number; s?: number; r?: number; ro?: boolean }> = ({ x, y, s = 1, r = 6, ro }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-300} y={-380} width={600} height={760} fill="#E9DCB4" {...S} />
    <ellipse cx={-120} cy={-200} rx={120} ry={80} fill="#D9C48E" opacity={0.6} /><ellipse cx={180} cy={240} rx={100} ry={120} fill="#D9C48E" opacity={0.5} />
    <path d="M-300 -380 L-240 -380 L-300 -300Z" fill="#C9B480" />
    {ro ? (
      <g>
        <Chu x={0} y={-290} s={34} w={700} c="#4A3A2C">BAN TỔ CHỨC HỘI ĐỀN</Chu>
        <Chu x={0} y={-240} s={34} w={700} c="#4A3A2C">THÔNG BÁO</Chu>
        <Chu x={-260} y={-150} s={36} w={500} c="#4A3A2C" a="start">Cháu CHIẾN, bốn tuổi,</Chu>
        <Chu x={-260} y={-90} s={36} w={500} c="#4A3A2C" a="start">tên gọi ở nhà là BỜM,</Chu>
        <Chu x={-260} y={-30} s={36} w={500} c="#4A3A2C" a="start">áo xanh rách vai,</Chu>
        <Chu x={-260} y={30} s={36} w={500} c="#4A3A2C" a="start">lạc từ ba giờ chiều.</Chu>
        <Chu x={-260} y={120} s={36} w={500} c="#4A3A2C" a="start">Ai thấy báo loa.</Chu>
        <Chu x={120} y={300} s={30} w={500} c="#6A5A4C" i>Hội đền, mùng ba tháng ba</Chu>
      </g>
    ) : (
      <g opacity={0.7}>{[-280, -230, -180, -130, -80, -30, 20, 70, 120].map((yy, i) => <rect key={yy} x={-240} y={yy} width={i % 3 === 2 ? 300 : 440} height={14} rx={4} fill="#6A5A4C" />)}</g>
    )}
  </g>
);
const VAT: Record<string, React.FC> = {
  tui: () => (
    <g>
      <rect width={W} height={H} fill="#2A1810" /><rect y={1120} width={W} height={800} fill="#4A2A1E" /><line x1={0} x2={W} y1={1120} y2={1120} stroke={LINE} strokeWidth={6} />
      <g transform="translate(540 1180)" {...S}><path d="M-330 0 L330 0 L300 -420 L-300 -420Z" fill="#7A5A45" /><path d="M-300 -420 Q-200 -520 0 -500 Q200 -520 300 -420" fill="none" strokeWidth={16} /><path d="M-330 0 h660" strokeWidth={8} /></g>
      <path d="M240 760 Q540 700 840 760 L860 1180 H220Z" fill="#5A3A2A" opacity={0.6} />
      <AoTreCon x={420} y={900} s={1.25} r={-10} />
      <ToGiay x={700} y={1000} s={0.42} r={12} />
    </g>
  ),
  giay: () => <g><rect width={W} height={H} fill="#2A1810" /><ellipse cx={540} cy={960} rx={600} ry={700} fill="#5A3A2A" opacity={0.5} /><ToGiay x={540} y={940} s={1.05} r={-3} ro /></g>,
  dat: () => {
    const f = useCurrentFrame();
    const d = interpolate(f, [0, 120], [0, 1], { extrapolateRight: "clamp" });
    const buong = interpolate(f, [150, 185], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const bob = d < 1 ? Math.abs(Math.sin(f / 5)) * 10 : 0;
    const xBa = 880 - d * 340, xCo = 1150 - d * 340 + buong * 80;
    const hBa = 580, hCo = 640;
    const giua: [number, number] = [(xBa + xCo) / 2, 1640 - 250];
    return (
      <g>
        <Den v={["hau", "dem"]} />
        <Nguoi x={xBa} y={1660 - bob} h={hBa} ao="#6B4E3D" toc="#E8E4DC" bun bare tayP={buong < 1 ? [giua[0] - xBa, giua[1] - 1660 + bob] : undefined} />
        <Nguoi x={xCo} y={1640 - bob * 0.8} h={hCo} ao="#F2A3B8" toc="#1F1A24" khan="#E9879F" vien="#FFFFFF" dai="#C94A6E" ma quat tayT={buong < 1 ? [giua[0] - xCo, giua[1] - 1640 + bob * 0.8] : undefined} />
        <ellipse cx={540} cy={1000} rx={460} ry={520} fill="#FFC56A" opacity={0.08} />
      </g>
    );
  },
};

const BG: React.FC<{ variant?: string; kind: string }> = ({ variant = "", kind }) => {
  const v = variant.split(/\s+/).filter(Boolean);
  switch (kind) {
    case "den": return <Den v={v} />;
    case "san": return <San v={v} />;
    case "nha": return <Nha v={v} />;
    case "gian": return <Gian />;
    case "bai": return <Bai />;
    case "vat": { const O = VAT[v[0]]; if (!O) throw new Error("meQuenVat: " + variant); return <O />; }
    default: throw new Error("meQuen: " + kind);
  }
};

export const CANH: Record<string, BgTap> = {
  meQuenDen: {
    label: "Gian thờ đền bà Mến có BAN CÔ CHÍN hồng (khám rèm hồng, quạt lông trắng, gầm ban tối): người quỳ kneel x≈0.5 y≈1660 size 600–640; đứng hai bên x≈0.2/0.8",
    variants: { dem: "đêm, nến, ánh ấm", hau: "chiếu hầu đỏ giữa (cung văn sit x≈0.14, thanh đồng hold x≈0.5, bà cụ sit x≈0.84)", gam: "CẬN ban Cô to, gầm ban rộng tối (bà cúi xuống: bow x≈0.5 size 620 y≈1700; người chui vào gầm: lie x≈0.5 y≈1700)", tay: "(với gam) bàn tay bà cụ thò vào gầm từ trái", cong: "cổng đền đêm nhìn từ ngoài (người đứng trước cổng x≈0.5 y≈1660)", mua: "(với cong) mưa", bia: "ảnh bìa: ban Cô hồng + cửa mở, bà cụ chân trần đứng ở ngưỡng cửa nhìn ra đêm (bo duoi)" },
    render: (variant) => <BG variant={variant} kind="den" />,
  },
  meQuenSan: {
    label: "Sân đền bà Mến ven sông Đáy, cây gạo hoa đỏ phải, bàn nước thấp góc phải (ấm chén: front amChen@1760): người ngồi sit x≈0.3/0.6 y≈1660 size 600",
    variants: { dem: "đêm trăng" },
    render: (variant) => <BG variant={variant} kind="san" />,
  },
  meQuenNha: {
    label: "Nhà ngói ba gian bà Thoán: gian giữa ban thờ treo, phản trái, cửa gỗ phải, bàn nước góc phải (đèn dầu: front denDau@1760); người sit x≈0.3 y≈1660 size 600, đứng ở cửa x≈0.78",
    variants: { dem: "hai giờ sáng, nến tắt", cua: "cửa gỗ mở toang nhìn ra đường làng (người đứng ngưỡng cửa x≈0.78 y≈1600 size 600)", mua: "(với cua) mưa hắt qua cửa", cong: "cổng nhà nhìn từ sân ra đường, bụi tre (người ở cổng x≈0.5 y≈1640 size 600)", ret: "(cong) đêm rét", hien: "hiên nhà nhìn từ sân: cột hiên, bậc, cửa giữa (ngồi bậc sit x≈0.3 y≈1620)", tui: "(với hien) túi quần áo gấp sẵn ở hiên trái", giuong: "buồng đêm có giường (người nằm: lie x≈0.82 size 600, front chan@1190)", tu: "tủ gỗ mở, đáy tủ có túi vải nâu (người quỳ kneel x≈0.72 y≈1700)" },
    render: (variant) => <BG variant={variant} kind="nha" />,
  },
  meQuenGian: { label: "Giàn giáo công trường, tường gạch đỏ đang xây (ngồi trên giàn: sit y≈1000 size 480; đứng tầng dưới y≈1640)", render: (variant) => <BG variant={variant} kind="gian" /> },
  meQuenBai: { label: "Bờ sông sương mù sáng sớm, bãi ngô (người đứng giữa ngô x≈0.5 y≈1640 size 600)", render: (variant) => <BG variant={variant} kind="bai" /> },
  meQuenVat: {
    label: "Cận đồ vật, cảnh thiêng của tập (không cần diễn viên)",
    variants: { tui: "túi vải nâu mở: áo trẻ con xanh rách vai, tờ giấy ố", giay: "tờ giấy đánh máy ố vàng, đọc được: thông báo tìm cháu Chiến (Bờm) lạc ở hội đền", dat: "CẢNH THIÊNG: giá Cô Chín (áo hồng, quạt khép) dắt bà cụ tới trước ban Cô, buông tay, bà cúi xuống gầm ban (tự chuyển động, ~8 giây)" },
    render: (variant) => <BG variant={variant} kind="vat" />,
  },
};
