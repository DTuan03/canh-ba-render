import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { Candle, Cloud, FLOOR_Y, H, Lantern, Pillar, W, WoodFloor } from "../Backgrounds";
import { FONT } from "../Overlays";

/** Bộ bối cảnh PHẲNG, ít đồ (27/12/2026, hai tập thử theo khung kênh mẫu): nền rộng, một hai vật, người đứng bé phía dưới. */
const LINE = "#2B2233"; // chép từ Character.tsx (tránh vòng lặp import)
const S = { stroke: LINE, strokeWidth: 5, strokeLinejoin: "round" as const };
const Chu: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number; i?: boolean }> = ({ x, y, s, c = LINE, children, w = 800, i }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={w} fontSize={s} fill={c} fontStyle={i ? "italic" : undefined}>{children}</text>
);
const Toi: React.FC<{ o?: number }> = ({ o = 0.55 }) => <rect width={W} height={H} fill="#0B0A1A" opacity={o} />;

/** Mái chèo dài ~420, tâm (0,0), dựng đứng */
const Cheo: React.FC = () => (
  <g {...S}>
    <rect x={-11} y={-230} width={22} height={330} rx={8} fill="#B98550" />
    <path d="M-34 90 Q0 70 34 90 L28 236 Q0 262 -28 236Z" fill="#D8A66C" />
    <path d="M-34 -230 h68" strokeWidth={16} strokeLinecap="round" />
  </g>
);
/** Đàn nguyệt: bầu tròn, cần dài. day = có dây; rung = dây rung */
const Dan: React.FC<{ day?: boolean; rung?: boolean }> = ({ day, rung }) => {
  const f = useCurrentFrame();
  const r = rung ? Math.sin(f * 2.4) * 5 * Math.max(0, 1 - (f % 24) / 24) : 0;
  return (
    <g {...S}>
      <rect x={-20} y={-560} width={40} height={420} fill="#6E4128" />
      <path d="M-28 -640 Q0 -690 28 -640 L20 -556 L-20 -556Z" fill="#8A5434" />
      {[-620, -590].map((y) => <path key={y} d={`M-62 ${y} h124`} strokeWidth={13} strokeLinecap="round" />)}
      {[-480, -420, -360, -300, -240, -190].map((y) => <rect key={y} x={-26} y={y} width={52} height={11} fill="#E3C48A" strokeWidth={3} />)}
      <circle r={185} fill="#D9A566" />
      <circle r={158} fill="none" stroke="#B07C44" strokeWidth={5} />
      <rect x={-62} y={74} width={124} height={24} rx={6} fill="#6E4128" />
      {day && [-9, 9].map((x) => <path key={x} d={`M${x} -590 Q${x + r} -200 ${x} 84`} stroke="#FFF4D8" strokeWidth={4} fill="none" />)}
    </g>
  );
};

const Dien: React.FC<{ v: string[] }> = ({ v }) => {
  const tat = v.includes("tat"), chu = v.includes("co") ? "CÔ BƠ" : v.includes("muoi") ? "ÔNG MƯỜI" : "";
  const co = v.includes("co");
  return (
    <g>
      <rect width={W} height={FLOOR_Y} fill="#A83A2C" />
      {[210, 400, 680, 870].map((x) => <rect key={x} x={x} y={0} width={14} height={FLOOR_Y} fill="#963225" />)}
      <WoodFloor />
      <Pillar x={18} /><Pillar x={992} />
      {chu && <g><rect x={300} y={150} width={480} height={130} rx={8} fill="#E3B23C" {...S} /><Chu x={540} y={238} s={64} c="#8E2A1E">{chu}</Chu></g>}
      <path d="M330 380 h420 l50 520 h-520Z" fill="#8E3024" {...S} />
      <rect x={400} y={450} width={280} height={330} fill="#4A2A1E" stroke="#E3B23C" strokeWidth={12} />
      {co ? <g transform="translate(540 610) rotate(24) scale(.55)"><Cheo /></g> : <g transform="translate(540 640)"><path d="M-90 100 V-40 Q0 -130 90 -40 V100Z" fill="#E3B23C" {...S} /><path d="M-90 -40 Q0 -130 90 -40Z" fill="#B8322C" {...S} /></g>}
      <rect x={190} y={890} width={700} height={56} fill="#E3B23C" {...S} />
      <rect x={225} y={946} width={630} height={330} fill="#C44232" {...S} />
      <path d="M480 890 q60 -50 120 0Z" fill="#B98550" {...S} />
      {!tat && <><Candle x={270} y={866} seed={1} /><Candle x={810} y={866} seed={4} /></>}
      {tat && [270, 810].map((x) => <rect key={x} x={x - 9} y={838} width={18} height={52} fill="#D8D2C4" {...S} strokeWidth={3} />)}
      <Lantern x={210} y={360} seed={0} /><Lantern x={870} y={360} seed={2} />
      {tat && <Toi o={0.5} />}
    </g>
  );
};

const Tuong: React.FC<{ c: string; s: string; y?: number }> = ({ c, s, y = FLOOR_Y }) => (
  <g><rect width={W} height={y} fill={c} /><rect y={y} width={W} height={H - y} fill={s} /><line x1={0} x2={W} y1={y} y2={y} stroke={LINE} strokeWidth={5} /></g>
);
const CuaSo: React.FC<{ x: number; y: number; dem?: boolean; pho?: boolean }> = ({ x, y, dem, pho }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={330} height={380} fill={dem ? "#1C2850" : "#BFE0EA"} {...S} />
    {dem && <circle cx={240} cy={90} r={42} fill="#F2E4B4" />}
    {pho && [[20, 160], [90, 90], [165, 200], [240, 130]].map(([a, h], i) => (
      <g key={i}><rect x={a} y={380 - h} width={62} height={h} fill={dem ? "#0F1734" : "#7D9DB0"} />
        {dem && [0, 1, 2].map((k) => <rect key={k} x={a + 12 + (k % 2) * 24} y={400 - h + k * 28} width={12} height={14} fill="#F2C14E" />)}</g>
    ))}
    <path d="M165 0 V380 M0 190 H330" {...S} fill="none" />
  </g>
);
const Giuong: React.FC<{ vien?: boolean }> = ({ vien }) => (
  <g {...S}>
    <rect x={340} y={1330} width={700} height={70} rx={10} fill={vien ? "#EDF3F1" : "#8A5A3A"} />
    <rect x={356} y={1290} width={668} height={52} rx={14} fill="#F6F1E4" />
    <rect x={366} y={1240} width={200} height={66} rx={26} fill="#FFFFFF" />
    <rect x={362} y={1400} width={34} height={180} fill={vien ? "#9FB2B4" : "#6E4128"} /><rect x={984} y={1400} width={34} height={180} fill={vien ? "#9FB2B4" : "#6E4128"} />
  </g>
);
const May: React.FC<{ y: number; k: number; o?: number }> = ({ y, k, o = 0.5 }) => {
  const f = useCurrentFrame();
  return <ellipse cx={540 + Math.sin(f / 70 + k * 2) * 160 + (k % 2 ? 230 : -230)} cy={y} rx={430} ry={46} fill="#B9C4DA" opacity={o * 0.6} />;
};

/** Giấc mơ: mặt nước đêm, con thuyền không người */
const Mo: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#141C3C" />
      <circle cx={800} cy={360} r={90} fill="#EADFB6" opacity={0.85} />
      <rect y={1120} width={W} height={800} fill="#1F3560" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${(i * 211) % 900} ${1190 + i * 78} q60 -16 120 0 q60 16 120 0`} stroke="#5E82B4" strokeWidth={6} fill="none" opacity={0.6} transform={`translate(${Math.sin(f / 30 + i) * 20} 0)`} />)}
      {v.includes("den") && <g transform="translate(540 760)" {...S}><path d="M-250 20 L0 -120 L250 20Z" fill="#8E3024" /><rect x={-190} y={20} width={50} height={340} fill="#B8322C" /><rect x={140} y={20} width={50} height={340} fill="#B8322C" /><rect x={-120} y={30} width={240} height={64} fill="#E3B23C" /></g>}
      <May y={1090} k={0} /><May y={1150} k={1} /><May y={1010} k={2} o={0.35} />
    </g>
  );
};

const Cong: React.FC<{ v: string[] }> = ({ v }) => (
  <g>
    <rect width={W} height={H} fill="#EAD9AE" />
    <circle cx={860} cy={300} r={74} fill="#F5DC93" /><Cloud x={120} y={260} /><Cloud x={560} y={180} s={0.7} />
    <path d="M0 960 Q270 800 560 930 T1080 880 V1300 H0Z" fill="#8FAE72" {...S} />
    <rect y={1200} width={W} height={720} fill="#B9AE98" />
    {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} x2={W} y1={1260 + i * i * 28 + i * 50} y2={1260 + i * i * 28 + i * 50} stroke="#978C78" strokeWidth={4} />)}
    <g {...S}>
      <rect x={220} y={640} width={640} height={560} fill="#D98A3E" />
      <path d="M130 650 Q540 340 950 650 L900 670 H180Z" fill="#B03326" />
      <rect x={410} y={790} width={260} height={410} fill="#6B2119" />
      <rect x={330} y={690} width={420} height={76} fill="#E3B23C" />
      <rect x={180} y={1200} width={720} height={40} fill="#CFC5B0" />
    </g>
    <Chu x={540} y={745} s={46} c="#7A2018">{v.includes("co") ? "ĐỀN CÔ BƠ" : v.includes("cho") ? "ĐỀN CHỢ CỦI" : "ĐIỆN THỜ"}</Chu>
    {v.includes("dem") && <Toi />}
  </g>
);
const Ben: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={W} height={H} fill="#EBDDB6" /><circle cx={830} cy={330} r={70} fill="#F5DC93" /><Cloud x={140} y={300} />
      <path d="M0 800 Q540 740 1080 800 V860 H0Z" fill="#7FA365" {...S} />
      <rect y={850} width={W} height={430} fill="#6FA3B8" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${(i * 173) % 950} ${890 + i * 46} q34 -12 68 0 q34 12 68 0`} stroke="#D6EAF0" strokeWidth={5} fill="none" transform={`translate(${Math.sin(f / 26 + i) * 16} 0)`} />)}
      <path d="M0 1270 Q540 1220 1080 1270 V1920 H0Z" fill="#B48A5E" {...S} />
      {v.includes("dem") && <><Toi o={0.66} /><circle cx={830} cy={330} r={70} fill="#EFE4BC" /></>}
      {v.includes("mua") && Array.from({ length: 40 }).map((_, i) => { const y = (i * 131 + f * 34) % 1920; return <line key={i} x1={(i * 97) % 1080} y1={y} x2={((i * 97) % 1080) - 14} y2={y + 60} stroke="#C8D8E8" strokeWidth={4} opacity={0.55} />; })}
    </g>
  );
};
const Cho: React.FC = () => (
  <g>
    <Tuong c="#F0DFB8" s="#C39C6E" />
    {["#C44232", "#3E7A5E", "#E3B23C"].map((c, i) => <path key={i} d={`M${i * 370 - 20} 620 h380 l-40 -150 h-300Z`} fill={c} {...S} />)}
    <rect x={120} y={960} width={840} height={300} fill="#8A5A3A" {...S} />
    {["#E7A6B4", "#8DB8DE", "#E3C770", "#6E8B5A", "#B5605E", "#8E5A9A"].map((c, i) => <rect key={i} x={160 + i * 130} y={860} width={112} height={100} rx={16} fill={c} {...S} />)}
    {[60, 1000].map((x) => <rect key={x} x={x} y={600} width={24} height={660} fill="#6E4128" {...S} />)}
  </g>
);
const Lop: React.FC = () => (
  <g>
    <Tuong c="#EBDFC0" s="#A9835C" />
    <rect x={140} y={280} width={800} height={380} fill="#2F5E48" stroke="#7A4E33" strokeWidth={20} />
    <Chu x={540} y={495} s={70} c="#F4F0DC">THI HỌC KỲ</Chu>
    {[90, 420, 750].map((x) => <g key={x} {...S}><rect x={x} y={1130} width={250} height={34} fill="#B98550" /><path d={`M${x + 24} 1164 v110 M${x + 226} 1164 v110`} /></g>)}
  </g>
);
const LICH: Record<string, [string, string]> = { muoihai: ["12", "TUỔI"], ram: ["15", "ÂM LỊCH"] };
const VAT: Record<string, React.FC> = {
  cheo: () => <g transform="translate(540 860) rotate(20) scale(1.7)"><Cheo /></g>,
  cheogay: () => {
    const f = useCurrentFrame();
    const d = interpolate(f, [0, 12], [0, 1], { extrapolateRight: "clamp" });
    return (<g><g transform={`translate(${540 - 130 * d} ${780 - 20 * d}) rotate(${20 - 38 * d})`} {...S}><path d="M-19 -390 h38 V120 l-14 -34 l-10 40 l-14 -36Z" fill="#B98550" /><path d="M-58 -390 h116" strokeWidth={26} strokeLinecap="round" /></g>
      <g transform={`translate(${540 + 130 * d} ${980 + 60 * d}) rotate(${20 + 34 * d})`} {...S}><path d="M-19 -120 l12 36 l10 -40 l16 34 V90 h-38Z" fill="#B98550" /><path d="M-60 80 Q0 50 60 80 L50 350 Q0 392 -50 350Z" fill="#D8A66C" /></g></g>);
  },
  dan: () => <g transform="translate(560 1060) rotate(14) scale(1.15)"><Dan day rung /></g>,
  hopdan: () => <g transform="translate(540 900)"><g {...S}><rect x={-400} y={-190} width={800} height={360} rx={24} fill="#7A4E33" /><path d="M-400 -30 h800" /><rect x={-50} y={-70} width={100} height={90} rx={10} fill="#E3B23C" /><circle cy={-22} r={13} fill={LINE} /></g>{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-360 + i * 90} cy={-215 - (i % 3) * 10} r={8} fill="#D9CDB6" opacity={0.6} />)}</g>,
  mohop: () => <g transform="translate(540 930)"><path d="M-430 -210 L-390 -520 H390 L430 -210Z" fill="#6E4128" {...S} /><rect x={-430} y={-210} width={860} height={420} rx={20} fill="#4A2A1E" {...S} /><g transform="translate(240 0) rotate(-90) scale(.82)"><Dan /></g><rect x={-330} y={-120} width={190} height={130} fill="#F0E4C4" {...S} transform="rotate(-8)" /></g>,
  thu: () => <g transform="translate(540 860) rotate(-3)"><rect x={-370} y={-430} width={740} height={860} fill="#F2E6C6" {...S} /><Chu x={0} y={-270} s={50} w={600} i>Đêm nay ông cứ đi đàn.</Chu><Chu x={0} y={-170} s={50} w={600} i>Lính của Ông Mười</Chu><Chu x={0} y={-90} s={50} w={600} i>thì phải giữ lời.</Chu><Chu x={0} y={60} s={50} w={600} i>Khổ cuối, tôi đợi</Chu><Chu x={0} y={140} s={50} w={600} i>ông về đánh nốt.</Chu><Chu x={180} y={310} s={54} w={700} i>Nhài</Chu></g>,
  anh: () => <g transform="translate(540 850) rotate(3)"><rect x={-350} y={-420} width={700} height={800} fill="#F4F0E4" {...S} /><rect x={-300} y={-370} width={600} height={620} fill="#8F8C86" /><g transform="translate(-110 60)" fill="#D6D2CA" {...S}><path d="M-110 190 Q-100 20 0 20 Q100 20 110 190Z" fill="#4A4844" /><circle cy={-60} r={78} /><path d="M-78 -70 Q0 -190 78 -70Z" fill="#33312E" /></g><g transform="translate(130 90)" {...S}><path d="M-90 160 Q-80 20 0 20 Q80 20 90 160Z" fill="#E4E0D8" /><circle cy={-40} r={66} fill="#D6D2CA" /><path d="M-66 -40 Q-60 -130 0 -126 Q60 -130 66 -40 Q0 -90 -66 -40Z" fill="#33312E" /></g><g transform="translate(-110 190) rotate(62) scale(.42)"><Dan day /></g><Chu x={0} y={335} s={46} w={600} i>Đền Chợ Củi, 1970</Chu></g>,
  chau: () => { const f = useCurrentFrame(); return <g transform="translate(540 1000)"><path d="M-340 0 Q-300 260 0 260 Q300 260 340 0Z" fill="#B9C3C8" {...S} /><ellipse rx={340} ry={92} fill="#6FA3B8" {...S} />{[0, 1, 2].map((k) => { const t = ((f + k * 22) % 66) / 66; return <ellipse key={k} rx={300 * t} ry={80 * t} fill="none" stroke="#E4F2F6" strokeWidth={6} opacity={1 - t} />; })}</g>; },
  tui: () => <g transform="translate(540 920)" {...S}><path d="M-270 -140 H270 L330 300 H-330Z" fill="#8E5A9A" /><path d="M-130 -140 Q-120 -330 0 -330 Q120 -330 130 -140" fill="none" strokeWidth={18} />{[0, 1, 2].map((i) => <g key={i}><rect x={-200 + i * 30} y={-230 + i * 34} width={330} height={120} rx={8} fill="#D9ABA0" /><circle cx={-35 + i * 30} cy={-170 + i * 34} r={34} fill="#F0D8CE" /></g>)}</g>,
  khan: () => <g transform="translate(540 940)" {...S}><rect x={-330} y={40} width={660} height={210} rx={18} fill="#8A5A3A" /><path d="M-240 40 Q-230 -60 0 -60 Q230 -60 240 40Z" fill="#F2EFE8" /><path d="M-190 -40 Q0 -160 190 -40Z" fill="#F7F5F0" /><path d="M-240 40 h480" stroke="#7FB0D0" strokeWidth={14} /></g>,
  dien: () => { const f = useCurrentFrame(); return <g transform={`translate(540 900) rotate(${Math.sin(f * 1.6) * 2.4})`}><rect x={-210} y={-410} width={420} height={820} rx={50} fill="#22202C" {...S} /><rect x={-180} y={-350} width={360} height={700} rx={12} fill="#2F5BA8" /><Chu x={0} y={-60} s={92} c="#fff">MẸ</Chu><Chu x={0} y={30} s={38} c="#D6E4FA" w={600}>đang gọi…</Chu><circle cx={0} cy={220} r={58} fill="#54B86A" /></g>; },
  tay: () => {
    const f = useCurrentFrame();
    const Tay: React.FC<{ x: number; y: number; ao: string; da: string }> = ({ x, y, ao, da }) => (
      <g transform={`translate(${x} ${y})`} {...S}>
        <path d="M-78 120 L-96 620 H96 L78 120Z" fill={ao} /><rect x={-90} y={96} width={180} height={50} rx={20} fill={ao} />
        <path d="M-62 110 Q-84 20 -58 -20 Q0 -50 58 -20 Q84 20 62 110Z" fill={da} />
        {[-42, -14, 14, 42].map((k, i) => <rect key={k} x={k - 15} y={-66 - (i % 3) * 8} width={30} height={76} rx={15} fill={da} />)}
        <path d="M60 40 Q104 20 96 -16 Q72 -22 54 8" fill={da} />
      </g>
    );
    return <g><g transform="translate(700 760) rotate(-90) scale(1.12)"><Dan day rung /></g><Tay x={690 + Math.sin(f / 3.5) * 16} y={860} ao="#F4F1EA" da="#F3D7BE" /><Tay x={300 + Math.round(Math.sin(f / 11) * 2) * 34} y={850} ao="#5E6E58" da="#E2BE9C" /></g>;
  },
};

const BG: React.FC<{ variant?: string }> = ({ variant = "dien" }) => {
  const f = useCurrentFrame();
  const v = variant.split(/\s+/);
  const dem = v.includes("dem");
  switch (v[0]) {
    case "dien": return <Dien v={v} />;
    case "mo": return <Mo v={v} />;
    case "cong": return <Cong v={v} />;
    case "ben": return <Ben v={v} />;
    case "cho": return <Cho />;
    case "lop": return <Lop />;
    case "vien": return <g><Tuong c="#DCE8E2" s="#B4C6C0" /><CuaSo x={680} y={330} dem={dem} /><g {...S}><path d="M880 780 V1290" strokeWidth={10} /><rect x={846} y={740} width={68} height={110} rx={12} fill="#E6F2F6" /></g><rect x={130} y={380} width={150} height={150} fill="#fff" {...S} /><path d="M205 410 v90 M160 455 h90" stroke="#C44232" strokeWidth={26} />{!v.includes("trong") && <Giuong vien />}{dem && <Toi o={0.5} />}</g>;
    case "phong": return <g><Tuong c="#E6D2A6" s="#9A6B47" /><CuaSo x={640} y={340} dem={dem} /><rect x={90} y={500} width={330} height={26} fill="#B8322C" {...S} /><rect x={200} y={400} width={110} height={100} fill="#E3B23C" {...S} />{v.includes("giuong") && <Giuong />}{dem && <Toi o={0.52} />}</g>;
    case "tro": return <g><Tuong c={dem ? "#8E8A92" : "#D3CCC0"} s="#8C857C" /><CuaSo x={640} y={360} dem={dem} pho /><g {...S}><path d="M90 700 V1330 M440 700 V1330" strokeWidth={16} /><rect x={80} y={860} width={370} height={40} fill="#5F7FA0" /></g>{dem && <Toi o={0.35} />}</g>;
    case "ban": return <g><Tuong c="#E3CFA4" s="#8A5F3E" /><rect x={90} y={520} width={420} height={24} fill="#6E4128" {...S} />{["#8E3024", "#3F5E8C", "#3E7A5E", "#D9A441", "#5A3B27"].map((c, i) => <rect key={i} x={120 + i * 58} y={370 + (i % 2) * 20} width={50} height={150 - (i % 2) * 20} fill={c} {...S} />)}{v.includes("hop") && <g transform="translate(790 470) scale(.5)"><VAT.hopdan /></g>}<g {...S}><rect x={190} y={1040} width={700} height={44} fill="#8A5434" /><path d="M230 1084 v240 M850 1084 v240" strokeWidth={28} /></g></g>;
    case "gac": return <g><rect width={W} height={H} fill="#5E4330" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 230 - 60} 0 L${i * 230 + 60} ${FLOOR_Y}`} stroke="#4A3324" strokeWidth={16} />)}<WoodFloor color="#7A5638" line="#664528" /><path d="M700 260 L1080 200 V620Z" fill="#E9D49A" opacity={0.28} /><g transform="translate(300 420) scale(.8)"><VAT.hopdan /></g></g>;
    case "nha": return <g><rect width={W} height={H} fill="#EED9A8" /><circle cx={870} cy={300} r={70} fill="#F8E3A0" /><Cloud x={160} y={260} /><g {...S}><rect x={330} y={760} width={680} height={440} fill="#EBDDBE" /><path d="M250 780 L660 520 L1090 780Z" fill="#A8432C" /><rect x={570} y={900} width={190} height={300} fill="#6E4128" /><rect x={400} y={900} width={110} height={120} fill="#8DB8CE" /><rect x={830} y={900} width={110} height={120} fill="#8DB8CE" /><path d="M150 1210 Q130 860 170 560" strokeWidth={34} stroke="#7A5A3A" fill="none" /></g>{[-150, -95, -30, 25, 80].map((a) => <path key={a} d="M0 0 Q90 -70 220 -20 Q100 -20 0 0Z" transform={`translate(170 560) rotate(${a + Math.sin(f / 26) * 2})`} fill="#4E8A50" {...S} strokeWidth={4} />)}<rect y={1200} width={W} height={720} fill="#B86A4A" />{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} x2={W} y1={1200 + i * i * 9 + i * 44} y2={1200 + i * i * 9 + i * 44} stroke="#9C5439" strokeWidth={4} />)}{dem && <Toi o={0.6} />}</g>;
    case "duong": return <g><rect width={W} height={H} fill="#EADCAC" /><circle cx={820} cy={320} r={70} fill="#F8E3A0" /><rect y={900} width={W} height={1020} fill="#86A860" /><path d="M470 900 H610 L1000 1920 H80Z" fill="#B7A688" {...S} /><g {...S}><rect x={430} y={740} width={26} height={170} fill="#B8322C" /><rect x={624} y={740} width={26} height={170} fill="#B8322C" /><path d="M390 750 L540 670 L690 750Z" fill="#8E3024" /></g>{dem && <Toi o={0.62} />}</g>;
    case "live": return <g><rect width={W} height={H} fill="#121019" /><rect x={130} y={150} width={820} height={1620} rx={70} fill="#1E1B28" {...S} /><svg x={165} y={200} width={750} height={1510} viewBox="60 60 960 1800" preserveAspectRatio="xMidYMid slice"><Dien v={["dien"]} /></svg><rect x={200} y={240} width={150} height={62} rx={10} fill="#E0342C" /><Chu x={275} y={286} s={38} c="#fff">LIVE</Chu>{Array.from({ length: 7 }).map((_, i) => { const t = ((f + i * 17) % 119) / 119; return <path key={i} transform={`translate(${840 + Math.sin(t * 9 + i) * 26} ${1560 - t * 780}) scale(1.5)`} d="M0 8 C-18 -10 -8 -22 0 -11 C8 -22 18 -10 0 8Z" fill={i % 2 ? "#F06A7A" : "#F2C14E"} opacity={1 - t} />; })}</g>;
    case "lich": { const [so, duoi] = LICH[v[1]] ?? ["", ""]; const s = interpolate(f, [0, 8], [1.12, 1], { extrapolateRight: "clamp" }); return <g><rect width={W} height={H} fill="#E3CFA4" /><g transform={`translate(540 860) scale(${s})`}><rect x={-300} y={-370} width={600} height={740} rx={14} fill="#F7EFDC" {...S} /><rect x={-300} y={-370} width={600} height={150} fill="#B8322C" {...S} /><Chu x={0} y={-270} s={62} c="#FBEFDC">{v[1] === "ram" ? "NGÀY RẰM" : "SINH NHẬT"}</Chu><Chu x={0} y={140} s={340} w={900}>{so}</Chu><Chu x={0} y={290} s={70} c="#B8322C">{duoi}</Chu></g></g>; }
    case "bia": { const a = v[1] === "co"; const o = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp" }); return <g><rect width={W} height={H} fill="#E9DCBC" /><Cloud x={120} y={330} s={1.3} color="#D9A79E" /><Cloud x={700} y={250} color="#D9A79E" /><g opacity={o}><Chu x={540} y={620} s={112} w={900}>{a ? "MÁI CHÈO" : "CÂY ĐÀN"}</Chu><Chu x={540} y={760} s={112} w={900} c="#B8322C">{a ? "GÃY ĐÔI" : "KHÔNG DÂY"}</Chu>{a ? <g transform="translate(540 930) rotate(90) scale(.34)"><Cheo /></g> : <g transform="translate(500 940) rotate(90) scale(.3)"><Dan /></g>}</g></g>; }
    case "vat": { const O = VAT[v[1]]; return <g><defs><radialGradient id="phangVat" cx="50%" cy="48%" r="62%"><stop offset="0%" stopColor={dem ? "#3C4A74" : "#7A5A3E"} /><stop offset="100%" stopColor={dem ? "#10142A" : "#2C1D16"} /></radialGradient></defs><rect width={W} height={H} fill="url(#phangVat)" /><O /></g>; }
    default: throw new Error("phang: " + variant);
  }
};

export const CANH: Record<string, BgTap> = {
  phang: {
    label: "Bộ nền phẳng ít đồ (tập thử theo khung kênh mẫu; người đứng y≈1660, cỡ 560–680)",
    // chữ đầu = nơi chốn, chữ sau = kiểu. Vd "dien co tat", "vien dem", "vat dan", "mo thuyen", "lich ram"
    variants: { dien: "trong điện, có co (CÔ BƠ) / muoi (ÔNG MƯỜI)", co: "Cô Bơ", muoi: "Ông Mười", tat: "nến tắt, điện tối", mo: "giấc mơ sông đêm (thuyen, den)", thuyen: "có thuyền", den: "có cổng đền", cong: "ngoài đền (co, cho)", cho: "chợ vải; sau cong = Đền Chợ Củi", dem: "ban đêm", ben: "bến sông", mua: "mưa", lop: "lớp học", vien: "bệnh viện có giường", trong: "bỏ giường", phong: "gian nhà", giuong: "có giường", tro: "phòng trọ thành phố", ban: "bàn làm việc", hop: "hộp đàn", gac: "gác xép có hộp đàn", nha: "ngoài nhà", duong: "đường làng", live: "khung điện thoại phát trực tiếp", lich: "tờ lịch (muoihai, ram)", muoihai: "12 tuổi", ram: "ngày rằm", bia: "thẻ tên tập (co, đàn)", vat: "cận đồ vật, chữ sau là tên đồ", ...Object.fromEntries(Object.keys(VAT).map((k) => [k, "cận: " + k])) },
    render: (variant) => <BG variant={variant} />,
  },
};
