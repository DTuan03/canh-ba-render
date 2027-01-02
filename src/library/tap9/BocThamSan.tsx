import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanCo, Bui, CanhDao, CanhRoi, CayDa, Chieu, DayDen, DenLang, DenLong, DenPin, DTMan, gioOf, HoiTuong, Khoi, len, LN, MamOan, MayQuay, Oi, P, Phieu, Quang, R, r01, SanGach, ThungKinh, Tien, toiOf, Troi, useHas, vach, XeMay, XomXa, type Gio } from "./BocThamChung";
import { Dam, HONG_D, KhanMat, Ng, Quat, Roi, useNoi, type P2 } from "./BocThamNguoi";

/* SÂN ĐỀN LÀNG đêm tiệc Cô (bocThamSan), đứng giữa sân nhìn vào đền:
 *   ĐỀN gạch trần ở hậu cảnh, cửa giữa mở sáng hồng; CÂY ĐA bên trái; đèn lồng hồng và dây bóng đèn giăng ngang;
 *   CHIẾU HẦU trải trước cửa đền, BAN CÔ (gương lược, nón, lọ đào) ở mép trong chiếu; THÙNG KÍNH trên kệ sơn đỏ giữa chiếu;
 *   XE MÁY GIẢI thắt nơ đỏ đỗ bên phải sân, trên bục gỗ phủ thảm.
 * Hai cỡ cảnh: XA (mặc định, cả sân) và GAN (giữa chiếu, người to) – biến thể "gan". */

const DAM_T: [string, number, number, number][] = [["k1", 40, 1250, 420], ["k3", 150, 1240, 400], ["k5", 250, 1260, 420], ["k2", 10, 1400, 560], ["k6", 140, 1420, 580], ["k7", 60, 1600, 700]];
const DAM_P: [string, number, number, number][] = [["k4", 850, 1250, 410], ["k8", 950, 1240, 420], ["k2", 1050, 1260, 420], ["k1", 1080, 1420, 580], ["k5", 960, 1410, 560], ["k6", 1040, 1610, 700]];

/** nền đêm tiệc chung: trời, xóm, đa, đền, đèn lồng, dây đèn, sân */
const NenDem: React.FC<{ g: Gio; k?: number; tat?: boolean }> = ({ g, k = 1, tat }) => { const toi = toiOf(g); return <g>
  <Troi g={g} y={1000} mx={830} my={260} /><XomXa g={g} y={980} />
  <CayDa x={110} y={1060} s={0.95 * k} g={g} />
  <DenLang x={560} y={1060} s={0.82 * k} g={g} />
  <CanhDao x={860} y={760} s={0.8} r={-10} toi={toi} />
  <SanGach y={1060} g={g} />
  {toi && <g><DayDen a={[-60, 420]} b={[560, 470]} v={50} n={10} tat={tat} /><DayDen a={[560, 470]} b={[1140, 420]} v={50} n={10} tat={tat} /><DayDen a={[-60, 620]} b={[1140, 620]} v={90} n={18} tat={tat} /></g>}
  {[[150, 560, 0], [400, 590, 1], [720, 590, 2], [960, 560, 3]].map(([x, y, i]) => <DenLong key={i} x={x} y={y} s={0.7} i={i} day={50} tat={!toi} />)}
</g>; };

/** bục xe giải: thảm đỏ, bục gỗ, chữ "GIẢI NHẤT" */
const BucXe: React.FC<{ x: number; y: number; s?: number; lat?: number; tho?: boolean; toi?: boolean; no?: boolean }> = ({ x, y, s = 1, lat = 0, tho, toi, no = true }) => <g transform={`translate(${x} ${y}) scale(${s})`}><P d="M-320 0 H320 L300 -40 H-300Z" f="#8A3A2A" w={6} /><P d="M-300 -40 H300 L290 -56 H-290Z" f="#C82A3A" w={5} /><g transform="translate(0 -56)"><XeMay x={0} y={0} s={0.95} lat={lat} tho={tho} toi={toi} no={no} /></g></g>;

const CXa: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "dem"), toi = toiOf(g), noi = useNoi("San", variant);
  const hoi = has("hoi"), namSau = has("namSau");
  const them = has("them"), xe = has("xe"), zoom = has("zoom");
  return <g><g transform={them ? "translate(560 1060) scale(1.75) translate(-560 -1060)" : zoom ? "translate(540 1330) scale(1.9) translate(-540 -1240)" : has("zoomTra") ? "translate(540 1600) scale(1.7) translate(-540 -1480)" : undefined}>
    <NenDem g={g} />
    {/* chiếu hầu, ban Cô */}
    {!namSau && <g><Chieu x={540} y={1380} w={760} h={250} toi={toi} /><BanCo x={540} y={1150} s={0.62} toi={toi} /></g>}
    {/* hầu dâng, cung văn, thanh đồng */}
    {has("hau") && <g><Ng who="hd1" x={330} y={1250} size={300} p="sit" seed={2} /><Ng who="hd2" x={750} y={1250} size={300} p="sit" flip seed={4} /><Ng who="cv" x={880} y={1330} size={330} p="sit" flip seed={6} /><Ng who="huyenPhu" x={540} y={1290} size={360} p="sit" seed={8} /><Quang x={540} y={1200} r={260} k={0.5} c="#FFB8D0" /></g>}
    {has("mua") && <g><Ng who="hd1" x={300} y={1260} size={300} p="sit" seed={2} /><Ng who="hd2" x={780} y={1260} size={300} p="sit" flip seed={4} /><Ng who="cv" x={900} y={1340} size={330} p="sit" flip seed={6} /></g>}
    {/* thùng kính trên kệ */}
    {!namSau && !has("khongThung") && !has("hau") && !has("mua") && <g><R x={480} y={1290} w={120} h={46} f="#8A2A2A" k={5} /><ThungKinh x={540} y={1300} s={0.48} toi={toi} /></g>}
    {/* xe giải bên phải */}
    {!namSau && !xe && <BucXe x={930} y={1430} s={0.55} toi={toi} />}
    {xe && <g><BucXe x={560} y={1640} s={1.15} toi={toi} />{has("ngoi") && <g><Ng who="se" x={470} y={1360} size={420} p="sit" e="happy" seed={3} /><Roi who="tu" x={860} y={1720} s={1.25} e="happy" mat="cuoi" nhin={-5} t={[760, 1420]} p={[900, 1560]} gt={-1} gp={-1} /></g>}</g>}
    {has("coBoc") && <g><Roi who="seKhan" x={430} y={1370} s={0.5} mat="bit" them={{ tap: "" }} /><Roi who="huyenTay" x={630} y={1380} s={0.62} t={[555, 1205]} gt={1} lat /><Ng who="kham" x={300} y={1370} size={300} e="surprised" seed={5} /></g>}
    {has("boc") && <g><Roi who="seKhan" x={450} y={1380} s={0.6} mat="bit" p={[545, 1205]} gp={-1} /><Ng who="kham" x={340} y={1360} size={330} e="happy" seed={5} /></g>}
    {/* đám đông */}
    {has("dam") && xe && <g><Dam ds={DAM_T.slice(0, 3).map(([w, x, y, k]) => [w, x, y + 160, k * 1.3] as [string, number, number, number])} e="happy" /><Dam ds={DAM_P.slice(0, 3).map(([w, x, y, k]) => [w, x, y + 160, k * 1.3] as [string, number, number, number])} e="happy" />{[["k6", 100, 1900, 900], ["k8", 1000, 1920, 920]].map(([w, x, y, k], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={k as number} back seed={i * 4} />)}</g>}
    {has("damP") && <Dam ds={DAM_P.filter((_, i) => i !== 0)} />}
    {has("dam") && !xe && <g><Dam ds={DAM_T} e={has("ngac") ? "surprised" : "neutral"} /><Dam ds={DAM_P.filter((_, i) => i !== 0)} e={has("ngac") ? "surprised" : "neutral"} /></g>}
    {has("lung") && <g>{[[60, 2000, "k6"], [260, 2040, "k2"], [480, 2010, "k7"], [700, 2050, "k1"], [920, 2010, "k5"], [1080, 2060, "k6"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={900} back seed={i * 3} />)}</g>}
    {has("mua") && <g><Roi who="huyen" x={540 + Math.sin(f / 30) * 40} y={1330} s={0.72} t={[470 + Math.sin(f / 18) * 20, 1050]} p={[640, 1120 + Math.sin(f / 14) * 30]} gt={-1} gp={1} ng={Math.sin(f / 22) * 5} /><g transform={`translate(${470 + Math.sin(f / 30) * 40 + Math.sin(f / 18) * 20} 1050)`}><Quat f={f} s={0.9} /></g><Quang x={540} y={1150} r={300} k={0.55} c="#FFB8D0" /></g>}
    {/* bà Mến, tôi ngồi mé chiếu; chị Mận cuối sân */}
    {has("men") && <g><Ng who="baMen" x={200} y={1440} size={330} p="sit" seed={3} /><Ng who="toi" x={110} y={1450} size={320} p="sit" seed={5} /></g>}
    {/* quay phim */}
    {has("quay") && <g><Roi who="k8" x={760} y={2120} s={1.9} t={[640, 1560]} p={[760, 1590]} gt={1} gp={1} nhin={-4} /><MayQuay x={680} y={1570} s={1.3} lat /><Quang x={600} y={1560} r={140} k={0.35} c="#FFE8E8" /></g>}
    {/* NĂM SAU: ngày, mâm oản chuối bày dài, trẻ con */}
    {namSau && <g><R x={140} y={1290} w={800} h={40} f="#8A4A2A" k={6} />{[200, 880].map((x) => <R key={x} x={x - 12} y={1330} w={24} h={90} f="#6A3420" k={5} />)}<P d="M130 1292 H950 L940 1350 H140Z" f="#E86A90" w={5} />{[260, 440, 620, 800].map((x, i) => <MamOan key={i} x={x} y={1290} s={0.62} />)}
      {has("phat") ? <g><Roi who="se" x={560} y={1640} s={1.05} e="neutral" mat="to" t={[470, 1400]} gt={1} p={[640, 1460]} /><MamOan x={640} y={1470} s={0.5} /><Ng who="b1" x={330} y={1700} size={420} e="happy" p="wave" seed={2} /><Ng who="b2" x={190} y={1740} size={400} e="happy" seed={4} /><Ng who="b3" x={820} y={1720} size={420} e="happy" p="wave" flip seed={6} /><g transform="translate(470 1400)"><P d="M-18 0 L0 -40 L18 0Z" f="#FFB8CC" w={4} /></g></g>
        : <g>{[["k3", 230, 1500, 420], ["k5", 380, 1520, 440], ["b1", 520, 1520, 340], ["k7", 700, 1510, 430], ["b2", 820, 1530, 330], ["k4", 950, 1500, 420]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} e="happy" p={i % 2 ? "idle" : "hold"} flip={(x as number) > 540} seed={i * 5} />)}</g>}<CanhRoi n={16} /></g>}
    {/* hồi tưởng: ba năm, Tú dắt xe xuống thềm */}
    {hoi && <g>{(has("ba") ? [0.25, 0.5, 1] : [1]).map((o, i) => <g key={i} opacity={o} transform={`translate(${(2 - i) * -90 * (has("ba") ? 1 : 0)} ${(2 - i) * -30 * (has("ba") ? 1 : 0)})`}><XeMay x={640} y={1640} s={0.8} toi={toi} /><Roi who="tu" x={430} y={1700} s={1.2} e="happy" mat="cuoi" t={[470, 1400]} p={[760, 1440]} gt={1} gp={-1} /></g>)}
      <Roi who="kham" x={210} y={1700} s={1.25} e="happy" mat="cuoi" p={[380, 1300]} gp={-1} />
      {has("ba") && <g>{[[90, 2040, "k3"], [960, 2060, "k5"]].map(([x, y, w], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={800} e="surprised" flip={i === 1} seed={i * 3 + 2} />)}</g>}<HoiTuong /></g>}
    {/* NGÀY: thầy trả tiền ở bàn dài */}
    {has("tra") && <g><R x={180} y={1420} w={720} h={36} f="#6A3420" k={6} /><P d="M170 1422 H910 L900 1490 H180Z" f="#F2EEE4" w={5} />{[260, 820].map((x) => <R key={x} x={x - 10} y={1490} w={20} h={80} f="#4A2416" k={5} />)}
      {vach(4).map((_, i) => <g key={i} transform={`translate(${300 + i * 40} ${1400 - i * 14})`}><R x={-60} y={-10} w={120} h={24} f={["#3A6A8A", "#8A3A3A", "#3A7A4A", "#7A6A3A"][i]} k={4} r={3} /></g>)}<Tien x={520} y={1405} s={0.8} r={-6} /><Tien x={580} y={1400} s={0.8} r={8} />
      <Roi who="khamCu" x={420} y={1720} s={1.2} e="sad" nhin={4} t={[480, 1410]} p={[560, 1406]} gt={1} gp={1} /><Ng who="xa" x={250} y={1700} size={560} e="neutral" seed={2} />
      {[["k1", 760, 1800, 640], ["k3", 900, 1830, 660], ["k5", 1040, 1860, 680]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} e="neutral" flip seed={i * 4} />)}</g>}
    </g>
    {has("ngay") && <Bui n={12} c="#FFF6E0" o={0.35} />}
    {toi && <Bui n={10} c="#FFC8DC" o={0.35} />}
    {has("ngoi") && <HoiTuong />}
    <Oi k={toi ? 0.5 : 0.22} />
    {noi > 2 && null}
  </g>;
};

/* ---------- GẦN: giữa chiếu ---------- */
const TH: P2 = [560, 1600];   // đáy giữa thùng kính (s 1.1)
const THS = 1.1;
const KHE: P2 = [TH[0] + 20 * THS, TH[1] - 208 * THS];
/** nền gần: đền to, cửa sáng, ban Cô, chiếu, kệ thùng */
const NenGan: React.FC<{ g: Gio; thung?: boolean; banTo?: boolean; n?: number; tilt?: number; tx?: number; ty?: number }> = ({ g, thung = true, banTo, n = 70, tilt = 0, tx = 0, ty = 0 }) => { const toi = toiOf(g); return <g>
  <Troi g={g} y={700} mx={900} my={170} /><g transform="translate(540 1040) scale(1.45) translate(-540 -1040)"><DenLang x={560} y={980} s={0.8} g={g} /></g>
  <CayDa x={-120} y={1060} s={1.2} g={g} />
  <SanGach y={1040} g={g} />
  {toi && <g><DayDen a={[-60, 300]} b={[1140, 300]} v={70} n={16} /><DenLong x={120} y={380} s={0.9} i={1} day={60} /><DenLong x={980} y={380} s={0.9} i={2} day={60} /></g>}
  <Chieu x={540} y={2100} w={1500} h={1000} toi={toi} />
  <BanCo x={540} y={1210} s={0.95} toi={toi} to={banTo} />
  {thung && <g><P d={`M${TH[0] - 140} ${TH[1] + 4} H${TH[0] + 160} L${TH[0] + 150} ${TH[1] + 70} H${TH[0] - 130}Z`} f="#8A2A2A" w={6} /><P d={`M${TH[0] - 150} ${TH[1] + 4} H${TH[0] + 170} V${TH[1] - 14} H${TH[0] - 150}Z`} f="#B83A3A" w={5} /><g transform={`translate(${tx} ${ty})`}><ThungKinh x={TH[0]} y={TH[1]} s={THS} n={n} tilt={tilt} toi={toi} /></g></g>}
</g>; };
/** đám người hai mép (gần, mờ tối) */
const VienNguoi: React.FC<{ e?: "neutral" | "surprised" | "angry"; it?: boolean; den?: boolean }> = ({ e = "neutral", it, den }) => { const f = useCurrentFrame(); return <g>{([["k1", 30, 1480, 640], ["k3", 1060, 1470, 620], ...(it ? [] : [["k6", 110, 1560, 720], ["k8", 990, 1580, 720]])] as [string, number, number, number][]).map(([w, x, y, s], i) => <Ng key={i} who={w} x={x} y={y} size={s} e={e} flip={x > 540} seed={i * 5 + 1} p={den ? "hold" : "idle"} />)}{den && [[110, 1180], [990, 1200], [40, 1100], [1060, 1110]].map(([x, y], i) => <g key={i}><DenPin x={x} y={y} r={x < 540 ? 30 : 150} dai={520} k={0.4 + 0.1 * Math.sin(f / 7 + i)} /></g>)}</g>; };
/** khăn đỏ rơi tự do: từ mắt (x,y) trượt xuống chiếu trong [a,b] khung */
const KhanRoi: React.FC<{ x: number; y: number; s: number; a: number; b: number; day: number }> = ({ x, y, s, a, b, day }) => { const f = useCurrentFrame(), u = len(f, a, b, 0, 1), xx = x + Math.sin(u * 6) * 30 * u, yy = y + (day - y) * u * u, r = u * 160; return <g transform={`translate(${xx} ${yy}) rotate(${r}) scale(${s * (1 - u * 0.1)} ${s * (1 - u * 0.5)}) translate(-100 -86)`}><KhanMat f={f} /></g>; };
/** khăn đỏ nằm trên chiếu */
const KhanNam: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><P d="M-90 0 Q-40 -16 0 -4 Q40 8 90 -6 L96 14 Q40 26 0 16 Q-40 4 -88 20Z" f="#D8262E" w={4} /><circle cx={6} cy={6} r={10} fill="#C01E26" stroke={LN} strokeWidth={3} /></g>;

const CGan: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), g = gioOf(has, "dem"), toi = toiOf(g), noi = useNoi("SanGan", variant);
  const go = has("go"), doc = has("doc");
  const tilt = doc ? len(f, 0, 30, 0, 104) : 0, tx = doc ? len(f, 0, 30, 0, -60) : 0, ty = doc ? len(f, 0, 30, 0, -190) : 0;
  return <g>
    <NenGan g={g} thung={!has("om") && !has("omMe") && !has("men")} banTo={has("banTo")} n={has("rong") ? 0 : doc ? Math.round(len(f, 10, 50, 70, 8)) : 70} tilt={tilt} tx={tx} ty={ty} />
    {/* phiếu đổ tràn chiếu */}
    {(doc || has("tran") || has("boi")) && <g>{vach(90).map((_, i) => { const u = doc ? len(f, 12 + (i % 30), 40 + (i % 30), 0, 1) : 1, x0 = TH[0] + 200, y0 = TH[1] - 160, x1 = 120 + r01(i, 71) * 840, y1 = 1640 + r01(i, 72) * 220; return u > 0 ? <Phieu key={i} x={x0 + (x1 - x0) * u} y={y0 + (y1 - y0) * u - Math.sin(u * 3.14) * 120} r={r01(i, 73) * 300 * u} s={1.5} gap={i === 17} /> : null; })}</g>}
    {/* ---- người ---- */}
    {(go || has("bia")) && <g>
      <Roi who="kham" x={190} y={1780} s={1.7} e="surprised" mat="to" nhin={5} t={[120, 1430]} p={[300, 1420]} gt={1} gp={-1} />
      <Roi who="se" x={400} y={1760} s={1.5} e="surprised" mat="to" nhin={4} t={[350, 1560]} p={[470, 1560]} gt={1} gp={-1} />
      <Roi who="huyenTay" x={790} y={1800} s={1.8} e="determined" o={noi} nhin={-5} t={[500, 1312]} gt={1} p={[930, 1360]} gp={-1} />
      <g transform="translate(930 1360)"><Quat f={f} s={1.1} /></g>
      <g transform="translate(490 1318) rotate(18)"><P d={`M0 0 Q-20 ${40 + Math.sin(f / 9) * 6} -6 ${90} M10 0 Q24 ${50 + Math.sin(f / 7) * 6} 20 100`} s="#D8262E" w={16} /><circle r={10} fill="#C01E26" stroke={LN} strokeWidth={3} /></g>
      <Quang x={640} y={1300} r={360} k={0.4} c="#FFC0D4" />
    </g>}
    {has("boc") && <g>
      <VienNguoi e="neutral" it />
      <Roi who="kham" x={780} y={1720} s={1.6} e="happy" mat="cuoi" nhin={-6} t={[700, 1480]} p={[860, 1480]} gt={1} gp={-1} />
      <Roi who="seKhan" x={400} y={1760} s={1.5} mat="bit" e="neutral" t={[340, 1560]} p={[KHE[0] - 30, KHE[1] + 40]} gt={1} gp={-1} />
    </g>}
    {has("buoc") && <g>
      <Roi who="seKhan" x={480} y={1760} s={1.5} mat="bit" e="neutral" t={[420, 1560]} p={[540, 1560]} gt={1} gp={-1} />
      <Roi who="kham" x={640} y={1700} s={1.6} e="happy" mat="cuoi" nhin={-6} t={[500, 1318]} p={[560, 1306]} gt={-1} gp={-1} tSau pSau />
    </g>}
    {has("tuot") && <g>
      <Roi who="se" x={480} y={1760} s={1.5} e="surprised" mat="to" t={[420, 1560]} p={[540, 1560]} gt={1} gp={-1} />
      <KhanRoi x={480} y={1324} s={1.5} a={14} b={40} day={1790} />
      <Roi who="kham" x={680} y={1700} s={1.6} e="surprised" mat="to" nhin={-6} t={[560, 1420 + len(f, 14, 40, 0, 120)]} p={[620, 1440 + len(f, 14, 40, 0, 120)]} gt={-1} gp={-1} />
    </g>}
    {has("run") && <g>
      <KhanNam x={400} y={1840} s={1.3} r={-8} />
      <Roi who="seKhan" x={430} y={1800} s={1.75} mat="bit" e="neutral" t={[370, 1600]} p={[500, 1600]} gt={1} gp={-1} />
      <Roi who="kham" x={720} y={1840} s={1.95} e="sad" mat="to" nhin={-7} dau={-6} t={[470, 1330]} p={[540, 1316]} gt={-1} gp={-1} run={5} />
      <path d="M440 1300 l-12 -8 M560 1290 l14 -10 M520 1350 l14 6" stroke="#FFE8F0" strokeWidth={4} opacity={0.5 + 0.5 * Math.sin(f)} />
    </g>}
    {has("chan") && <g>
      <Roi who="seKhan" x={380} y={1780} s={1.5} mat="bit" them={{ tap: "" }} e="surprised" t={[330, 1580]} p={[440, 1580]} />
      <KhanNam x={300} y={1860} s={1.2} r={10} />
      <Roi who="kham" x={210} y={1820} s={1.75} e="surprised" mat="to" nhin={6} t={[150, 1500]} p={[430, 1330]} gt={1} gp={1} />
      <Roi who="huyenTay" x={800} y={1820} s={1.85} e="determined" o={noi} nhin={-5} t={[520, 1330]} gt={1} p={[960, 1400]} gp={-1} />
      <g transform="translate(500 1330) rotate(-84)"><Quat f={0} s={1.3} khep /></g>
      <Quang x={700} y={1300} r={380} k={0.45} c="#FFC0D4" />
    </g>}
    {has("boc2") && <g>
      <Roi who="se" x={330} y={1760} s={1.5} e="surprised" mat="to" nhin={5} t={[270, 1560]} p={[390, 1560]} />
      <Roi who="huyenTay" x={790} y={1800} s={1.85} e="neutral" nhin={-6} dau={-6} t={[KHE[0] + 10, KHE[1] + 60 + len(f, 0, 30, -80, 0)]} gt={1} p={[930, 1380]} gp={-1} tSau />
      <g transform="translate(930 1380)"><Quat f={f} s={1.1} /></g>
    </g>}
    {has("gio") && <g>
      <VienNguoi e="surprised" />
      <Roi who="huyenTay" x={560} y={1820} s={1.85} e="determined" t={[400, 1600]} gt={1} p={[700, 940 + len(f, 0, 20, 300, 0)]} gp={-1} />
      <g transform={`translate(700 ${900 + len(f, 0, 20, 300, 0)}) rotate(${Math.sin(f / 15) * 3})`}><R x={-80} y={-70} w={160} h={100} f="#FFFFFF" k={5} r={3} /><path d="M-80 -20 H80" stroke="#E0D8CC" strokeWidth={3} /><Quang x={0} y={-20} r={220} k={0.6} c="#FFF8EC" /></g>
      <g transform="translate(400 1600)"><Quat f={f} s={1.0} /></g>
    </g>}
    {has("ha") && <g>
      <Ng who="hd1" x={200} y={1680} size={620} p="sit" e="surprised" seed={2} /><Ng who="hd2" x={900} y={1680} size={620} p="sit" e="surprised" flip seed={4} />
      <Ng who="huyenPhu" x={540} y={1840} size={1000} p="bow" e="neutral" seed={3} /><Quang x={540} y={1400} r={320} k={0.3} c="#FFC0D4" />
    </g>}
    {has("om") && <g>
      <Roi who="kham" x={560} y={1820} s={1.9} e="surprised" mat="to" nhin={3} t={[410, 1460]} p={[700, 1470]} gt={-1} gp={1} run={3} khongT khongP />
      <ThungKinh x={560} y={1600} s={1.1} toi={toi} />
      <Roi who="kham" x={560} y={1820} s={1.9} chiTay t={[440, 1450]} p={[690, 1460]} gt={-1} gp={1} run={3} />
      <VienNguoi e="angry" it />
    </g>}
    {doc && <g>
      <Roi who="se" x={380} y={1800} s={1.6} e="angry" mat="to" o={noi} nhin={5} t={[TH[0] + tx - 30, TH[1] + ty - 10]} p={[TH[0] + tx + 40, TH[1] + ty + 60]} gt={1} gp={1} />
    </g>}
    {has("omMe") && <g>
      <ThungKinh x={880} y={1500} s={0.85} n={0} toi={toi} /><Roi who="kham" x={880} y={1560} s={1.3} e="sad" mat="to" nhin={-4} t={[800, 1380]} p={[960, 1380]} gt={-1} gp={1} />
      <Phieu x={240} y={1860} r={20} s={1.6} /><Phieu x={700} y={1880} r={-30} s={1.6} /><Phieu x={980} y={1850} r={60} s={1.6} />
      {/* thúng xôi rơi */}<g transform="translate(150 1820) rotate(-30)"><P d="M-80 -40 Q-74 10 0 14 Q74 10 80 -40Z" f="#C8A060" w={6} /></g><ellipse cx={230} cy={1850} rx={60} ry={16} fill="#F4ECD8" stroke={LN} strokeWidth={4} />
      <Roi who="man" x={610} y={1880} s={1.75} quy e="sad" mat="khoc" o={noi} nhin={-5} dau={-8} khongT khongP />
      <Roi who="se" x={420} y={1820} s={1.5} e="cry" mat="khoc" nhin={4} t={[360, 1600]} p={[540, 1520]} gt={1} gp={-1} />
      <Roi who="man" x={610} y={1880} s={1.75} quy chiTay t={[360, 1500]} p={[470, 1560]} gt={1} gp={1} />
    </g>}
    {has("men") && <g><VienNguoi e="neutral" it /><Phieu x={300} y={1820} r={20} s={1.6} /><Phieu x={780} y={1840} r={-30} s={1.6} /><Phieu x={600} y={1880} r={70} s={1.6} gap /></g>}
    {has("den") && <VienNguoi e="surprised" den />}
    {toi && <Bui n={8} c="#FFC8DC" o={0.3} />}
    <Oi k={toi ? 0.45 : 0.2} />
  </g>;
};

/* ---------- XE GIẢI GẦN (đêm tiệc): Sẻ lật yên chỉ con thỏ, đèn điện thoại chĩa vào ---------- */
const CXe: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Xe", variant), lat = len(f, 0, 20, 10, 62);
  return <g>
    <Troi g="dem" y={900} mx={200} my={240} /><g transform="translate(540 980) scale(1.2) translate(-540 -980)"><DenLang x={300} y={980} s={0.8} g="dem" /></g><SanGach y={980} g="dem" vx={300} />
    <DayDen a={[-60, 360]} b={[1140, 330]} v={60} n={14} /><DenLong x={860} y={420} s={1} i={2} day={60} />
    {[["k2", 60, 1400, 640, "surprised"], ["k7", 1000, 1380, 620, "surprised"], ["k4", 180, 1240, 460, "neutral"], ["k5", 900, 1220, 440, "neutral"]].map(([w, x, y, s, e], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} e={e as "neutral"} p="hold" flip={(x as number) > 540} seed={i * 4} />)}
    <g transform="translate(560 1720)"><P d="M-560 0 H560 L520 -60 H-520Z" f="#8A3A2A" w={6} /><P d="M-520 -60 H520 L510 -84 H-510Z" f="#C82A3A" w={5} /><g transform="translate(40 -84)"><XeMay x={0} y={0} s={1.7} lat={lat} tho no={false} toi /></g></g>
    {/* nơ đỏ bị gạt rơi xuống bục */}<g transform="translate(860 1650) rotate(20) scale(0.9)"><P d="M0 0 Q-80 -70 -96 -14 Q-80 30 0 0Z M0 0 Q80 -70 96 -14 Q80 30 0 0Z" f="#E0202C" w={5} /><circle r={16} fill="#B81420" stroke={LN} strokeWidth={4} /></g>
    {[[150, 1140, 34], [980, 1120, 150], [60, 1000, 40], [1040, 960, 140], [300, 940, 60], [800, 920, 120]].map(([x, y, r], i) => <DenPin key={i} x={x} y={y} r={r} dai={620} k={0.35 + 0.08 * Math.sin(f / 6 + i)} />)}
    <Roi who="se" x={360} y={1760} s={1.55} e="angry" mat="to" o={noi} nhin={5} t={[300, 1560]} p={[505 + 40, 1325]} gt={1} gp={1} />
    <Quang x={420} y={1330} r={220} k={0.55} c="#FFF6DC" />
    <Oi k={0.45} />
  </g>;
};

/* ---------- CUỐI SÂN: chị Mận ôm thúng xôi, nhón chân, đám người che phía trước ---------- */
const CCuoi: React.FC<{ variant?: string }> = () => { const f = useCurrentFrame(); return <g>
  <Troi g="dem" y={900} mx={880} my={220} /><DenLang x={560} y={900} s={0.5} g="dem" /><CayDa x={180} y={930} s={0.6} g="dem" /><SanGach y={900} g="dem" />
  <DayDen a={[-60, 520]} b={[1140, 500]} v={60} n={16} />{[[200, 560, 0], [880, 560, 1]].map(([x, y, i]) => <DenLong key={i} x={x} y={y} s={0.6} i={i} day={40} />)}
  <Chieu x={560} y={1010} w={400} h={110} toi /><Quang x={560} y={900} r={260} k={0.5} c="#FFB8D0" />
  {[["k1", 260, 1300, 520], ["k7", 420, 1280, 500], ["k5", 580, 1290, 510], ["k6", 740, 1300, 520], ["k2", 900, 1310, 530], ["k6", 330, 1500, 760], ["k7", 560, 1510, 780], ["k1", 800, 1520, 790]].map(([w, x, y, s], i) => <Ng key={i} who={w as string} x={x as number} y={y as number} size={s as number} back seed={i * 3} />)}
  <g transform={`translate(0 ${Math.sin(f / 12) * 8 - 8})`}><Roi who="manKhan" x={150} y={1980} s={2.1} e="neutral" mat="mo" nhin={6} dau={-4} t={[90, 1520]} p={[260, 1520]} gt={1} gp={-1} /><g transform="translate(175 1560) scale(1.3)"><P d="M-90 -50 Q-84 10 0 14 Q84 10 90 -50Z" f="#C8A060" w={6} /><P d="M-92 -50 Q-60 -82 0 -78 Q60 -82 92 -50 Q0 -40 -92 -50Z" f="#5E9A4A" w={5} /><ellipse cx={-26} cy={-62} rx={40} ry={14} fill="#E8443A" stroke={LN} strokeWidth={4} /></g></g>
  <Oi k={0.5} /></g>; };

/* ---------- BÌA: Cô gỡ khăn đỏ khỏi mắt Sẻ trước thùng kính; mọi thứ chính trên y≈1130 ---------- */
const CBia: React.FC = () => <g><rect x={-400} y={-400} width={1880} height={2720} fill="#3E2A3E" /><g transform="translate(540 0) scale(0.86) translate(-540 -560)"><CGan variant="dem bia" /></g></g>;

export const SAN_BG: Record<string, BgTap> = {
  bocThamSan: { label: "Sân đền làng đêm tiệc Cô (cả sân): đền gạch trần, cây đa, đèn lồng hồng, dây bóng đèn, chiếu hầu + ban Cô, thùng phiếu kính, xe máy thắt nơ đỏ trên bục bên phải; người đứng y≈1250–1600", outdoor: true,
    variants: { dem: "đêm (mặc định)", ngay: "ngày", chieu: "chiều", noi: "người vẽ sẵn nói theo giọng cảnh", dam: "khách hai bên", ngac: "khách sững sờ", lung: "hàng người quay lưng sát ống kính", hau: "canh hầu: thanh đồng trùm khăn đỏ, hầu dâng, cung văn", mua: "giá Cô Chín múa quạt giữa chiếu", men: "bà Mến, tôi ngồi mé chiếu trái", boc: "Sẻ bịt mắt thò tay vào thùng, thầy đứng cạnh", coBoc: "giá Cô thò tay vào thùng, Sẻ đứng cạnh", quay: "ông khách giơ máy quay sát ống kính", hoi: "hồi tưởng (màu nâu): Tú dắt xe, thầy vỗ vai", ba: "(với hoi) ba lần chồng lên nhau, dân nhìn", namSau: "năm sau: không thùng, không xe, mâm oản chuối", phat: "(với namSau) Sẻ phát oản cho trẻ con", tra: "ngày: thầy (áo cũ) trả tiền ở bàn dài, cán bộ xã", khongThung: "không thùng", xe: "xe giải to giữa khung", ngoi: "(với xe) bé Sẻ sáu tuổi ngồi thử trên yên, cậu Tú đứng cạnh", them: "gần thềm đền (cho người đứng trước thềm)", zoom: "phóng gần giữa chiếu", zoomTra: "phóng gần bàn trả tiền", damP: "khách bên phải" }, render: (v) => <CXa variant={v} /> },
  bocThamSanGan: { label: "Giữa chiếu hầu đêm tiệc (gần): đền to sau lưng, ban Cô gương lược, thùng phiếu kính trên kệ đỏ ở giữa; người vẽ sẵn", outdoor: true,
    variants: { boc: "Sẻ bịt mắt thò tay vào thùng, thầy cười đứng sau", go: "Cô gỡ khăn khỏi mắt Sẻ, thầy sững (noi: Cô nói)", buoc: "thầy buộc khăn đỏ lên mắt Sẻ", tuot: "khăn tuột rơi xuống chiếu", run: "thầy buộc lần ba, tay run", chan: "Cô dùng cán quạt chặn tay thầy (noi)", boc2: "Cô thò tay vào thùng", gio: "Cô giơ cao tờ phiếu trắng, dân sững", boi: "người làng quỳ bới phiếu, giơ tờ trắng nhàu", ha: "chị Huyền cúi rạp dưới khăn đỏ, hầu dâng ngơ ngác", om: "thầy ôm chặt thùng, dân giận", doc: "Sẻ dốc ngược thùng, phiếu đổ tràn (noi)", tran: "phiếu tràn chiếu", omMe: "chị Mận quỳ ôm Sẻ, thầy ôm thùng rỗng phía sau (noi)", men: "phiếu tràn chiếu, không thùng (cho bà Mến đứng)", banTo: "tờ trắng đặt trên ban cạnh gương", rong: "thùng rỗng", den: "đèn điện thoại chĩa vào", ngay: "ngày", dem: "đêm (mặc định)", khongNguoi: "không người (cho nhân vật trong story)", noi: "người vẽ sẵn nói theo giọng cảnh" }, render: (v) => <CGan variant={v} /> },
  bocThamXe: { label: "Xe giải trên bục đêm tiệc (gần): Sẻ lật yên chỉ hình dán con thỏ, đèn điện thoại chĩa vào (noi: Sẻ nói)", outdoor: true, variants: { noi: "Sẻ nói" }, render: (v) => <CXe variant={v} /> },
  bocThamCuoi: { label: "Cuối sân đêm tiệc: chị Mận ôm thúng xôi nhón chân nhìn qua đầu người, chiếu hầu xa", outdoor: true, render: (v) => <CCuoi variant={v} /> },
  bocThamBia: { label: "Bìa: giá Cô gỡ khăn đỏ khỏi mắt bé Sẻ trước thùng phiếu kính, thầy Khảm sững (vẽ sẵn, dồn lên nửa trên)", outdoor: true, render: () => <CBia /> },
};
