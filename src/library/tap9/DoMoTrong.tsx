import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { H, W } from "../Backgrounds";
import { DenDauThuyTinh } from "./DoMoDen";
import { Chu, GiaPha, GocGao, GuongDong, GuongSoi, HuSanh, LN, ME, Ng, Quang, S, Toi } from "./DoMoVat";

const DAT = "#8A6A48", VACH = "#CDAA78", VACH_DEM = "#8E7256";
/** Vách đất trộn rơm + nền đất nện; san = độ cao chân vách */
const Vach: React.FC<{ dem?: boolean; san?: number }> = ({ dem, san = 1260 }) => (
  <g>
    <rect x={-120} y={-120} width={W + 240} height={san + 120} fill={dem ? VACH_DEM : VACH} />
    {Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${(i * 197) % 1060} ${170 + ((i * 131) % (san - 220))} l${18 + (i % 4) * 9} ${(i % 3) * 7 - 7}`} stroke={dem ? "#6E563E" : "#AD8856"} strokeWidth={4} strokeLinecap="round" />)}
    <path d="M330 520 l20 60 l-16 50 l18 40 M700 300 l-14 50 l20 44" stroke={dem ? "#5E4834" : "#A07C4E"} strokeWidth={5} fill="none" />
    <rect x={-120} y={san} width={W + 240} height={H - san + 120} fill={dem ? "#5E4634" : DAT} />
    {[[200, 90], [620, 170], [900, 300], [340, 420], [760, 520]].map(([x, y], i) => <ellipse key={i} cx={x} cy={san + y} rx={90} ry={12} fill="#000" opacity={0.07} />)}
    <path d={`M-120 ${san} H1200`} stroke={LN} strokeWidth={5} />
  </g>
);
/** Mái rạ nhìn từ trong: xà tre, rạ rủ */
const MaiTrong: React.FC<{ dem?: boolean }> = ({ dem }) => (
  <g>
    <path d="M-120 -120 H1200 V150 Q540 90 -120 150Z" fill={dem ? "#4E3E2C" : "#A8864C"} {...S} />
    {Array.from({ length: 28 }).map((_, i) => <path key={i} d={`M${i * 42 - 20} ${132 - Math.abs(i - 14) * -0.6} l${(i % 3) * 6 - 6} ${30 + (i % 4) * 9}`} stroke={dem ? "#6A563A" : "#C9A65E"} strokeWidth={6} strokeLinecap="round" />)}
    <rect x={-120} y={196} width={W + 240} height={26} rx={10} fill={dem ? "#6A5434" : "#B99A5A"} {...S} />
    {[60, 1010].map((x) => <g key={x}><rect x={x - 17} y={196} width={34} height={1070} fill={dem ? "#6A5434" : "#B99A5A"} {...S} />{[420, 660, 900, 1130].map((y) => <path key={y} d={`M${x - 17} ${y} h34`} stroke={LN} strokeWidth={4} />)}</g>)}
  </g>
);
/** Ban thờ nghèo: giá tre gác vách, bát hương, cuốn gia phả bọc vải đỏ, chén nước, đèn dầu */
const BanTho: React.FC<{ x: number; y: number; f: number; den?: boolean; sach?: boolean; khoi?: boolean }> = ({ x, y, f, den, sach = true, khoi }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-30} y={-330} width={96} height={128} rx={5} fill="#7A4E33" {...S} strokeWidth={4} /><rect x={-18} y={-318} width={72} height={104} fill="#C9BFA6" /><path d="M-6 -214 q24 -60 48 0Z" fill="#5E5A58" /><circle cx={18} cy={-268} r={18} fill="#EAE2D2" />
    <g {...S} strokeWidth={4}><path d="M-36 0 q-6 -46 36 -46 q42 0 36 46Z" fill="#B8322C" />{[-10, 0, 10].map((k) => <path key={k} d={`M${k} -46 v-40`} stroke="#7A2018" />)}<path d="M-206 -4 q-4 -28 20 -28 q24 0 20 28Z" fill="#F4F0E4" /></g>
    {khoi && [0, 1].map((k) => <path key={k} d={`M${k * 9 - 4} -90 q${12 * Math.sin(f / 15 + k)} -40 ${6 * Math.cos(f / 19 + k)} -96`} stroke="#EDE6D6" strokeWidth={5} fill="none" opacity={0.5} />)}
    {sach && <GiaPha x={148} y={-26} s={0.86} />}
    <rect x={-260} y={0} width={530} height={30} rx={8} fill="#8A5A34" {...S} />
    <path d="M-220 30 L-240 130 M230 30 L250 130" stroke={LN} strokeWidth={14} /><path d="M-220 30 L-240 130 M230 30 L250 130" stroke="#B99A5A" strokeWidth={8} />
    {den && <g><Quang x={-110} y={-110} r={330} o={0.55} /><DenDauThuyTinh x={-110} y={0} s={0.9} f={f} /></g>}
  </g>
);
const CuaLiep: React.FC<{ x: number; dem?: boolean; chieu?: boolean }> = ({ x, dem, chieu }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={0} y={470} width={270} height={790} fill={dem ? "#1B2546" : chieu ? "#F2C484" : "#DDE4D6"} {...S} />
    <path d="M0 1010 h270 v250 h-270Z" fill={dem ? "#2E3440" : chieu ? "#A9794A" : "#B99A66"} /><path d="M0 1010 h270" stroke={LN} strokeWidth={4} />
    {dem && <circle cx={190} cy={580} r={30} fill="#EADFB6" />}
    <GocGao x={196} y={1016} s={0.26} />
    <rect x={0} y={470} width={270} height={790} fill="none" {...S} strokeWidth={9} />
    <g {...S} strokeWidth={4}><path d="M270 470 L330 510 V1300 L270 1260Z" fill="#C7A868" />{[560, 680, 800, 920, 1040, 1160].map((y) => <path key={y} d={`M270 ${y} l60 36`} />)}</g>
  </g>
);

/** GIAN NHÀ TRANH VÁCH ĐẤT 1993: ban thờ tre bên trái (mặt giá y≈800) có gia phả bọc vải đỏ, cửa liếp mở ra ruộng bên phải (thấy gốc gạo). Người đứng y≈1680.
 *  dem, chieu · den = đèn dầu ban thờ thắp · guong = gương soi khung đỏ treo giữa vách · khoi = hương cháy · khongSach = gia phả đã lấy xuống */
export const Nha: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem");
  return (
    <g>
      <Vach dem={dem} /><CuaLiep x={690} dem={dem} chieu={v.includes("chieu")} /><MaiTrong dem={dem} />
      {v.includes("guong") && <GuongSoi x={560} y={560} s={0.95} />}
      <g {...S} strokeWidth={4}><path d="M520 1262 q-10 -90 40 -96 q56 4 46 96Z" fill="#7A5236" /><path d="M530 1190 h60" /></g>
      {dem && <Toi o={0.34} />}
      <BanTho x={330} y={800} f={f} den={v.includes("den")} khoi={v.includes("khoi")} sach={!v.includes("khongSach")} />
    </g>
  );
};

/** TỪ TRONG NHÀ NHÌN RA CỬA: cửa rộng giữa khung, đồng và gốc gạo ngoài xa, bậc cửa y≈1420. Người ngồi bậc cửa quay lưng y≈1500; người đứng cửa vái y≈1420. dem / chieu */
export const Cua: React.FC<{ v: string[] }> = ({ v }) => {
  const dem = v.includes("dem"), chieu = v.includes("chieu");
  return (
    <g>
      <rect x={-120} y={-120} width={W + 240} height={1140} fill={dem ? "#1B2546" : chieu ? "#F4C98C" : "#D6DEDC"} />
      {chieu && <g><Quang x={380} y={700} r={330} c="#FFF2C0" o={0.8} /><circle cx={380} cy={700} r={70} fill="#FBE7AC" /></g>}
      {[[180, 900, 180], [420, 900, 240], [700, 900, 200]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y} v-50 l${w / 2} -56 l${w / 2} 56 v50Z`} fill={dem ? "#141C36" : chieu ? "#B98556" : "#A3AEA4"} />)}
      <rect x={-120} y={896} width={W + 240} height={520} fill={dem ? "#2E3036" : chieu ? "#B98650" : "#AC9468"} />
      <path d="M-120 960 Q400 936 1200 956 V1000 H-120Z" fill={dem ? "#26343A" : "#85894E"} {...S} strokeWidth={4} />
      <GocGao x={690} y={962} s={0.52} />
      {[1040, 1100, 1180, 1280].map((y, r) => <g key={y}>{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${200 + i * 84 + (r % 2) * 40} ${y} l-8 -22 M${200 + i * 84 + (r % 2) * 40} ${y} v-26 M${200 + i * 84 + (r % 2) * 40} ${y} l8 -21`} stroke={dem ? "#5E5648" : "#E0BE78"} strokeWidth={4.5} strokeLinecap="round" />)}</g>)}
      <path d="M-120 -120 H1200 V2040 H900 V430 H180 V2040 H-120Z" fill={dem ? "#4E3C2C" : "#7E6040"} {...S} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${i % 2 ? 930 + ((i * 37) % 120) : 10 + ((i * 53) % 140)} ${300 + i * 92} l20 ${(i % 3) * 6 - 6}`} stroke="#5E4630" strokeWidth={4} strokeLinecap="round" />)}
      <rect x={160} y={404} width={760} height={34} rx={8} fill="#B99A5A" {...S} /><rect x={160} y={430} width={30} height={990} fill="#B99A5A" {...S} /><rect x={890} y={430} width={30} height={990} fill="#B99A5A" {...S} />
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${190 + i * 33} 438 l${(i % 3) * 6 - 6} ${40 + (i % 4) * 12}`} stroke={dem ? "#7A6440" : "#CFAE66"} strokeWidth={7} strokeLinecap="round" />)}
      <rect x={-120} y={1470} width={W + 240} height={600} fill={dem ? "#3E2E24" : "#6E5238"} /><path d="M190 1470 H890 L980 2040 H100Z" fill={dem ? "#4E4038" : "#A58258"} />
      <rect x={150} y={1412} width={780} height={60} rx={8} fill="#9A7A4E" {...S} />
      {v.includes("den") && <g><Quang x={820} y={1300} r={300} o={0.5} /><DenDauThuyTinh x={820} y={1412} s={0.9} /></g>}
    </g>
  );
};

/** SÂN TRƯỚC NHÀ TRANH: mái rạ dày, vách đất, cửa tối giữa, bậc hè y≈1290, sân đất. Người đứng sân y≈1680, ngồi bậc hè y≈1420.
 *  cuoi = rạp cưới nghèo: cờ giấy màu, biển TÂN HÔN, bàn nước · dem, chieu · den = trong nhà sáng đèn */
export const San: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const dem = v.includes("dem"), cuoi = v.includes("cuoi");
  return (
    <g>
      <rect x={-120} y={-120} width={W + 240} height={1500} fill={dem ? "#1A2342" : v.includes("chieu") ? "#F0C48A" : "#D9E2DA"} />
      {dem ? <circle cx={880} cy={250} r={54} fill="#EADFB6" /> : [[200, 210], [800, 150]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={170} ry={32} fill="#fff" opacity={0.5} />)}
      {[40, 1030].map((x, i) => <g key={x}><path d={`M${x} 1260 Q${x + 12} 860 ${x - 6} 470`} stroke="#8E8468" strokeWidth={24} fill="none" />{[-160, -120, -76, -40, 6, 40].map((a, j) => <path key={a} d="M0 0 Q80 -50 190 -8 Q90 -8 0 0Z" transform={`translate(${x - 6} 470) rotate(${a + Math.sin(f / 30 + j + i) * 2})`} fill={dem ? "#22342E" : "#5E8E4E"} stroke={LN} strokeWidth={3.5} />)}</g>)}
      <rect x={110} y={820} width={860} height={470} fill={dem ? "#7A624A" : "#D2B080"} {...S} />
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${140 + ((i * 173) % 790)} ${860 + ((i * 97) % 390)} l24 ${(i % 3) * 6 - 6}`} stroke={dem ? "#5E4A36" : "#B08C58"} strokeWidth={4} strokeLinecap="round" />)}
      <rect x={440} y={880} width={210} height={410} fill={v.includes("den") ? "#E8B45A" : "#33241C"} {...S} /><rect x={200} y={930} width={150} height={140} fill={v.includes("den") ? "#E8B45A" : "#4A382A"} {...S} /><path d="M250 930 v140 M300 930 v140" stroke={LN} strokeWidth={6} />
      <rect x={740} y={930} width={150} height={140} fill={v.includes("den") ? "#E8B45A" : "#4A382A"} {...S} /><path d="M790 930 v140 M840 930 v140" stroke={LN} strokeWidth={6} />
      <path d="M20 850 Q120 560 300 510 H780 Q960 560 1060 850 Q540 800 20 850Z" fill={dem ? "#5E4C30" : "#C4A057"} {...S} />
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${60 + i * 38} ${842 - Math.sin((i / 25) * Math.PI) * 30} L${300 + i * 18.5} 520`} stroke={dem ? "#4A3A24" : "#A07E3E"} strokeWidth={4} />)}
      {Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M${40 + i * 30} ${846 - Math.sin((i / 33) * Math.PI) * 28} l${(i % 3) * 5 - 5} ${26 + (i % 4) * 9}`} stroke={dem ? "#6E5A3A" : "#D9B96E"} strokeWidth={7} strokeLinecap="round" />)}
      <rect x={60} y={1290} width={960} height={56} rx={6} fill={dem ? "#4E4036" : "#A5855C"} {...S} />
      <rect x={-120} y={1346} width={W + 240} height={700} fill={dem ? "#453A36" : "#BC9A6C"} /><path d="M-120 1346 H1200" stroke={LN} strokeWidth={5} />
      <g {...S} strokeWidth={4}><path d="M900 1348 q-14 -120 44 -128 q64 6 50 128Z" fill="#7A5236" /><path d="M890 1218 h108" strokeWidth={9} stroke="#B99A5A" /></g>
      {cuoi && (
        <g>
          <path d="M-60 560 Q540 700 1140 560" stroke={LN} strokeWidth={5} fill="none" />
          {Array.from({ length: 15 }).map((_, i) => { const t = i / 14, x = -40 + t * 1160, y = 560 + 70 * (1 - (2 * t - 1) ** 2); return <path key={i} d={`M${x - 26} ${y} h52 l-26 ${62 + Math.sin(f / 10 + i) * 5}Z`} fill={["#D8402E", "#F2C14E", "#4E9A6A", "#5E8EC4", "#E88AA0"][i % 5]} stroke={LN} strokeWidth={3.5} />; })}
          <rect x={330} y={700} width={420} height={110} rx={10} fill="#C8322A" {...S} /><Chu x={540} y={778} s={64} c="#FBE7A8">TÂN HÔN</Chu>
          <g {...S}><rect x={700} y={1430} width={340} height={26} fill="#B98550" /><path d="M730 1456 v170 M1010 1456 v170" strokeWidth={18} />{[760, 830, 900, 970].map((x) => <path key={x} d={`M${x - 18} 1398 h36 l-6 32 h-24Z`} fill="#F4F0E4" strokeWidth={3.5} />)}<path d="M850 1396 q-30 -60 20 -64 q46 6 20 64Z" fill="#8A5A3A" strokeWidth={4} /></g>
        </g>
      )}
      {dem && <Toi o={0.2} />}
      {v.includes("den") && <Quang x={545} y={1080} r={420} o={0.4} />}
    </g>
  );
};

/** BUỒNG: giường tre, màn vén hai bên, cửa sổ con sáng sớm. Người ngồi giường sit y≈1500 (vẽ sẵn chăn chiên đỏ). dem */
export const Buong: React.FC<{ v: string[] }> = ({ v }) => (
  <g>
    <Vach dem={v.includes("dem")} san={1330} /><MaiTrong />
    <g {...S}><rect x={420} y={430} width={240} height={220} fill="#F4E6C0" />{[470, 520, 570, 620].map((x) => <path key={x} d={`M${x} 430 v220`} stroke="#B99A5A" strokeWidth={12} />)}</g>
    <path d="M430 650 L250 1330 H830 L660 650Z" fill="#FFF6D8" opacity={0.26} />
    <g {...S}><path d="M130 330 H950" strokeWidth={8} /><path d="M130 330 Q250 700 150 960 L120 1360 H60 L110 330Z" fill="#E9EFE6" opacity={0.92} /><path d="M950 330 Q830 700 930 960 L960 1360 H1020 L970 330Z" fill="#E9EFE6" opacity={0.92} /><path d="M132 930 q26 14 50 0 M900 930 q26 14 50 0" stroke="#C8402E" strokeWidth={10} /></g>
    <g {...S}><rect x={110} y={1380} width={860} height={56} rx={16} fill="#B99A5A" /><rect x={126} y={1330} width={828} height={56} rx={10} fill="#DDBE78" />{Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M${160 + i * 40} 1332 v52`} stroke="#C2A058" strokeWidth={4} />)}<rect x={150} y={1270} width={190} height={66} rx={26} fill="#C9D4E0" /><path d="M150 1436 v190 M930 1436 v190" strokeWidth={30} /></g>
    <path d="M620 1370 Q640 1230 790 1262 Q930 1240 950 1380 Q880 1420 800 1392 Q700 1420 620 1370Z" fill="#A83A34" {...S} /><path d="M660 1350 Q760 1290 900 1340 M690 1300 q60 30 120 -10" stroke="#E3B23C" strokeWidth={7} fill="none" />
  </g>
);

/** BẾP RẠ: kiềng ba chân, nồi treo bồ hóng, hũ gạo sành lớn bên phải (miệng y≈1180, x≈760; nắp gỗ dựng cạnh). Người đứng y≈1680 (x≈.3–.5). coGao = trong hũ còn gạo */
export const Bep: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <Vach san={1290} /><rect x={-120} y={-120} width={W + 240} height={1410} fill="#3E2C20" opacity={0.45} /><MaiTrong dem />
      <ellipse cx={200} cy={760} rx={280} ry={460} fill="#221814" opacity={0.5} />
      <g {...S}><rect x={420} y={430} width={230} height={190} fill="#EFE3BE" />{[470, 520, 570, 620].map((x) => <path key={x} d={`M${x} 430 v190`} stroke="#8A6A40" strokeWidth={11} />)}</g>
      <path d="M430 620 L330 1290 H880 L650 620Z" fill="#FFF2CC" opacity={0.2} />
      <g {...S}><path d="M70 1480 l30 -120 M340 1480 l-30 -120 M205 1500 v-130" strokeWidth={13} stroke="#4A4A50" /><ellipse cx={205} cy={1360} rx={140} ry={24} fill="none" stroke="#4A4A50" strokeWidth={13} /><path d="M90 1350 Q80 1230 130 1220 H280 Q330 1230 320 1350 Q205 1390 90 1350Z" fill="#2C2A30" /><path d="M110 1220 q95 -50 190 0Z" fill="#3E3C44" /><path d="M60 1510 l130 -30 M350 1512 l-120 -34" stroke="#7A5636" strokeWidth={16} /></g>
      <Quang x={205} y={1480} r={170} c="#F2803C" o={0.3 + Math.sin(f / 4) * 0.05} />
      <g {...S}><path d="M880 1660 l150 -20 l60 -330 l-120 -24Z" fill="#D0AE62" />{[920, 960, 1000].map((x) => <path key={x} d={`M${x} 1640 l34 -320`} stroke="#A98840" strokeWidth={4} />)}</g>
      <g {...S}><path d="M660 1590 Q560 1450 590 1310 Q606 1236 664 1216 L656 1180 H844 L836 1216 Q894 1236 910 1310 Q940 1450 840 1590Z" fill="#8E5C3C" /><path d="M596 1330 Q620 1250 664 1218 H836 Q880 1250 904 1330 Q870 1366 836 1330 Q800 1392 750 1340 Q700 1390 664 1332 Q630 1360 596 1330Z" fill="#5A3824" strokeWidth={4} /><ellipse cx={750} cy={1180} rx={96} ry={26} fill="#1A100C" /><path d="M640 1470 q-10 -40 -4 -80" stroke="#C99468" strokeWidth={9} fill="none" /></g>
      <g transform="translate(560 1580) rotate(-14)" {...S}><ellipse rx={30} ry={104} fill="#B98550" /><rect x={-46} y={-12} width={26} height={24} rx={6} fill="#8A5A34" /></g>
    </g>
  );
};

/** NHÌN SÁT NỀN NHÀ, đêm: mảnh gương vỡ to ở tiền cảnh (y 1420–1850), phía sau là vách có cái đinh còn nguyên và sợi dây không đứt (x≈770). Người đứng xa y≈1400 cỡ 620.
 *  roi = gương rơi rồi vỡ (khung 0–22) · soi = mảnh to soi mặt mẹ */
export const Manh: React.FC<{ v: string[] }> = ({ v }) => {
  const f = useCurrentFrame();
  const roi = v.includes("roi"), t = roi ? interpolate(f, [4, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const vo = !roi || f > 20, n = roi ? Math.min(1, Math.max(0, (f - 20) / 10)) : 1;
  return (
    <g>
      <Vach dem san={1240} /><MaiTrong dem />
      <Quang x={250} y={760} r={460} o={0.4} /><DenDauThuyTinh x={250} y={800} s={0.95} f={f} /><rect x={130} y={800} width={240} height={26} rx={6} fill="#8A5A34" {...S} />
      <circle cx={770} cy={520} r={11} fill="#8A8A92" stroke={LN} strokeWidth={4} /><path d={`M700 ${640} L770 520 L840 640 Q770 ${680 + Math.sin(f / 9) * 8} 700 640`} stroke="#EADFC4" strokeWidth={6} fill="none" opacity={vo ? 1 : 0} />
      {!vo && <GuongSoi x={770} y={690 + t * t * 720} s={0.95 + t * 0.3} r={t * 26} day={t < 0.02} />}
      <Toi o={0.26} />
      {vo && (
        <g>
          <g transform={`translate(540 1560) scale(${0.6 + 0.4 * n})`}>
            {[[-430, 60, 150, -18], [-250, -90, 110, 24], [-60, 110, 230, -6], [190, -70, 130, 40], [330, 90, 170, 12], [-330, 210, 100, 60], [140, 250, 120, -30], [450, -80, 70, 10], [-120, -130, 60, 0]].map(([x, y, s, r], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s / 100})`}><path d="M-60 34 L-34 -40 L22 -52 L64 -8 L30 46Z" fill={i === 2 && v.includes("soi") ? "#8FA6B0" : "#A9C2CC"} stroke={LN} strokeWidth={4} strokeLinejoin="round" />{!(i === 2 && v.includes("soi")) && <path d="M-34 10 L-4 -34 M-10 24 L34 -28" stroke="#EAF6F8" strokeWidth={6} strokeLinecap="round" />}</g>
            ))}
            {v.includes("soi") && <g><defs><clipPath id="doMoSoi"><path d="M-60 34 L-34 -40 L22 -52 L64 -8 L30 46Z" transform="translate(-60 110) rotate(-6) scale(2.3)" /></clipPath></defs><g clipPath="url(#doMoSoi)"><g transform="translate(-60 430)"><Ng look={ME} x={0} y={0} size={420} e="sad" /></g></g></g>}
            <path d="M-520 -120 L-470 -160 M500 190 L560 150 M-20 270 l60 26 M250 -160 l30 -44" stroke="#C8402E" strokeWidth={22} strokeLinecap="round" />
          </g>
        </g>
      )}
    </g>
  );
};

/** HIỆU VÀNG CHỢ HUYỆN 1993: tủ kính bày nhẫn, gương soi trên tường, biển VÀNG BẠC. Người đứng trước tủ y≈1700 */
export const Vang: React.FC = () => (
  <g>
    <rect x={-120} y={-120} width={W + 240} height={1400} fill="#DDB9A0" /><rect x={-120} y={1270} width={W + 240} height={800} fill="#9A7458" /><path d="M-120 1270 H1200" stroke={LN} strokeWidth={5} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-120 ${1350 + i * 110} H1200`} stroke="#83604A" strokeWidth={4} />)}
    <rect x={250} y={170} width={580} height={130} rx={12} fill="#A82A2A" {...S} /><Chu x={540} y={262} s={80} c="#FBDD8A">VÀNG BẠC</Chu>
    <g {...S}><rect x={120} y={400} width={230} height={330} rx={12} fill="#C9DDE2" /><path d="M150 640 L300 440 M150 560 L240 440" stroke="#F4FBFC" strokeWidth={10} /></g>
    <g {...S}><rect x={440} y={420} width={520} height={270} fill="#8A5434" />{[0, 1].map((r) => <g key={r}><rect x={460} y={440 + r * 122} width={480} height={104} fill="#5E1E2A" strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={510 + i * 76} cy={490 + r * 122} r={20} fill="none" stroke="#F2C14E" strokeWidth={9} />)}</g>)}</g>
    <g {...S}><rect x={60} y={1010} width={960} height={330} rx={8} fill="#8A5434" /><rect x={90} y={1040} width={900} height={150} fill="#C4DCE0" />{Array.from({ length: 10 }).map((_, i) => <g key={i}><rect x={118 + i * 87} y={1130} width={60} height={40} rx={6} fill="#A83A4A" strokeWidth={3} /><circle cx={148 + i * 87} cy={1120} r={15} fill="none" stroke="#F2C14E" strokeWidth={7} /></g>)}<path d="M110 1060 l70 -10" stroke="#fff" strokeWidth={7} /><rect x={40} y={990} width={1000} height={34} rx={8} fill="#A06A42" /></g>
  </g>
);

/** NHÀ ÔNG TẦM: tủ gỗ bày đồ cổ mở cánh (gương đồng, hũ sành ở ngăn giữa, chỗ cái vòng để trống), quầy gỗ thấp. Ông Tầm đứng trái, khách phải, y≈1700. het = gương, hũ đã lấy ra đặt trên quầy */
export const Tu: React.FC<{ v: string[] }> = ({ v }) => {
  const ra = v.includes("het");
  return (
    <g>
      <rect x={-120} y={-120} width={W + 240} height={1420} fill="#8FA08E" /><rect x={-120} y={1290} width={W + 240} height={780} fill="#7E5E44" /><path d="M-120 1290 H1200" stroke={LN} strokeWidth={5} />
      <g {...S}>
        <rect x={170} y={330} width={740} height={960} rx={10} fill="#6A3E28" /><rect x={206} y={370} width={668} height={880} fill="#3A2218" />
        <path d="M170 330 L40 390 V1330 L170 1290Z M910 330 L1040 390 V1330 L910 1290Z" fill="#7E4C32" />
        {[640, 930].map((y) => <rect key={y} x={206} y={y} width={668} height={26} fill="#8A5434" />)}
        <path d="M280 640 Q240 560 268 500 L280 460 H324 L336 500 Q364 560 324 640Z" fill="#DCE8EE" /><path d="M262 560 q20 16 40 0 t40 0" stroke="#4A78B8" fill="none" />
        <path d="M480 640 q-60 -10 -70 -80 h180 q-10 70 -70 80Z" fill="#A9BFA0" /><path d="M690 640 v-60 q-50 -10 -50 -90 h140 q0 80 -50 90 v60Z" fill="#C9A27A" />
        <path d="M300 1250 q-60 -120 0 -220 h80 q60 100 0 220Z" fill="#8A5A3A" /><path d="M560 1250 q-90 -60 -70 -150 h220 q20 90 -70 150Z" fill="#7E9AA8" />
      </g>
      {!ra && <g><GuongDong x={350} y={836} s={1.08} /><HuSanh x={560} y={930} s={0.96} /></g>}
      <g><rect x={680} y={850} width={150} height={80} rx={10} fill="#8E2A34" {...S} strokeWidth={4} /><circle cx={755} cy={888} r={32} fill="none" stroke="#5E1820" strokeWidth={11} /></g>
      <Quang x={540} y={800} r={460} c="#FFE2A8" o={0.24} />
    </g>
  );
};
