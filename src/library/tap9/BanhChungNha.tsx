import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BoAmChen, DenDauThuyTinh, HopMutLac } from "./BanhChungAff";
import { BanTay, Dau, L, Ng, VAI, xam } from "./BanhChungNguoi";
import { ChauBat, CongXa, den } from "./BanhChungBep";
import { Banh, BepNoi, CapDo, Chu, DO, Hoi, kep, May, NamLat, Phu, S, Sang, Tin } from "./BanhChungVat";

/* Tập "Nồi bánh chưng mười hai tiếng không chín" (C105): NGOÀI BẾP. Sân, cổng, hồi ức màu bạc (chỉ lạt đỏ còn màu), nhà trên, buồng, đền bà Mến, dãy trọ, đường đêm, điện thoại tự vẽ. */
type V = string[];
const Sao: React.FC<{ h?: number }> = ({ h = 420 }) => <g>{Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={(i * 173 + 40) % 1080} cy={130 + ((i * 97) % h)} r={2 + (i % 3)} fill="#F4EBCC" opacity={0.4 + ((i * 7) % 5) / 10} />)}</g>;
/** cành đào: gốc = chân cây. no = số hoa nở */
const CayDao: React.FC<{ x: number; y: number; s?: number; no?: boolean; bac?: boolean }> = ({ x, y, s = 1, no, bac }) => {
  const g = bac ? "#7E8288" : "#6A4634", c: [number, number][] = [[-150, -430], [-96, -500], [-30, -560], [60, -540], [130, -470], [170, -390], [-120, -340], [96, -400], [10, -470], [-60, -420], [150, -300], [-170, -300]];
  return <g transform={`translate(${x} ${y}) scale(${s})`}><g fill="none" strokeLinecap="round"><path d="M0 0 Q-20 -160 6 -260 Q-60 -340 -150 -430 M6 -260 Q0 -400 -30 -560 M6 -260 Q70 -340 130 -470 M-60 -340 L-170 -300 M70 -350 L170 -390 M100 -400 L60 -540 M60 -330 L150 -300" stroke={L} strokeWidth={26} /><path d="M0 0 Q-20 -160 6 -260 Q-60 -340 -150 -430 M6 -260 Q0 -400 -30 -560 M6 -260 Q70 -340 130 -470 M-60 -340 L-170 -300 M70 -350 L170 -390 M100 -400 L60 -540 M60 -330 L150 -300" stroke={g} strokeWidth={16} /></g>
    {c.map(([a, b], i) => (no ? <g key={i} transform={`translate(${a} ${b})`} fill="#F09CB2">{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={Math.cos(q / 57.3) * 13} cy={Math.sin(q / 57.3) * 13} r={11} stroke={L} strokeWidth={2} />)}<circle r={6} fill="#F6D34A" /></g> : <circle key={i} cx={a} cy={b} r={9} fill={bac ? "#B4B8BC" : "#D88094"} stroke={L} strokeWidth={3} />))}</g>;
};
/** sân nhà ngói hai gian, hiên; san = đường chân hiên */
const NenSan: React.FC<{ dem?: boolean; bac?: boolean; chieu?: boolean; dao?: "nu" | "no" | ""; bepSang?: boolean; toi?: boolean }> = ({ dem, bac, chieu, dao = "nu", bepSang }) => {
  const m = (h: string) => (bac ? xam(h) : h);
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={1500} fill={m(dem ? "#1A2450" : chieu ? "#EFC893" : "#DCE4DC")} />{dem ? <><circle cx={880} cy={270} r={58} fill="#EFE4BC" /><Sao /></> : <g fill={m(chieu ? "#F6DDB4" : "#EEF2EC")}><ellipse cx={250} cy={320} rx={190} ry={36} /><ellipse cx={760} cy={230} rx={150} ry={28} /></g>}
      <g {...S}><path d="M-60 660 L120 430 H960 L1140 660Z" fill={m(dem ? "#4A3040" : "#A8503A")} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${120 + i * 70} 432 L${-40 + i * 97} 658`} stroke={m(dem ? "#3A2634" : "#8E3F2E")} strokeWidth={5} />)}<path d="M100 424 H980" strokeWidth={18} stroke={L} />
        <rect x={0} y={660} width={1080} height={560} fill={m(dem ? "#5E6684" : "#EBDDBA")} />
        {[[170, 0], [640, 1]].map(([x, k]) => <g key={k}><rect x={x} y={770} width={270} height={450} fill={m(dem ? (k ? "#3A4060" : "#2E3454") : "#6E4A32")} /><path d={`M${x + 135} 770 V1220 M${x + 20} 800 h95 v180 h-95Z M${x + 155} 800 h95 v180 h-95Z`} fill="none" stroke={m(dem ? "#22284A" : "#54361F")} /></g>)}
        {[40, 530, 1010].map((x) => <rect key={x} x={x - 20} y={660} width={40} height={570} fill={m(dem ? "#4A3A48" : "#8A5A3A")} />)}
        <rect x={-60} y={1220} width={1200} height={56} fill={m(dem ? "#6A7090" : "#CFC2A6")} /></g>
      {bepSang && <g><rect x={980} y={860} width={260} height={360} fill="#FF9A46" {...S} /><ellipse cx={1050} cy={1080} rx={260} ry={330} fill="#FF9A3C" opacity={0.2} /></g>}
      <rect x={-200} y={1276} width={1480} height={900} fill={m(dem ? "#4A4260" : "#B8755A")} /><path d="M-200 1276 H1280" stroke={L} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-200 ${1330 + i * i * 22 + i * 50} H1280`} stroke={m(dem ? "#3C3552" : "#9E5F48")} strokeWidth={5} />)}{[60, 300, 540, 780, 1020].map((x) => <path key={x} d={`M${x} 1276 L${(x - 540) * 1.8 + 540} 1960`} stroke={m(dem ? "#3C3552" : "#9E5F48")} strokeWidth={4} />)}
      {dao && <CayDao x={950} y={1420} s={0.92} no={dao === "no"} bac={bac} />}
    </g>
  );
};
const SanBao: React.FC = () => {
  const f = useCurrentFrame(), t = Math.sin(f / 8), x = 380, y = 1580, s = 2.05, P = den(x, y, s), hx = 560 + t * 70;
  return (
    <g><NenSan />
      <g {...S}><path d="M330 1500 V1640 M800 1500 V1640" stroke={L} strokeWidth={34} /><path d="M330 1500 V1640 M800 1500 V1640" stroke="#7A4E30" strokeWidth={24} /><rect x={270} y={1400} width={640} height={36} fill="#D9A566" /><rect x={250} y={1436} width={680} height={64} rx={6} fill="#A06C44" /></g>
      <Ng v="thieu" x={x} y={y} s={s} hip={[-22, -118]} co={[26 + t * 5, -226]} dau={[24, -44]} r={8} q={0.6} n={0.9} mat="determined" sauT tT={P(hx - 60, 1384)} kT={1} tP={P(hx + 34, 1376)} kP={1} cT={[-44, 0]} cP={[16, 0]} gT={-1} gP={-1} />
      <g transform={`translate(${hx} 1400)`} {...S} strokeWidth={4}><path d="M-86 0 V-34 Q-60 -52 -30 -36 H70 L88 0Z" fill="#7A4E30" /><path d="M10 -36 l14 -26 l14 4 l-8 24" fill="#B4BDC3" /></g>
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${330 + i * 130} ${1600 + (i % 2) * 44} q20 -40 44 -6 q-14 22 -28 4`} fill="none" stroke="#E6C08A" strokeWidth={10} strokeLinecap="round" />)}
      <g transform={`translate(${850 + Math.sin(f * 1.8) * 3} 1390)`}><rect x={-34} y={-10} width={68} height={14} rx={5} fill="#1A1C22" stroke={L} strokeWidth={3} /><ellipse cy={-16} rx={60} ry={24} fill="#9AD0FF" opacity={0.35 + 0.2 * Math.sin(f / 4)} /></g></g>
  );
};
/** Thiệu ngồi hiên đọc tin; trong bếp sau lưng Khanh rửa bát */
const HienDoc: React.FC = () => {
  const x = 390, y = 1600, s = 2.75, P = den(x, y, s);
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill="#E2D2AC" /><rect x={-200} y={1330} width={1480} height={900} fill="#B8755A" /><path d="M-200 1330 H1280" stroke={L} strokeWidth={5} />
      <g {...S}><rect x={620} y={560} width={380} height={770} fill="#8E6A50" /></g>
      <svg x={622} y={562} width={376} height={766} viewBox="622 562 376 766"><rect x={622} y={562} width={376} height={766} fill="#94705A" /><rect x={622} y={1230} width={376} height={100} fill="#6A4836" /><Ng v="khanh" x={770} y={1290} s={1.36} q={0.4} n={1} mat="neutral" hip={[-16, -46]} co={[8, -158]} dau={[12, -46]} ct tT={[22, -52]} tP={[70, -54]} kT={1} kP={1} cT={[-24, 0]} cP={[20, 0]} gT={-1} gP={-1} /><ChauBat x={890} y={1310} s={0.52} /></svg>
      <path d="M612 1330 V548 H1008 V1330" fill="none" stroke={L} strokeWidth={30} /><path d="M612 1330 V548 H1008 V1330" fill="none" stroke="#5A3A28" strokeWidth={20} />
      <rect x={120} y={1470} width={540} height={34} rx={8} fill="#A06C44" {...S} /><path d="M180 1504 V1620 M600 1504 V1620" stroke={L} strokeWidth={26} />
      <Ng v="thieu" x={x} y={y} s={s} hip={[-10, -58]} co={[0, -180]} dau={[8, -46]} r={7} q={0.45} n={1} mat="sad" ct tT={P(420, 1290)} kT={1} tP={P(505, 1270)} kP={-1} cT={[20, 0]} cP={[58, 0]} gT={-1} gP={-1} camP={<g transform="rotate(12)"><circle cy={-18} r={40} fill="#9AD0FF" opacity={0.25} /><rect x={-14} y={-46} width={28} height={52} rx={5} fill="#1A1C22" stroke={L} strokeWidth={2.5} /></g>} />
    </g>
  );
};
/** Khanh lau tay đứng sau; Thiệu quay lưng lại vợ, mặt ra ngoài (tiền cảnh). v: khanh = nét ở Khanh */
const HienQuay: React.FC<{ v: V }> = ({ v }) => {
  const k = v.includes("vo");
  return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#D9C79E" /><g {...S}><rect x={600} y={330} width={420} height={1300} fill="#7E5943" /><path d="M582 1640 V312 H1038 V1640" fill="none" strokeWidth={30} /><path d="M582 1640 V312 H1038 V1640" fill="none" stroke="#5A3A28" strokeWidth={20} /></g><rect x={-200} y={1630} width={1480} height={700} fill="#B8755A" />
      {k ? <><Ng v="khanh" x={650} y={1880} s={3.6} q={-0.45} n={0.4} mat="sad" hip={[0, -122]} tT={[-24, -168]} kT={1} tP={[14, -172]} kP={-1} om={<path d="M-44 -176 Q-10 -196 32 -178 L40 -120 Q0 -108 -40 -122Z" fill="#F0E8D4" stroke={L} strokeWidth={3} />} /><Ng v="thieu" x={150} y={2120} s={3.9} back q={0} r={6} co={[0, -238]}  /></>
        : <><Ng v="khanh" x={800} y={1650} s={2.3} q={-0.4} mat="sad" tT={[-16, -160]} tP={[16, -160]} /><Ng v="thieu" x={370} y={2140} s={4.3} q={-0.6} n={0.6} r={-4} co={[-6, -244]} mat="angry"  /></>}
      <Phu o={0.08} c="#6A3A1C" /></g>
  );
};
const Tho: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame(), gan = v[0] === "thoGan", oi = v[0] === "thoOi", x = 540, y = gan ? 640 : 800, k = gan ? 1.55 : 1;
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={1700} fill={oi ? "#E6CE9E" : "#5E3A30"} />{[60, 250, 440, 640, 830, 1010].map((a) => <rect key={a} x={a} y={-200} width={12} height={1600} fill="#000" opacity={0.1} />)}
      <rect x={-200} y={1330} width={1480} height={900} fill={oi ? "#A8604A" : "#4A2E28"} /><path d="M-200 1330 H1280" stroke={L} strokeWidth={5} />
      <g transform={`translate(${x} ${y}) scale(${k})`}>
        <g {...S}><rect x={-350} y={150} width={700} height={44} fill="#8E4A2C" /><path d="M-330 194 H330 L306 280 H-306Z" fill="#6E3420" /><path d="M-310 280 V530 M310 280 V530" stroke={L} strokeWidth={36} /><path d="M-310 280 V530 M310 280 V530" stroke="#6E3420" strokeWidth={25} /><path d="M-60 214 q60 44 120 0 M-200 220 h70 M130 220 h70" fill="none" stroke="#E3B23C" /></g>
        <rect x={-104} y={-190} width={208} height={262} rx={6} fill="#3A2418" {...S} /><rect x={-86} y={-172} width={172} height={226} fill="#C9CDD0" />
        <svg x={-86} y={-172} width={172} height={226} viewBox="-86 -172 172 226"><Ng v="dac" bac x={0} y={330} s={1.22} mat="neutral" hien q={0} /></svg>
        <g {...S} strokeWidth={4}><path d="M-60 150 Q-70 88 -52 84 H52 Q70 88 60 150Z" fill="#B98A3E" />{[-20, 0, 20].map((a) => <g key={a}><path d={`M${a * 0.6} 84 L${a} 34`} stroke="#A83A2C" strokeWidth={6} /><circle cx={a} cy={32} r={5} fill="#FF8A3C" stroke="none" /></g>)}</g>
        {[0, 1].map((i) => <path key={i} d={`M${i * 24 - 12} 24 q${Math.sin(f / 16 + i) * 26} -70 ${Math.sin(f / 11 + i) * 16} -150 q${Math.sin(f / 14) * 30} -60 0 -130`} stroke="#E8E2DA" strokeWidth={5} fill="none" opacity={0.4} />)}
        <g {...S} strokeWidth={4}>{[[-260, "#E8A03C"], [-226, "#E8A03C"], [-243, "#D8782C"]].map(([a, c], i) => <circle key={i} cx={a as number} cy={i === 2 ? 86 : 122} r={24} fill={c as string} />)}<path d="M-300 146 H-190" strokeWidth={8} /><path d="M206 150 q-20 -60 10 -86 h24 q30 26 10 86Z" fill="#5E8CA8" /></g><CayDao x={228} y={74} s={0.3} no />
      </g>
      {!oi && !gan && <Ng v="thieu" x={540} y={1650} s={2.1} back  tP={[44, -168]} kP={-1} r={5} camP={<g><circle r={40} fill="#9AD0FF" opacity={0.25} /><rect x={-13} y={-38} width={26} height={46} rx={5} fill="#1A1C22" stroke={L} strokeWidth={2.5} /></g>} />}
      {gan && <Ng v="thieu" x={250} y={2080} s={3.7} q={0.4} n={1} r={5} mat="sad" tP={[66, -200]} kP={-1}  camP={<g transform="rotate(-10)"><circle cy={-16} r={60} fill="#9AD0FF" opacity={0.24} /><rect x={-15} y={-48} width={30} height={56} rx={5} fill="#1A1C22" stroke={L} strokeWidth={2.5} /></g>} />}
      {oi && <><Ng v="thieu" x={910} y={1600} s={1.95} q={-0.6} n={0.8} mat="sad" tT={[-16, -148]} tP={[14, -144]} /><Ng v="oi" x={420} y={1690} s={2.25} back hip={[0, -50]} co={[6, -170]} dau={[8, -44]} r={5} bet khongTay /></>}
      {!oi && <Sang id="tho" x={540} y={y} r={1150} toi={0.62} am={0.24} mau="#FFB45A" />}
    </g>
  );
};

/* ---------- 29 Tết ---------- */
const LaDong: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-190 ${-i * 17} Q0 ${-54 - i * 17} 190 ${-i * 17} Q0 ${32 - i * 17} -190 ${-i * 17}Z`} fill={["#3E7440", "#4F8A4C", "#5E9A58"][i % 3]} />)}<path d="M-180 -86 Q0 -92 180 -86" stroke="#CBE0B0" fill="none" /></g>;
const SanLa: React.FC<{ v: V }> = ({ v }) => {
  const gat = v[0] === "sanGat";
  const x = 610, y = 1640, s = 2.35, P = den(x, y, s);
  if (gat) return (
    <g><NenSan chieu /><LaDong x={840} y={1640} s={1.1} />
      <Ng v="thieu" x={330} y={1560} s={2.75} back hip={[0, -122]} co={[-6, -248]} r={-6}   cT={[-26, 0]} cP={[22, -6]} />
      <Ng v="cu" x={740} y={1670} s={2.1} hip={[0, -46]} co={[4, -156]} dau={[-6, -46]} q={-0.7} n={-0.6} r={-8} bet mat="sad" tT={[-30, -80]} tP={[34, -80]} kT={1} kP={-1} /></g>
  );
  return (
    <g><NenSan chieu /><LaDong x={250} y={1650} s={1.15} />
      <g {...S}><path d="M780 1560 H1040 L1010 1680 H810Z" fill="#C6935E" /><path d="M790 1560 Q910 1490 1030 1560Z" fill="#FBF6EA" /></g>
      <Ng v="thieu" x={300} y={1500} s={2} q={0.6} n={0.8} mat="neutral" hip={[-6, -120]} co={[14, -240]} dau={[12, -48]} tT={[-30, -146]} tP={[30, -150]} />
      <Ng v="cu" x={x} y={y} s={s} hip={[0, -48]} co={[-4, -158]} dau={[-6, -48]} q={-0.45} n={-0.7} r={-6} bet mat="happy" tT={P(520, 1220)} kT={-1} tP={P(690, 1470)} kP={-1} camT={<NamLat x={0} y={0} s={0.62} r={-6} n={9} do_={4} />} />
      <g transform="translate(860 1700) rotate(74)" {...S}><rect x={-34} y={-150} width={68} height={230} rx={12} fill="#B9A25A" /><path d="M-34 -80 H34 M-34 0 H34" /></g></g>
  );
};
/** sân vắng buổi chiều, lá dong, ống lạt: cảnh nghỉ, lời mời theo dõi */
const SanVang: React.FC = () => <g><NenSan chieu /><LaDong x={330} y={1560} s={1.3} /><LaDong x={420} y={1720} s={1.2} /><NamLat x={690} y={1500} s={0.7} n={9} do_={4} /><g transform="translate(690 1600)" {...S}><rect x={-34} y={-130} width={68} height={190} rx={12} fill="#B9A25A" /><path d="M-34 -70 H34 M-34 0 H34" /></g></g>;
const VatLat: React.FC = () => (
  <g><rect x={-200} y={-200} width={1480} height={2320} fill="#C89A6A" /><rect x={-200} y={1250} width={1480} height={900} fill="#8A5A3A" /><path d="M-200 1250 H1280" stroke={L} strokeWidth={6} /><ellipse cx={540} cy={1390} rx={330} ry={46} fill="#000" opacity={0.2} />
    <g {...S} strokeWidth={7}><rect x={390} y={820} width={300} height={560} rx={26} fill="#B9A25A" /><path d="M390 1000 H690 M390 1190 H690" /><path d="M390 1012 H690 M390 1202 H690" stroke="#DCCB86" /><ellipse cx={540} cy={824} rx={150} ry={34} fill="#5E4A2A" /></g><clipPath id="banhChungOng"><path d="M0 0 H1080 V826 H690 Q540 872 390 826 H0Z" /></clipPath><g clipPath="url(#banhChungOng)"><NamLat x={540} y={820} s={2.7} n={11} do_={4} dai={190} /></g>
    <path d="M430 880 V1330" stroke="#E6D99E" strokeWidth={16} strokeLinecap="round" opacity={0.7} /></g>
);

/* ---------- hồi ức màu bạc ---------- */
const VienBac: React.FC = () => <g><defs><radialGradient id="banhChungBac" gradientUnits="userSpaceOnUse" cx={540} cy={920} r={1150}><stop offset="0%" stopColor="#F2F6FA" stopOpacity={0.12} /><stop offset="55%" stopColor="#F2F6FA" stopOpacity={0.08} /><stop offset="100%" stopColor="#F2F6FA" stopOpacity={0.62} /></radialGradient></defs><rect x={-200} y={-200} width={1480} height={2320} fill="url(#banhChungBac)" /></g>;
const BacGoi: React.FC = () => {
  const f = useCurrentFrame(), x = 380, y = 1610, s = 2.25, P = den(x, y, s), t = Math.sin(f / 9) * 14;
  return (
    <g><rect x={-200} y={-200} width={1480} height={1600} fill="#C4CACF" /><rect x={-200} y={1300} width={1480} height={900} fill="#A4ABB1" /><path d="M-200 1300 H1280" stroke={L} strokeWidth={5} /><g {...S}><rect x={660} y={420} width={280} height={330} fill="#E6ECF0" /><path d="M800 420 V750 M660 585 H940" /></g>
      <path d="M40 1500 H1040 L1120 1720 H-40Z" fill="#D8DDE0" {...S} />
      <Ng v="dac" bac x={x} y={y} s={s} hip={[0, -50]} co={[14, -170]} dau={[14, -48]} r={6} q={0.5} n={0.9} hien bet mat="neutral" tT={P(480, 1390)} kT={1} tP={P(620, 1384 + t)} kP={1} />
      <CapDo x={545} y={1450} s={1.05} /><path d={`M560 1440 Q600 ${1400 + t} 620 ${1384 + t}`} stroke={L} strokeWidth={13} fill="none" /><path d={`M560 1440 Q600 ${1400 + t} 620 ${1384 + t}`} stroke={DO} strokeWidth={8} fill="none" />
      <Ng v="oiBe" bac x={810} y={1620} s={1.95} hip={[0, -46]} co={[-6, -154]} dau={[-8, -46]} q={-0.6} n={0.6} r={-5} bet mat="happy" tT={[-20, -112]} kT={1} tP={[16, -112]} kP={-1} />
      <VienBac /></g>
  );
};
const BacDi: React.FC = () => (
  <g><rect x={-200} y={-200} width={1480} height={2320} fill="#D3D9DD" /><path d="M-200 900 Q300 800 700 880 T1280 850 V2120 H-200Z" fill="#AEB6BA" /><path d="M560 880 H660 L900 2000 H120Z" fill="#C8CED2" stroke={L} strokeWidth={5} /><g transform="translate(150 1000)">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 46 - 100} 60 Q${i * 46 - 120} -160 ${i * 60 - 60} -330`} stroke="#8A9298" strokeWidth={14} fill="none" />)}</g>
    <g {...S}><rect x={-60} y={980} width={230} height={740} fill="#B6BCC2" /><rect x={910} y={980} width={230} height={740} fill="#B6BCC2" /><rect x={150} y={900} width={70} height={860} fill="#9CA4AB" /><rect x={860} y={900} width={70} height={860} fill="#9CA4AB" /></g>
    <Ng v="oi" bac x={610} y={1270} s={1.1} back camP={<g><rect x={-30} y={4} width={60} height={50} rx={8} fill="#8E959B" stroke={L} strokeWidth={3} /></g>} tP={[52, -120]} cT={[-20, 0]} cP={[18, -10]} />
    <Ng v="dac" bac x={350} y={1740} s={2.5} q={-0.5} n={0.8} r={-4} hien mat="sad" sauT sauP tT={[14, -140]} tP={[-14, -136]} kT={1} kP={-1} />
    <VienBac /></g>
);
const NenCongBac: React.FC = () => <g><rect x={-200} y={-200} width={1480} height={2320} fill="#D6DCE0" /><path d="M-200 930 Q540 850 1280 930 V1300 H-200Z" fill="#B4BCC0" /><path d="M470 900 H610 L760 1300 H320Z" fill="#CCD2D6" stroke={L} strokeWidth={4} /><rect x={-200} y={1300} width={1480} height={900} fill="#A8AFB5" /><path d="M-200 1300 H1280" stroke={L} strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} d={`M-200 ${1380 + i * 120} H1280`} stroke="#969EA5" strokeWidth={5} />)}
  <g {...S}><rect x={-60} y={940} width={260} height={360} fill="#B6BCC2" /><rect x={880} y={940} width={260} height={360} fill="#B6BCC2" /><path d="M250 740 L190 780 V1340 L250 1300Z M830 740 L890 780 V1340 L830 1300Z" fill="#8A9298" /><rect x={200} y={640} width={64} height={670} fill="#9CA4AB" /><rect x={816} y={640} width={64} height={670} fill="#9CA4AB" /><path d="M160 640 Q540 400 920 640Z" fill="#7E878E" /></g></g>;
const BacCong: React.FC<{ v: V }> = ({ v }) => {
  if (v[0] === "bacHien") return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#D6DCE0" /><svg x={420} y={420} width={560} height={900} viewBox="0 380 1080 1400" preserveAspectRatio="xMidYMid slice"><NenCongBac /><Ng v="dac" bac back x={540} y={1450} s={1.6} tP={[52, -132]} camP={<CapDo x={4} y={40} s={0.5} />} /></svg><rect x={420} y={420} width={560} height={900} fill="none" {...S} strokeWidth={0} />
      <rect x={-200} y={1320} width={1480} height={900} fill="#9CA4AB" /><path d="M-200 1320 H1280" stroke={L} strokeWidth={5} />
      <Ng v="thieu" bac x={300} y={1760} s={3} q={0.75} n={0.2} r={3} mat="sad"  tP={[54, -226]} kP={1} />
      <rect x={430} y={-200} width={120} height={2100} fill="#7E878E" {...S} /><rect x={452} y={-200} width={16} height={2100} fill="#A8B0B6" /><circle cx={444} cy={1084} r={30} fill={xam("#EBC6A4")} stroke={L} strokeWidth={6} />
      <VienBac /></g>
  );
  return <g><NenCongBac /><Ng v="dac" bac back x={500} y={1590} s={2.2} r={4} co={[2, -246]}  tP={[60, -140]} kP={-1} camP={<CapDo x={6} y={48} s={0.62} />} /><CayDao x={960} y={1420} s={0.7} no={false} bac /><VienBac /></g>;
};
const BacChao: React.FC = () => {
  const f = useCurrentFrame(), t = Math.max(0, Math.sin(f / 16)), x = 330, y = 1660, s = 2.25, P = den(x, y, s);
  return (
    <g><rect x={-200} y={-200} width={1480} height={1700} fill="#BCC3C9" /><rect x={-200} y={1380} width={1480} height={900} fill="#969EA5" /><path d="M-200 1380 H1280" stroke={L} strokeWidth={5} /><g {...S}><rect x={110} y={420} width={250} height={300} fill="#5E6874" /><path d="M235 420 V720 M110 570 H360" /></g>
      <g {...S}><rect x={430} y={1290} width={720} height={60} fill="#7E878E" /><path d="M480 1350 V1560 M1040 1350 V1560" stroke={L} strokeWidth={36} /><rect x={440} y={1230} width={700} height={66} rx={18} fill="#E6ECF0" /><rect x={820} y={1070} width={240} height={170} rx={40} fill="#F2F6F8" transform="rotate(12 940 1160)" /></g>
      <g transform="translate(860 1110) rotate(-14) scale(1.9)"><g transform="scale(1)"><DauNam /></g></g>
      <path d="M440 1240 Q470 1140 640 1150 Q800 1140 850 1210 L880 1290 H440Z" fill="#8E97A0" {...S} /><path d="M520 1180 Q540 1240 520 1290 M640 1160 Q660 1230 640 1290 M760 1170 Q780 1230 764 1290" stroke="#6E7780" strokeWidth={5} fill="none" />
      <Ng v="thieu" bac x={x} y={y} s={s} hip={[-20, -80]} co={[10, -198]} dau={[14, -48]} q={0.65} n={0.6} r={5} mat="sad" ct tT={P(470, 1190)} kT={1} tP={P(640 + t * 100, 1090 - t * 14)} kP={1} cT={[10, 0]} cP={[50, 0]} gT={-1} gP={-1} camT={<g><path d="M-34 -14 Q-28 22 0 24 Q28 22 34 -14Z" fill="#F2F6F8" stroke={L} strokeWidth={3} /><ellipse cy={-14} rx={34} ry={9} fill="#FFFFFF" stroke={L} strokeWidth={3} /></g>} camP={<g><path d="M0 0 L44 -8" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M0 0 L44 -8" stroke="#E6ECF0" strokeWidth={5} strokeLinecap="round" /></g>} />
      <VienBac /></g>
  );
};
const DauNam: React.FC = () => <Dau v={Object.fromEntries(Object.entries(VAI.dac).map(([k, x]) => [k, typeof x === "string" && x[0] === "#" ? xam(x) : x])) as typeof VAI.dac} mat="sad" hien q={-0.5} n={0} />;
const BacGoiNho: React.FC = () => {
  const f = useCurrentFrame(), r = (f % 44) < 26 ? Math.sin(f * 1.8) * 4 : 0;
  return (
    <g><rect x={-200} y={-200} width={1480} height={1600} fill="#8E97A2" /><rect x={-200} y={1320} width={1480} height={900} fill="#6E7782" /><path d="M-200 1320 H1280" stroke={L} strokeWidth={5} /><g {...S}><rect x={-60} y={1140} width={900} height={60} fill="#5E6670" /><rect x={-60} y={1050} width={890} height={96} rx={24} fill="#C4CBD2" /><path d="M780 1200 V1420" strokeWidth={34} /></g><path d="M-60 1060 Q160 930 420 960 Q700 940 800 1060Z" fill="#A4ACB6" {...S} />
      <Ng v="thieu" bac x={360} y={1700} s={2.7} hip={[0, -48]} co={[-6, -168]} dau={[-8, -44]} q={-0.75} n={0.7} r={-8} bet mat="sad" tT={[-50, -60]} tP={[48, -62]} kT={1} kP={-1} />
      <g transform={`translate(${800 + r} 1560) rotate(-16)`}><ellipse rx={210} ry={150} fill="#CFE8FF" opacity={0.3 + 0.16 * Math.sin(f / 5)} /><rect x={-70} y={-124} width={140} height={248} rx={20} fill="#2A2E36" {...S} /><rect x={-58} y={-106} width={116} height={212} rx={8} fill="#DCEAF6" /><Chu x={0} y={6} s={64} w={900}>Ổi</Chu><circle cx={-26} cy={66} r={15} fill="#8E97A2" /><circle cx={26} cy={66} r={15} fill="#5E6670" /></g>
      <Phu c="#1A2238" o={0.26} /><VienBac /></g>
  );
};

/* ---------- gói bánh ---------- */
const Goi: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame(), t = Math.sin(f / 8) * 10;
  if (v[0] === "goiCan") { const x = 540, y = 2150, s = 4, P = den(x, y, s); return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#B98A5E" /><path d="M-200 -200 H1280 V500 Q540 760 -200 500Z" fill="#7E5943" opacity={0.5} />
      <Ng v="thieu" x={x} y={y} s={s} co={[0, -232]} dau={[-6, -42]} hip={[0, -112]} n={1} q={-0.15} r={-3} mat="angry" tT={P(390, 1330 + t)} kT={-1} tP={P(700, 1330 - t)} kP={1} />
      <rect x={-200} y={1420} width={1480} height={800} fill="#D9BE84" {...S} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-200 ${1470 + i * 60} H1280`} stroke="#BFA268" strokeWidth={5} />)}
      <g transform="translate(540 1390)"><path d="M-250 40 Q-150 -70 0 -40 Q150 -70 250 40 Q0 110 -250 40Z" fill="#3E7440" {...S} /><rect x={-120} y={-76} width={240} height={130} rx={12} fill="#5E9A58" {...S} /><path d="M-120 -30 H120 M0 -76 V54" stroke="#E6D79A" strokeWidth={9} /></g>
      <Sang id="gc" x={540} y={760} r={1400} toi={0.7} am={0.24} mau="#FFD27A" /></g>); }
  return (
    <g><rect x={-200} y={-200} width={1480} height={1560} fill="#D6B482" /><g {...S}><rect x={90} y={520} width={230} height={280} fill="#1B2650" /><path d="M205 520 V800 M90 660 H320" /></g><rect x={-200} y={1250} width={1480} height={900} fill="#A8604A" /><path d="M-200 1250 H1280" stroke={L} strokeWidth={5} />
      <path d="M-20 1400 H1100 L1220 1760 H-140Z" fill="#D9BE84" {...S} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-40 - i * 26} ${1460 + i * 76} H${1120 + i * 26}`} stroke="#BFA268" strokeWidth={5} />)}
      <path d="M540 -200 V330" stroke={L} strokeWidth={6} /><circle cx={540} cy={360} r={34} fill="#FFF0B0" {...S} strokeWidth={4} />
      <Ng v="khanh" x={820} y={1580} s={2} hip={[0, -50]} co={[-8, -170]} dau={[-10, -46]} q={-0.4} n={1} bet mat="neutral" tT={[-54, -60 + t / 3]} tP={[10, -66 - t / 3]} kT={-1} kP={-1} /><Banh x={778} y={1500} s={0.9} r={-6} no />
      <Ng v="thieu" x={250} y={1600} s={2.15} hip={[0, -50]} co={[8, -172]} dau={[10, -46]} q={0.3} n={1} r={4} bet mat="determined" tT={[4, -64 + t / 3]} tP={[66, -62 - t / 3]} kT={1} kP={1} /><g transform="translate(330 1510)"><path d="M-110 20 Q0 -46 110 20 Q0 60 -110 20Z" fill="#3E7440" {...S} /><rect x={-44} y={-34} width={88} height={56} rx={8} fill="#FBF6EA" {...S} strokeWidth={4} /></g>
      {Array.from({ length: 9 }).map((_, i) => <Banh key={i} x={620 + (i % 5) * 84 - (i > 4 ? -40 : 0)} y={1690 - Math.floor(i / 5) * 74} s={0.78} />)}
      <Ng v="cu" x={520} y={1640} s={1.75} hip={[0, -44]} co={[4, -152]} dau={[-4, -46]} q={-0.35} n={-0.5} bet mat="neutral" tT={[-34, -66]} tP={[56, -44]} kT={1} kP={1} />
      <Sang id="goi" x={540} y={900} r={1350} toi={0.6} am={0.2} mau="#FFD27A" /></g>
  );
};
const MuoiTam: React.FC = () => {
  const f = useCurrentFrame(), i = Math.min(17, Math.floor(f / 5)), hx = 270 + (i % 3) * 270, hy = 420 + Math.floor(i / 3) * 168;
  return <g><rect x={-200} y={-200} width={1480} height={2320} fill="#D9BE84" />{Array.from({ length: 34 }).map((_, k) => <path key={k} d={`M-200 ${k * 60} H1280`} stroke="#BFA268" strokeWidth={5} />)}{Array.from({ length: 18 }).map((_, k) => <Banh key={k} x={270 + (k % 3) * 270} y={420 + Math.floor(k / 3) * 168} s={1.46} r={((k * 7) % 5) - 2} la={k <= i ? "#5E9A58" : "#4F8A4C"} />)}
    <g transform={`translate(${hx + 60} ${hy + 60}) rotate(-24)`}><path d="M-34 90 L-60 900 H90 L56 90Z" fill="#EDBE3E" {...S} /><path d="M-36 100 Q-50 20 -16 4 L-14 -70 Q0 -90 14 -70 L16 0 Q60 10 58 100Z" fill="#F3D7BE" {...S} /></g></g>;
};
/* ---------- bờ rào: nhà bên sôi ùng ục ---------- */
const Rao: React.FC = () => {
  const x = 250, y = 1500, s = 2, P = den(x, y, s);
  return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#DCE8E2" /><g fill="#F2F6F2"><ellipse cx={780} cy={300} rx={190} ry={34} /></g><g {...S}><path d="M-100 700 L150 520 H520 L560 700Z" fill="#8E5A3C" /><rect x={-60} y={700} width={560} height={600} fill="#E6D2A4" /></g><rect x={-200} y={1300} width={1480} height={900} fill="#B89468" /><path d="M-200 1300 H1280" stroke={L} strokeWidth={5} />
      <BepNoi x={290} y={1000} s={0.86} lua={170} nap="he" nuoc="soi" /><Hoi x={290} y={960} w={330} h={760} n={12} o={0.75} />
      <g transform="translate(620 0)"><g {...S} strokeWidth={4}>{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-10 + i * 66} 1010 L${2 + i * 66} 980 L${14 + i * 66} 1010 V1640 H${-10 + i * 66}Z`} fill={i % 2 ? "#A8884E" : "#B99A5E"} />)}<path d="M-20 1120 H600 M-20 1440 H600" stroke={L} strokeWidth={18} /><path d="M-20 1120 H600 M-20 1440 H600" stroke="#8A6A3A" strokeWidth={10} /></g></g>
      <g opacity={1}><Ng v="xom" x={470 + 90} y={1560} s={2.1} q={0.6} n={0.3} r={6} hien mat="neutral" hip={[0, -122]} co={[16, -244]} dau={[14, -46]} tT={P(250, 1200)} kT={-1} khongTay /></g>
      <g transform="translate(620 0)"><g {...S} strokeWidth={4}>{[0, 1].map((i) => <path key={i} d={`M${-10 + i * 66} 1180 L${2 + i * 66} 1150 L${14 + i * 66} 1180 V1640 H${-10 + i * 66}Z`} fill={i % 2 ? "#A8884E" : "#B99A5E"} />)}</g>{[14, 84].map((k) => <path key={k} d={`M${k - 16} 1140 q0 -30 16 -30 q16 0 16 30 v30 h-32Z`} fill="#DDB48E" {...S} strokeWidth={4} />)}</g>
      <Ng v="thieu" x={910} y={1690} s={2} q={-0.5} r={-3} mat="sad"   /></g>
  );
};
/* ---------- nhà trên, bàn Tết ---------- */
const NenNha: React.FC<{ toi?: boolean }> = () => <g><rect x={-200} y={-200} width={1480} height={1560} fill="#E8D3A0" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-60 + i * 190} y={-200} width={8} height={1500} fill="#D6BE86" />)}<rect x={-200} y={1290} width={1480} height={900} fill="#A8604A" /><path d="M-200 1290 H1280" stroke={L} strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} d={`M-200 ${1380 + i * 130} H1280`} stroke="#8E4E3A" strokeWidth={5} />)}<g transform="translate(250 480)"><rect x={-110} y={-160} width={220} height={330} fill="#C8382C" {...S} /><Chu x={0} y={-60} s={44} c="#F6DE8A" w={900}>CHÚC</Chu><Chu x={0} y={0} s={44} c="#F6DE8A" w={900}>MỪNG</Chu><Chu x={0} y={60} s={44} c="#F6DE8A" w={900}>NĂM</Chu><Chu x={0} y={120} s={44} c="#F6DE8A" w={900}>MỚI</Chu></g></g>;
const BanTet: React.FC<{ x: number; y: number; s?: number; mam?: boolean }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-250 20 V250 M250 20 V250" stroke={L} strokeWidth={36} /><path d="M-250 20 V250 M250 20 V250" stroke="#6E4128" strokeWidth={25} /><rect x={-310} y={0} width={620} height={36} rx={8} fill="#8A5434" {...S} /><HopMutLac x={-150} y={0} s={0.95} /><BoAmChen x={150} y={-10} s={1.05} /><g transform="translate(16 0)"><path d="M-30 0 q-14 -80 6 -100 h48 q20 20 6 100Z" fill="#5E8CA8" {...S} strokeWidth={4} /><CayDao x={0} y={-90} s={0.5} no /></g></g>;
const Ban: React.FC<{ v: V }> = ({ v }) => {
  if (v[0] === "banThieu") { const x = 560, y = 2060, s = 3.9; return <g><NenNha /><g {...S}><rect x={300} y={240} width={560} height={1700} fill="#4A342C" /></g><path d="M280 1960 V220 H880 V1960" fill="none" stroke={L} strokeWidth={44} /><path d="M280 1960 V220 H880 V1960" fill="none" stroke="#6E4128" strokeWidth={32} /><Ng v="thieu" x={x} y={y} s={s} co={[6, -246]} q={-0.4} n={0.4} r={-4} mat="angry"  tP={[62, -170]} kP={-1} camP={<g><rect x={-15} y={-48} width={30} height={56} rx={5} fill="#1A1C22" stroke={L} strokeWidth={2.5} /><circle cy={-20} r={44} fill="#9AD0FF" opacity={0.26} /></g>} /><Muoi x={x + 6} y={y - 296 * s} s={s} /></g>; }
  return (
    <g><NenNha /><g {...S}><rect x={790} y={560} width={260} height={730} fill="#4A342C" /><path d="M776 1290 V544 H1064 V1290" fill="none" strokeWidth={28} /><path d="M776 1290 V544 H1064 V1290" fill="none" stroke="#6E4128" strokeWidth={18} /></g>
      <Ng v="thieu" x={910} y={1420} s={1.9} back={false} q={-0.1} n={1} mat="neutral" tT={[-20, -170]} tP={[26, -176]} kT={1} kP={-1} camP={<g><rect x={-13} y={-40} width={26} height={48} rx={5} fill="#1A1C22" stroke={L} strokeWidth={2.5} /><circle cy={-18} r={40} fill="#9AD0FF" opacity={0.3} /></g>} /><Muoi x={910} y={1420 - 296 * 1.9} s={1.9} />
      <Ng v="khanh" x={560} y={1500} s={2.15} q={0.65} n={-0.2} r={-3} mat="sad" hip={[-4, -122]} co={[-2, -246]} tT={[-70, -128]} kT={1} tP={[54, -138]} kP={-1} />
      <BanTet x={330} y={1450} s={0.98} /></g>
  );
};
/** vệt muội than trên mặt */
const Muoi: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="#2B2233" opacity={0.3}><ellipse cx={-26} cy={26} rx={15} ry={7} transform="rotate(20 -26 26)" /><ellipse cx={24} cy={-16} rx={12} ry={6} transform="rotate(-18 24 -16)" /><ellipse cx={6} cy={36} rx={10} ry={5} /></g>;

/* ---------- ngõ, đền ---------- */
const Ngo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#18224C" /><circle cx={240} cy={300} r={56} fill="#EFE4BC" /><Sao /><g {...S}><path d="M560 700 L820 520 L1160 700Z" fill="#33304C" /><rect x={620} y={700} width={560} height={480} fill="#4E5878" /><rect x={720} y={800} width={170} height={190} fill="#FF9A46" /><path d="M805 800 V990 M720 895 H890" /></g><ellipse cx={805} cy={900} rx={260} ry={230} fill="#FF8A3C" opacity={0.2} /><Hoi x={1000} y={640} w={60} h={300} n={3} o={0.16} />
      <path d="M-200 1180 H1280 V2120 H-200Z" fill="#353E66" /><g {...S}><rect x={-60} y={980} width={300} height={360} fill="#5A5274" /><rect x={860} y={1060} width={300} height={340} fill="#5A5274" /></g><path d="M620 1180 H800 L760 2000 H40Z" fill="#59628E" stroke={L} strokeWidth={4} />
      <ellipse cx={360} cy={1560} rx={300} ry={90} fill="#FFC56A" opacity={0.22} />
      <Ng v="toi" x={570} y={1560} s={2} q={0.75} n={0} mat="neutral" r={3} cT={[-26, 0]} cP={[16, 0]} />
      <Ng v="baMen" x={350} y={1640} s={2.1} ta="dung" q={-0.4} n={0.3} mat="neutral" tP={[24, -146]}  kT={1} camT={<DenDauThuyTinh x={0} y={60} s={0.5} f={f} />} /></g>
  );
};
const NenDen: React.FC<{ dem?: boolean }> = ({ dem }) => <g><rect x={-200} y={-200} width={1480} height={1600} fill={dem ? "#7E3A2C" : "#D98A5A"} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={40 + i * 200} y={-200} width={12} height={1500} fill="#000" opacity={0.1} />)}<g {...S}><rect x={330} y={330} width={420} height={560} fill={dem ? "#1A2650" : "#F6C9A0"} /><path d={dem ? "M330 720 Q540 690 750 720 V890 H330Z" : "M330 720 Q540 690 750 720 V890 H330Z"} fill={dem ? "#33508A" : "#C9A0A0"} /><path d="M540 330 V890" strokeWidth={14} /><rect x={-20} y={-200} width={84} height={1500} fill="#A83A2C" /><rect x={1016} y={-200} width={84} height={1500} fill="#A83A2C" /></g><rect x={-200} y={1290} width={1480} height={900} fill={dem ? "#5E3A2A" : "#A86C4A"} /><path d="M-200 1290 H1280" stroke={L} strokeWidth={5} /></g>;
const Den: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame();
  if (v[0] === "denRot") { const r = Math.min(1, f / 20); return (
    <g><NenDen dem /><Ng v="baMen" x={360} y={1980} s={3.5} hip={[0, -110]} co={[4, -236]} q={0.4} n={0.8} mat="neutral" hien ta="ngoi" khongChan tT={[-30, -120]} tP={[84, -176]} kP={1} />
      <g transform="translate(684 1330) rotate(26)" {...S}><path d="M-84 -70 Q-104 40 -50 62 H50 Q104 40 84 -70 Q0 -104 -84 -70Z" fill="#FBF8F0" /><path d="M84 -30 Q140 -40 150 -84" fill="none" strokeWidth={24} /><path d="M84 -30 Q140 -40 150 -84" fill="none" stroke="#FBF8F0" strokeWidth={14} /><path d="M-84 -50 Q-150 -40 -136 20 Q-120 56 -66 44" fill="none" strokeWidth={20} /><path d="M-84 -50 Q-150 -40 -136 20 Q-120 56 -66 44" fill="none" stroke="#FBF8F0" strokeWidth={11} /><ellipse cy={-84} rx={50} ry={14} fill="#FBF8F0" /><circle cy={-104} r={12} fill="#4A78B8" /><g fill="#4A78B8" stroke="none">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-20} rx={9} ry={18} transform={`rotate(${a})`} />)}</g></g>
      <path d={`M852 1318 Q866 1390 862 ${1318 + 170 * r}`} stroke="#D8B24A" strokeWidth={10} fill="none" strokeLinecap="round" />
      <rect x={-200} y={1560} width={1480} height={700} fill="#8A5434" {...S} /><g transform="translate(862 1564) scale(2.4)"><path d="M-30 -36 Q-26 -4 -12 0 H12 Q26 -4 30 -36Z" fill="#FBF8F0" stroke={L} strokeWidth={3} /><path d="M-23 -18 Q0 -10 23 -18" stroke="#4A78B8" strokeWidth={2.4} fill="none" /><ellipse cy={-36} rx={30} ry={8} fill="#E2CF6A" stroke={L} strokeWidth={3} /></g><Hoi x={862} y={1450} w={50} h={260} n={4} o={0.35} />
      <Sang id="dr" x={760} y={1100} r={1350} toi={0.6} am={0.2} mau="#FFC56A" /></g>); }
  return (
    <g><NenDen dem /><Ng v="baMen" x={270} y={1600} s={2.15} hip={[0, -56]} co={[2, -178]} q={0.55} n={0.4} mat="neutral" ta="ngoi" khongChan tT={[-18, -80]} tP={[30, -82]} kT={1} kP={-1} />
      <Ng v="toi" x={820} y={1610} s={2.15} hip={[0, -56]} co={[-8, -178]} dau={[-8, -47]} q={-0.65} n={0.1} r={-4} mat="sad" bet tT={[-40, -84]} tP={[34, -74]} kT={1} kP={-1} />
      <g {...S}><path d="M330 1590 V1690 M750 1590 V1690" stroke={L} strokeWidth={30} /><rect x={290} y={1560} width={500} height={34} rx={8} fill="#8A5434" /></g><BoAmChen x={470} y={1552} s={1.15} f={f} /><DenDauThuyTinh x={690} y={1562} s={1.35} f={f} />
      <Sang id="den" x={690} y={1340} r={1150} toi={0.7} am={0.28} mau="#FFC56A" /></g>
  );
};
const DenSang: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#F2B98E" /><circle cx={300} cy={860} r={90} fill="#FBE3B0" /><path d="M-200 860 Q540 800 1280 860 V1300 H-200Z" fill="#C08A90" /><path d="M-200 960 H1280 V1200 H-200Z" fill="#E0AFA4" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${(i * 290) % 1000} ${1000 + i * 46} q40 -12 80 0 q40 12 80 0`} stroke="#F8DCC8" strokeWidth={6} fill="none" transform={`translate(${Math.sin(f / 26 + i) * 14} 0)`} />)}
      <g {...S}><path d="M-60 330 L1140 240 V-200 H-60Z" fill="#7E3A2C" /><rect x={30} y={320} width={74} height={1000} fill="#A83A2C" /><rect x={976} y={250} width={74} height={1070} fill="#A83A2C" /><rect x={-60} y={1290} width={1200} height={80} fill="#C9A884" /></g><rect x={-200} y={1370} width={1480} height={900} fill="#A86C4A" /><path d="M-200 1370 H1280" stroke={L} strokeWidth={5} />
      <Ng v="toi" x={900} y={1660} s={1.85} hip={[0, -54]} co={[-6, -174]} q={-0.6} n={0.3} mat="sad" bet tT={[-40, -76]} tP={[34, -72]} kT={1} kP={-1} />
      <Ng v="thieu" x={560} y={1690} s={2.15} hip={[0, -54]} co={[-10, -168]} dau={[-12, -42]} q={-0.35} n={1} r={-8} mat="sad" bet bang tT={[-34, -78]} tP={[34, -92]} kT={1} kP={-1} />
      <Ng v="baMen" x={210} y={1690} s={2.1} hip={[0, -56]} co={[4, -178]} q={0.6} n={0.7} mat="neutral" ta="ngoi" khongChan tT={[-20, -84]} tP={[66, -108]} kT={1} kP={1} camP={<g transform="rotate(14) scale(0.62)"><path d="M-44 -34 Q-54 20 -26 30 H26 Q54 20 44 -34 Q0 -52 -44 -34Z" fill="#FBF8F0" stroke={L} strokeWidth={4} /><path d="M44 -14 Q72 -20 78 -42" fill="none" stroke={L} strokeWidth={12} /><circle r={9} cy={-4} fill="#4A78B8" /></g>} />
      <g {...S} strokeWidth={4}><rect x={330} y={1660} width={150} height={24} rx={6} fill="#8A5434" /></g><g transform="translate(404 1658)"><path d="M-26 -34 Q-22 -4 -10 0 H10 Q22 -4 26 -34Z" fill="#FBF8F0" stroke={L} strokeWidth={3.4} /><ellipse cy={-34} rx={26} ry={7} fill="#E2CF6A" stroke={L} strokeWidth={3} /></g></g>
  );
};

/* ---------- đêm: sân, buồng ---------- */
const SanDem: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame(), chay = v[0] === "sanChay", x = 1000 - (f % 200) * 5, b = Math.sin(f / 3.4);
  return (
    <g><NenSan dem dao="" bepSang />{!chay && <Hoi x={1010} y={860} w={60} h={360} n={3} o={0.12} />}
      {chay && <g><ellipse cx={x} cy={1640} rx={150} ry={20} fill="#000" opacity={0.3} /><Ng v="thieu" x={x} y={1640 - Math.abs(b) * 16} s={2.1} flip q={0.7} mat="surprised" r={4} hip={[-6, -122]} co={[26, -242]} dau={[16, -46]} tT={[70, -182]} kT={1} tP={[78, -166]} kP={1} cT={[-40 * b, -8 - 18 * Math.max(0, -b)]} cP={[44 * b, -8 - 18 * Math.max(0, b)]} gT={-1} gP={-1} om={<g transform="scale(-1 1)"><CapDo x={-62} y={-196} s={0.6} nong /></g>} /></g>}
      <Phu o={0.2} /></g>
  );
};
const NenBuong: React.FC<{ cua?: boolean }> = ({ cua = true }) => <g><rect x={-200} y={-200} width={1480} height={1560} fill="#6A6480" /><rect x={-200} y={1330} width={1480} height={900} fill="#5A3E44" /><path d="M-200 1330 H1280" stroke={L} strokeWidth={5} />{cua && <g {...S}><rect x={60} y={560} width={280} height={770} fill="#1B2650" /><path d="M44 1330 V544 H356 V1330" fill="none" strokeWidth={28} /><path d="M44 1330 V544 H356 V1330" fill="none" stroke="#5A3A28" strokeWidth={18} /></g>}</g>;
const Buong: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame(), k = v[0];
  if (k === "buongKhanh") return (
    <g><NenBuong cua={false} /><g transform="translate(140 420)"><rect width={250} height={300} fill="#1B2650" {...S} /><path d="M125 0 V300 M0 150 H250" {...S} /><circle cx={190} cy={64} r={28} fill="#EFE4BC" /></g>
      <Ng v="khanh" x={520} y={2020} s={3.7} q={-0.2} n={0.7} r={-5} mat="cry" co={[0, -240]} tT={[-104, -190]} kT={-1} tP={[24, -178]} kP={-1} camT={<g transform="rotate(-10)"><circle cy={-20} r={76} fill="#9AD0FF" opacity={0.3} /><rect x={-18} y={-58} width={36} height={66} rx={6} fill="#1A1C22" stroke={L} strokeWidth={2.5} /><rect x={-13} y={-51} width={26} height={51} fill="#DCEFFF" /></g>} />
      <Sang id="bkh" x={180} y={1240} r={1250} toi={0.5} am={0.18} mau="#9AD0FF" /></g>
  );
  if (k === "buongDoc") return (
    <g><NenBuong cua={false} /><Ng v="thieu" x={520} y={2320} s={4.9} q={-0.15} n={1} r={-3} mat="sad" co={[0, -240]} khongTay />
      <g fill="#BFE0F4" stroke={L} strokeWidth={3}>{(() => { const t = ((f + 10) % 80) / 80; return <path d={`M452 ${930 + t * 230} q-13 24 0 32 q13 -8 0 -32Z`} opacity={1 - t * 0.6} />; })()}</g>
      <g transform="translate(700 1560) rotate(-12)"><rect x={-150} y={-190} width={300} height={600} rx={36} fill="#24212C" {...S} strokeWidth={7} /></g><BanTay x={880} y={1650} s={1.5} r={-62} ao={VAI.thieu.shirt} dai={600} muoi />
      <Sang id="bd" x={600} y={1240} r={1050} toi={0.72} am={0.26} mau="#A8D8FF" /></g>
  );
  if (k === "nen" || k === "nenGan") { const g = k === "nenGan"; return (
    <g><NenBuong cua={false} /><g {...S}><rect x={-60} y={g ? 1000 : 1130} width={1200} height={70} fill="#7A4E30" /><rect x={-60} y={g ? 890 : 1050} width={1200} height={g ? 120 : 90} rx={26} fill="#C4B8C8" /></g>{!g && <g><path d="M560 1060 Q700 960 900 990 Q1060 980 1140 1060Z" fill="#8A4A60" {...S} /></g>}
      {g ? <><Ng v="khanh" x={860} y={2010} s={3.2} q={-0.65} n={0.4} r={-6} mat="cry" hip={[0, -60]} co={[-6, -178]} bet tT={[-60, -90]} tP={[40, -80]} /><Ng v="thieu" x={400} y={2040} s={3.6} q={0.1} n={1} mat="sad" r={3} hip={[0, -60]} co={[0, -176]} dau={[4, -42]} bet tT={[-40, -76]} tP={[40, -76]} /></>
        : <><Ng v="khanh" x={760} y={1660} s={2.35} q={-0.55} n={0.5} r={-6} mat="cry" hip={[0, -50]} co={[-10, -168]} bet tT={[-26, -188]} kT={-1} tP={[34, -74]} kP={-1} /><Ng v="thieu" x={340} y={1680} s={2.5} q={0.2} n={1} r={5} mat="sad" hip={[0, -50]} co={[2, -166]} dau={[6, -42]} bet tT={[-40, -70]} tP={[46, -70]} kT={1} kP={-1} /></>}
      {g ? <CapDo x={400} y={1770} s={1.9} /> : <CapDo x={340} y={1520} s={1.05} nong />}
      <Sang id="nen" x={g ? 460 : 480} y={1400} r={1250} toi={0.55} am={0.16} mau="#FFC98A" /></g>); }
  return (
    <g><NenBuong /><g {...S}><rect x={440} y={1290} width={720} height={64} fill="#7A4E30" /><path d="M490 1354 V1520 M1060 1354 V1520" stroke={L} strokeWidth={34} /><rect x={450} y={1210} width={700} height={90} rx={24} fill="#C4B8C8" /></g>
      <g transform="translate(935 1120) rotate(76) scale(1.4)"><Dau v={VAI.cu} mat="neutral" nham /></g><path d="M480 1290 Q500 1140 660 1150 Q860 1130 930 1210 L950 1300 H480Z" fill="#8A4A60" {...S} />
      <Ng v="khanh" x={640} y={1290} s={2.1} hip={[0, -50]} co={[-4, -172]} khongChan q={-0.6} mat="surprised" r={-3} tT={[-40, -84]} kT={1} tP={[24, -100]} kP={-1} camP={<g><circle cy={-18} r={52} fill="#9AD0FF" opacity={0.3} /><rect x={-13} y={-42} width={26} height={48} rx={5} fill="#1A1C22" stroke={L} strokeWidth={2.5} /><rect x={-9} y={-37} width={18} height={36} fill="#DCEFFF" /></g>} /><path d="M480 1300 Q500 1200 640 1190 Q800 1180 830 1300Z" fill="#8A4A60" {...S} />
      <Ng v="thieu" x={220} y={1590} s={2.35} q={0.7} mat="surprised" r={4} hip={[-8, -122]} co={[14, -242]} dau={[14, -46]} sauT tT={[58, -160]} kT={1} tP={[70, -136]} kP={1} cT={[-46, 0]} cP={[26, 0]} gT={-1} gP={-1} om={<CapDo x={56} y={-172} s={0.62} nong />} />
      <Sang id="buong" x={420} y={1250} r={1200} toi={0.55} am={0.14} mau="#FFC98A" /></g>
  );
};
/** nhìn ra cổng: bóng bố năm nào hiện mờ trong trí nhớ */
const CongNho: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame(), o = interpolate(f, [30, 80], [0, 0.85], kep);
  if (v[0] === "matKe") return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#5E5876" /><g {...S}><rect x={-60} y={300} width={330} height={1500} fill="#24346A" /><path d="M286 1900 V284 H-60" fill="none" strokeWidth={34} /><path d="M286 1900 V284 H-60" fill="none" stroke="#5A3A28" strokeWidth={23} /></g><circle cx={120} cy={470} r={54} fill="#EFE4BC" />
      <Ng v="khanh" x={870} y={1800} s={2.4} q={-0.6} n={-0.5} r={-4} mat="sad" hip={[0, -60]} co={[0, -178]} bet tT={[-36, -80]} tP={[34, -78]} />
      <Ng v="thieu" x={430} y={2160} s={4.2} q={-0.7} n={0.5} r={-3} mat="sad" co={[-4, -244]}   />
      <Sang id="mk" x={200} y={900} r={1500} toi={0.45} am={0.16} mau="#A8C4FF" /></g>
  );
  return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#1E2A5A" /><circle cx={250} cy={330} r={56} fill="#EFE4BC" /><Sao /><path d="M-200 1000 Q540 940 1280 1000 V2120 H-200Z" fill="#46548A" /><path d="M430 1010 H650 L900 1900 H180Z" fill="#5E6CA4" opacity={0.6} /><CongXa x={540} y={1060} s={1.5} khep={false} />
      <g opacity={o}><circle cx={540} cy={960} r={200} fill="#DCE8F6" opacity={0.25} /><Ng v="dac" bac back x={540} y={1150} s={0.95} tP={[56, -140]} camP={<CapDo x={4} y={40} s={0.56} />} /></g>
      <path d="M-200 -200 H90 V2100 H-200Z M990 -200 H1280 V2100 H990Z M-200 -200 H1280 V170 H-200Z" fill="#4A3A44" {...S} />
      <Ng v="thieu" x={330} y={1830} s={2.9} back r={3} co={[2, -246]}   />
      <Ng v="khanh" x={790} y={1840} s={2.3} back r={-7} hip={[0, -50]} co={[-4, -170]} bet tT={[-44, -74]} tP={[44, -74]} /></g>
  );
};

/* ---------- xe máy trong đêm ---------- */
const XeMay: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>{[-190, 190].map((k) => <g key={k} transform={`translate(${k} 0) rotate(${f * 17})`}><circle r={84} fill="#2B2833" /><circle r={56} fill="#B4BDC3" /><path d="M-54 0 H54 M0 -54 V54" strokeWidth={6} /></g>)}<path d="M-250 -86 Q-190 -130 -110 -104 L-40 -40 H80 L150 -190 L182 -196" fill="none" strokeWidth={26} /><path d="M-190 0 L-60 -30 L70 -30 M190 0 L150 -180" fill="none" stroke="#8E979E" strokeWidth={13} /><path d="M-260 -150 H-20 Q20 -140 10 -108 H-180 Q-240 -104 -260 -150Z" fill="#26222A" /><path d="M-120 -108 H20 L80 -40 L130 -170 L160 -110 L110 -10 H-70Z" fill="#B8322C" /><path d="M134 -196 h58 l14 34 h-58Z" fill="#B8322C" /><circle cx={204} cy={-176} r={18} fill="#FFF0B0" /></g>;
};
const Xe: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame();
  if (v[0] === "xeCong") return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#1A2450" /><circle cx={820} cy={290} r={56} fill="#EFE4BC" /><Sao /><path d="M-200 1180 H1280 V2120 H-200Z" fill="#4A4468" /><CongXa x={540} y={1190} s={2.2} khep={false} /><path d="M400 1180 H680 L860 2000 H220Z" fill="#6A6490" opacity={0.6} />
      <Ng v="khanh" x={880} y={1590} s={1.95} q={-0.6} n={0.3} mat="sad" tT={[-60, -196]} kT={1} tP={[14, -150]} camT={<DenDauThuyTinh x={0} y={30} s={0.55} f={f} />} />
      <XeMay x={420} y={1610} s={0.95} />
      <CapDo x={236} y={1418} s={0.86} /><Ng v="thieu" x={120} y={1640} s={2.05} q={0.5} n={0.9} r={6} mat="determined" hip={[-4, -122]} co={[14, -240]} dau={[14, -46]} tT={[34, -122]} kT={1} tP={[86, -140]} kP={1} />
      <Sang id="xc" x={760} y={1210} r={1250} toi={0.5} am={0.26} mau="#FFC56A" /></g>
  );
  const x = 500, y = 1420 + Math.sin(f / 3) * 4, s = 2;
  return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#121A40" /><circle cx={230} cy={360} r={56} fill="#EFE4BC" /><Sao h={520} /><path d="M-200 1010 Q200 930 540 1000 T1280 980 V1300 H-200Z" fill="#1E2A55" />
      {[0, 1, 2, 3].map((i) => { const a = 1240 - ((f * 14 + i * 400) % 1600); return <g key={i} transform={`translate(${a} 1260)`} {...S}><rect x={-9} y={-560} width={18} height={560} fill="#3A4470" /><path d="M-60 -520 H60" strokeWidth={10} /></g>; })}
      <rect x={-200} y={1250} width={1480} height={900} fill="#2E345A" /><path d="M-200 1250 H1280" stroke={L} strokeWidth={5} /><rect x={-200} y={1340} width={1480} height={330} fill="#454B72" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1200 - ((f * 26 + i * 320) % 1600)} y={1610} width={150} height={16} fill="#C9CCDC" opacity={0.7} />)}
      <path d={`M${x + 210} ${y - 178} L1400 ${y - 330} V${y + 120}Z`} fill="#FFF0B0" opacity={0.24} />
      <XeMay x={x} y={y + 60} s={1.02} />
      <CapDo x={x - 196} y={y - 150} s={0.88} r={-3} />
      <Ng v="thieu" x={x - 40} y={y + 56} s={s} q={0.8} mat="determined" hip={[-14, -92]} co={[10, -212]} dau={[14, -46]} r={3} ct cT={[34, -22]} cP={[42, -18]} gT={-1} gP={-1} tT={[98, -138]} tP={[104, -134]} kT={1} kP={1} /><path d={`M${x - 70} ${y - 470} Q${x - 160} ${y - 470 + Math.sin(f / 4) * 14} ${x - 230} ${y - 440 + Math.sin(f / 3) * 20}`} stroke={L} strokeWidth={36} fill="none" strokeLinecap="round" opacity={0} />
      <Sang id="xe" x={820} y={1280} r={1250} toi={0.5} am={0.12} mau="#FFF0B0" /></g>
  );
};

/* ---------- dãy trọ sáng mùng một ---------- */
const CuaTro: React.FC<{ x: number; mo?: boolean; so: string; w?: number; y?: number; h?: number }> = ({ x, mo, so, w = 270, y = 620, h = 700 }) => <g {...S}><rect x={x} y={y} width={w} height={h} fill={mo ? "#F4C98A" : "#7E9A6A"} />{!mo && <path d={`M${x + 26} ${y + 30} h${w - 52} v${h * 0.36} h-${w - 52}Z M${x + 26} ${y + h * 0.5} h${w - 52} v${h * 0.42} h-${w - 52}Z`} fill="none" stroke="#5E7A4E" />}<path d={`M${x - 12} ${y + h} V${y - 12} H${x + w + 12} V${y + h}`} fill="none" strokeWidth={24} /><path d={`M${x - 12} ${y + h} V${y - 12} H${x + w + 12} V${y + h}`} fill="none" stroke="#E6E0D0" strokeWidth={14} /><Chu x={x + w / 2} y={y - 40} s={50} c="#4A5A6A" w={900}>{so}</Chu></g>;
const Tro: React.FC<{ v: V }> = ({ v }) => {
  const k = v[0], f = useCurrentFrame();
  const Nen = <g><rect x={-200} y={-200} width={1480} height={2320} fill="#B9C4D6" /><rect x={-200} y={420} width={1480} height={900} fill="#A9B8C4" /><path d="M-200 300 H1280 V440 H-200Z" fill="#6F7C86" {...S} />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i * 80 - 60} 300 V440`} stroke="#5A6670" strokeWidth={5} />)}<rect x={-200} y={1320} width={1480} height={900} fill="#8E97A2" /><path d="M-200 1320 H1280" stroke={L} strokeWidth={5} /><path d="M-200 1440 H1280" stroke="#7E8792" strokeWidth={6} /></g>;
  if (k === "troOi") return <g>{Nen}<g {...S}><rect x={180} y={200} width={760} height={1900} fill="#F4C98A" /></g><path d="M160 2100 V180 H960 V2100" fill="none" stroke={L} strokeWidth={46} /><path d="M160 2100 V180 H960 V2100" fill="none" stroke="#E6E0D0" strokeWidth={34} /><Ng v="oi" x={590} y={1960} s={3.5} bau q={-0.4} n={0.5} r={-4} mat="sad" tT={[-22, -140]} kT={1} tP={[26, -150]} kP={-1} /><path d="M790 210 L1010 130 V2100 H790Z" fill="#7E9A6A" {...S} /></g>;
  if (k === "troThieu") return <g><rect x={-200} y={-200} width={1480} height={2320} fill="#C6CEDC" /><path d="M-200 900 H1280 V2100 H-200Z" fill="#A4ACBC" /><g {...S}>{[80, 420, 760].map((x) => <path key={x} d={`M${x} 900 L${x + 40} 640 H${x + 260} L${x + 300} 900Z`} fill="#8A93A8" />)}</g>
    <Ng v="thieu" x={420} y={1980} s={3.6} q={0.5} n={1} r={10} mat="cry" hip={[-10, -122]} co={[12, -232]} dau={[18, -38]} tT={[74, -146]} kT={1} tP={[110, -146]} kP={1} bang /><CapDo x={760} y={1370} s={1.7} /></g>;
  if (k === "troTay") { const t = interpolate(f, [10, 60], [120, 0], kep); return (
    <g><rect x={-200} y={-200} width={1480} height={2320} fill="#C6CEDC" /><path d="M-200 -200 H1280 V1000 Q540 1100 -200 1000Z" fill="#B0BACA" /><CapDo x={540} y={860} s={2.9} nong />
      <BanTay x={250} y={1130} s={1.5} r={38} ao={VAI.thieu.shirt} bang dai={900} /><BanTay x={850 + t} y={1110 + t * 0.4} s={1.35} r={-40} lat ao={VAI.oi.shirt} da="#F3D7BE" dai={900} />
      <g fill="#BFE0F4" stroke={L} strokeWidth={4}>{[0, 40].map((q) => { const u = ((f + q) % 80) / 80; return <path key={q} d={`M${640 + q} ${200 + u * 560} q-16 28 0 38 q16 -10 0 -38Z`} opacity={u > 0.96 ? 0 : 0.95} />; })}</g></g>); }
  if (k === "troVe") return <g>{Nen}<CuaTro x={70} so="7" /><CuaTro x={690} so="9" /><CuaTro x={380} so="8" mo /><Ng v="oi" x={530} y={1400} s={1.72} bau hip={[0, -46]} co={[0, -164]} dau={[0, -42]} n={1} r={5} bet mat="cry" tT={[-24, -96]} tP={[26, -96]} kT={1} kP={-1} om={<CapDo x={0} y={-104} s={0.62} />} /><g transform={`translate(${f * 0.5} 0)`}><XeMay x={820} y={1700} s={0.62} /></g><Ng v="thieu" x={880 + f * 0.5} y={1790} s={1.7} back r={4} co={[2, -240]} dau={[4, -42]} tT={[-52, -170]} kT={1} /></g>;
  return <g>{Nen}<CuaTro x={-160} so="7" /><CuaTro x={560} so="8" mo w={340} /><path d="M900 620 L1040 560 V1390 L900 1320Z" fill="#7E9A6A" {...S} />
    <Ng v="oi" x={740} y={1500} s={2.1} bau q={-0.6} n={0.2} mat="surprised" tT={[-24, -140]} tP={[12, -186]} kP={-1} />
    <Ng v="thieu" x={270} y={1620} s={2.35} q={0.65} n={0.4} r={4} mat="sad" bang tT={[40, -146]} kT={1} tP={[66, -150]} kP={1} om={<CapDo x={52} y={-172} s={0.66} />} /></g>;
};

/* ---------- kết ---------- */
const Vot: React.FC = () => {
  const x = 780, y = 1580, s = 2.05, P = den(x, y, s);
  return <g><NenSan dao="no" /><BepNoi x={440} y={1080} s={1.02} lua={80} nuoc="soi" /><Hoi x={440} y={1060} w={360} h={600} n={9} o={0.55} />
    <Ng v="khanh" x={x} y={y} s={s} q={-0.6} n={0.6} mat="neutral" r={-4} co={[-6, -244]} tT={P(520, 890)} kT={-1} tP={[24, -156]} kP={-1} camT={<g transform="translate(0 0)"><path d="M0 0 V40" stroke={L} strokeWidth={6} /><Banh x={0} y={78} s={0.78} /></g>} />
    <Ng v="cu" x={180} y={1680} s={1.7} hip={[0, -92]} co={[0, -206]} q={0.7} n={-0.2} mat="neutral" tP={[34, -160]} /><g>{[0, 1, 2, 3].map((i) => <Banh key={i} x={640 + i * 108} y={1700} s={0.98} />)}</g></g>;
};
const Dat: React.FC = () => {
  const f = useCurrentFrame(), go = (f % 34) / 34, b = go < 0.6 ? interpolate(go, [0, 0.6], [0, 1]) : interpolate(go, [0.6, 0.76], [1, 0], kep), x = 330, y = 1540, s = 2.2;
  return <g><rect x={-200} y={-200} width={1480} height={2320} fill="#E6EAD6" /><g fill="#F4F6EC"><ellipse cx={300} cy={300} rx={190} ry={34} /><ellipse cx={800} cy={210} rx={150} ry={26} /></g><g {...S}><path d="M560 760 L700 620 H1040 L1160 760Z" fill="#A8503A" /><rect x={610} y={760} width={520} height={240} fill="#EBDDBA" /><rect x={700} y={820} width={120} height={180} fill="#6E4A32" /><rect x={900} y={820} width={120} height={180} fill="#6E4A32" /></g>
    <path d="M-200 1000 H1280 V2120 H-200Z" fill="#8FAE62" /><path d="M-200 1000 H1280" stroke={L} strokeWidth={5} /><path d="M560 1000 H1280 V2120 H540Z" fill="#A8C27A" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${(i * 211) % 1060} ${1100 + ((i * 137) % 760)} q8 -30 18 0 q8 -24 16 0`} stroke="#6A8A44" strokeWidth={5} fill="none" />)}
    <path d="M560 1010 Q540 1260 504 1500" stroke={L} strokeWidth={10} fill="none" /><path d="M560 1010 Q540 1260 504 1500" stroke="#F6F1E4" strokeWidth={5} fill="none" />{[[560, 960, 70], [540, 1160, 90], [504, 1380, 170]].map(([a, c, h]) => <rect key={a} x={a - 10} y={c} width={20 + h / 14} height={h} fill="#B98550" {...S} strokeWidth={4} />)}
    <Ng v="thieu" x={x} y={y} s={s} hip={[-22, -92]} co={[12, -206]} dau={[16, -44]} q={0.7} n={1} r={6} mat="neutral" ct bang cT={[-50, 0]} cP={[28, 0]} gT={-1} gP={-1} tT={[70, -96]} kT={1} tP={[62 - b * 12, -140 - b * 90]} kP={1} camP={<g transform={`rotate(${20 - b * 60})`}><rect x={-6} y={-10} width={70} height={12} rx={4} fill="#A07448" stroke={L} strokeWidth={3} /><rect x={50} y={-26} width={30} height={46} rx={4} fill="#8A5A36" stroke={L} strokeWidth={3} /></g>} /></g>;
};
/** mâm Tết ba người, chỗ thứ tư bỏ không: một cái bát, đôi đũa */
const Mam: React.FC = () => (
  <g><NenNha /><g transform="translate(860 700)"><CayDao x={0} y={600} s={1} no /></g>
    <Ng v="khanh" x={830} y={1500} s={1.9} hip={[0, -50]} co={[-6, -170]} q={-0.5} n={0.7} bet mat="sad" tT={[-36, -84]} tP={[30, -76]} kT={1} kP={-1} /><Ng v="cu" x={530} y={1430} s={1.65} hip={[0, -46]} co={[0, -154]} q={0} n={0.8} bet mat="neutral" tT={[-30, -80]} tP={[30, -80]} kT={1} kP={-1} /><Ng v="thieu" x={220} y={1520} s={2} hip={[0, -50]} co={[4, -170]} q={0.45} n={1} r={5} bet bang mat="sad" tT={[-30, -78]} tP={[40, -84]} kT={1} kP={-1} />
    <ellipse cx={540} cy={1570} rx={400} ry={110} fill="#C9922E" {...S} /><ellipse cx={540} cy={1560} rx={366} ry={92} fill="#E3B23C" stroke={L} strokeWidth={4} />
    <g transform="translate(540 1548)"><ellipse rx={120} ry={34} fill="#F6F2E6" {...S} strokeWidth={4} /><g {...S} strokeWidth={4}><path d="M-64 -12 L-40 -40 H60 L46 -12Z" fill="#7FA85A" /><path d="M-64 -12 H46 V6 H-64Z" fill="#E6E6A8" /><path d="M-28 -38 L-20 6 M12 -38 L10 6" /></g></g>
    <g transform="translate(310 1540) scale(0.62)"><HopMutLac x={0} y={24} s={1} mo={false} /></g>
    {[[760, 1556], [420, 1604], [560, 1482]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} {...S} strokeWidth={4}><path d="M-38 -10 Q-30 24 0 24 Q30 24 38 -10Z" fill="#F6F2E6" /><ellipse cy={-10} rx={38} ry={11} fill="#fff" /></g>)}
    <g transform="translate(620 1622)" {...S} strokeWidth={4}><path d="M-46 -12 Q-36 30 0 30 Q36 30 46 -12Z" fill="#F6F2E6" /><ellipse cy={-12} rx={46} ry={13} fill="#E4DECE" /><path d="M-70 -24 H74 M-68 -34 H76" stroke="#8A2E22" strokeWidth={7} /></g></g>
);

/* ---------- điện thoại ---------- */
const NenMay: React.FC<{ c?: string }> = ({ c = "#4A3A34" }) => <g><rect x={-200} y={-200} width={1480} height={2320} fill={c} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M-200 ${i * 210} H1280`} stroke="#000" strokeOpacity={0.14} strokeWidth={7} />)}</g>;
const Dt: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame(), k = v[0];
  if (k === "dtGoi") return (
    <g><NenMay c="#8E6A50" /><May ten="" nen="#22384A" rung>{[0, 1].map((i) => <circle key={i} cx={320} cy={390} r={130 + (((f + i * 25) % 50) / 50) * 110} fill="none" stroke="#86AECB" strokeWidth={8} opacity={1 - ((f + i * 25) % 50) / 50} />)}<circle cx={320} cy={390} r={130} fill="#86AECB" {...S} /><Chu x={320} y={440} s={140} c="#fff" w={900}>Ổ</Chu><Chu x={320} y={660} s={110} c="#fff" w={900}>Ổi</Chu><Chu x={320} y={730} s={42} c="#BFD6E4" w={600}>đang gọi…</Chu><circle cx={160} cy={960} r={74} fill="#D8433A" {...S} /><circle cx={480} cy={960} r={74} fill="#4FAE62" {...S} />{[[160, 135], [480, 0]].map(([a, r]) => <path key={a} d="M-34 -10 q0 -26 22 -26 l8 22 -12 10 q8 20 26 26 l10 -12 22 10 q0 22 -26 22 q-50 -8 -50 -52Z" transform={`translate(${a} 962) rotate(${r})`} fill="#fff" />)}</May>
      <BanTay x={960} y={1420} s={1.5} r={-58} ao={VAI.thieu.shirt} dai={700} muoi /></g>
  );
  if (k === "dtChan") { const o = interpolate(f, [16, 24], [0, 1], kep); return (
    <g><NenMay c="#8E6A50" /><May ten="Ổi" nen="#EAF0F2"><g opacity={o}><rect x={50} y={420} width={540} height={330} rx={34} fill="#fff" {...S} strokeWidth={4} /><circle cx={320} cy={510} r={48} fill="none" stroke="#D8433A" strokeWidth={14} /><path d="M286 544 L354 476" stroke="#D8433A" strokeWidth={14} /><Chu x={320} y={640} s={54} w={900}>Đã chặn số này</Chu><Chu x={320} y={700} s={34} c="#6A7680" w={600}>Người này không gọi được nữa</Chu></g></May><BanTay x={800} y={1260 - (1 - o) * 40} s={1.5} r={-30} ao={VAI.thieu.shirt} dai={800} muoi /></g>); }
  if (k === "dtChi") { const c = 0; return (
    <g><NenMay c="#4E4868" /><May ten="Ổi"><g transform={`translate(0 ${v.includes("sau") ? 0 : c})`}>
      {v.includes("sau") ? <><Tin y={200} w={540} dong={["Nó bỏ em rồi. Em có bầu."]} s={42} mo={0.55} /><Tin y={350} w={560} s={48} dong={["Em chỉ xin về quỳ", "trước ban thờ xin bố", "một câu, rồi em đi."]} /></> : <><Chu x={320} y={226} s={32} c="#7A8790" w={600}>16:12 · Ba mươi Tết</Chu><Tin y={260} w={570} s={48} dong={["Chị ơi, em không về", "ăn Tết đâu."]} /><Tin y={470} w={420} s={48} dong={["Nó bỏ em rồi."]} mo={interpolate(f, [60, 70], [0, 1], kep)} /><Tin y={616} w={380} s={48} dong={["Em có bầu."]} mo={interpolate(f, [100, 110], [0, 1], kep)} /></>}</g></May></g>); }
  if (k === "dtDoi") { const g = interpolate(f, [26, 50], [0, 1], kep); return (
    <g><NenMay c="#4E4868" /><May ten="Ổi"><Tin y={190} w={570} s={44} mo={0.6} dong={["Anh ơi, Tết này cho em", "về thắp hương bố."]} /><Tin y={560} w={480} s={58} phai dong={["Bố không cho.", "Em quên à?"]} /></May>
      <path d={`M${220 + 164} 790 h${90 * g}`} stroke="#D8242A" strokeWidth={14} strokeLinecap="round" opacity={g > 0 ? 1 : 0} /><g opacity={interpolate(f, [50, 60], [0, 1], kep)}><Chu x={430} y={706} s={86} c="#D8242A" w={900} r={-6}>ANH</Chu></g></g>); }
  // dtTin (tin đến), dtGo (gõ, xóa, gõ lại), dtGui (đã gửi)
  const A = "Để anh nghĩ", B = "Bố không cho.", go = f < 34 ? A.slice(0, Math.floor(f / 3)) : f < 62 ? A.slice(0, Math.max(0, A.length - Math.floor((f - 34) / 2.2))) : B.slice(0, Math.max(0, Math.floor((f - 62) / 2.4)));
  return (
    <g><NenMay c="#8A6A4A" /><May ten="Ổi" rung={k === "dtTin"}><Chu x={320} y={226} s={32} c="#7A8790" w={600}>28 Tết</Chu>
      <g transform={k === "dtTin" ? `translate(0 ${interpolate(f, [4, 16], [60, 0], kep)})` : undefined}><Tin y={260} w={586} s={k === "dtTin" ? 47 : 44} dong={["Anh ơi, Tết này cho em", "về thắp hương bố."]} mo={k === "dtTin" ? interpolate(f, [4, 14], [0, 1], kep) : 1} /></g>
      {k === "dtGui" && <><Tin y={480} w={480} s={58} phai dong={["Bố không cho.", "Em quên à?"]} /><Chu x={606} y={730} s={30} c="#7A8790" w={600} a="end">Đã gửi</Chu></>}
      {k === "dtGo" && <g><rect x={26} y={640} width={588} height={120} rx={56} fill="#fff" stroke="#9FB0B6" strokeWidth={4} /><Chu x={70} y={718} s={50} a="start" w={600}>{go}</Chu><rect x={76 + go.length * 25.5} y={672} width={5} height={56} fill={L} opacity={f % 20 < 11 ? 1 : 0} /></g>}</May>
      {k !== "dtTin" && <BanTay x={820} y={1330} s={1.45} r={-24} ao={VAI.thieu.shirt} dai={800} />}</g>
  );
};

export const NHA: Record<string, React.FC<{ v: V }>> = {
  sanBao: SanBao, hienDoc: HienDoc, hienQuay: HienQuay, tho: Tho, thoGan: Tho, thoOi: Tho, sanLa: SanLa, sanGat: SanLa, sanVang: SanVang, vatLat: VatLat,
  bacGoi: BacGoi, bacDi: BacDi, bacCong: BacCong, bacHien: BacCong, bacChao: BacChao, bacDt: BacGoiNho, goi: Goi, goiCan: Goi, muoiTam: MuoiTam, rao: Rao, ban: Ban, banThieu: Ban,
  ngo: Ngo, den: Den, denRot: Den, denSang: DenSang, sanDem: SanDem, sanChay: SanDem, buong: Buong, buongKhanh: Buong, buongDoc: Buong, nen: Buong, nenGan: Buong, congNho: CongNho, matKe: CongNho,
  xeCong: Xe, xeDem: Xe, tro: Tro, troOi: Tro, troThieu: Tro, troTay: Tro, troVe: Tro, vot: Vot, dat: Dat, mam: Mam,
  dtTin: Dt, dtGo: Dt, dtGui: Dt, dtGoi: Dt, dtChan: Dt, dtChi: Dt, dtDoi: Dt,
};
