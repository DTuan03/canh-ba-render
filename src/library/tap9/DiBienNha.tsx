import React from "react";
import { useCurrentFrame } from "remotion";
import { Cloud, H, W } from "../Backgrounds";
import { AmChenUp, BA_NAM, BatHuong, BoDo, CanhDao, Chu, DAN, DenDau, em, HopMut, LN, LONG, ME, Ng, OngNgoi, Quang, S, Toi, ToiQuanh, VUNG } from "./DiBienChung";

/** Phía NHÀ của tập "Tết này nhà tôi khóa cửa đi biển": căn hộ Hà Nội, nhà quê Vĩnh Bảo (cửa giữa nhìn ra ngõ, hiên, gian thờ bàn Tết, bếp), cổng ngày xưa, bệnh viện huyện, khung chia đôi cuộc gọi. */

const Quat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}><path d="M-60 0 H60 L76 -90 H-76Z" fill="#B0603E" /><path d="M0 -90 V-130" strokeWidth={14} stroke="#6E4A34" /><path d="M0 -480 Q150 -260 110 -140 Q0 -90 -110 -140 Q-150 -260 0 -480Z" fill="#4E8A50" />{Array.from({ length: 17 }).map((_, i) => <circle key={i} cx={-74 + ((i * 47) % 150)} cy={-160 - ((i * 67) % 210)} r={14} fill="#F29A2E" strokeWidth={3} />)}</g>
);
/** ảnh thờ: ông = áo the đen, khăn xếp; bo = áo bộ đội. Gốc = đáy giữa khung, cao ~200 */
export const AnhTho: React.FC<{ x: number; y: number; s?: number; ai: "ong" | "bo" }> = ({ x, y, s = 1, ai }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-78} y={-206} width={156} height={206} fill="#4A2A18" {...S} strokeWidth={4} /><rect x={-64} y={-192} width={128} height={178} fill="#C9C4B8" />
    <clipPath id={`diBienAnh${ai}`}><rect x={-64} y={-192} width={128} height={178} /></clipPath>
    <g clipPath={`url(#diBienAnh${ai})`}>{ai === "ong" ? <Ng look={{ hair: "short", hairColor: "#D8D4CC", shirt: "#26242A", pants: "#26242A", headwear: "khanDong", wrinkles: true, gaunt: true, skin: "#D9D2C6" }} x={0} y={128} size={330} /> : <BoDo x={0} y={128} size={330} f={20} />}<rect x={-64} y={-192} width={128} height={178} fill="#8A8478" opacity={ai === "bo" ? 0.4 : 0.12} /></g>
  </g>
);

/* ---------- CĂN HỘ chung cư Hà Nội ---------- */
export const CanHo: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), toi = v.includes("toi"), thang = v.includes("thang"), vali = v.includes("vali");
  const troi = toi ? "#141B3A" : thang ? "#F2B48A" : "#CFE0EA";
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={1370} fill="#E8E0D2" /><rect x={-100} y={1250} width={W + 200} height={900} fill="#B98E64" /><rect x={-100} y={1226} width={W + 200} height={26} fill="#F6F2EA" {...S} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-100} x2={W + 100} y1={1310 + i * i * 18 + i * 54} y2={1310 + i * i * 18 + i * 54} stroke="#A27A54" strokeWidth={5} />)}
      {/* cửa kính ra ban công, nhà cao tầng */}
      <rect x={560} y={330} width={620} height={920} fill={troi} {...S} strokeWidth={8} />{thang && <><circle cx={900} cy={640} r={66} fill="#FFE2A0" /><Quang x={900} y={640} r={300} c="#FFE9B0" o={0.7} /></>}
      {[[590, 760, 120], [716, 600, 140], [868, 820, 100], [974, 660, 150]].map(([x, y, w], i) => <g key={i} {...S} strokeWidth={3}><rect x={x} y={y} width={w} height={1130 - y} fill={toi ? "#1E2850" : thang ? "#B9808A" : ["#A9B6C2", "#98A8B6", "#B4BEC8", "#A2B0BE"][i]} />{Array.from({ length: 12 }).map((_, k) => <rect key={k} x={x + 14 + (k % 3) * (w - 26) / 3} y={y + 24 + Math.floor(k / 3) * 58} width={20} height={28} fill={(k * 5 + i) % (toi ? 3 : 5) ? (toi ? "#2C3868" : "#7E93A6") : "#FFD27A"} strokeWidth={2} />)}</g>)}
      <g {...S} strokeWidth={5}><path d="M560 1130 H1180" stroke="#6E7A84" strokeWidth={14} />{[600, 660, 720, 780, 840, 900, 960, 1020].map((x) => <path key={x} d={`M${x} 1130 V1246`} stroke="#6E7A84" strokeWidth={8} />)}<path d="M820 330 V1250" strokeWidth={12} stroke="#F6F2EA" /></g>
      <path d={`M540 300 H640 Q${626 + Math.sin(f / 28) * 10} 800 620 1236 H530Z`} fill={toi ? "#5A6A8A" : "#8FB0A8"} {...S} strokeWidth={4} />
      {!thang ? <g>
        {/* ghế sofa, tranh Tết */}
        <g {...S}><rect x={70} y={480} width={330} height={230} fill="#F6F1E4" /><path d="M90 690 Q180 560 260 640 T384 600 V694 H90Z" fill="#E08A7A" strokeWidth={3} /><circle cx={320} cy={550} r={26} fill="#F2B43A" strokeWidth={3} /></g>
        <g {...S}><path d="M-40 1010 Q-40 940 30 940 H420 Q480 940 480 1010 V1240 H-40Z" fill="#7E8EA6" /><rect x={-20} y={1100} width={480} height={90} rx={24} fill="#96A6BC" /><path d="M220 1100 V1190" /><rect x={420} y={1040} width={80} height={210} rx={26} fill="#6E7E96" /></g>
        <Quat x={990} y={1330} s={0.86} />
      </g> : <g>
        {/* ban thờ mới lập: tủ thờ gỗ, hai ảnh, bát hương, đèn dầu nhỏ */}
        <Quang x={230} y={720} r={420} o={0.5} />
        <g {...S}><rect x={30} y={860} width={430} height={390} fill="#8A5438" /><path d="M10 830 H480 L460 866 H30Z" fill="#A26A44" /><path d="M245 870 V1250 M60 1050 H430" strokeWidth={4} /><circle cx={225} cy={980} r={7} fill="#D9A95A" strokeWidth={3} /><circle cx={265} cy={980} r={7} fill="#D9A95A" strokeWidth={3} /></g>
        <AnhTho x={135} y={826} s={0.92} ai="ong" /><AnhTho x={300} y={826} s={0.92} ai="bo" /><BatHuong x={218} y={846} s={0.72} f={f} khoi /><DenDau x={418} y={836} s={0.98} f={f} />
        <g {...S} strokeWidth={3}><ellipse cx={62} cy={838} rx={34} ry={9} fill="#C9A24A" />{[-16, 4, 20].map((x) => <circle key={x} cx={62 + x} cy={824} r={13} fill="#F29A2E" />)}</g>
      </g>}
      {/* vali mở giữa nhà */}
      {vali && <g {...S}><path d="M330 1500 H740 L770 1600 H300Z" fill="#C8493A" /><path d="M330 1500 L350 1330 H720 L740 1500Z" fill="#A83A2C" /><path d="M356 1492 L370 1350 H700 L716 1492Z" fill="#7A2A22" strokeWidth={3} /><path d="M350 1500 q50 -50 110 -14 q40 -44 110 -6 q60 -40 130 20Z" fill="#F6D88A" strokeWidth={4} /><path d="M420 1500 q40 -34 90 0Z" fill="#5AA8C8" strokeWidth={4} /><path d="M600 1498 q40 -44 84 0Z" fill="#F08FB0" strokeWidth={4} /></g>}
      {/* mẹ ngồi xe lăn bên cửa sổ, Vừng ngồi lòng bà */}
      {thang && <g transform="translate(800 1560)">
        <ellipse cx={0} cy={8} rx={220} ry={26} fill="#000" opacity={0.2} />
        <g {...S}><path d="M-130 -470 h40 M130 -470 h-40 M-104 -470 V-120 M104 -470 V-120" strokeWidth={12} stroke="#5A6470" fill="none" /><rect x={-112} y={-430} width={224} height={260} rx={18} fill="#3E5A78" /></g>
        <Ng look={ME} x={0} y={-56} size={600} e="happy" p="sit" />
        <g {...S}><path d="M-128 -210 Q0 -170 128 -210 L140 -70 Q0 -30 -140 -70Z" fill="#C98A5A" /><path d="M-130 -160 Q0 -120 132 -160 M-136 -112 Q0 -74 138 -112" stroke="#F2D9A8" strokeWidth={8} fill="none" /><path d="M-60 -66 V-14 H-110 M60 -66 V-14 H110" strokeWidth={13} stroke="#5A6470" fill="none" /></g>
        <Ng look={VUNG} x={6} y={-78} size={400} e="happy" p="sit" seed={8} />
        <g fill="none" {...S}>{[-142, 142].map((x) => <g key={x}><circle cx={x} cy={-92} r={96} strokeWidth={14} stroke="#2F3640" /><circle cx={x} cy={-92} r={76} strokeWidth={4} stroke="#A9B4BE" /><path d={`M${x - 74} -92 h148 M${x} -166 v148 M${x - 52} -144 l104 104 M${x + 52} -144 l-104 104`} stroke="#A9B4BE" strokeWidth={3} /><circle cx={x} cy={-92} r={13} fill="#A9B4BE" strokeWidth={4} /></g>)}</g>
      </g>}
      {thang && <path d="M560 1250 L1180 1250 L900 2100 H60Z" fill="#FFE2A8" opacity={0.25} />}
      {toi && <g><Toi o={0.62} c="#080A1E" /><path d="M640 1250 L1100 1250 L820 2000 H260Z" fill="#8FA6E8" opacity={0.12} /><Quang x={860} y={760} r={460} c="#8FA6E8" o={0.25} /></g>}
    </g>
  );
};

/* ---------- CỬA GIỮA nhà quê nhìn từ trong ra: sân, ngõ, sương lạnh (mẹ ngồi bậc cửa quay lưng: actor back) ---------- */
export const NhinRa: React.FC<{ v: string[] }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#3A2A28" />
      <clipPath id="diBienCuaGiua"><rect x={190} y={330} width={700} height={1010} /></clipPath>
      <g clipPath="url(#diBienCuaGiua)">
        <rect x={190} y={330} width={700} height={700} fill="#CBD6DA" /><path d="M190 800 Q330 720 470 780 T760 750 T900 790 V1000 H190Z" fill="#A9BAB6" /><path d="M190 860 Q400 800 560 850 T900 840 V1000 H190Z" fill="#8FA69A" />
        <rect x={190} y={930} width={700} height={60} fill="#7E9A72" />
        <path d="M500 940 H580 L720 1130 H360Z" fill="#C9BDA6" {...S} strokeWidth={3} />
        <g {...S} strokeWidth={4}><rect x={190} y={960} width={210} height={150} fill="#C08A6A" /><rect x={680} y={960} width={220} height={150} fill="#C08A6A" /><rect x={384} y={860} width={44} height={260} fill="#D9A07A" /><rect x={652} y={860} width={44} height={260} fill="#D9A07A" /><path d="M374 860 h64 l-32 -30Z M642 860 h64 l-32 -30Z" fill="#B0503A" /><path d="M428 900 L470 920 V1096 L428 1118Z M652 900 L610 920 V1096 L652 1118Z" fill="#5E7F8A" /></g>
        <rect x={190} y={1110} width={700} height={240} fill="#B98468" />{[1150, 1200, 1262].map((y) => <line key={y} x1={190} x2={890} y1={y} y2={y} stroke="#A06E54" strokeWidth={4} />)}{[300, 420, 660, 780].map((x) => <path key={x} d={`M${540 + (x - 540) * 0.8} 1110 L${540 + (x - 540) * 1.4} 1350`} stroke="#A06E54" strokeWidth={4} />)}
        {/* chum nước, chậu quất nhỏ ngoài sân */}
        <g {...S} strokeWidth={4}><path d="M230 1240 Q200 1140 250 1110 H330 Q380 1140 350 1240Z" fill="#8A5A3E" /><ellipse cx={290} cy={1112} rx={44} ry={12} fill="#6FA3B8" /></g><Quat x={800} y={1230} s={0.42} />
        {Array.from({ length: 26 }).map((_, i) => { const y = 330 + ((i * 131 + f * 9) % 1010); return <line key={i} x1={190 + ((i * 97) % 700)} y1={y} x2={184 + ((i * 97) % 700)} y2={y + 30} stroke="#EEF4F6" strokeWidth={3} opacity={0.5} />; })}
        <ellipse cx={400 + Math.sin(f / 60) * 60} cy={950} rx={420} ry={60} fill="#E6EDEE" opacity={0.45} />
      </g>
      <g {...S}><path d="M150 290 H930 V340 H150Z" fill="#6E4128" /><rect x={150} y={330} width={44} height={1010} fill="#6E4128" /><rect x={886} y={330} width={44} height={1010} fill="#6E4128" /><path d="M150 330 L-30 250 V1500 L150 1340Z" fill="#8A5438" /><path d="M930 330 L1110 250 V1500 L930 1340Z" fill="#8A5438" /><path d="M-10 420 L120 460 V800 L-10 790Z M-10 900 L120 890 V1240 L-10 1340Z M1090 420 L960 460 V800 L1090 790Z M1090 900 L960 890 V1240 L1090 1340Z" fill="none" stroke="#5A3322" strokeWidth={5} /><rect x={130} y={1336} width={820} height={50} fill="#A26A44" /></g>
      <rect x={-100} y={1386} width={W + 200} height={700} fill="#6E4638" /><path d="M170 1386 H910 L1140 2100 H-60Z" fill="#E6EDEE" opacity={0.2} />{[1470, 1590, 1740].map((y) => <line key={y} x1={-100} x2={W + 100} y1={y} y2={y} stroke="#5A3830" strokeWidth={5} />)}
      <g {...S} strokeWidth={4}><rect x={330} y={120} width={420} height={120} fill="#8E2A1E" /><rect x={346} y={136} width={388} height={88} fill="none" stroke="#E3B23C" strokeWidth={5} /></g><Chu x={540} y={204} s={56} c="#F2CF6A" w={900}>PHÚC LỘC</Chu>
      <ToiQuanh x={540} y={980} r={1150} c="#120A10" o={0.72} giua={0} />
    </g>
  );
};
/* ---------- HIÊN nhà quê (mẹ nghe điện thoại) ---------- */
export const Hien: React.FC<{ v: string[] }> = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#E3CFA6" /><path d="M-100 -100 H1200 V300 L-100 420Z" fill="#8E4430" {...S} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${i * 100 - 60} -100 L${i * 100 - 80} ${414 - i * 9}`} stroke="#74342A" strokeWidth={9} />)}<path d="M-100 420 L1200 300 V350 L-100 474Z" fill="#6E4128" {...S} />
      {[[80, 700], [420, 1300], [990, 1200]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={150} ry={70} fill="#D3BD90" opacity={0.7} />)}
      <g {...S}><rect x={650} y={600} width={340} height={460} fill="#6E4128" /><rect x={680} y={630} width={280} height={400} fill="#4A3430" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={690 + i * 46} y={630} width={16} height={400} fill="#8A5438" strokeWidth={3} />)}<path d="M650 1060 h340 v30 h-340Z" fill="#8A5438" /></g>
      {/* ớt, hành treo, nón */}
      <path d="M60 520 H600" stroke="#6E4A34" strokeWidth={7} />{[110, 210].map((x, k) => <g key={x} transform={`rotate(${Math.sin(f / 26 + k) * 2} ${x} 520)`}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${x} ${540 + i * 30} q${i % 2 ? 40 : -40} 10 ${i % 2 ? 34 : -34} 50`} stroke="#C8322A" strokeWidth={15} fill="none" strokeLinecap="round" />)}</g>)}
      <g transform="translate(420 640)" {...S}><path d="M0 -90 L150 50 Q0 96 -150 50Z" fill="#E1C68A" /><path d="M-70 -20 Q0 6 70 -20 M-112 18 Q0 54 112 18" stroke="#B89A5E" strokeWidth={4} fill="none" /></g>
      <rect x={-100} y={1420} width={W + 200} height={700} fill="#A86A50" /><line x1={-100} x2={W + 100} y1={1420} y2={1420} stroke={LN} strokeWidth={6} />{[1500, 1620, 1780].map((y) => <line key={y} x1={-100} x2={W + 100} y1={y} y2={y} stroke="#8E563F" strokeWidth={5} />)}
      <CanhDao x={960} y={1470} s={0.9} f={f} />
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#8FA6B8" opacity={0.12} />
    </g>
  );
};

/* ---------- GIAN THỜ nhà quê ngày Tết: ban thờ bên phải, bàn Tết sát ống kính phía dưới ---------- */
export const GianTho: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), can = v.includes("can"), ban = v.includes("ban"), me = v.includes("me"), long = v.includes("long");
  return (
    <g>
      <g transform={ban ? "translate(540 900) scale(1.75) translate(-740 -760)" : undefined}>
        <rect x={-100} y={-100} width={W + 200} height={1400} fill={can ? "#BFC4C0" : "#E2C48E"} /><rect x={-100} y={1240} width={W + 200} height={900} fill={can ? "#7E6A60" : "#9A5E44"} /><line x1={-100} x2={W + 100} y1={1240} y2={1240} stroke={LN} strokeWidth={5} />
        {/* cửa sổ chấn song bên trái */}
        <g {...S}><rect x={50} y={420} width={270} height={400} fill={can ? "#E6ECEE" : "#F2A86A"} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={84 + i * 48} y={420} width={12} height={400} fill="#6E4128" strokeWidth={3} />)}<path d="M50 420 L-60 380 V880 L50 820Z M320 420 L400 390 V860 L320 820Z" fill={can ? "#7A6458" : "#8A5438"} /></g>
        <path d={can ? "M50 820 L320 820 L620 1500 H160Z" : "M50 820 L320 820 L560 1500 H120Z"} fill="#fff" opacity={can ? 0.2 : 0.14} />
        {/* câu đối, tủ thờ, hai ảnh */}
        <g {...S} strokeWidth={4}><rect x={456} y={300} width={64} height={430} fill="#A8281E" /><rect x={992} y={300} width={64} height={430} fill="#A8281E" /></g>{["TẾT", "SUM", "VẦY"].map((c, i) => <Chu key={c} x={488} y={400 + i * 120} s={28} c="#F2CF6A" w={900}>{c}</Chu>)}{["NHÀ", "ĐỦ", "ĐẦY"].map((c, i) => <Chu key={c} x={1024} y={400 + i * 120} s={28} c="#F2CF6A" w={900}>{c}</Chu>)}
        <g {...S}><rect x={480} y={800} width={560} height={440} fill={can ? "#5E3E32" : "#7A4630"} /><path d="M450 762 H1070 L1040 804 H480Z" fill={can ? "#6E4A3A" : "#94583A"} /><path d="M500 960 H1020 M760 960 V1240" stroke="#4A2A1C" strokeWidth={5} /><path d="M560 840 h110 v70 h-110Z M705 840 h110 v70 h-110Z M850 840 h110 v70 h-110Z" fill="none" stroke="#4A2A1C" strokeWidth={4} /></g>
        {!can && <Quang x={880} y={620} r={430} o={0.45} />}
        <AnhTho x={650} y={760} s={1.12} ai="ong" /><AnhTho x={850} y={760} s={1.12} ai="bo" />
        <BatHuong x={750} y={786} s={0.88} f={f} khoi={!can} nen={can ? 0 : 3} />
        <DenDau x={962} y={776} s={1.12} f={f} chay={!can} dau={can ? 0.05 : 1} />
        <g {...S} strokeWidth={3}><ellipse cx={548} cy={780} rx={56} ry={14} fill="#C9A24A" /><path d="M510 770 Q540 690 590 720 Q600 750 586 772Z" fill="#E9C34A" /><circle cx={528} cy={756} r={19} fill="#F29A2E" /><circle cx={562} cy={758} r={18} fill="#D9402E" /></g>
      </g>
      {me && <Ng look={{ ...ME, hunch: false }} x={300 + Math.sin(f / 40) * 5} y={1500} size={760} e="happy" p="hold" />}
      {long && <Ng look={LONG} x={250} y={1520} size={860} e="sad" />}
      {/* bàn Tết sát ống kính (người vẽ trước, bàn che chân) */}
      {!ban && <g>
        <rect x={-100} y={1240} width={W + 200} height={60} fill={can ? "#6A4636" : "#8E5236"} {...S} /><rect x={-100} y={1300} width={W + 200} height={900} fill={can ? "#3E2A24" : "#5A3020"} /><path d="M-100 1300 H1200" {...S} /><path d="M-100 1236 Q200 1246 540 1240 T1200 1238 L1200 1330 Q900 1352 640 1330 T-100 1336Z" fill={can ? "#A8443A" : "#C8382C"} {...S} strokeWidth={4} /><path d="M-100 1318 Q200 1326 640 1314 T1200 1314" stroke="#F2CF6A" strokeWidth={6} fill="none" />
        <CanhDao x={me || long ? 70 : 130} y={1262} s={me || long ? 0.8 : 1.18} f={can ? 0 : f} />
        <HopMut x={me || long ? 540 : 440} y={1276} s={me || long ? 1.35 : 1.55} /><AmChenUp x={me || long ? 860 : 800} y={1276} s={me || long ? 1.5 : 1.62} />
        {can && <g fill="#F28AA4" stroke={LN} strokeWidth={2}>{[[210, 1268], [250, 1284], [70, 1282], [300, 1262], [620, 1280]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={11} ry={6} transform={`rotate(${i * 40} ${x} ${y})`} />)}</g>}
      </g>}
      {can ? <><rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#4A5E78" opacity={0.2} /><ToiQuanh x={560} y={900} r={1200} c="#0E1420" o={0.55} giua={0} /></> : <ToiQuanh x={700} y={840} r={1250} c="#2A1008" o={0.6} giua={0} />}
    </g>
  );
};

/* ---------- BẾP nhà quê: chạn bên trái, bậc bếp ra sân bên phải ---------- */
export const Bep: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), nga = v.includes("nga"), cu = v.includes("cu"), sang = v.includes("sang"), nam = v.includes("nam");
  const dem = nga && !nam, hien = em(f, 8, 50);
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={1360} fill={dem ? "#5E5A66" : "#C9BEA6"} />{[[180, 420], [560, 240], [500, 980]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={150} ry={80} fill="#8A7E6E" opacity={0.25} />)}
      <rect x={-100} y={1240} width={W + 200} height={900} fill={dem ? "#4A4048" : "#A07A62"} /><line x1={-100} x2={W + 100} y1={1240} y2={1240} stroke={LN} strokeWidth={5} />{[1340, 1470, 1640, 1840].map((y) => <line key={y} x1={-100} x2={W + 100} y1={y} y2={y} stroke={dem ? "#3E363E" : "#8A6650"} strokeWidth={4} />)}
      {/* cửa bếp ra sân */}
      <g {...S}><rect x={700} y={420} width={330} height={820} fill="#5A3322" /><rect x={726} y={446} width={278} height={794} fill={dem ? "#141C3E" : nam ? "#F6E4B8" : "#DDE6E8"} />{dem && <><circle cx={900} cy={560} r={34} fill="#EFE4BC" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={750 + i * 50} cy={500 + ((i * 71) % 160)} r={3.4} fill="#F4EBCC" stroke="none" />)}</>}<path d="M726 1030 Q800 980 880 1010 T1004 1000 V1240 H726Z" fill={dem ? "#1E2A44" : "#8FA68A"} strokeWidth={3} /><rect x={726} y={1150} width={278} height={90} fill={dem ? "#3A3648" : "#B98468"} strokeWidth={3} /></g>
      <g {...S}><rect x={670} y={1236} width={400} height={56} fill={dem ? "#6A6068" : "#C2A48A"} /><rect x={640} y={1288} width={470} height={62} fill={dem ? "#5E545E" : "#B09078"} /></g>
      {/* bếp củi, nồi, gác bếp */}
      <g {...S} strokeWidth={4}><path d="M420 1240 V1080 H640 V1240Z" fill="#7A5A4A" /><path d="M470 1240 V1150 Q530 1110 590 1150 V1240Z" fill="#1E1614" /><ellipse cx={530} cy={1060} rx={92} ry={26} fill="#4A4650" /><path d="M438 1000 H622 Q634 1080 530 1086 Q426 1080 438 1000Z" fill="#5A5660" /><rect x={428} y={982} width={204} height={22} rx={8} fill="#6E6A74" /></g>
      <path d="M400 620 H660" {...S} strokeWidth={12} stroke="#5A3322" />{[440, 510, 590].map((x, i) => <g key={x} {...S} strokeWidth={4}><path d={`M${x} 626 v${40 + i * 12}`} />{i === 1 ? <circle cx={x} cy={710} r={34} fill="#B9BEC2" /> : <path d={`M${x - 24} ${680 + i * 10} h48 l-8 60 h-32Z`} fill={i ? "#C99A5B" : "#8A8E92"} />}</g>)}
      {/* chạn bát, gầm tối */}
      <g {...S}><rect x={40} y={560} width={320} height={560} fill="#8A5A3A" /><rect x={64} y={590} width={272} height={210} fill="#4A3026" />{[110, 170, 230, 290].map((x) => <ellipse key={x} cx={x} cy={760} rx={36} ry={30} fill="#F2EEE2" strokeWidth={3} />)}<rect x={64} y={830} width={272} height={250} fill="#6E4630" /><path d="M200 830 V1080" /><rect x={56} y={1120} width={30} height={130} fill="#6E4630" /><rect x={314} y={1120} width={30} height={130} fill="#6E4630" /><rect x={86} y={1122} width={228} height={116} fill="#120C10" strokeWidth={3} /></g>
      {/* mâm cúng giao thừa đổ nghiêng ở bậc bếp */}
      <g>
        <g transform="translate(800 1300) rotate(-24)" {...S}><ellipse rx={176} ry={46} fill="#C9A24A" /><ellipse rx={150} ry={34} fill="#E0BE6A" strokeWidth={3} /></g>
        <g {...S} strokeWidth={4}>
          <g transform="translate(560 1420) rotate(16)"><rect x={-56} y={-50} width={112} height={100} rx={8} fill="#4E8A50" /><path d="M-56 -17 h112 M-56 17 h112 M-19 -50 v100 M19 -50 v100" stroke="#F2E4B0" strokeWidth={5} /></g>
          <path d="M700 1420 q50 -50 110 -14 q34 20 10 50 h-120 q-20 -14 0 -36Z" fill="#E3A93E" /><path d="M806 1410 q36 -40 50 -10 q-6 22 -30 24Z" fill="#D9402E" />
          <path d="M910 1420 q14 60 70 56 q50 -8 48 -60Z" fill="#F6F1E4" transform="rotate(28 960 1440)" /><path d="M850 1500 q14 50 60 46 q42 -8 40 -50Z" fill="#F6F1E4" transform="rotate(-160 900 1520)" />
          {Array.from({ length: 15 }).map((_, i) => <ellipse key={i} cx={930 + ((i * 37) % 130)} cy={1490 + ((i * 23) % 60)} rx={9} ry={5} fill="#fff" strokeWidth={1.6} />)}
          <path d="M620 1500 l130 34 M640 1524 l126 8" stroke="#B0603E" strokeWidth={8} /><path d="M440 1470 l36 -14 l30 22 l-40 18Z M400 1510 l28 -10 l16 18Z" fill="#F6F1E4" strokeWidth={3} />
          <path d="M600 1590 l90 -20 M606 1602 l92 -10 M596 1580 l86 -30" stroke="#8E3024" strokeWidth={5} />
        </g>
      </g>
      {/* mẹ nằm nghiêng trên nền bếp, đầu gối tay, mặt mệt */}
      {nga && <g><ellipse cx={330} cy={1660} rx={330} ry={34} fill="#000" opacity={0.28} /><Ng look={{ ...ME, hunch: false, ngu: !cu && !nam }} x={560} y={1600} size={560} r={-88} e="sad" /></g>}
      {cu && <g opacity={hien}><Quang x={420} y={1330} r={720} c="#FFE2A8" o={0.62} /><g opacity={0.88}><BoDo x={620} y={1560} size={620} f={f} /><OngNgoi x={250} y={1470} s={0.92} mo={0.95} /></g></g>}
      {nam && <g><path d="M726 1240 L1004 1240 L760 2000 H120Z" fill="#FFF0C0" opacity={0.35} /><Ng look={BA_NAM} x={864} y={1290} size={600} e="surprised" p="scared" /></g>}
      {dem && <g><Toi o={cu ? 0.08 : 0.18} c="#0A0C24" /><path d="M740 1240 H990 L640 2000 H60Z" fill="#9AB6E8" opacity={0.24} /><ToiQuanh x={440} y={1420} r={1250} c="#0A0C20" o={0.55} giua={0} /></g>}
      {sang && <><rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#4A5E78" opacity={0.16} /><path d="M726 1240 H1004 L700 2000 H200Z" fill="#fff" opacity={0.16} /></>}
    </g>
  );
};

/* ---------- CỔNG nhà mười lăm năm trước: từ ngoài ngõ nhìn lại, bố đứng cổng giơ tay ---------- */
export const Cong: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), gan = v.includes("gan");
  return (
    <g>
      <g transform={gan ? "translate(540 860) scale(1.7) translate(-560 -900)" : undefined}>
        <rect x={-100} y={-100} width={W + 200} height={1200} fill="#F2DFA8" /><circle cx={230} cy={340} r={80} fill="#FFF0BC" /><Quang x={230} y={340} r={360} c="#FFF6D0" o={0.7} /><Cloud x={620} y={300} s={0.9} color="#FBF1D6" />
        {/* mái nhà ngói sau hàng rào, cây cau xa */}
        <g {...S}><path d="M560 660 L1120 660 L1060 520 H640Z" fill="#B0503A" /><rect x={620} y={660} width={500} height={240} fill="#EAD9B4" /><path d="M150 960 V480" strokeWidth={24} stroke="#9A8A5E" />{[-150, -100, -40, 10, 50].map((a) => <path key={a} d="M0 0 Q90 -60 210 -16 Q100 -14 0 0Z" transform={`translate(150 480) rotate(${a + Math.sin(f / 28) * 3})`} fill="#7A9A54" strokeWidth={4} />)}</g>
        {/* hàng rào dâm bụt */}
        {[-60, 60, 180, 300, 780, 900, 1020, 1140].map((x, i) => <g key={x}><ellipse cx={x} cy={960} rx={100} ry={120} fill={i % 2 ? "#6E9A54" : "#5E8A4A"} {...S} strokeWidth={4} />{[[-30, -50], [34, -14], [-10, 40]].map(([a, b], k) => <g key={k} transform={`translate(${x + a} ${960 + b})`}><circle r={16} fill="#E0483A" {...S} strokeWidth={3} /><path d="M0 0 l12 -14" stroke="#F6D34A" strokeWidth={5} /></g>)}</g>)}
        <g {...S}><rect x={384} y={700} width={64} height={400} fill="#D9A07A" /><rect x={672} y={700} width={64} height={400} fill="#D9A07A" /><path d="M366 700 h100 l-50 -46Z M654 700 h100 l-50 -46Z" fill="#B0503A" /><path d="M448 770 L500 790 V1080 L448 1096Z M672 770 L620 790 V1080 L672 1096Z" fill="#7A5A3A" /></g>
        <rect x={-100} y={1080} width={W + 200} height={1100} fill="#8FAA5E" /><path d="M430 1080 H690 L1120 2100 H-60Z" fill="#D9BE8C" {...S} /><path d="M500 1200 L300 1700 M640 1220 L800 1760" stroke="#C4A672" strokeWidth={14} strokeLinecap="round" strokeDasharray="60 40" />
        <Quang x={560} y={950} r={260} c="#FFF6D0" o={0.6} />
        <BoDo x={560} y={1130} size={430} gio={gan ? em(f, 34, 70) : 0} f={f} tre />
      </g>
    </g>
  );
};

/* ---------- PHÒNG BỆNH viện huyện: mẹ tựa gối trên giường, chân bó nẹp ---------- */
export const Vien: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), gan = v.includes("gan"), noi = v.includes("noi"), cua = !v.includes("vang");
  return (
    <g>
      <g transform={gan ? "translate(540 900) scale(1.8) translate(-700 -960)" : undefined}>
        <rect x={-100} y={-100} width={W + 200} height={920} fill="#E4EEE8" /><rect x={-100} y={820} width={W + 200} height={440} fill="#A9CDBE" /><line x1={-100} x2={W + 100} y1={820} y2={820} stroke={LN} strokeWidth={5} /><rect x={-100} y={1250} width={W + 200} height={900} fill="#C9CFC6" /><line x1={-100} x2={W + 100} y1={1250} y2={1250} stroke={LN} strokeWidth={5} />{[1340, 1480, 1680].map((y) => <line key={y} x1={-100} x2={W + 100} y1={y} y2={y} stroke="#B4BBB2" strokeWidth={5} />)}
        {/* cửa phòng: Đan bế Vừng */}
        <g {...S}><rect x={60} y={500} width={260} height={750} fill="#8AA89C" /><rect x={84} y={526} width={212} height={724} fill="#F2E8CE" /></g>{cua && <Ng look={{ ...DAN, beCon: "#F08FB0" }} x={196} y={1246} size={560} e="sad" p="hug" />}
        {/* cửa sổ mưa phùn */}
        <g {...S}><rect x={420} y={380} width={300} height={340} fill="#B4C4CE" /><path d="M570 380 V720 M420 550 H720" stroke="#F6F8F8" strokeWidth={12} /></g>{Array.from({ length: 12 }).map((_, i) => { const y = 390 + ((i * 71 + f * 6) % 310); return <line key={i} x1={434 + ((i * 61) % 276)} y1={y} x2={428 + ((i * 61) % 276)} y2={y + 22} stroke="#F4F8FA" strokeWidth={3} opacity={0.7} />; })}
        {/* cọc truyền */}
        <g {...S}><path d="M1010 420 V1250" strokeWidth={10} stroke="#8AA0A4" /><path d="M970 430 h80" strokeWidth={9} stroke="#8AA0A4" /><rect x={976} y={450} width={58} height={100} rx={12} fill="#E6F4F8" /></g><path d="M1005 550 Q1000 860 900 1010" stroke="#B9D4DC" strokeWidth={5} fill="none" /><path d={`M1005 ${552 + ((f * 2) % 40)} v9`} stroke="#5AA8C8" strokeWidth={6} />
        {/* giường: thành đầu, gối, mẹ, chăn, chân nẹp */}
        <g {...S}><rect x={560} y={800} width={420} height={470} rx={26} fill="#F2F6F4" /><path d="M620 830 V1200 M700 830 V1200 M840 830 V1200 M920 830 V1200" stroke="#A9BDB8" strokeWidth={9} /><rect x={600} y={860} width={340} height={260} rx={70} fill="#FFFFFF" /></g>
        <Ng look={{ ...ME, hunch: false, gaunt: true, shirt: "#9FB8C8", trim: undefined, skin: "#EBCDB4" }} x={770} y={1420} size={650} e={noi ? "happy" : "neutral"} talk={noi} />
        <g {...S}><path d="M520 1160 Q640 1110 770 1130 Q900 1110 1020 1160 L1050 1500 H490Z" fill="#8FB4CC" /><path d="M520 1166 Q640 1116 770 1136 Q900 1116 1020 1166 L1026 1206 Q900 1156 770 1176 Q640 1156 516 1206Z" fill="#F6F8F8" /><rect x={480} y={1490} width={580} height={40} rx={10} fill="#F2F6F4" /><path d="M510 1530 v110 M1030 1530 v110" strokeWidth={18} stroke="#8AA0A4" /></g>
        <g {...S}><rect x={556} y={1330} width={150} height={120} rx={34} fill="#FFFFFF" /><path d="M590 1250 Q650 1230 690 1260 L676 1420 Q640 1440 596 1420Z" fill="#F8F6EE" /><path d="M592 1290 L686 1300 M592 1330 L684 1340 M594 1372 L680 1380" stroke="#CFCABC" strokeWidth={5} /><path d="M602 1416 Q600 1460 636 1462 Q672 1460 670 1418Z" fill="#EBCDB4" /></g>
      </g>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#5E7E94" opacity={0.12} />
    </g>
  );
};

/* ---------- KHUNG CHIA ĐÔI cuộc gọi: trên = Long ở hành lang khách sạn, dưới = bà Năm ở viện huyện ---------- */
export const Goi: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame(), nam = v.includes("nam"), long = v.includes("long");
  return (
    <g>
      <clipPath id="diBienTren"><path d="M-100 -100 H1200 V800 L-100 960Z" /></clipPath><clipPath id="diBienDuoi"><path d="M-100 960 L1200 800 V2100 H-100Z" /></clipPath>
      <g clipPath="url(#diBienTren)"><rect x={-100} y={-100} width={W + 200} height={1100} fill="#E3CDA6" /><rect x={-100} y={620} width={W + 200} height={400} fill="#A06E4A" /><path d="M-100 620 H1200" stroke="#6E4128" strokeWidth={14} />
        <g {...S}><rect x={60} y={170} width={270} height={900} fill="#5A3322" /><rect x={86} y={196} width={218} height={900} fill="#7A4630" /><rect x={150} y={290} width={90} height={48} fill="#E9C97A" /></g><Chu x={195} y={326} s={32}>702</Chu><rect x={880} y={320} width={50} height={110} rx={12} fill="#FFF2CC" {...S} strokeWidth={4} /><Quang x={905} y={375} r={380} c="#FFE2A0" o={0.6} />
        <Ng look={LONG} x={600} y={1290} size={1050} e={long ? "cry" : "surprised"} p="ngheMay" talk={long} /></g>
      <g clipPath="url(#diBienDuoi)"><rect x={-100} y={760} width={W + 200} height={1400} fill="#8FB4A8" /><rect x={-100} y={1340} width={W + 200} height={800} fill="#6E9488" /><path d="M-100 1340 H1200" stroke={LN} strokeWidth={5} />
        <g {...S}><rect x={700} y={960} width={420} height={104} rx={8} fill="#F6F8F8" /><rect x={740} y={1064} width={330} height={900} fill="#C9D8D2" /><path d="M905 1064 V1964" /></g><Chu x={910} y={1034} s={58} c="#C8322A" w={900}>CẤP CỨU</Chu><Quang x={910} y={1010} r={360} c="#FF8A6A" o={0.4} />
        <Ng look={BA_NAM} x={360} y={2170} size={1130} e={nam ? "cry" : "sad"} p="ngheMay" talk={nam} /></g>
      <path d="M-100 960 L1200 800" stroke="#FFF1D6" strokeWidth={20} /><path d="M-100 960 L1200 800" stroke={LN} strokeWidth={5} transform="translate(0 13)" /><path d="M-100 960 L1200 800" stroke={LN} strokeWidth={5} transform="translate(0 -13)" />
      <ToiQuanh x={540} y={960} r={1250} c="#0A0A18" o={0.55} giua={0} />
    </g>
  );
};
