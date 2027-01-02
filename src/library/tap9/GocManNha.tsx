import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { BanTreo, Bat, BatUp, Chan, Chieu, Chu, CuaChinh, Dep, DongHo, GachHoa, L, Mam, Muoi, NgoaiCua, NoiCom, Oi, Quang, r01, Tay, Tuong, Tuyp, useHas, type Luc } from "./GocManChung";
import { clampX, DA_MIEN, DA_NGOAT, LEN, BABA, Roi, useCum, useMocCuoi, useNoi, vach } from "./GocManNguoi";

/* GIAN NHÀ CHÍNH ven quốc lộ (nhà chị Miến): cửa chính giữa mở ra sân, cổng, quốc lộ; chạn bát trái; ban thờ treo phải; mâm cơm trên chiếu giữa nhà.
 * Người ngồi quanh mâm (xếp bằng): bà Ngoạt x 190 y 1560 · cậu x 345 y 1400 · CHỖ TRỐNG quay lưng ra cửa x 540 · Bi x 735 y 1400 · chị Miến x 900 y 1560. Bát thứ năm luôn ở giữa mâm phía cửa (540, 1335). */
const Gian: React.FC<{ g?: Luc; children?: React.ReactNode; toi?: boolean; den?: boolean; tuyp?: boolean; dep?: boolean; khongChan?: boolean; cong?: "dong" | "mo"; gio?: number; phut?: number }> = ({ g = "nhaNhem", children, toi, tuyp = true, dep, khongChan, cong, gio = 6, phut = 20 }) => <g>
  <Tuong y1={1120} toi={toi} /><GachHoa y0={1120} toi={toi} />
  <CuaChinh x={400} y={420} w={280} h={700} g={g} toi={toi} cong={cong} />
  {!khongChan && <Chan x={150} y={1150} s={0.86} toi={toi} dep={dep} />}
  <BanTreo x={900} y={520} s={0.82} /><DongHo x={150} y={330} s={0.9} gio={gio} phut={phut} />{!toi && tuyp && <Tuyp x={540} y={190} s={1} />}
  {/* lịch tờ, quạt cây, ti vi kệ thấp */}
  <g transform="translate(300 640)"><rect x={-46} y={-70} width={92} height={130} fill="#F4F0E4" stroke={L} strokeWidth={4} /><rect x={-46} y={-70} width={92} height={36} fill="#C8382A" stroke={L} strokeWidth={4} /><Chu x={0} y={38} s={56} a="middle" b={900} c="#2B2233">{g === "ngay" ? 21 : 9}</Chu></g>
  <g transform="translate(910 1130)"><path d="M-130 0 V-150 H130 V0Z" fill={toi ? "#2E2A34" : "#8A5A34"} stroke={L} strokeWidth={5} /><rect x={-100} y={-330} width={200} height={176} rx={10} fill="#2A2A32" stroke={L} strokeWidth={5} /><rect x={-86} y={-316} width={172} height={136} fill={toi ? "#141A24" : "#5A6E7A"} /><path d="M-70 -300 L-20 -190" stroke="#FFF" strokeWidth={8} opacity={0.2} /></g>
  {children}<Oi k={toi ? 0.6 : 0.28} c={toi ? "#050A16" : "#2A1408"} /></g>;
const CHIEU: [[number, number], [number, number], [number, number], [number, number]] = [[150, 1240], [930, 1240], [1120, 1760], [-40, 1760]];
type Mat = "mo" | "xuong" | "khoc" | "nham" | "to";
/** cả nhà quanh mâm. nam: trạng thái bát thứ năm · mat: hướng nhìn từng người */
const Bua: React.FC<{ nam?: "day" | "ca" | "het" | "up" | "khong"; e?: "neutral" | "sad"; mBa?: Mat; mCau?: Mat; mBi?: Mat; mMien?: Mat; cuiM?: number; noi?: number; tayBa?: React.ReactNode; ba?: React.ReactNode; cui?: number; gia?: boolean; an?: boolean }> = ({ nam = "day", e = "neutral", mBa = "xuong", mCau = "xuong", mBi = "xuong", mMien = "xuong", cuiM = 0, ba, cui = 0, gia, an = true }) => { const f = useCurrentFrame(), k = Math.sin(f / 40) * 1.5; return <g>
  <Chieu q={CHIEU} n={16} v="#3E7A58" c="#E2C884" />
  <Roi who={gia ? "cauGia" : "cau"} x={345} y={1410} s={1.22} xep e={e} mieng={e} mat={mCau} nhin={5} cui={cui} dau={4 + k * 0.3} t={[300, 1340]} p={[400, 1340]} gt={-1} gp={1} />
  <Roi who={gia ? "biLon" : "bi"} x={735} y={1410} s={gia ? 1.2 : 1.32} xep e={e} mieng={e} mat={mBi} nhin={-5} cui={cui * 0.4} dau={-4} t={[690, 1346]} p={[785, 1346]} gt={-1} gp={1} />
  <Mam x={540} y={1470} s={0.98} it />
  {nam !== "khong" && (nam === "up" ? <BatUp x={540} y={1392} s={0.86} /> : <Bat x={540} y={1400} s={0.86} com={nam === "het" ? 0 : 1} dua={nam !== "het"} ca={nam === "ca"} hoi={nam === "ca"} i={9} />)}
  <Bat x={352} y={1452} s={0.78} hoi={an} i={1} /><Bat x={728} y={1452} s={0.78} hoi={an} i={2} /><Bat x={330} y={1542} s={0.86} hoi={an} i={3} /><Bat x={752} y={1542} s={0.86} hoi={an} i={4} />
  {ba ?? <Roi who={gia ? "baGia" : "ngoat"} x={150} y={1640} s={1.5} xep e={e} mieng={e} mat={mBa} nhin={8} dau={5} cui={cui} t={[110, 1560]} p={[232, 1560]} gt={-1} gp={1} />}
  <Roi who={gia ? "mienGia" : "mien"} x={935} y={1640} s={1.5} xep e={e} mieng={e} mat={mMien} nhin={-8} dau={-5 - cuiM * 6} cui={cui + cuiM * 16} t={[846, 1560]} p={[986, 1560]} gt={-1} gp={1} />
</g>; };
const NhaBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Nha", variant), cuoi = useMocCuoi("Nha", variant, 90);
  // mam: bốn người, năm bát; bà nhìn cái bát thứ năm
  if (has("mam")) return <Gian><Bua mBa="mo" mCau="mo" mBi="xuong" mMien="xuong" /></Gian>;
  // goi: bà Ngoạt ngoảnh ra cửa gọi (nói)
  if (has("goi")) return <Gian><g transform="translate(0 0)"><Chieu q={CHIEU} n={16} v="#3E7A58" c="#E2C884" /><Mam x={640} y={1580} s={1.05} it /><Bat x={640} y={1500} s={1} dua i={9} /><Bat x={440} y={1560} s={0.9} hoi i={1} /><Bat x={840} y={1560} s={0.9} hoi i={2} /><Bat x={430} y={1660} s={0.96} hoi i={3} /><Bat x={860} y={1660} s={0.96} hoi i={4} />
    <Roi who="ngoat" x={270} y={1680} s={2.05} xep e="sad" mieng="neutral" mat="mo" nhin={10} dau={-7} o={noi} t={[190, 1560]} p={[430, 1390]} gt={-1} gp={-1} /><Muoi x={430} y={1390} s={0.62} r={38} com /><Roi who="ngoat" x={270} y={1680} s={2.05} xep chiTay khongT p={[430, 1390]} gp={-1} /></g></Gian>;
  // cui: chị Miến cúi xuống, không nuốt nổi (gần)
  if (has("cui")) { const c = interpolate(f, [0, 50], [0, 1], clampX); return <Gian><Chieu q={CHIEU} n={16} v="#3E7A58" c="#E2C884" /><Roi who="ngoat" x={150} y={1500} s={1.3} xep e="neutral" mat="mo" nhin={8} dau={4} t={[100, 1430]} p={[220, 1430]} gt={-1} gp={1} />
    <Mam x={330} y={1620} s={1.05} it /><Bat x={330} y={1545} s={0.95} dua /><Bat x={150} y={1610} s={0.86} hoi i={1} /><Roi who="mien" x={720} y={1690} s={2.1} xep e="sad" mieng="sad" mat="xuong" dau={-4 - c * 8} cui={c * 20} t={[610, 1560]} p={[830, 1560]} gt={-1} gp={1} /><Bat x={612} y={1590} s={1.05} com={0.8} /><Roi who="mien" x={720} y={1690} s={2.1} xep chiTay khongP t={[566, 1560]} gt={-1} /></Gian>; }
  // caNha: sau khi về: năm bát, bát thứ năm có cá, bốc hơi, không ai cúi mặt: mọi mắt nhìn cái bát
  if (has("caNha")) return <Gian g="chieu" gio={5} phut={30}><Quang x={540} y={1360} r={300} k={0.7} c="#FFE0A0" /><Bua nam="ca" e="sad" mBa="khoc" mCau="mo" mBi="mo" mMien="khoc" /></Gian>;
  // nho: hồi tưởng lời Quan: cả nhà cúi gằm, chỗ thứ năm trống, bát nguội
  if (has("nho")) return <Gian><Bua cui={12} e="sad" mBi="mo" /><rect x={-300} y={-300} width={1680} height={2600} fill="#1A2440" opacity={0.34} /></Gian>;
  // cam: bà Ngoạt nâng cái bát đã hết cơm, nói lời tiễn (gần)
  if (has("cam")) { const r = Math.sin(f / 2.4) * 2; return <Gian g="nhaNhem"><Chieu q={CHIEU} n={16} v="#3E7A58" c="#E2C884" /><Mam x={620} y={1680} s={1.1} it /><Roi who="ngoat" x={480} y={1720} s={2.5} xep e="sad" mieng="sad" mat="khoc" cui={6} dau={3} o={noi * 0.8} khongT khongP /><Bat x={490 + r} y={1540} s={1.5} com={0} /><Roi who="ngoat" x={480} y={1720} s={2.5} xep cui={6} chiTay t={[398 + r, 1506]} p={[582 + r, 1506]} gt={1} gp={-1} /></Gian>; }
  // sauUp: cả nhà nhìn cái bát úp
  if (has("sauUp")) return <Gian g="nhaNhem"><Bua nam="up" e="sad" mBa="khoc" mCau="xuong" mBi="xuong" mMien="khoc" an={false} /></Gian>;
  // bay: bảy năm sau: bốn bát, bốn người, trưa nắng, chỗ cửa trống
  if (has("bay")) return <Gian g="ngay" gio={11} phut={30}><Bua nam="khong" gia mBa="mo" mCau="xuong" mBi="mo" mMien="xuong" /></Gian>;
  // muoi: bà già cầm muôi đứng bên nồi cơm, tay dừng giữa chừng, nhìn ra cửa
  if (has("muoi")) { const k = interpolate(f, [0, 40], [0, 1], clampX); return <Gian g="ngay" gio={11} phut={20}><rect x={560} y={1380} width={520} height={400} fill="#8A5A34" stroke={L} strokeWidth={6} /><path d="M540 1360 H1110 V1396 H540Z" fill="#A87A4A" stroke={L} strokeWidth={6} /><NoiCom x={810} y={1366} s={1.15} mo hoi /><Roi who="baGia" x={330} y={1800} s={2} e="neutral" mieng="neutral" mat="mo" nhin={9} dau={-3} t={[230, 1510]} p={[590, 1240 - k * 30]} gt={-1} gp={-1} dai={84} khongP /><Muoi x={590} y={1240 - k * 30} s={0.95} r={64 - k * 18} com /><Roi who="baGia" x={330} y={1800} s={2} chiTay khongT p={[590, 1240 - k * 30]} gp={-1} dai={84} /></Gian>; }
  // giau: chị Miến ngồi thụp, dúi chiếc dép vào gầm chạn, ngoảnh ra sợ bị thấy
  if (has("giau")) { const k = interpolate(f, [10, 70], [0, 1], clampX); return <Gian g="som" gio={5} phut={40} tuyp={false} khongChan cong="dong"><Chan x={250} y={1560} s={1.5} /><Roi who="mien" x={680} y={1690} s={1.85} quy e="surprised" mieng="neutral" mat="to" tham nhin={k > 0.7 ? 9 : -9} dau={k > 0.7 ? 6 : -6} cui={10} t={[540 - k * 150, 1530]} p={[770, 1540]} gt={-1} gp={1} dai={92} khongT /><Dep x={500 - k * 190} y={1536} s={0.62} r={86} sy={0.6} bui /><Roi who="mien" x={680} y={1690} s={1.85} quy chiTay khongP t={[560 - k * 160, 1524]} gt={-1} dai={92} /></Gian>; }
  // huong: ba giờ hơn, bà Ngoạt thắp hương trước ban thờ, run (nói)
  if (has("huong")) return <g><Tuong y1={1300} toi /><GachHoa y0={1300} toi /><Quang x={540} y={700} r={760} k={0.55} c="#FF9A50" /><BanTreo x={690} y={760} s={1.55} /><Roi who="ngoat" x={350} y={1860} s={2.35} e="sad" mieng="neutral" mat="to" tham nhin={6} dau={4} o={noi} run={3} t={[388, 1470]} p={[428, 1474]} gt={-1} gp={1} khongT khongP /><Roi who="ngoat" x={350} y={1860} s={2.35} chiTay run={3} t={[330, 1480]} p={[372, 1484]} gt={1} gp={-1} /><g transform={`translate(${352 + Math.sin(f / 1.7) * 3} 1440)`}>{[-12, 0, 12].map((c) => <g key={c}><path d={`M${c * 0.5} 40 L${c} -150`} stroke={L} strokeWidth={9} /><path d={`M${c * 0.5} 40 L${c} -150`} stroke="#B8282A" strokeWidth={5} /><circle cx={c} cy={-152} r={7} fill="#FF8A3A" /></g>)}<Quang x={0} y={-152} r={120} k={0.9} c="#FF9A50" /></g><Oi k={0.55} c="#0A0610" /></g>;
  return <Gian g={cuoi > 1e6 ? "ngay" : "chieu"} />;
};

/* BẬC CỬA nhìn từ TRONG nhà ra, máy cúi xuống: nền gạch hoa phía dưới (trong nhà), bậc xi măng giữa khung, sân gạch, cổng, quốc lộ phía trên (ngoài đường). Dép nằm trên bậc, giữa y≈1130. */
const Bac: React.FC<{ g: Luc; children?: React.ReactNode; cong?: "dong" | "mo" }> = ({ g, children, cong = "dong" }) => { const som = g === "som"; return <g>
  <rect x={-300} y={-300} width={1680} height={1300} fill="#8A8A8A" /><NgoaiCua x={-60} y={-200} w={1200} h={1180} g={g} cong={cong} />
  {/* sân gạch gần, bậc xi măng, nền trong nhà */}
  <path d="M-300 800 H1380 V1000 H-300Z" fill={som ? "#A87058" : "#A86A50"} />{vach(4).map((_, i) => <path key={i} d={`M-300 ${815 + i * i * 14} H1380`} stroke="#7E4A38" strokeWidth={4} />)}{vach(12).map((_, i) => <path key={i} d={`M${60 + i * 88} 800 L${-60 + i * 110} 960`} stroke="#7E4A38" strokeWidth={4} />)}
  <path d="M-300 950 H1380 V1330 H-300Z" fill={som ? "#C8C4BC" : "#D0C6B0"} stroke={L} strokeWidth={7} /><path d="M-300 1330 H1380 V1400 H-300Z" fill="#9A9284" stroke={L} strokeWidth={6} /><path d="M-300 962 H1380" stroke="#FFF" strokeWidth={9} opacity={0.5} />{vach(16).map((_, i) => <ellipse key={i} cx={r01(i, 71) * 1100} cy={990 + r01(i, 72) * 320} rx={10 + r01(i, 73) * 30} ry={4 + r01(i, 74) * 8} fill="#8E8676" opacity={0.4} />)}<path d="M130 1000 q40 60 20 130 q-10 60 40 110" stroke="#8E8676" strokeWidth={4} fill="none" />
  <GachHoa y0={1400} />
  {/* cánh cửa gỗ hai bên */}{[-1, 1].map((k) => <g key={k} transform={k > 0 ? "translate(1080 0) scale(-1 1)" : undefined}><path d="M-300 -300 H96 V1420 L-300 1700Z" fill="#4E7A58" stroke={L} strokeWidth={8} /><path d="M-60 200 L62 200 V640 H-60Z M-60 760 H62 V1200 L-60 1260Z" fill="#345A3E" stroke={L} strokeWidth={5} /></g>)}
  {children}<Oi k={0.32} c="#1A1008" /></g>; };
const BacBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  // mot: MỘT chiếc (phải), dính bụi, mũi quay vào nhà (hướng xuống)
  if (has("mot")) return <Bac g="som"><Quang x={560} y={1130} r={330} k={0.6} c="#FFF0C8" /><Dep x={560} y={1130} s={1.15} r={176} sy={0.8} bui /></Bac>;
  // dat: tay chị Miến đặt chiếc thứ hai xuống cạnh chiếc đã có; đủ đôi, mũi vào nhà
  if (has("dat")) { const k = interpolate(f, [14, 62], [1, 0], clampX), y = 1130 + k * 330; return <Bac g="nhaNhem"><Dep x={650} y={1130} s={1.05} r={179} sy={0.8} trai /><Dep x={430} y={y} s={1.05 + k * 0.12} r={181} sy={0.8} bui /><g opacity={interpolate(f, [80, 100], [1, 0.0], clampX)}><Tay x={400} y={y + 190} s={0.9} r={6} da={DA_MIEN} ao={LEN} /></g></Bac>; }
  // doi: đủ đôi, mũi vào nhà
  if (has("doi")) return <Bac g="nhaNhem"><Quang x={540} y={1130} r={400} k={0.6} c="#FFE0A8" /><Dep x={650} y={1130} s={1.05} r={179} sy={0.8} trai /><Dep x={430} y={1130} s={1.05} r={181} sy={0.8} bui /></Bac>;
  // ra: sáng sau, đủ đôi, mũi đã quay RA đường (hướng lên), cổng mở
  if (has("ra")) return <Bac g="som" cong="mo"><Quang x={540} y={560} r={720} k={0.7} c="#FFE8C0" /><Dep x={430} y={1130} s={1.05} r={-2} sy={0.8} trai /><Dep x={650} y={1130} s={1.05} r={2} sy={0.8} bui /></Bac>;
  return <Bac g="ngay" />;
};

/* CẬN mâm cơm, bát, nồi gạo */
const MatMam: React.FC<{ children?: React.ReactNode; am?: boolean }> = ({ children, am }) => <g><rect x={-300} y={-300} width={1680} height={2600} fill="#C8AE72" /><Chieu q={[[-500, -200], [1580, -200], [1900, 2300], [-820, 2300]]} n={30} v="#3E7A58" c="#E2C884" /><ellipse cx={540} cy={1010} rx={680} ry={760} fill="#000" opacity={0.22} /><ellipse cx={540} cy={980} rx={670} ry={750} fill="#98A2A6" stroke={L} strokeWidth={10} /><ellipse cx={540} cy={970} rx={640} ry={715} fill="#CFD6D8" stroke="#A0A8AC" strokeWidth={8} /><path d="M20 560 Q160 300 460 276" stroke="#FFF" strokeWidth={26} fill="none" opacity={0.55} />{am && <Quang x={540} y={900} r={700} k={0.5} c="#FFE0A0" />}{children}<Oi k={0.36} c="#2A1408" /></g>;
const MamBg: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), f0 = f, moc = useMocCuoi("Mam", variant, 60), cum = useCum("Mam", variant);
  // xoi: tay bà xới cơm vào bát thứ năm, đặt đũa ở cuối
  if (has("xoi")) { const k = Math.min(1, f / 70), d = f > 78; return <MatMam><Bat x={210} y={760} s={1.7} hoi i={1} /><Bat x={870} y={760} s={1.7} hoi i={2} /><Bat x={540} y={1180} s={3.1} com={0.25 + k * 0.75} dua={d} />{!d && <g transform={`translate(${780 + Math.sin(f / 9) * 40} ${900 + Math.sin(f / 9) * 60})`}><Muoi x={0} y={0} s={1.5} r={-62} com={Math.sin(f / 9) < 0.2} /></g>}<Tay x={d ? 930 : 826 + Math.sin(f / 9) * 40} y={d ? 1090 : 930 + Math.sin(f / 9) * 60} s={1.5} r={-52} da={DA_NGOAT} ao={BABA} /></MatMam>; }
  // nguoi: năm bát: bốn bốc hơi, bát thứ năm (gần nhất, có đũa) nguội
  if (has("nguoi")) return <MatMam><Bat x={250} y={620} s={1.75} hoi i={1} /><Bat x={800} y={600} s={1.75} hoi i={2} /><Bat x={180} y={1010} s={1.95} hoi i={3} /><Bat x={890} y={990} s={1.95} hoi i={4} /><Bat x={530} y={1420} s={3.1} dua /><path d="M400 1210 Q520 1170 660 1210" stroke="#BFD0DC" strokeWidth={10} opacity={0.6} fill="none" /></MatMam>;
  // ca: tay bà gắp miếng cá kho đặt vào bát thứ năm
  if (has("ca")) { const k = interpolate(f, [30, 90], [0, 1], clampX), co = k >= 1, hx = 860 - k * 270, hy = 640 + k * 370; return <MatMam am><Bat x={210} y={720} s={1.7} hoi i={1} /><Bat x={540} y={1400} s={3.1} ca={co} hoi={co} /><g>{[0, 1].map((q) => <path key={q} d={`M${hx + 260} ${hy - 170 + q * 26} L${hx} ${hy + q * 14}`} stroke={L} strokeWidth={22} />)}{[0, 1].map((q) => <path key={q} d={`M${hx + 260} ${hy - 170 + q * 26} L${hx} ${hy + q * 14}`} stroke="#A8703A" strokeWidth={13} />)}{!co && <g transform={`translate(${hx - 10} ${hy + 8}) scale(2.6)`}><path d="M-32 0 Q-6 -20 30 -4 Q36 8 24 12 Q-6 18 -30 10Z" fill="#8A4420" stroke={L} strokeWidth={3.4} /><path d="M-20 0 Q0 -8 20 0" stroke="#D88A48" strokeWidth={3} fill="none" /></g>}</g><Tay x={hx + 250} y={hy - 150} s={1.4} r={-110} da={DA_NGOAT} ao={BABA} /></MatMam>; }
  // up: tay bà lật úp cái bát đã hết cơm xuống mâm; chạm mâm đúng lúc cụm phụ đề cuối bắt đầu (tiếng cạch)
  if (has("up")) { const f = f0 - moc + 60; const k = interpolate(f, [8, 46], [0, 1], clampX), h = interpolate(f, [46, 60], [1, 0], { ...clampX, easing: (t) => t * t }), j = f >= 60 && f < 70 ? Math.sin(f * 3) * (70 - f) * 0.7 : 0; return <MatMam am><Bat x={200} y={700} s={1.7} com={0.4} /><Bat x={880} y={700} s={1.7} com={0.4} /><ellipse cx={540} cy={1240} rx={210 - h * 50} ry={48 - h * 12} fill="#000" opacity={0.24 - h * 0.1} />
    {f >= 60 && f < 84 && [0, 1].map((q) => <ellipse key={q} cx={540} cy={1240} rx={220 + (f - 60) * 11 + q * 50} ry={54 + (f - 60) * 3 + q * 14} fill="none" stroke="#FFF" strokeWidth={6} opacity={(1 - (f - 60) / 24) * 0.7} />)}
    <g transform={`translate(${540 + j} ${1225 - h * 230 * (k < 1 ? 1 : 1)}) `}>{k < 0.5 ? <g transform={`scale(1 ${1 - k * 1.7})`}><Bat x={0} y={0} s={3} com={0} /></g> : <g transform={`scale(1 ${(k - 0.5) * 2})`}><BatUp x={0} y={0} s={3} /></g>}</g>
    {f < 92 && <g opacity={interpolate(f, [74, 92], [1, 0], clampX)}><Tay x={300 - (f > 66 ? (f - 66) * 7 : 0)} y={1150 - h * 230} s={1.45} r={58} da={DA_NGOAT} ao={BABA} /><Tay x={780 + (f > 66 ? (f - 66) * 7 : 0)} y={1150 - h * 230} s={1.45} r={-58} da={DA_NGOAT} ao={BABA} /></g>}</MatMam>; }
  // gao: bà đong gạo bằng ống bơ, năm vạch tay đếm; ống thứ năm
  if (has("gao")) { const n = Math.min(5, 1 + Math.floor(f / 24)), t = (f % 24) / 24, ng = n < 5 || f < 120 ? interpolate(t, [0.2, 0.55, 0.9], [0, 1, 0], clampX) : 0; return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#8A5A34" />{vach(9).map((_, i) => <path key={i} d={`M-300 ${120 + i * 230} Q540 ${100 + i * 230 + (i % 2) * 40} 1380 ${120 + i * 230}`} stroke="#6E4426" strokeWidth={8} fill="none" />)}<Quang x={300} y={300} r={800} k={0.6} c="#FFF0C0" />
    <ellipse cx={540} cy={1330} rx={400} ry={90} fill="#000" opacity={0.3} /><path d="M170 900 Q160 1300 260 1340 H820 Q920 1300 910 900Z" fill="#B8C0C4" stroke={L} strokeWidth={10} /><ellipse cx={540} cy={900} rx={372} ry={120} fill="#8E969A" stroke={L} strokeWidth={10} /><ellipse cx={540} cy={930 - n * 7} rx={320} ry={84} fill="#F4ECD6" stroke={L} strokeWidth={6} />{vach(40).map((_, i) => <ellipse key={i} cx={270 + r01(i, 81) * 540} cy={880 - n * 7 + r01(i, 82) * 96} rx={9} ry={4} fill="#D8CCA8" transform={`rotate(${i * 47} ${270 + r01(i, 81) * 540} ${880 - n * 7 + r01(i, 82) * 96})`} />)}
    {ng > 0.3 && vach(22).map((_, i) => <ellipse key={i} cx={560 - r01(i, 83) * 70} cy={600 + ((r01(i, 84) * 320 + f * 22) % 320)} rx={8} ry={4} fill="#FFF8E4" stroke="#B8A880" strokeWidth={1.4} />)}
    <g transform={`translate(660 520) rotate(${-20 - ng * 82})`}><rect x={-80} y={-110} width={160} height={220} rx={10} fill="#D8DEE0" stroke={L} strokeWidth={9} /><path d="M-80 -60 H80 M-80 60 H80" stroke="#98A2A6" strokeWidth={8} /><rect x={-80} y={-34} width={160} height={68} fill="#C8483A" /><ellipse cy={-110} rx={80} ry={24} fill="#F4ECD6" stroke={L} strokeWidth={8} /></g>
    <Tay x={760} y={540} s={1.5} r={-76} da="#D0A27E" ao="#6A5A78" />
    {/* năm vạch phấn đếm số bơ gạo trên vách bếp */}{vach(n).map((_, i) => <path key={i} d={i === 4 ? "M130 420 L390 330" : `M${160 + i * 62} 300 L${152 + i * 62} 450`} stroke="#FFF6E0" strokeWidth={15} strokeLinecap="round" />)}
    <Oi k={0.4} c="#2A1408" /></g>; }
  return <MatMam am={cum.length > 99} />;
};
export const NHA: Record<string, BgTap> = {
  gocManNha: { label: "Gian nhà chính ven quốc lộ: cửa xanh lá mở ra cổng, chạn bát, ban thờ treo, mâm cơm trên chiếu", variants: { mam: "bốn người, năm bát", goi: "bà gọi ra cửa", cui: "chị Miến cúi mặt", nho: "cả nhà cúi gằm (Quan kể)", caNha: "bữa cơm tiễn, bát thứ năm có cá", cam: "bà nâng bát đã hết cơm", sauUp: "cả nhà nhìn bát úp", bay: "bảy năm sau: bốn bát", muoi: "bà già cầm muôi dừng tay", giau: "chị Miến giấu dép gầm chạn", huong: "đêm: bà thắp hương", noi: "mở miệng theo giọng" }, render: (v) => <NhaBg variant={v} /> },
  gocManBac: { label: "Bậc cửa nhìn từ trong nhà ra (mũi dép xuống = vào nhà, lên = ra đường)", variants: { mot: "một chiếc dép phải, mũi vào", dat: "đặt đủ đôi", doi: "đủ đôi, mũi vào", ra: "đủ đôi, mũi ra đường" }, render: (v) => <BacBg variant={v} /> },
  gocManMam: { label: "Cận mâm cơm, bát, nồi gạo", variants: { xoi: "xới bát thứ năm", nguoi: "bốn bát bốc hơi, bát thứ năm nguội", ca: "gắp cá vào bát thứ năm", up: "úp bát (chạm mâm khung 60)", gao: "đong năm bơ gạo" }, render: (v) => <MamBg variant={v} /> },
};
