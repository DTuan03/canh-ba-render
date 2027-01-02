import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ChaiRuaBat, DenDauThuyTinh } from "./BanhChungAff";
import { BanTay, L, Ng, VAI, type P2 } from "./BanhChungNguoi";
import { Banh, BepNoi, CapDo, Chu, Cui, DongCui, Hoi, kep, Lua, NamLat, Noi, NoiTren, Phu, S, Sang, VongNuoc } from "./BanhChungVat";

/* Tập "Nồi bánh chưng mười hai tiếng không chín" (C105): các góc máy TRONG BẾP và cận nồi. Nồi bánh là hình lặp, mỗi lần một góc:
 * mo1 nghiêng, nhúng tay · matGan cận mặt · nhom thổi lửa · lo nhìn từ miệng bếp · bung lửa liếm nồi · haiBoCon nhìn sau lưng · cat cắt đôi nồi · tren* nhìn thẳng xuống · doiMat nồi che nửa mặt · ngoi khuya một mình · thieng bố ngồi trên miệng nồi */
type V = string[];
const LR = { light: "#A67B5A", toi: "#7E5943" };
/** đổi điểm khung hình sang điểm trong người */
export const den = (x: number, y: number, s: number, flip = false) => (gx: number, gy: number): P2 => [((gx - x) / s) * (flip ? -1 : 1), (gy - y) / s];

/* ---------- nền bếp ---------- */
type LucBep = "sang" | "chieu" | "dem";
export const NenBep: React.FC<{ luc?: LucBep; cua?: "trai" | "phai" | ""; san?: number; ke?: boolean; cuaMo?: React.ReactNode }> = ({ luc = "dem", cua = "trai", san = 1300, ke = true, cuaMo }) => {
  const cx = cua === "phai" ? 790 : 50;
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={san + 200} fill={LR.light} />
      <path d={`M-200 -200 H1280 V420 Q900 620 540 470 Q200 620 -200 400Z`} fill="#4A342C" opacity={0.55} /><path d="M-200 -200 H1280 V190 Q880 330 540 230 Q200 330 -200 180Z" fill="#33231F" opacity={0.6} />
      {[[120, 620], [860, 540], [520, 800], [980, 960], [330, 1080]].map(([x, y], i) => <g key={i} fill="none" stroke="#8A6246" strokeWidth={5} opacity={0.8}><rect x={x} y={y} width={92} height={36} /><rect x={x + 46} y={y + 36} width={92} height={36} /></g>)}
      <rect x={-200} y={san} width={1480} height={900} fill="#76503C" /><path d={`M-200 ${san} H1280`} stroke={L} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-200 ${san + 60 + i * i * 26 + i * 50} H1280`} stroke="#63422F" strokeWidth={5} />)}
      {cua && <g {...S}><rect x={cx} y={san - 780} width={250} height={780} fill={luc === "dem" ? "#1B2650" : luc === "chieu" ? "#F0BE86" : "#DDE9E4"} />{cuaMo}<path d={`M${cx - 16} ${san} V${san - 796} H${cx + 266} V${san}`} fill="none" strokeWidth={26} /><path d={`M${cx - 16} ${san} V${san - 796} H${cx + 266} V${san}`} fill="none" stroke="#5A3A28" strokeWidth={17} /></g>}
      {ke && <g {...S} strokeWidth={4} transform={cua === "phai" ? "translate(-640 0)" : undefined}><rect x={720} y={560} width={300} height={20} fill="#5A3A28" />{[["#8E979E", 750, 70], ["#A85A40", 836, 54], ["#5E7540", 910, 84]].map(([c, x, h]) => <g key={x as number}><rect x={x as number} y={560 - (h as number)} width={62} height={h as number} rx={10} fill={c as string} /><rect x={(x as number) + 6} y={548 - (h as number)} width={50} height={14} rx={5} fill="#D9CBA6" /></g>)}<path d="M770 580 v70 M770 650 q-22 26 0 44 q22 -18 0 -44 M850 580 v54 M850 634 a24 24 0 1 0 1 0" fill="none" stroke={L} strokeWidth={8} /></g>}
    </g>
  );
};
/** góc rửa bát: chậu nhôm đầy bát và chai nước rửa bát; gốc = giữa chậu, sàn */
export const ChauBat: React.FC<{ x: number; y: number; s?: number; rung?: boolean; chai?: boolean }> = ({ x, y, s = 1, rung, chai = true }) => {
  const f = useCurrentFrame(), d = rung ? Math.sin(f * 2.1) * 3 : 0;
  return <g transform={`translate(${x + d} ${y}) scale(${s})`}><ellipse cy={4} rx={170} ry={18} fill="#000" opacity={0.25} />{[[-60, -112, -10], [10, -126, 6], [66, -108, 14], [-20, -98, 0]].map(([a, b, r], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${r})`} {...S} strokeWidth={4}><path d="M-50 0 Q-40 44 0 46 Q40 44 50 0Z" fill="#F6F2E6" /><ellipse rx={50} ry={13} fill="#E4DECE" /><path d="M-40 14 Q0 26 40 14" stroke="#4A78B8" fill="none" strokeWidth={3} /></g>)}<path d="M-150 -86 L-118 0 H118 L150 -86Z" fill="#B4BDC3" {...S} /><ellipse cy={-86} rx={150} ry={22} fill="none" {...S} />{chai && <ChaiRuaBat x={214} y={2} s={1.25} />}</g>;
};
export const GheCon: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 170, h = 90 }) => <g {...S}><path d={`M${x - w * 0.36} ${y - h + 10} L${x - w * 0.42} ${y} M${x + w * 0.36} ${y - h + 10} L${x + w * 0.42} ${y}`} stroke={L} strokeWidth={20} /><path d={`M${x - w * 0.36} ${y - h + 10} L${x - w * 0.42} ${y} M${x + w * 0.36} ${y - h + 10} L${x + w * 0.42} ${y}`} stroke="#8A5A3A" strokeWidth={11} /><rect x={x - w / 2} y={y - h} width={w} height={22} rx={6} fill="#A06C44" /></g>;
/** cổng gạch nhìn từ trong nhà ra, đêm trăng: gốc = giữa chân cổng */
export const CongXa: React.FC<{ x: number; y: number; s?: number; khep?: boolean; dem?: boolean }> = ({ x, y, s = 1, khep = true, dem = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    <rect x={-300} y={-120} width={190} height={120} fill={dem ? "#4A5478" : "#C9A884"} /><rect x={110} y={-120} width={190} height={120} fill={dem ? "#4A5478" : "#C9A884"} />
    {khep ? <g><rect x={-84} y={-200} width={82} height={200} fill={dem ? "#3A3048" : "#6E4A32"} /><rect x={2} y={-200} width={82} height={200} fill={dem ? "#3A3048" : "#6E4A32"} /></g> : <g><path d="M-84 -200 L-120 -180 V22 L-84 0Z M84 -200 L120 -180 V22 L84 0Z" fill={dem ? "#3A3048" : "#6E4A32"} /></g>}
    <rect x={-118} y={-240} width={36} height={240} fill={dem ? "#5E688E" : "#B8755A"} /><rect x={82} y={-240} width={36} height={240} fill={dem ? "#5E688E" : "#B8755A"} /><path d="M-140 -240 Q0 -330 140 -240Z" fill={dem ? "#343C62" : "#8E3A2C"} />
  </g>
);

const Mo1: React.FC<{ v: V }> = ({ v }) => {
  const bia = v.includes("bia"); // khung bìa: thu nhỏ, nâng lên cho lửa nằm trên dòng tên
  const f = useCurrentFrame(), x = 236, y = 1600, s = 2.7, P = den(x, y, s);
  const run = Math.sin(f * 1.5) * 2.2, rut = interpolate(f, [0, 40, 52], [0, 0, 1], kep);
  return (
    <g>
      {bia && <rect x={-200} y={1200} width={1480} height={1000} fill="#76503C" />}
      <g transform={bia ? "translate(100 -150) scale(0.82)" : undefined}>
      <NenBep cua="" />
      <DongCui x={760} y={1300} r={3} c={4} />
      <BepNoi x={660} y={1010} s={1.25} lua={260} />
      <Ng v="thieu" x={x} y={y} s={s} hip={[-14, -122]} co={[36, -240]} dau={[26, -46]} r={5} q={0.45} n={0.6} mat="surprised" sauT tT={P(330, 1250)} kT={1} tP={P(570 - rut * 26, 1004 - rut * 84 + run)} kP={1} cT={[-44, 0]} cP={[14, 0]} gT={-1} gP={-1} />
      {rut < 0.5 ? <VongNuoc x={570} y={1016} r={90} dep={0.24} /> : <g fill="#BFE0EC" stroke={L} strokeWidth={2}>{[0, 1, 2].map((k) => { const t = ((f + k * 11) % 33) / 33; return <ellipse key={k} cx={536 + k * 13} cy={950 + t * 66} rx={5} ry={9} opacity={1 - t * 0.4} />; })}</g>}
      </g>
      <Sang id="mo1" x={620} y={bia ? 880 : 1240} r={1240} toi={0.86} am={0.34} />
    </g>
  );
};

const MatGan: React.FC = () => {
  const f = useCurrentFrame(), x = 420, y = 2560, s = 5.2;
  return (
    <g>
      <NenBep cua="" ke={false} san={1700} />
      <g transform="translate(870 760)"><Noi x={0} y={0} s={1.35} nap="he" /><Hoi x={-60} y={-20} w={420} h={300} lanh n={8} o={0.6} /></g>
      <Ng v="thieu" x={x} y={y} s={s} hip={[0, -122]} co={[-4, -250]} q={-0.35} r={-3} n={0.3} mat="surprised" />
      <g fill="#CFE6F2" stroke={L} strokeWidth={3}>{[[250, 0], [560, 30], [470, 60]].map(([a, k]) => { const t = ((f + k) % 90) / 90; return <path key={a} d={`M${a} ${860 + t * 240} q-15 26 0 36 q15 -10 0 -36Z`} opacity={1 - t * 0.7} />; })}</g>
      <Sang id="mat" x={60} y={1500} r={1500} toi={0.88} am={0.5} mau="#FF7A2A" />
    </g>
  );
};

/* sáng ba mươi: cúi rạp thổi lửa */
const Nhom: React.FC = () => {
  const x = 250, y = 1560, s = 2.1, P = den(x, y, s);
  return (
    <g>
      <NenBep luc="sang" cua="phai" />
      <BepNoi x={700} y={960} s={1.2} lua={70} nap="kin" />
      <Ng v="thieu" x={x} y={y} s={s} hip={[-52, -58]} co={[52, -106]} dau={[46, -18]} r={20} q={0.75} n={0.3} mat="determined" ct tP={P(520, 1480)} kP={1} tT={P(410, 1545)} kT={-1} cT={[-74, 0]} cP={[-20, 0]} gT={-1} gP={-1} camP={<g transform="rotate(-14)"><rect x={-6} y={-6} width={96} height={14} rx={7} fill="#B9C07A" stroke={L} strokeWidth={3} /></g>} />
      <Hoi x={620} y={1380} w={300} h={900} n={9} o={0.4} /><Hoi x={820} y={1300} w={200} h={700} n={5} o={0.3} />
    </g>
  );
};

/* từ miệng bếp nhìn ra: lửa tiền cảnh, đáy nồi đen, mặt Thiệu cúi vào */
const Lo: React.FC = () => {
  const x = 540, y = 2130, s = 3.6, P = den(x, y, s);
  return (
    <g>
      <NenBep luc="chieu" cua="" ke={false} san={1500} />
      <Ng v="thieu" x={x} y={y} s={s} hip={[0, -122]} co={[0, -236]} dau={[0, -46]} n={0.9} mat="determined" tT={P(330, 1480)} kT={1} tP={P(760, 1470)} kP={-1} />
      <path d="M-200 -200 H1280 V470 Q1000 640 540 650 Q80 640 -200 470Z" fill="#1E1A22" {...S} strokeWidth={8} /><path d="M-100 380 Q300 560 540 566 Q800 560 1180 380" stroke="#4A444E" strokeWidth={10} fill="none" />
      {[-80, 890].map((k) => <g key={k} {...S} strokeWidth={7}>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={k + (i % 2) * 14} y={460 + i * 190} width={270} height={190} fill={["#8E4A34", "#7A3E2C"][i % 2]} />)}</g>)}
      <Cui x={360} y={1530} s={1.7} /><Lua x={540} y={1640} w={760} h={420} n={8} />
      <Sang id="lo" x={540} y={1340} r={1150} toi={0.7} am={0.36} />
    </g>
  );
};

const BepKhanh: React.FC = () => {
  const x = 400, y = 1600, s = 2.35, P = den(x, y, s);
  return (
    <g>
      <NenBep luc="chieu" cua="phai" />
      <DongCui x={30} y={1300} r={6} c={4} />
      <Ng v="khanh" x={x} y={y} s={s} q={0.5} mat="angry" r={-3} tT={P(330, 1240)} kT={1} tP={P(590, 1130)} kP={1} camP={<g transform="rotate(-38)"><rect x={-70} y={-12} width={170} height={24} rx={7} fill="#C6935E" stroke={L} strokeWidth={3} /><ellipse cx={100} rx={6} ry={12} fill="#E6C79A" stroke={L} strokeWidth={2} /></g>} />
      <g transform="translate(910 1330)"><BepNoi x={0} y={-320} s={0.92} lua={150} /></g>
      <Ng v="thieu" x={680} y={1660} s={1.9} back hip={[0, -52]} co={[10, -168]} bet tT={[-60, -80]} tP={[72, -96]} />
      <Sang id="bk" x={880} y={1350} r={1300} toi={0.55} am={0.26} />
    </g>
  );
};

/* lửa liếm thành nồi, Thiệu giơ tay che mặt */
const Bung: React.FC = () => {
  const x = 270, y = 1600, s = 2, P = den(x, y, s);
  return (
    <g>
      <NenBep luc="dem" cua="" />
      <BepNoi x={730} y={900} s={1.32} lua={430} />
      <Lua x={730} y={1500} w={560} h={330} n={8} seed={3} />
      <Ng v="thieu" x={x} y={y} s={s} hip={[-20, -112]} co={[-34, -236]} dau={[-10, -48]} r={-10} q={0.5} mat="angry" tT={P(180, 1290)} sauT kT={1} tP={P(330, 1010)} kP={1} cT={[-52, 0]} cP={[34, 0]} gT={-1} gP={-1} />
      <g>{Array.from({ length: 14 }).map((_, i) => <Tan key={i} i={i} />)}</g>
      <Sang id="bung" x={690} y={1150} r={1300} toi={0.8} am={0.5} />
    </g>
  );
};
const Tan: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), t = ((f * 1.4 + i * 19) % 120) / 120; return <circle cx={470 + ((i * 97) % 460) + Math.sin(f / 9 + i) * 30} cy={1300 - t * 1000} r={6 * (1 - t * 0.6)} fill="#FFC85A" opacity={1 - t} />; };

/* hai bố con ngồi quay lưng nhìn nồi */
const HaiBoCon: React.FC = () => (
  <g>
    <NenBep luc="dem" cua="" />
    <BepNoi x={540} y={800} s={1.1} lua={200} />
    <rect x={180} y={1530} width={660} height={34} rx={8} fill="#A06C44" {...S} /><path d="M230 1564 V1660 M790 1564 V1660" stroke={L} strokeWidth={24} />
    <Ng v="thieu" x={390} y={1640} s={2.3} back hip={[0, -46]} co={[2, -168]} dau={[4, -48]} khongChan tT={[-52, -86]} tP={[50, -86]} kT={1} kP={-1} />
    <Ng v="cu" x={680} y={1640} s={1.85} q={-0.9} n={-0.6} r={-10} mat="sad" hip={[0, -56]} co={[-2, -168]} khongChan tT={[-46, -92]} tP={[46, -92]} />
    <Sang id="hbc" x={540} y={1180} r={1080} toi={0.86} am={0.34} />
  </g>
);

const Quat: React.FC = () => {
  const x = 640, y = 1640, s = 2.7, P = den(x, y, s), f = useCurrentFrame(), r = Math.sin(f / 3) * 3;
  return (
    <g>
      <NenBep luc="dem" cua="trai" />
      <BepNoi x={1010} y={1010} s={1} lua={170} />
      <Ng v="thieu" x={x} y={y} s={s} hip={[6, -122]} co={[-6, -248]} dau={[-10, -48]} q={-0.55} n={0.5} mat="angry" tT={P(290, 930 + r)} kT={-1} tP={P(780, 1240)} kP={-1} cT={[-36, 0]} cP={[24, 0]} />
      <Ng v="cu" x={210} y={1680} s={1.7} back hip={[0, -96]} co={[-8, -210]} dau={[-6, -46]} tT={[-24, -170]} tP={[24, -170]} kT={-1} kP={1} />
      <Sang id="quat" x={980} y={1300} r={1450} toi={0.78} am={0.3} />
    </g>
  );
};

/* ---------- nồi cắt đôi: trên là nước xanh lạnh có bánh chìm, dưới là lửa đỏ ---------- */
const Cat: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame(), cap = v.includes("cap"), nhun = Math.sin(f / 14) * 8;
  const cham = interpolate(f, [70, 100, 108], [0, 1, 0.35], kep);
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill="#2A1A1C" />
      <Lua x={540} y={1560} w={940} h={330} n={9} /><Cui x={420} y={1560} s={2} /><rect x={-200} y={1572} width={1480} height={700} fill="#3A2420" /><path d="M-200 1572 H1280" stroke={L} strokeWidth={6} />
      <path d="M90 420 L130 1240 Q150 1330 540 1330 Q930 1330 950 1240 L990 420Z" fill="#8E979E" {...S} strokeWidth={8} />
      <path d="M136 440 L170 1218 Q190 1284 540 1284 Q890 1284 910 1218 L944 440Z" fill="#15202C" {...S} />
      <defs><linearGradient id="banhChungLanh" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7FB4CE" /><stop offset="45%" stopColor="#3F6E8E" /><stop offset="100%" stopColor="#1E3A56" /></linearGradient></defs>
      <path d="M143 590 L170 1218 Q190 1284 540 1284 Q890 1284 910 1218 L937 590Z" fill="url(#banhChungLanh)" stroke={L} strokeWidth={4} />
      <path d={`M146 592 H934`} stroke="#E4F3FA" strokeWidth={9} />
      {Array.from({ length: 18 }).map((_, i) => { const h = Math.floor(i / 6), k = i % 6; return <Banh key={i} x={226 + k * 124 + (h === 2 ? 6 : 0)} y={1216 - h * 116} s={1.1} r={((i * 5) % 7) - 3} la="#2F5E4C" lat="#A9B391" />; })}
      {[[200, 500], [870, 470], [330, 470], [700, 510]].map(([x, y], i) => <g key={i} stroke="#E4F3FA" strokeWidth={5} opacity={0.55 + 0.3 * Math.sin(f / 12 + i)} transform={`translate(${x} ${y}) scale(${1.1 + i * 0.12})`}>{[0, 60, 120].map((a) => <path key={a} d="M-22 0 H22" transform={`rotate(${a})`} />)}</g>)}
      {cap && <g><CapDo x={560} y={584 + nhun} s={1.75} nong /><BanTay x={250 + cham * 96} y={560 - (cham < 1 ? 0 : 0)} s={0.95} r={84} ao={VAI.thieu.shirt} dai={420} /></g>}
      <path d="M90 420 H136 M944 420 H990" stroke={L} strokeWidth={10} />
      <Sang id="cat" x={540} y={1300} r={1300} toi={0.55} am={0.14} />
    </g>
  );
};

/* ---------- nhìn thẳng xuống miệng nồi ---------- */
const Tren: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame(), k = v[0];
  if (k === "trenChieu") return <g><NoiTren soi={v.includes("tat") ? "tat" : "lanTan"} mau={v.includes("tat") ? "#3E6274" : "#5F8A8E"} />{!v.includes("tat") && <Hoi x={540} y={900} w={600} h={600} n={6} o={0.22} />}</g>;
  if (k === "trenGiu") { const o = interpolate(f, [18, 60], [0, 0.6], kep); return <g><NoiTren cy={900} r={450} mau="#4A6E74" lua banh={false}><g opacity={o}><BanTay x={620} y={1050} s={2} r={-22} ao="#4E6070" da="#7FA0A8" gia dai={400} /></g><rect x={0} y={400} width={1080} height={1000} fill="#4A6E74" opacity={0.42} /></NoiTren></g>; }
  if (k === "trenNhung") return <g><NoiTren cy={840} r={470} mau="#3A5E78"><VongNuoc x={560} y={860} r={300} /></NoiTren><BanTay x={660} y={1130} s={1.75} r={-18} ao={VAI.thieu.shirt} dai={620} /><g opacity={0.5}><ellipse cx={585} cy={880} rx={150} ry={120} fill="#3A5E78" /></g></g>;
  if (k === "trenGieng") return <g><NoiTren cy={860} r={450} mau="#0E1C34" banh={false} lua={false} soiBong><Hoi x={540} y={900} w={560} h={200} lanh n={8} o={0.4} /></NoiTren><Hoi x={540} y={1330} w={1000} h={360} lanh n={9} o={0.55} /><Phu c="#0A1230" o={0.3} /></g>;
  // trenCap: cặp lạt đỏ nổi lên giữa nước lạnh
  const noi = interpolate(f, [0, 34], [0.25, 1], kep);
  return <g><NoiTren cy={860} r={450} mau="#26465E" lua><VongNuoc x={540} y={840} r={260} /><g opacity={noi}><CapDo x={530} y={860 + Math.sin(f / 16) * 7} s={1.7 * (0.7 + noi * 0.3)} r={-7} quai={false} /></g></NoiTren><Hoi x={540} y={800} w={220} h={520} n={7} o={0.55 * noi} /><Phu c="#0A1230" o={0.16} /></g>;
};

/* ---------- Bà Mến sang ---------- */
const Men: React.FC<{ v: V }> = ({ v }) => {
  const gan = v[0] === "menGan", quay = v.includes("quay");
  if (gan) return (
    <g><NenBep luc="dem" cua="" ke={false} san={1500} /><Ng v="baMen" x={v.includes("dan") ? 640 : 420} y={2220} s={4} ta="dung" q={v.includes("dan") ? -0.35 : 0.5} n={0.8} r={v.includes("dan") ? 0 : 3} mat="neutral" tT={[-14, -150]} tP={[16, -146]} kT={1} kP={-1} />
      <Noi x={v.includes("dan") ? 250 : 830} y={1290} s={1.3} nuoc="lang" /><Sang id="mg" x={540} y={1700} r={1500} toi={0.78} am={0.34} /></g>
  );
  return (
    <g>
      <NenBep luc="dem" cua="trai" />
      {quay ? <Ng v="khanh" x={170} y={1530} s={1.9} q={0.5} mat="sad" r={4}  kT={1} tP={[56, -120]} kP={-1} /> : <Ng v="toi" x={120} y={1480} s={1.7} q={0.5} mat="neutral" />}
      {quay ? <Ng v="cu" x={96} y={1600} s={1.5} hip={[0, -86]} co={[0, -200]} q={0.6} mat="sad"  kP={-1} /> : <><Ng v="khanh" x={272} y={1560} s={1.85} q={0.5} mat="sad" tT={[-12, -150]} tP={[14, -146]} /><Ng v="cu" x={392} y={1610} s={1.45} hip={[0, -86]} co={[0, -200]} q={0.5} mat="neutral" /></>}
      <BepNoi x={quay ? 670 : 720} y={930} s={1.06} lua={150} />
      {quay ? <Ng v="thieu" x={430} y={1640} s={1.95} hip={[-10, -46]} co={[-14, -160]} dau={[-10, -46]} q={-0.9} r={-6} mat="angry" ct tT={[-58, -70]} tP={[44, -84]} kT={1} kP={-1} cT={[-36, 0]} cP={[30, 0]} gT={1} gP={-1} /> : null}
      <Ng v="baMen" x={quay ? 925 : 560} y={1600} s={quay ? 1.9 : 2.05} flip={quay} ta="dung" q={0.6} n={0.7} mat="neutral" tT={[-10, -152]} tP={[20, -146]} kT={1} kP={-1} />
      <Sang id="men" x={700} y={1300} r={1250} toi={0.8} am={0.3} />
    </g>
  );
};
const Hang: React.FC = () => (
  <g><NenBep luc="dem" cua="" ke={false} san={1500} />
    <BepNoi x={900} y={960} s={1.2} lua={190} />
    <Ng v="thieu" x={360} y={1760} s={3} hip={[-10, -52]} co={[6, -168]} dau={[6, -48]} q={-0.75} n={0.7} r={-5} mat="neutral" ct tT={[-36, -58]} kT={1} tP={[64, -66]} kP={1} cT={[-20, 0]} cP={[46, 0]} gT={-1} gP={-1} />
    <Sang id="hang" x={900} y={1380} r={1300} toi={0.82} am={0.36} /></g>
);
const CuThua: React.FC = () => (
  <g><NenBep luc="dem" cua="" ke={false} san={1600} />
    <Ng v="khanh" x={760} y={2060} s={4.4} mat="neutral" back q={0}   />
    <Ng v="cu" x={360} y={1720} s={3.1} hip={[6, -88]} co={[0, -206]} dau={[-6, -48]} r={-7} q={0.35} n={-0.2} mat="sad"  kP={-1} tT={[-42, -110]} />
    <Sang id="ct" x={160} y={1500} r={1450} toi={0.75} am={0.36} /></g>
);

/* ---------- Khanh ở cửa bếp, nhìn từ sân vào ---------- */
const CuaBep: React.FC = () => {
  const f = useCurrentFrame(), x = 560, y = 1640, s = 2.6, P = den(x, y, s);
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={1800} fill="#4A5272" /><rect x={-200} y={1560} width={1480} height={700} fill="#343A58" />
      {[[90, 420], [900, 640], [120, 1080], [940, 1180]].map(([a, b], i) => <g key={i} fill="none" stroke="#3A4160" strokeWidth={6}><rect x={a} y={b} width={110} height={44} /><rect x={a + 54} y={b + 44} width={110} height={44} /></g>)}
      <svg x={250} y={420} width={600} height={1140} viewBox="250 420 600 1140"><g><rect x={250} y={420} width={600} height={1140} fill="#9A6A4A" /><rect x={250} y={1330} width={600} height={240} fill="#76503C" /><BepNoi x={700} y={930} s={0.8} lua={190} /><Ng v="thieu" x={420} y={1440} s={1.4} q={0.6} n={0.6} mat="sad" hip={[-10, -46]} co={[6, -160]} ct tT={[40, -70]} tP={[70, -80]} kT={1} kP={1} cT={[-14, 0]} cP={[40, 0]} gT={-1} gP={-1} /><Sang id="cb" x={680} y={1200} r={760} toi={0.6} am={0.36} /></g></svg>
      <path d="M236 1560 V406 H864 V1560" fill="none" stroke={L} strokeWidth={36} /><path d="M236 1560 V406 H864 V1560" fill="none" stroke="#5A3A28" strokeWidth={25} />
      <path d="M250 1560 H850 L980 1920 H120Z" fill="#FFB05A" opacity={0.2} />
      <Ng v="khanh" x={x} y={y} s={s} back r={4} tT={P(520, 1240)} kT={1} tP={P(610, 1220)} kP={-1} camP={<g><circle r={46} fill="#9AD0FF" opacity={0.28 + 0.1 * Math.sin(f / 8)} /><rect x={-13} y={-40} width={26} height={48} rx={5} fill="#1A1C22" stroke={L} strokeWidth={2.5} /><rect x={-9} y={-35} width={18} height={36} fill="#CFEAFF" /></g>} />
    </g>
  );
};
const DtLung: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill={VAI.khanh.shirt} />
      {Array.from({ length: 30 }).map((_, i) => <g key={i} transform={`translate(${(i * 197) % 1080} ${(i * 311) % 1900})`} fill="#C8707E">{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a / 57.3) * 20} cy={Math.sin(a / 57.3) * 20} r={14} />)}<circle r={9} fill="#E9B949" /></g>)}
      <path d="M-200 1480 Q540 1560 1280 1480 V2200 H-200Z" fill={VAI.khanh.pants} {...S} />
      <g transform="rotate(-8 540 900)"><circle cx={540} cy={860} r={460} fill="#9AD0FF" opacity={0.16 + 0.05 * Math.sin(f / 7)} /><rect x={350} y={520} width={380} height={700} rx={44} fill="#24212C" {...S} strokeWidth={7} /><rect x={372} y={556} width={336} height={628} rx={22} fill="#22384A" />
        <Chu x={540} y={700} s={84} c="#E8F2F6" w={700}>18:40</Chu>
        <rect x={386} y={760} width={308} height={170} rx={22} fill="#F4F8FA" /><circle cx={430} cy={808} r={26} fill="#86AECB" stroke={L} strokeWidth={3} /><Chu x={430} y={820} s={30} c="#fff" w={900}>Ổ</Chu><Chu x={470} y={820} s={36} a="start" w={800}>Ổi</Chu><Chu x={408} y={880} s={30} a="start" w={600}>Chị ơi, em không…</Chu></g>
      <BanTay x={250} y={1240} s={1.5} r={42} ao="#8E3A50" da="#F3D7BE" dai={700} />
      <g transform="translate(790 1190) rotate(-40)"><path d="M-90 30 L-130 800 H130 L90 30Z" fill="#8E3A50" {...S} /><path d="M-84 40 Q-104 -60 -60 -110 Q0 -140 60 -110 Q100 -50 84 40Z" fill="#F3D7BE" {...S} />{[-1.5, -0.5, 0.5, 1.5].map((k) => <rect key={k} x={-150} y={-60 + k * 46} width={130} height={44} rx={22} fill="#F3D7BE" {...S} transform="rotate(8)" />)}</g>
      <Phu o={0.3} />
    </g>
  );
};

/* ---------- một mình ---------- */
const Ngoi: React.FC = () => {
  const f = useCurrentFrame(), x = 300, y = 1600, s = 2;
  return (
    <g>
      <NenBep luc="dem" cua="" ke />
      <g {...S}><rect x={-60} y={1010} width={230} height={290} fill="#8E4A34" /><rect x={-60} y={990} width={250} height={26} fill="#B26548" /></g><DenDauThuyTinh x={96} y={992} s={1.5} f={f} />
      <BepNoi x={760} y={960} s={1.12} lua={110} nap="kin" />
      <GheCon x={x} y={1590} w={210} h={100} />
      <Ng v="thieu" x={x} y={y} s={s} hip={[-14, -58]} co={[16, -170]} dau={[14, -46]} r={6} q={0.6} n={0.8} mat="sad" ct tat tT={[52, -76]} kT={1} tP={[70, -92]} kP={1} cT={[34, 0]} cP={[78, 0]} gT={-1} gP={-1} />
      <Sang id="ngoi" x={600} y={1300} r={1080} toi={0.88} am={0.3} />
      <circle cx={96} cy={860} r={210} fill="#FFC56A" opacity={0.13} />
    </g>
  );
};
/** đối mặt: nồi choán tiền cảnh, mặt Thiệu ló trên miệng nồi, cằm tì tay */
const DoiMat: React.FC = () => (
  <g>
    <NenBep luc="dem" cua="" ke={false} san={1500} />
    <Ng v="thieu" x={540} y={1960} s={3.5} hip={[0, -122]} co={[0, -238]} dau={[0, -42]} n={0.9} mat="sad" tT={[-28, -246]} tP={[28, -246]} kT={1} kP={-1} />
    <Noi x={540} y={1290} s={2.3} nuoc="lang" />
    <Sang id="dm" x={540} y={1900} r={1700} toi={0.78} am={0.4} mau="#FF7A2A" />
  </g>
);
/** hai giờ: nắp nồi tự nhấc, hơi lạnh; góc bếp chậu bát, chai nước rửa bát rung */
const NapNhac: React.FC = () => {
  const f = useCurrentFrame(), cao = interpolate(f, [8, 70], [0, 210], kep) + Math.sin(f / 9) * 6;
  return (
    <g>
      <NenBep luc="dem" cua="" />
      <ChauBat x={196} y={1330} s={0.86} rung />
      <BepNoi x={680} y={1000} s={1.25} lua={60} nap="bay" caoNap={cao} />
      <Hoi x={680} y={1010} w={560} h={420} lanh n={10} o={0.6} />
      <Sang id="nap" x={700} y={1160} r={1200} toi={0.8} am={0.16} mau="#8FC0F0" />
    </g>
  );
};

/* ---------- cảnh thiêng: bố ngồi trên miệng nồi, quay lưng ---------- */
const Bo: React.FC<{ x: number; y: number; s: number; day?: number; mo?: number }> = ({ x, y, s, day = 0, mo = 1 }) => (
  <Ng v="dac" x={x} y={y} s={s} mo={mo} back hip={[0, -44]} co={[4, -166]} dau={[6, -48]} r={3} bet khongTay={false} tT={[-52, -72]} kT={1} tP={[76 + day * 10, -72]} kP={-1} />
);
const Thieng: React.FC<{ v: V }> = ({ v }) => {
  const f = useCurrentFrame(), het = v[0] === "thiengHet", mo = het ? interpolate(f, [6, 46], [1, 0], kep) : interpolate(f, [0, 22], [0.25, 1], kep);
  const sang = 0.2 + 0.03 * Math.sin(f / 10);
  // vách bếp mở toang ra sân: trăng, cổng ở xa; nồi giữa khung, bố ngồi quay lưng, Thiệu quỳ tiền cảnh góc trái
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={1500} fill="#6A4A3A" />
      <g><rect x={150} y={330} width={780} height={900} fill="#24346A" {...S} /><circle cx={770} cy={470} r={62} fill="#F2E8C4" /><circle cx={770} cy={470} r={130} fill="#F2E8C4" opacity={0.12} />{Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={180 + (i * 173) % 720} cy={360 + (i * 67) % 330} r={3 + (i % 2)} fill="#F4EBCC" opacity={0.7} />)}<path d="M150 1010 Q540 960 930 1010 V1230 H150Z" fill="#46548A" /><CongXa x={640} y={1050} s={0.86} khep={false} /><path d="M600 1060 L690 1060 L840 1230 H470Z" fill="#8FA2D0" opacity={0.35} /></g>
      <path d="M134 1236 V316 H946 V1236" fill="none" stroke={L} strokeWidth={36} /><path d="M134 1236 V316 H946 V1236" fill="none" stroke="#5A3A28" strokeWidth={25} />
      <rect x={-200} y={1230} width={1480} height={900} fill="#76503C" /><path d="M-200 1230 H1280" stroke={L} strokeWidth={5} />
      <BepNoi x={610} y={1010} s={1.12} lua={70} nuoc="lang" />
      <g {...S}><rect x={-60} y={1080} width={200} height={220} fill="#8E4A34" /><rect x={-60} y={1060} width={220} height={26} fill="#B26548" /></g><DenDauThuyTinh x={76} y={1062} s={1.45} f={f} />
      <circle cx={600} cy={800} r={370} fill="#FFDFA0" opacity={sang * mo} />
      <Bo x={596} y={1054} s={2.15} mo={mo} day={0.5 + 0.5 * Math.sin(f / 20)} />
      {(!het || true) && <CapDo x={806} y={948} s={0.9} nong={!het} />}
      <Ng v="thieu" x={250} y={1740} s={2.15} back hip={[0, -52]} co={[het ? 34 : 12, het ? -128 : -166]} dau={[het ? 26 : 8, het ? -34 : -46]} r={het ? 16 : 0} bet tT={[-40, -60]} tP={[het ? 84 : 58, het ? -40 : -90]} kT={1} kP={het ? 1 : -1} />
      <Sang id="thieng" x={460} y={1000} r={1250} toi={0.6} am={0.2} mau="#FFC56A" />
    </g>
  );
};
const ThiengLung: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill="#24346A" /><circle cx={860} cy={420} r={84} fill="#F2E8C4" /><circle cx={860} cy={420} r={180} fill="#F2E8C4" opacity={0.12} />{Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={(i * 173) % 1080} cy={170 + (i * 67) % 480} r={3 + (i % 2)} fill="#F4EBCC" opacity={0.7} />)}
      <path d="M-200 1060 Q540 1000 1280 1060 V2100 H-200Z" fill="#46548A" /><CongXa x={840} y={1130} s={1.15} khep={false} />
      <circle cx={440} cy={900} r={560} fill="#FFDFA0" opacity={0.16 + 0.02 * Math.sin(f / 10)} />
      <Noi x={500} y={1500} s={2.3} nuoc="lang" />
      <Bo x={440} y={1580} s={3.7} day={1} /><CapDo x={862} y={1330} s={1.5} nong />
      <path d="M-200 -200 H-20 V2100 H-200Z" fill="#5A3A28" />
      <Sang id="tl" x={260} y={1100} r={1350} toi={0.5} am={0.26} mau="#FFC56A" />
    </g>
  );
};
const ThiengTay: React.FC = () => {
  const f = useCurrentFrame(), d = interpolate(f, [10, 90], [0, 150], kep);
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill="#24346A" /><circle cx={300} cy={330} r={70} fill="#F2E8C4" opacity={0.95} /><path d="M-200 700 Q540 650 1280 700 V2100 H-200Z" fill="#46548A" /><CongXa x={800} y={790} s={1.05} khep={false} /><path d="M740 800 L860 800 L1100 1100 H600Z" fill="#8FA2D0" opacity={0.35} />
      <path d="M-300 1090 Q540 960 1380 1090 V2100 H-300Z" fill="#AEB7BD" {...S} strokeWidth={8} /><path d="M-300 1190 Q540 1060 1380 1190 V2100 H-300Z" fill="#22303A" {...S} /><path d="M-300 1290 Q540 1170 1380 1290 V2100 H-300Z" fill="#3F6278" /><path d="M120 1360 Q400 1290 640 1300" stroke="#D8EAF2" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />
      <CapDo x={560 + d} y={930 - d * 0.04} s={2} nong />
      <g transform={`translate(${d} 0)`}><BanTay x={210} y={1010} s={1.45} r={72} ao="#7F8DA3" da="#E6C3A2" gia dai={640} /></g>
      <Sang id="tt" x={420} y={1000} r={1250} toi={0.5} am={0.26} mau="#FFC56A" />
    </g>
  );
};
/** bóng bố trên nồi, thấy từ sân qua cửa bếp, rất nhỏ, mờ trong hơi lạnh; cổng khép tiền cảnh */
const BongXa: React.FC = () => {
  const f = useCurrentFrame(), mo = interpolate(f, [10, 60], [0, 0.8], kep);
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill="#16204A" /><circle cx={220} cy={330} r={66} fill="#EFE4BC" />{Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={(i * 173 + 60) % 1080} cy={160 + (i * 67) % 380} r={3} fill="#F4EBCC" opacity={0.6} />)}
      <g {...S}><path d="M130 640 L560 440 L1010 640Z" fill="#3A3A56" /><rect x={180} y={640} width={790} height={560} fill="#4E5878" /><rect x={420} y={730} width={330} height={470} fill="#3A2A2E" /></g>
      <svg x={420} y={730} width={330} height={470} viewBox="420 730 330 470"><ellipse cx={585} cy={1160} rx={260} ry={200} fill="#FF8A3C" opacity={0.4} /><BepNoi x={585} y={1000} s={0.42} lua={90} /><circle cx={585} cy={940} r={130} fill="#DCE8F6" opacity={0.2 * mo} /><Ng v="dac" x={583} y={1016} s={0.72} back mo={mo} hip={[0, -44]} co={[4, -166]} bet tT={[-52, -72]} tP={[74, -66]} /><CapDo x={650} y={980} s={0.28} quai={false} /><Hoi x={585} y={1000} w={200} h={120} lanh n={6} o={0.4} /></svg>
      <rect x={-200} y={1200} width={1480} height={900} fill="#38426A" /><path d="M-200 1200 H1280" stroke={L} strokeWidth={5} /><path d="M430 1200 H740 L900 1500 H250Z" fill="#FFB05A" opacity={0.14} />
      <g {...S} strokeWidth={6}><rect x={-60} y={1120} width={170} height={800} fill="#6A5A76" /><rect x={970} y={1120} width={170} height={800} fill="#6A5A76" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${142 + i * 114} 1420 V1960`} stroke={L} strokeWidth={22} />)}{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${142 + i * 114} 1420 V1960`} stroke="#4A4A66" strokeWidth={13} />)}<path d="M100 1450 H980" stroke={L} strokeWidth={24} /><path d="M100 1450 H980" stroke="#4A4A66" strokeWidth={15} /></g>
    </g>
  );
};
/** nồi sôi trắng gian bếp, chị Khanh sững ở cửa */
const BepSoi: React.FC = () => (
  <g><NenBep luc="dem" cua="trai" />
    <Ng v="khanh" x={226} y={1600} s={1.9} q={0.5} mat="surprised" tT={[-20, -230]} kT={-1} tP={[24, -226]} kP={1} />
    <BepNoi x={690} y={980} s={1.22} lua={230} nap="kin" nuoc="soi" />
    <Hoi x={690} y={980} w={620} h={900} n={26} o={0.62} /><Hoi x={480} y={1000} w={1000} h={800} n={24} o={0.42} /><Phu c="#F6F2EA" o={0.16} />
    <Sang id="soi" x={680} y={1240} r={1350} toi={0.6} am={0.36} /></g>
);
/** bìa ống lạt, lạt cháy */
const LatChay: React.FC = () => {
  const f = useCurrentFrame(), d = interpolate(f, [0, 16], [0, 1], kep), y = -500 + d * 1420;
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill="#2A1818" /><g {...S} strokeWidth={7}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><rect x={-90 + (i % 2) * 20} y={i * 230} width={230} height={230} fill={["#7A3E2C", "#8E4A34"][i % 2]} /><rect x={950 - (i % 2) * 20} y={i * 230} width={230} height={230} fill={["#8E4A34", "#7A3E2C"][i % 2]} /></g>)}</g>
      <Lua x={540} y={1500} w={820} h={760} n={8} /><Cui x={360} y={1430} s={2} />
      <NamLat x={560} y={y} s={2.3} r={16 + (1 - d) * 60} n={9} do_={4} dai={220} />
      <Lua x={540} y={1560} w={900} h={360} n={9} seed={4} />
      <Sang id="lc" x={540} y={1150} r={1200} toi={0.5} am={0.3} />
    </g>
  );
};

export const BEP: Record<string, React.FC<{ v: V }>> = {
  mo1: Mo1, matGan: MatGan, nhom: Nhom, lo: Lo, bepKhanh: BepKhanh, bung: Bung, haiBoCon: HaiBoCon, quat: Quat, cat: Cat,
  trenChieu: Tren, trenGiu: Tren, trenNhung: Tren, trenGieng: Tren, trenCap: Tren, men: Men, menGan: Men, hang: Hang, cuThua: CuThua, cuaBep: CuaBep, dtLung: DtLung,
  ngoi: Ngoi, doiMat: DoiMat, napNhac: NapNhac, thieng: Thieng, thiengHet: Thieng, thiengLung: ThiengLung, thiengTay: ThiengTay, bongXa: BongXa, bepSoi: BepSoi, latChay: LatChay,
};
