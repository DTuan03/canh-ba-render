import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BatHuong, CayDa, clamp, DayNui, DenDo, DM, FONT, gioOf, GuiNa, H, Huong, KhoiBo, KhoiThang, LINE, MAU, Na, Ng, Oi, Quang, r01, RE_NA, Troi, useHas, useUid, VANG, W, type Gio } from "./DenMoiChung";

/* Ngoài trời tập "ngoi-den-moi-xay": mảnh đất ven quốc lộ, gốc đa, sân đền, hiên nhà ông Nhỡ, quán ăn, hồi tưởng 1979. */

/* ---------- đồ lẻ ---------- */
export const Xe: React.FC<{ x: number; y: number; s?: number; c?: string; lat?: boolean; nhoe?: boolean }> = ({ x, y, s = 1, c = "#E8E4DA", lat, nhoe }) => (
  <g transform={`translate(${x} ${y}) scale(${lat ? -s : s} ${s})`}>
    {nhoe && <g stroke="#FFF" strokeLinecap="round" opacity={0.55}>{[-170, -120, -60].map((a, i) => <path key={a} d={`M-330 ${a} H${-430 - i * 50}`} stroke="#FFF" strokeWidth={9} />)}</g>}
    <ellipse cy={6} rx={320} ry={16} fill="#000" opacity={0.28} /><path d="M-300 -30 V-206 Q-300 -236 -270 -236 H250 Q290 -232 300 -160 L306 -30Z" fill={c} stroke={LINE} strokeWidth={7} strokeLinejoin="round" /><path d="M-300 -96 H303 L306 -58 H-300Z" fill={c === "#E8E4DA" ? "#D8482E" : "#F4F0E4"} />
    {[-276, -190, -104, -18, 68].map((a) => <rect key={a} x={a} y={-210} width={74} height={84} rx={8} fill="#8FC4D8" stroke={LINE} strokeWidth={5} />)}<path d="M158 -210 H246 Q268 -200 276 -126 H158Z" fill="#B8E0EC" stroke={LINE} strokeWidth={5} />
    {[-190, 190].map((a) => <g key={a}><circle cx={a} cy={-26} r={36} fill="#26242C" stroke={LINE} strokeWidth={6} /><circle cx={a} cy={-26} r={14} fill="#B8B8BC" /></g>)}<rect x={286} y={-84} width={20} height={22} fill="#FFE08A" stroke={LINE} strokeWidth={3} />
  </g>
);
const chay = (f: number, i = 0, v = 26) => ((f * v + i * 900) % 2700) - 800;
const CotKm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-44 0 V-96 Q-44 -136 0 -136 Q44 -136 44 -96 V0Z" fill="#F4F0E6" stroke={LINE} strokeWidth={6} /><path d="M-44 -86 V-96 Q-44 -136 0 -136 Q44 -136 44 -96 V-86Z" fill="#D8382A" stroke={LINE} strokeWidth={5} /><g fontFamily={FONT} fontWeight={800} textAnchor="middle" fill={LINE}><text y={-50} fontSize={20} textLength={76} lengthAdjust="spacingAndGlyphs">LẠNG SƠN</text><text y={-20} fontSize={24}>40 km</text></g></g>;
const BienBan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(-5) scale(${s})`}><path d="M-60 0 V-150 M60 0 V-150" stroke={LINE} strokeWidth={18} /><path d="M-60 0 V-150 M60 0 V-150" stroke="#8A6238" strokeWidth={9} /><rect x={-112} y={-230} width={224} height={112} fill="#E8DFC4" stroke={LINE} strokeWidth={6} /><g fontFamily={FONT} fontWeight={800} textAnchor="middle" fill="#C88A7E"><text y={-172} fontSize={42} textLength={180}>BÁN ĐẤT</text><text y={-136} fontSize={24}>chính chủ</text></g></g>;
/** quán ăn mái tôn: chân giữa (0,0), rộng 460, cao 330 */
const Quan: React.FC<{ x: number; y: number; s?: number; dem?: boolean }> = ({ x, y, s = 1, dem }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={-230} width={420} height={230} fill={dem ? "#7A6A5A" : "#DCE4D0"} stroke={LINE} strokeWidth={6} /><path d="M-170 0 V-180 H60 V0Z" fill={dem ? "#FFCB6E" : "#6A7A74"} stroke={LINE} strokeWidth={5} /><rect x={90} y={-170} width={96} height={86} fill={dem ? "#FFCB6E" : "#8FBCC4"} stroke={LINE} strokeWidth={5} />
    <path d="M-262 -206 L-210 -318 H210 L262 -206Z" fill="#4E8CB4" stroke={LINE} strokeWidth={6} />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${-196 + i * 28} -314 L${-242 + i * 34.6} -210`} stroke="#33607E" strokeWidth={5} />)}<path d="M-240 -206 V0 M240 -206 V0" stroke={LINE} strokeWidth={16} /><path d="M-240 -206 V0 M240 -206 V0" stroke="#A8783E" strokeWidth={7} />
    <rect x={-60} y={-384} width={260} height={62} rx={6} fill="#F6E8B8" stroke={LINE} strokeWidth={5} /><text x={70} y={-340} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#C8382A" textLength={220}>CƠM · PHỞ</text>
    {[-120, 20].map((a) => <g key={a}><rect x={a - 44} y={-66} width={88} height={12} rx={4} fill="#D8482E" stroke={LINE} strokeWidth={4} /><path d={`M${a - 34} -54 V0 M${a + 34} -54 V0`} stroke={LINE} strokeWidth={6} />{[-66, 66].map((b) => <path key={b} d={`M${a + b - 14} 0 V-32 H${a + b + 14} V0`} fill="#3E7EB8" stroke={LINE} strokeWidth={4} />)}</g>)}
  </g>
);
/** mộ nhỏ, bia Hoàng Thị Mười, bát hương, hai ghế gỗ */
const Mo: React.FC<{ x: number; y: number; s?: number; ghe?: boolean }> = ({ x, y, s = 1, ghe = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 0 Q-150 -66 -40 -76 H70 Q160 -66 176 0Z" fill="#8FB25C" stroke={LINE} strokeWidth={6} /><path d="M-120 -30 q10 -22 16 0 M-60 -48 q10 -22 16 0 M90 -44 q10 -22 16 0 M130 -24 q10 -22 16 0" stroke="#4E7A34" strokeWidth={5} fill="none" /><path d="M-186 0 H190 V26 H-186Z" fill="#C8C2B4" stroke={LINE} strokeWidth={5} />
    <path d="M-76 -54 V-196 Q-76 -238 0 -238 Q76 -238 76 -196 V-54Z" fill="#E8E4D8" stroke={LINE} strokeWidth={6} /><g fontFamily={FONT} fontWeight={800} textAnchor="middle" fill="#7A2A1E"><text y={-178} fontSize={24}>HOÀNG THỊ</text><text y={-138} fontSize={36}>MƯỜI</text><text y={-102} fontSize={22}>1966 – 1979</text></g>
    <BatHuong x={0} y={6} s={0.5} n={1} da />{ghe && <g><path d="M230 26 V-46 M330 26 V-46" stroke={LINE} strokeWidth={18} /><path d="M230 26 V-46 M330 26 V-46" stroke="#8A5A30" strokeWidth={9} /><rect x={206} y={-66} width={150} height={24} rx={5} fill="#B07C46" stroke={LINE} strokeWidth={5} /></g>}
  </g>
);
const Co: React.FC<{ y: number; c: string; n?: number }> = ({ y, c, n = 16 }) => { const f = useCurrentFrame(); return <g stroke={c} strokeWidth={8} fill="none" strokeLinecap="round">{Array.from({ length: n }).map((_, i) => { const x = r01(i, 21) * W, w = Math.sin(f / 18 + i) * 5, yy = y + r01(i, 22) * 90; return <path key={i} d={`M${x} ${yy} q${-10 + w} -30 ${-20 + w} -52 M${x} ${yy} q${w} -34 ${4 + w} -66 M${x} ${yy} q${12 + w} -26 ${26 + w} -46`} />; })}</g>; };
const LaRoi: React.FC<{ c: string; n?: number }> = ({ c, n = 7 }) => { const f = useCurrentFrame(); return <g>{Array.from({ length: n }).map((_, i) => { const t = (f / (210 + i * 24) + r01(i, 31)) % 1; return <path key={i} transform={`translate(${r01(i, 32) * W + Math.sin(t * 9 + i) * 60} ${420 + t * 1300}) rotate(${t * 400 + i * 50})`} d="M-15 0 Q0 -11 15 0 Q0 11 -15 0Z" fill={c} stroke={LINE} strokeWidth={2} />; })}</g>; };
const Gach: React.FC<{ d: string; toi?: boolean }> = ({ d, toi }) => { const id = useUid(); return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={toi ? "#7A3426" : "#D8664A"} stroke={LINE} strokeWidth={6} /><g clipPath={`url(#${id})`} stroke={LINE} strokeWidth={3} opacity={0.35}>{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M0 ${1130 + i * i * 4 + i * 22} H1080`} />)}{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${700 + (i - 7) * 70} 1100 L${620 + (i - 7) * 190} 1920`} />)}</g></g>; };

/* ---------- 1. MẢNH ĐẤT nhìn từ bên kia đường ---------- */
export const Dat: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), m = MAU[g], f = useCurrentFrame(), dem = g === "dem";
  return (
    <g>
      <Troi g={g} /><DayNui g={g} y={1080} k={1.15} />
      <rect y={1060} width={W} height={300} fill={m.dat[0]} /><path d="M0 1060 Q300 1040 560 1062 Q820 1080 1080 1056" stroke={LINE} strokeWidth={5} fill={m.dat[0]} /><Co y={1120} c={m.la[1]} n={9} />
      {has("quan") && <Quan x={800} y={1240} s={1.02} dem={dem} />}{has("xay") && <DenDo x={760} y={1250} s={0.86} xay />}{has("den") && <DenDo x={775} y={1255} s={0.9} dem={dem} />}{has("do") && <DenDo x={760} y={1255} s={0.86} do_ />}
      <CayDa x={196} y={1212} s={0.56} g={g} />
      {has("huong") && <g>{[[200, 1290, 0.7], [330, 1300, 0.8], [440, 1280, 0.6], [120, 1306, 0.6]].map(([x, y, s], i) => <Huong key={i} x={x} y={y} s={s} n={6} />)}</g>}
      {has("mo") && <Mo x={330} y={1310} s={0.72} />}
      {has("ban") && <BienBan x={470} y={1330} s={0.9} />}
      {has("khach") && <g>{([["k1", 90, 1330, 300], ["k5", 214, 1350, 320], ["k6", 350, 1330, 300], ["k3", 474, 1352, 310], ["k2", 590, 1330, 300], ["k8", 860, 1340, 300], ["k7", 980, 1352, 320]] as [string, number, number, number][]).map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} seed={i} back={i < 5} p={i % 2 ? "bow" : "hold"} />)}</g>}
      {has("vatlieu") && <g><path d="M560 1340 Q640 1250 740 1340Z" fill="#E2C48A" stroke={LINE} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={890 + (i % 3) * 50} y={1310 - Math.floor(i / 3) * 28} width={46} height={26} fill="#C8583A" stroke={LINE} strokeWidth={4} />)}</g>}
      {/* quốc lộ */}
      <path d="M0 1372 H1080 V1720 H0Z" fill={m.duong} stroke={LINE} strokeWidth={6} /><path d="M0 1388 H1080 M0 1702 H1080" stroke={m.vet} strokeWidth={9} />{Array.from({ length: 7 }).map((_, i) => <rect key={i} x={i * 190 - 40} y={1538} width={110} height={14} fill={m.vet} />)}
      {has("xe") && <><Xe x={chay(f)} y={1520} s={0.95} nhoe /><Xe x={W - chay(f, 1, 22)} y={1680} s={1.06} c="#3E8A8E" lat nhoe /></>}{has("do2") && <><Xe x={210} y={1500} s={0.72} /><Xe x={700} y={1500} s={0.72} c="#E8B23A" /></>}
      {has("xetai") && <g transform="translate(620 1520)"><rect x={-230} y={-150} width={330} height={110} fill="#8A6238" stroke={LINE} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-250 - i * 4} ${-160 - i * 24} H${80 + i * 10}`} stroke={LINE} strokeWidth={24} />)}{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-250 - i * 4} ${-160 - i * 24} H${80 + i * 10}`} stroke={["#B8322A", "#C8463A", "#A3281E", "#D0563E"][i]} strokeWidth={14} />)}<path d="M100 -40 V-190 H180 Q210 -180 220 -110 L236 -40Z" fill="#3E7EB8" stroke={LINE} strokeWidth={6} /><path d="M124 -168 H172 L190 -110 H124Z" fill="#B8E0EC" stroke={LINE} strokeWidth={5} />{[-150, 160].map((a) => <circle key={a} cx={a} cy={-34} r={36} fill="#26242C" stroke={LINE} strokeWidth={6} />)}</g>}
      <path d="M0 1722 H1080 V1920 H0Z" fill={m.dat[1]} stroke={LINE} strokeWidth={6} /><Co y={1850} c={m.la[1]} n={14} /><CotKm x={950} y={1800} s={1.05} />
      {dem && <><Quang x={640} y={760} r={520} c="#FF9A3C" /><path d="M640 1372 V740 H560" stroke={LINE} strokeWidth={16} fill="none" /></>}{!dem && <LaRoi c={m.la[2]} n={5} />}<Oi k={dem ? 0.6 : 0.28} />
    </g>
  );
};

/* ---------- 2. GỐC ĐA nhìn gần ---------- */
export const Da: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), m = MAU[g], f = useCurrentFrame(), toi = g === "dem" || g === "xuaDem";
  const cx = 360, cy = 1310, s = 1.02, na = { x: cx + RE_NA.x * s, y: cy + RE_NA.y * s };
  const z = has("gan") ? 1.5 : 1, px = has("phai") ? 760 : 430, py = 1330;
  const bong = interpolate(f, [16, 40, 95, 130], [0, 0.95, 0.85, 0.3], clamp);
  return (
    <g transform={z > 1 ? `translate(${px * (1 - z)} ${py * (1 - z)}) scale(${z})` : undefined}>
      <Troi g={g} /><DayNui g={g} y={1070} k={1.25} />
      <rect y={1050} width={W} height={870} fill={m.dat[0]} />
      {!has("xua") && !has("ke") && !has("xuaDem") && <><path d="M0 1062 H1080 V1118 H0Z" fill={m.duong} stroke={LINE} strokeWidth={5} /><path d="M0 1090 H1080" stroke={m.vet} strokeWidth={6} strokeDasharray="60 44" /></>}
      {(has("xua") || has("ke") || has("xuaDem")) && <path d="M1080 1080 Q820 1110 760 1200 Q700 1330 860 1480 Q980 1600 900 1920 H1080Z" fill={m.duong} stroke={LINE} strokeWidth={5} />}
      {has("den") && <><Gach d="M610 1140 H1080 V1920 H500 Q560 1700 640 1560 Q720 1400 610 1140Z" toi={toi} /><DenDo x={905} y={1190} s={0.84} dem={toi} bien={!has("khongBien")} /></>}{has("do") && <DenDo x={890} y={1180} s={0.74} do_ />}
      {has("quanXa") && <Quan x={850} y={1170} s={0.62} dem={toi} />}
      <path d={`M0 1500 Q300 1440 620 1520 Q860 1580 1080 1500 V1920 H0Z`} fill={m.dat[1]} opacity={has("den") ? 0 : 0.5} />
      <Co y={1190} c={m.la[1]} n={8} />
      <CayDa x={cx} y={cy} s={s} g={g} />
      {has("den") && !has("khongBien") && <g transform={`translate(${cx + 10} ${cy - 330})`}><path d="M-150 0 Q0 40 160 -6" stroke={LINE} strokeWidth={52} fill="none" /><path d="M-150 0 Q0 40 160 -6" stroke="#E0322A" strokeWidth={40} fill="none" /><path d="M10 30 L-16 150 M22 30 L54 140" stroke={LINE} strokeWidth={34} /><path d="M10 30 L-16 150 M22 30 L54 140" stroke="#E0322A" strokeWidth={24} /></g>}
      {has("huong") && <g>{[[150, 1470, 1.1], [300, 1500, 1.2], [470, 1480, 1.1], [600, 1440, 0.9], [60, 1500, 0.9]].map(([x, y, q], i) => <Huong key={i} x={x} y={y} s={q} n={7} />)}</g>}
      {has("batHuong") && <g><rect x={430} y={1452} width={230} height={26} rx={5} fill="#C8C0B0" stroke={LINE} strokeWidth={5} /><BatHuong x={545} y={1452} s={1.05} n={1} /></g>}
      {has("mo") && <Mo x={640} y={1500} s={1.05} ghe={!has("khongGhe")} />}
      {has("gui") && <GuiNa x={na.x + 70} y={na.y + 26} s={0.95} it={has("vet")} />}
      {has("na") && <><ellipse cx={na.x} cy={na.y + 14} rx={44} ry={10} fill="#000" opacity={0.3} />{!has("ke") && <Quang x={na.x} y={na.y - 20} r={toi ? 170 : 110} k={0.8} c="#FFD040" />}<Na x={na.x} y={na.y - 26} r={38} chin /></>}
      {has("khoi") && <><KhoiBo x0={1140} y0={1560} x1={470} y1={1390} k={toi ? 0.55 : 0.85} day={62} /><KhoiBo x0={1120} y0={1290} x1={520} y1={1330} k={toi ? 0.45 : 0.7} day={40} cong={18} /><KhoiBo x0={900} y0={1860} x1={420} y1={1440} k={toi ? 0.4 : 0.65} day={56} cong={40} /></>}
      {has("bong") && <g opacity={bong}><Quang x={na.x + 96} y={na.y - 120} r={330} c="#FFD24A" k={1.5} /><g style={{ filter: "blur(2.5px)" }}><Ng who="muoi" x={na.x + 96} y={na.y + 34} size={430} back p="idle" them={{ tap: undefined }} /></g></g>}
      {has("thang") && <><KhoiThang x={has("batHuong") ? 545 : na.x + 60} y={has("batHuong") ? 1270 : na.y - 90} h={1350} w={30} k={0.95} />{has("bong") && <g opacity={0.8}><KhoiThang x={na.x + 80} y={na.y + 60} h={760} w={64} /></g>}</>}
      {has("khachXua") && <g>{([["x1", 830, 1330, 330], ["x3", 960, 1420, 370]] as [string, number, number, number][]).map(([w, x, y, q], i) => <Ng key={i} who={w} x={x} y={y} size={q} seed={i} p="hold" e="sad" />)}</g>}
      {toi && !has("xuaDem") && <Quang x={1000} y={620} r={760} c="#FF9A3C" k={0.7} />}
      {!toi && <LaRoi c={g === "xua" ? m.la[2] : g === "ke" ? "#FFF0A8" : m.la[2]} n={has("ke") ? 14 : 7} />}{has("ke") && Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={(r01(i, 41) * W + f * 0.5) % W} cy={500 + r01(i, 42) * 1100 + Math.sin(f / 20 + i) * 20} r={4 + r01(i, 43) * 6} fill="#FFFBE0" opacity={0.7} />)}
      <Oi k={toi ? 0.62 : 0.3} />
    </g>
  );
};

/* ---------- 3. SÂN ĐỀN, mặt tiền ---------- */
export const San: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), m = MAU[g], f = useCurrentFrame(), dem = g === "dem";
  const vang = has("vang"), thao = has("thao"), z = has("gan") ? 1.5 : 1;
  return (
    <g transform={z > 1 ? `translate(${720 * (1 - z)} ${1240 * (1 - z)}) scale(${z})` : undefined}>
      <Troi g={g} /><DayNui g={g} y={1100} k={1.1} /><Gach d="M0 1090 H1080 V1920 H0Z" toi={dem} />
      <DenDo x={650} y={1320} s={1.2} dem={dem} bien={!thao} />
      <CayDa x={-170} y={1340} s={0.8} g={g} />
      {[[1046, 1260]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} V${y - 560}`} stroke={LINE} strokeWidth={14} /><path d={`M${x} ${y} V${y - 560}`} stroke="#E9C46A" strokeWidth={6} />{["#D8382A", "#F5B921", "#3E9A5A", "#F4F0E4", "#3E7EC8"].map((c, k) => <path key={c} d={`M${x} ${y - 556 + k * 50} q${40 + Math.sin(f / 9 + k + i) * 8} -10 ${84 + Math.sin(f / 9 + k) * 10} 6 v44 q-44 -14 -84 0Z`} fill={c} stroke={LINE} strokeWidth={3} />)}</g>)}
      {!vang && <g>{([["k7", 470, 1420, 330], ["k2", 600, 1400, 320], ["k6", 730, 1420, 330], ["k1", 860, 1400, 320], ["k3", 390, 1500, 370], ["k5", 960, 1500, 380], ["k8", 540, 1510, 370]] as [string, number, number, number][]).map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} seed={i} back={i < 4} p={i % 3 === 1 ? "hold" : "idle"} e="happy" />)}</g>}
      {!vang && <g transform="translate(150 1600)"><path d="M-6 0 V-330" stroke={LINE} strokeWidth={14} /><path d="M-190 -300 Q0 -470 180 -300 Q130 -330 90 -300 Q40 -336 -4 -300 Q-50 -336 -96 -300 Q-140 -330 -190 -300Z" fill="#E86A3A" stroke={LINE} strokeWidth={6} /><rect x={-150} y={-120} width={280} height={120} fill="#B8864A" stroke={LINE} strokeWidth={6} />{[-110, -50, 10, 70].map((a, i) => <g key={a}>{i % 2 ? <><Na x={a} y={-146} r={28} /><Na x={a + 34} y={-142} r={26} /></> : <g><rect x={a - 20} y={-200} width={40} height={80} fill="#D8382A" stroke={LINE} strokeWidth={4} /><path d={`M${a - 12} -200 v-40 M${a} -200 v-46 M${a + 12} -200 v-40`} stroke="#E9A43A" strokeWidth={6} /></g>}</g>)}<text x={-10} y={-44} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#FFF4D0" textLength={210}>HƯƠNG · NA</text></g>}
      {has("khoi") && <><KhoiBo x0={760} y0={1300} x1={30} y1={1430} k={0.95} day={64} /><KhoiBo x0={980} y0={1420} x1={10} y1={1500} k={0.75} day={70} cong={46} /><KhoiBo x0={620} y0={1230} x1={60} y1={1390} k={0.7} day={34} cong={16} /></>}
      {has("luHuong") && <g transform="translate(620 1470)"><path d="M-120 -120 H120 Q150 -50 90 0 H-90 Q-150 -50 -120 -120Z" fill="#C8922A" stroke={LINE} strokeWidth={7} /><path d="M-136 -132 H136 V-108 H-136Z" fill="#E9B43A" stroke={LINE} strokeWidth={6} /><Huong x={-40} y={-128} n={13} c={170} /><Huong x={50} y={-128} n={13} c={160} /></g>}
      {thao && <g transform="translate(390 1470) rotate(-7)"><rect x={-236} y={-60} width={472} height={120} rx={8} fill="#A3140F" stroke={VANG} strokeWidth={10} /><rect x={-244} y={-68} width={488} height={136} rx={10} fill="none" stroke={LINE} strokeWidth={5} /><text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill="#FFE27A" textLength={420} lengthAdjust="spacingAndGlyphs">CÔ MƯỜI MỎ BA</text></g>}
      {thao && <g><path d="M470 1330 L530 560 M560 1330 L604 560" stroke={LINE} strokeWidth={18} /><path d="M470 1330 L530 560 M560 1330 L604 560" stroke="#C8924E" strokeWidth={9} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${476 + i * 6.6} ${1250 - i * 80} h84`} stroke={LINE} strokeWidth={11} />)}</g>}
      {dem && <Quang x={620} y={900} r={620} c="#FF7A3C" k={0.8} />}<Oi k={dem ? 0.6 : 0.25} />
    </g>
  );
};

/* ---------- 4. HIÊN NHÀ ÔNG NHỠ ---------- */
export const Hien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), m = MAU[g], dem = g === "dem", f = useCurrentFrame();
  return (
    <g>
      <Troi g={g} /><DayNui g={g} y={1000} k={0.95} /><rect y={980} width={W} height={940} fill={m.dat[0]} /><CayDa x={900} y={1080} s={0.42} g={g} lat />
      {has("den") && <DenDo x={700} y={1070} s={0.34} dem={dem} />}
      <path d="M560 1070 Q760 1050 1080 1080 V1100 Q760 1080 560 1100Z" fill={m.la[1]} stroke={LINE} strokeWidth={4} /><Co y={1130} c={m.la[1]} n={7} />
      {/* rào tre */}
      {Array.from({ length: 8 }).map((_, i) => <g key={i}><rect x={600 + i * 66} y={1090 - (i % 2) * 14} width={18} height={150} fill="#C8A860" stroke={LINE} strokeWidth={4} /></g>)}<path d="M590 1130 H1080 M590 1196 H1080" stroke={LINE} strokeWidth={17} /><path d="M590 1130 H1080 M590 1196 H1080" stroke="#B8944E" strokeWidth={9} />
      {/* nhà trình tường, mái âm dương */}
      <rect x={-20} y={420} width={560} height={920} fill={dem ? "#7A5636" : "#D8A664"} stroke={LINE} strokeWidth={7} />{[560, 700, 840, 980, 1120].map((y) => <path key={y} d={`M0 ${y} q140 10 270 -4 t270 4`} stroke={dem ? "#5A3E28" : "#B8844A"} strokeWidth={5} fill="none" />)}
      <path d="M-20 430 L-20 210 H470 L640 430Z" fill={dem ? "#4A4048" : "#8A7A74"} stroke={LINE} strokeWidth={7} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${-10 + i * 40} 214 L${-20 + i * 54} 424`} stroke={LINE} strokeWidth={9} opacity={0.5} />)}<path d="M-20 430 H640 V462 H-20Z" fill="#6E4A2C" stroke={LINE} strokeWidth={6} />
      <path d="M560 462 V1330" stroke={LINE} strokeWidth={40} /><path d="M560 462 V1330" stroke="#8A5E38" strokeWidth={28} />
      <rect x={90} y={640} width={270} height={690} fill={dem ? "#FFC66A" : "#4A3222"} stroke={LINE} strokeWidth={7} /><path d="M90 640 L30 660 V1350 L90 1330Z M360 640 L424 660 V1350 L360 1330Z" fill="#9A6A3E" stroke={LINE} strokeWidth={6} />{!dem && <path d="M150 760 H300 V900 H150Z" fill="#7A2A1C" stroke={LINE} strokeWidth={5} opacity={0.8} />}
      {[438, 470, 502].map((x, i) => <g key={x}>{[0, 1, 2, 3].map((k) => <path key={k} transform={`translate(${x} ${500 + k * 42 + i * 16}) rotate(${k % 2 ? 14 : -14})`} d="M0 0 Q18 24 0 54 Q-18 24 0 0Z" fill="#F2B83A" stroke={LINE} strokeWidth={4} />)}</g>)}
      <path d="M40 540 q34 -34 68 0 q-34 26 -68 0Z" fill="#C8A05A" stroke={LINE} strokeWidth={5} />
      {/* bậc cửa đá */}
      <path d="M-20 1330 H640 V1410 H-20Z" fill={dem ? "#6E665E" : "#C8BEAC"} stroke={LINE} strokeWidth={6} /><path d="M-20 1410 H700 V1500 H-20Z" fill={dem ? "#5E564E" : "#B0A694"} stroke={LINE} strokeWidth={6} /><path d="M80 1370 h90 M360 1360 h120 M200 1456 h160" stroke={LINE} strokeWidth={4} opacity={0.4} />
      <rect y={1500} width={W} height={420} fill={m.dat[1]} opacity={0.75} /><path d="M0 1500 H1080" stroke={LINE} strokeWidth={5} />
      {/* bó nan, rổ đan dở */}
      {!has("gon") && <g><g transform="translate(860 1650)">{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-150 + i * 8} ${i * 7} L${150 + i * 8} ${-50 + i * 7}`} stroke={LINE} strokeWidth={11} />)}{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-150 + i * 8} ${i * 7} L${150 + i * 8} ${-50 + i * 7}`} stroke={i % 2 ? "#E2C880" : "#C8DE9A"} strokeWidth={6} />)}</g><g transform="translate(150 1700)"><path d="M-110 -70 Q-90 40 0 44 Q90 40 110 -70Z" fill="#D8B466" stroke={LINE} strokeWidth={6} />{[-70, -30, 10, 50, 90].map((a) => <path key={a} d={`M${a - 10} -70 q0 60 10 104`} stroke="#9A7434" strokeWidth={5} fill="none" />)}{[-90, -50, 0, 50, 96].map((a) => <path key={a} d={`M${a} -70 q${a / 8} -40 ${a / 5} -66`} stroke={LINE} strokeWidth={7} fill="none" />)}</g></g>}
      {dem && <><Quang x={226} y={900} r={560} /><Quang x={1000} y={700} r={360} c="#FF9A3C" /></>}{has("quay") && <KhungQuay f={f} />}<Oi k={dem ? 0.58 : 0.25} />
    </g>
  );
};
/** khung ngắm máy quay điện thoại, vẽ đè cả khung */
export const KhungQuay: React.FC<{ f: number }> = ({ f }) => <g stroke="#FFF" strokeWidth={9} fill="none" strokeLinecap="round"><path d="M70 330 V220 H180 M1010 330 V220 H900 M70 1560 V1670 H180 M1010 1560 V1670 H900" />{f % 30 < 18 && <circle cx={440} cy={254} r={17} fill="#FF3A2A" stroke="none" />}<text x={474} y={272} fill="#FFF" stroke="none" fontFamily={FONT} fontWeight={800} fontSize={48}>{`0${Math.floor((f + 74 * 30) / 1800)}:${String(Math.floor((f + 74 * 30) / 30) % 60).padStart(2, "0")}`}</text></g>;

/* ---------- 5. DƯỚI MÁI QUÁN nhìn ra đường ---------- */
export const QuanTrong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), m = MAU[g], f = useCurrentFrame(), dem = g === "dem";
  return (
    <g>
      <Troi g={g} /><DayNui g={g} y={930} k={0.85} /><rect y={910} width={W} height={400} fill={m.dat[0]} /><CayDa x={250} y={1010} s={0.5} g={g} />{has("mo") && <Mo x={400} y={1070} s={0.5} />}
      <path d="M0 1090 H1080 V1290 H0Z" fill={m.duong} stroke={LINE} strokeWidth={6} /><path d="M0 1190 H1080" stroke={m.vet} strokeWidth={9} strokeDasharray="100 70" />
      {has("xe") && <><Xe x={chay(f, 0, 30)} y={1172} s={0.86} nhoe /><Xe x={W - chay(f, 1.6, 26)} y={1276} s={0.98} c="#3E8A8E" lat nhoe /></>}
      <rect y={1290} width={W} height={630} fill={dem ? "#5A5450" : "#C6BCA8"} /><path d="M0 1290 H1080" stroke={LINE} strokeWidth={6} />{[1360, 1450, 1570, 1730].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke={LINE} strokeWidth={3} opacity={0.25} />)}
      {/* mái tôn, cột, bóng đèn */}
      <path d="M0 0 H1080 V230 L0 270Z" fill="#3E6E8E" stroke={LINE} strokeWidth={6} />{Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M${i * 60} 0 V${268 - i * 2.2}`} stroke="#2A5068" strokeWidth={10} />)}{[56, 1024].map((x) => <g key={x}><rect x={x - 20} y={220} width={40} height={1110} fill="#A8783E" stroke={LINE} strokeWidth={6} /><path d={`M${x - 4} 300 V1300`} stroke="#7A5226" strokeWidth={4} /></g>)}
      <path d={`M700 240 q${Math.sin(f / 30) * 6} 60 ${Math.sin(f / 30) * 10} 110`} stroke={LINE} strokeWidth={5} fill="none" /><circle cx={700 + Math.sin(f / 30) * 10} cy={372} r={26} fill={dem ? "#FFE9A0" : "#F4F0E0"} stroke={LINE} strokeWidth={5} />{dem && <Quang x={700} y={372} r={560} />}
      <g transform="translate(860 300)"><path d="M-90 0 V60 M90 -6 V60" stroke={LINE} strokeWidth={5} /><rect x={-130} y={60} width={260} height={150} rx={6} fill="#F6E8B8" stroke={LINE} strokeWidth={6} /><g fontFamily={FONT} fontWeight={800} textAnchor="middle" fill="#C8382A"><text y={122} fontSize={42} textLength={210}>CƠM · PHỞ</text><text y={178} fontSize={32} fill={LINE}>25 nghìn</text></g></g>
      {/* bàn ghế nhựa */}
      {([[130, 1450, 0.72], [900, 1470, 0.76]] as number[][]).map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 0 V-110 M120 0 V-110" stroke={LINE} strokeWidth={18} /><rect x={-160} y={-140} width={320} height={36} rx={10} fill="#E05A3A" stroke={LINE} strokeWidth={6} /><rect x={-60} y={-206} width={44} height={66} rx={6} fill="#C8DCE4" stroke={LINE} strokeWidth={5} /><path d="M-52 -206 L-62 -262 M-38 -206 V-268 M-26 -206 L-14 -260" stroke="#C8A060" strokeWidth={7} /><path d="M20 -140 V-196 q0 -20 22 -20 t22 20 V-140Z" fill="#D8482E" stroke={LINE} strokeWidth={5} />{[-210, 210].map((a) => <path key={a} d={`M${a - 48} 30 L${a - 38} -62 H${a + 38} L${a + 48} 30`} fill="#3E7EB8" stroke={LINE} strokeWidth={6} />)}</g>)}
      {has("na") && <g transform="translate(250 1660)"><path d="M-150 0 L-110 -170 H110 L150 0" stroke={LINE} strokeWidth={20} fill="none" /><path d="M-150 0 L-110 -170 H110 L150 0" stroke="#A8783E" strokeWidth={10} fill="none" /><g>{[[-100, 1], [-36, 0], [30, 0], [96, 1], [-66, 0], [0, 1], [64, 0], [-30, 0], [34, 0]].map(([a, c], i) => <Na key={i} x={a} y={i < 4 ? -226 : i < 7 ? -274 : -318} r={40} chin={!!c} cuong={i > 4} />)}</g><path d="M-170 -216 Q-150 -130 -90 -126 H90 Q150 -130 170 -216Z" fill="#C8A05A" stroke={LINE} strokeWidth={7} /><path d="M-160 -186 H160 M-140 -154 H140" stroke="#8A6830" strokeWidth={6} />
        <g transform="translate(0 -480) rotate(-3)"><rect x={-190} y={-96} width={380} height={176} rx={8} fill="#3A4A44" stroke="#A8783E" strokeWidth={14} /><rect x={-198} y={-104} width={396} height={192} rx={10} fill="none" stroke={LINE} strokeWidth={5} /><g fontFamily={FONT} fontWeight={800} fontStyle="italic" textAnchor="middle" fill="#FFF6DC"><text y={-24} fontSize={48} textLength={300}>Ai đói cứ lấy</text><text y={46} fontSize={52} textLength={250} fill="#FFE07A">một quả</text></g><path d="M-6 84 V170" stroke={LINE} strokeWidth={12} /></g></g>}
      <Oi k={dem ? 0.55 : 0.28} />
    </g>
  );
};

/* ---------- 6. HỒI TƯỞNG: đường núi, đoàn người gồng gánh ---------- */
const DOAN: [string, number, number, number][] = [["x5", 760, 1190, 190], ["x2", 690, 1220, 205], ["x4", 640, 1250, 150], ["x1", 560, 1290, 250], ["x7", 440, 1350, 290], ["x6", 370, 1395, 215], ["x3", 270, 1450, 350]];
export const Xua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), m = MAU[g], f = useCurrentFrame();
  return (
    <g>
      <Troi g={g} /><DayNui g={g} y={1120} k={1.5} />
      <path d="M0 1080 Q400 1020 700 1100 Q900 1140 1080 1090 V1920 H0Z" fill={m.dat[0]} stroke={LINE} strokeWidth={6} />
      <path d="M850 1096 Q800 1150 640 1200 Q380 1290 220 1420 Q60 1580 40 1920 H1010 Q960 1700 760 1560 Q620 1450 720 1330 Q800 1240 900 1190 Q960 1150 930 1100Z" fill={m.duong} stroke={LINE} strokeWidth={6} />{[[700, 1220], [500, 1330], [420, 1500], [560, 1640], [300, 1760], [700, 1800]].map(([x, y], i) => <path key={i} d={`M${x} ${y} h${50 + i * 8}`} stroke={m.dat[1]} strokeWidth={8} strokeLinecap="round" />)}
      <Co y={1180} c={m.la[1]} n={10} />
      {/* lau, bụi na bên đường */}
      {[[960, 1420, 1], [1040, 1560, 1.3], [40, 1320, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V-120 M0 -40 L-50 -110 M0 -60 L54 -130" stroke={LINE} strokeWidth={14} /><path d="M0 0 V-120 M0 -40 L-50 -110 M0 -60 L54 -130" stroke={m.than[1]} strokeWidth={7} />{[[-56, -130], [0, -170], [56, -150], [-20, -110], [30, -100]].map(([a, b], k) => <path key={k} transform={`translate(${a} ${b})`} d="M-58 10 Q-66 -44 -10 -50 Q50 -56 60 0 Q30 40 -58 10Z" fill={m.la[1 + (k % 2)]} stroke={LINE} strokeWidth={5} />)}<Na x={-30} y={-86} r={17} /><Na x={36} y={-116} r={16} /></g>)}
      {has("doan") && DOAN.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x - ((f * (0.3 + i * 0.05)) % 90)} y={y + Math.abs(Math.sin(f / 7 + i)) * -5 + ((f * 0.12 * (1 + i * 0.1)) % 30)} size={s} seed={i} p={DM[w].prop === "ganh" ? "hold" : DM[w].prop ? "hold" : "idle"} e="sad" flip />)}
      {has("ke") && Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={(r01(i, 41) * W + f * 0.6) % W} cy={420 + r01(i, 42) * 1200 + Math.sin(f / 20 + i) * 22} r={4 + r01(i, 43) * 7} fill="#FFFBE0" opacity={0.75} />)}
      {has("xua") && [0, 1, 2].map((i) => <ellipse key={i} cx={((i * 420 + f * 0.8) % 1500) - 200} cy={1080 + i * 60} rx={340} ry={46} fill="#EDE4CC" opacity={0.3} style={{ filter: "blur(22px)" }} />)}<Oi k={0.35} />
    </g>
  );
};
/* ---------- 7. HỒI TƯỞNG: sân nhà mười anh em ---------- */
export const NhaXua: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), m = MAU.xua, f = useCurrentFrame();
  const AE: [string, number, number, number][] = [["anh79", 110, 1530, 560], ["x5", 215, 1500, 520], ["x7", 318, 1530, 520], ["me79", 415, 1500, 490], ["x2", 510, 1530, 490], ["x1", 605, 1500, 470], ["x7", 700, 1530, 450], ["x6", 790, 1500, 420], ["x4", 875, 1530, 400]];
  return (
    <g>
      <Troi g="xua" /><DayNui g="xua" y={1050} k={1.3} /><rect y={1030} width={W} height={890} fill={m.dat[0]} />
      <rect x={150} y={640} width={780} height={620} fill="#B4A488" stroke={LINE} strokeWidth={7} /><path d="M70 660 L230 400 H850 L1010 660Z" fill="#8A8274" stroke={LINE} strokeWidth={7} />{Array.from({ length: 17 }).map((_, i) => <path key={i} d={`M${246 + i * 37} 404 L${100 + i * 55} 654`} stroke={LINE} strokeWidth={6} opacity={0.35} />)}{[760, 880, 1000, 1130].map((y) => <path key={y} d={`M154 ${y} q200 10 390 -4 t382 4`} stroke="#94846A" strokeWidth={5} fill="none" />)}
      <rect x={430} y={810} width={220} height={450} fill="#4A4238" stroke={LINE} strokeWidth={6} />{[230, 740].map((x) => <g key={x}><rect x={x} y={840} width={120} height={150} fill="#5E564A" stroke={LINE} strokeWidth={6} /><path d={`M${x + 40} 840 v150 M${x + 80} 840 v150`} stroke={LINE} strokeWidth={6} /></g>)}
      <path d="M0 1260 H1080" stroke={LINE} strokeWidth={6} /><rect y={1260} width={W} height={660} fill={m.dat[1]} opacity={0.6} /><g transform="translate(990 1420)"><path d="M-80 0 Q-110 -90 -60 -150 H60 Q110 -90 80 0Z" fill="#8A7A66" stroke={LINE} strokeWidth={6} /><ellipse cy={-150} rx={62} ry={16} fill="#6E8088" stroke={LINE} strokeWidth={5} /></g>
      {has("dan") && AE.map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} seed={i} e={i % 3 ? "neutral" : "happy"} them={{ prop: "none", headwear: undefined, child: i > 6 || undefined }} />)}
      {has("vai") && <g><path d="M40 760 Q540 830 1060 740" stroke={LINE} strokeWidth={7} fill="none" /><path d={`M170 782 Q330 810 480 806 L${492 + Math.sin(f / 16) * 14} 1130 Q330 1160 ${168 + Math.sin(f / 16) * 10} 1110Z`} fill="#F6C32C" stroke={LINE} strokeWidth={6} />{[230, 300, 370, 430].map((x) => <path key={x} d={`M${x} 800 q${Math.sin(f / 16) * 10} 160 ${Math.sin(f / 16) * 12} 330`} stroke="#C8921A" strokeWidth={6} fill="none" />)}<path d="M180 800 h20 M462 822 h18" stroke={LINE} strokeWidth={16} /></g>}
      <LaRoi c="#B0A680" n={5} /><Oi k={0.36} />
    </g>
  );
};
export { type Gio };
