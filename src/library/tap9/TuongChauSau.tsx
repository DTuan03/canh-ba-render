import React from "react";
import { useCurrentFrame } from "remotion";
import { useHas } from "../SceneryVotVong";
import type { BgTap } from "./kieu";
import { Hang, Ng, Roi, useNoi, vach } from "./TuongChauNguoi";
import { BatHuong, BocDo, CayRom, Chum_sang, DenDau, Duoc, GiengDa, Ganh, KhoRom, len, MaiDen, Nen, Oi, Phu, Quang, r01, ROM, Sao, Thung, Trang } from "./TuongChauChung";
import { TuongVoi } from "./TuongChauDen";

/* SÂN SAU NHÀ ÔNG THỰ, sát tường đền (12, 13, 19, 20, 23, 24, 27, 34, 35, 36): luôn cùng một chỗ.
 * Sau lưng là tường đền vàng nghệ cao, mái đền. Trái: KHO RƠM vách đất mái rạ. Giữa: GIẾNG ĐÁ MÁI LÁ. Phải: CÂY RƠM, cửa bếp nhà ông.
 * tuongChauSau sân · tuongChauSauCong cổng sau rào tre nhìn ra bờ ao */
const L = "#2B2233";
const DEM = ["#0C1A2C", "#1A3448", "#2E4E5E"];
/** nền chung của sân sau (đêm) */
const NenSau: React.FC<{ hoi?: boolean }> = ({ hoi }) => <g>
  <Nen c={DEM} y={700} /><Sao n={26} y={360} /><Trang x={900} y={170} r={46} />
  <g opacity={hoi ? 0.9 : 1}><TuongVoi y0={430} y1={1260} c="#8A7448" c2="#6A5636" /><MaiDen x={600} y={440} w={760} h={150} /></g>
  <path d="M-300 1250 H1380 V2300 H-300Z" fill="#4A3A2C" /><path d="M-300 1250 H1380" stroke={L} strokeWidth={9} />{vach(14).map((_, i) => <path key={i} d={`M${r01(i, 2) * 1080} ${1300 + r01(i, 4) * 600} l${-20 + r01(i, 5) * 40} -12`} stroke={ROM} strokeWidth={5} opacity={0.6} />)}
  <KhoRom x={-40} y={1290} s={1.05} />
  <CayRom x={1110} y={1300} s={0.9} />
  <GiengDa x={700} y={1340} s={0.82} />
  {/* cửa bếp nhà ông, phải tiền cảnh */}<g><path d="M1000 2300 V1040 H1400 V2300Z" fill="#5A4636" stroke={L} strokeWidth={10} /><path d="M1040 2300 V1100 H1380 V2300Z" fill="#1E1410" stroke={L} strokeWidth={8} /></g>
</g>;
const San: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Sau", variant), g = Math.sin(f / 7) * 3;
  const dem = has("dem"), mot = has("mot"), kho = has("kho"), hoi = has("hoi"), quay = has("quay"), duoc = has("duoc"), boc = has("boc"), quy = has("quy"), me = has("me"), cao = has("cao");
  const tr = kho ? "translate(-60 -560) scale(1.5)" : boc ? "translate(-160 -720) scale(1.6)" : has("gan") ? "translate(-340 -620) scale(1.5)" : has("sat") ? "translate(-520 -980) scale(1.95)" : cao ? "translate(140 160) scale(0.74)" : undefined;
  const lua = duoc || boc || quy || me;
  return (
    <g>{cao && <g><Nen c={DEM} y={900} /><Sao n={30} y={600} /></g>}<g transform={tr}>
      <NenSau hoi={hoi} />
      {cao && <g><path d="M-300 430 H1380" stroke="none" /><path d="M-300 1250 V-300" stroke="none" /></g>}
      {lua && <g>{[[80, 1500], [380, 1440], [620, 1470], [880, 1430], [1000, 1560]].map(([x, y], i) => <Duoc key={i} x={x} y={y} s={0.7} i={i} />)}</g>}
      {dem && <g><Roi who="thu" x={1150} y={1720} s={2.2} e="neutral" mieng="neutral" o={noi} nhin={-6} t={[1060, 1460]} p={[1230, 1500]} gt={1} gp={-1} /><DenDau x={1060} y={1480} s={0.75} /><Roi who="nhan" x={560} y={1640} s={1.75} e="sad" mat="mo" nhin={6} t={[600, 1290]} p={[650, 1300]} gt={-1} gp={1} /><Thung x={430} y={1640} s={0.8} /><Thung x={340} y={1660} s={0.8} day={false} /></g>}
      {mot && <g><Quang x={-100} y={1200} r={500} k={0.6 + 0.3 * Math.sin(f / 5)} c="#FFF0B0" /><Roi who="thu" x={860} y={1760} s={2.2} back t={[780, 1520]} p={[940, 1520]} /></g>}
      {kho && <g><Quang x={240} y={1150} r={200} k={0.2} c="#A0C0FF" /></g>}
      {(hoi || quay) && <g>
        <Roi who="thu" x={hoi ? 220 : len(f, 0, 90, 220, 230)} y={1600} s={1.9} back={quay} e="surprised" mat="to" mieng="neutral" nhin={6} t={hoi ? [170, 1330] : [180, 1330]} p={hoi ? [290, 1330] : [290, 1330]} gt={-1} gp={1} />
        <BocDo x={230} y={1460} s={0.62} r={-6} sang={hoi ? 0.5 : 0} />
        {hoi && <Chum_sang x={720} y={1300} a={174 + g} d={720} w={200} o={0.6} />}
        <Roi who="nhan" x={hoi ? 700 : len(f, 0, 150, 760, 1000)} y={1620} s={1.8} e="surprised" mat="to" nhin={-7} t={[640, 1320]} p={[760, 1330]} gt={-1} gp={1} />
        {hoi && <g><Ganh x={430} y={1500} s={0.7} r={4} den day={false} khong /><Thung x={340} y={1680} s={0.8} /><Thung x={520} y={1690} s={0.8} /></g>}
        {quay && <Ganh x={len(f, 0, 150, 760, 1000)} y={1290} s={0.75} den />}
      </g>}
      {duoc && <g><Hang y={1640} s={520} ds={["k4", "k7", "k1", "k3", "k8", "k2"]} x0={140} b={150} back /><Hang y={1860} s={640} ds={["k6", "k5", "k3", "k1"]} x0={60} b={300} back seed={5} />{[200, 520, 840].map((x, i) => <Duoc key={x} x={x} y={1980} s={1.1} i={i + 3} />)}</g>}
      {boc && <g><KhoRom x={-40} y={1290} s={1.05} sang={1} /><Roi who="thu" x={300} y={1290} s={1.15} quy e="sad" mat="xuong" mieng="sad" cui={6} t={[250, 1210]} p={[350, 1210]} /><BocDo x={300} y={1300} s={0.6} rom sang={0.4} /><BatHuong x={430} y={1300} s={0.22} chay n={6} /></g>}
      {quy && <g><BocDo x={420} y={1500} s={0.75} rom /><BatHuong x={560} y={1500} s={0.26} n={6} />{has("gan") ? null : <Hang y={1500} s={460} ds={["k4", "k7", "k1"]} x0={700} b={130} e="surprised" flipTu={0} />}<Roi who="thu" x={540} y={1820} s={2.5} quy e="cry" mat="khoc" mieng="sad" o={noi} nhin={2} cui={4} ng={Math.sin(f / 2) * 1} t={[470, 1560]} p={[610, 1560]} /><Hang y={1960} s={700} ds={["k3", "k6"]} x0={-200} b={1480} back seed={2} /></g>}
      {me && <g><Hang y={1480} s={440} ds={["k4", "k7", "k1", "k8"]} x0={420} b={150} e="sad" /><Roi who="baMen" x={300} y={1820} s={2.4} e="determined" mieng="neutral" o={noi} nhin={6} t={[250, 1500]} p={[340, 1500]} /><Roi who="thoan" x={790} y={1820} s={2.4} e="surprised" mat="mo" mieng="sad" nhin={-6} cui={4} t={[730, 1500]} p={[860, 1500]} /></g>}
      {cao && <g><Ng who="nhan" x={720} y={1420} size={380} p="hold" /><Thung x={600} y={1420} s={0.5} /></g>}
      {hoi && <Phu c="#3A2A5A" o={0.22} />}
    </g>
      {hoi && <g opacity={0.5}>{vach(30).map((_, i) => <circle key={i} cx={r01(i + f, 2) * 1080} cy={r01(i + f, 3) * 1920} r={2} fill="#FFF" />)}</g>}
      <Oi k={hoi ? 0.7 : 0.5} c="#040810" /></g>
  );
};

/* ---------- 2. cổng sau rào tre, nhìn ra bờ ao ---------- */
const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("SauCong", variant), khoa = has("khoa"), mo = has("mo") || has("ngo"), nhan = has("nhan"), thu = has("thu");
  const goc = khoa ? 0 : mo || nhan || thu ? -62 : 0;
  return (
    <g><g transform={has("gan") ? "translate(-360 -520) scale(1.55)" : undefined}>
      <Nen c={DEM} y={1000} /><Sao n={30} y={600} /><Trang x={240} y={240} r={48} />
      <path d="M-300 1060 Q300 980 1380 1060 V1300 H-300Z" fill="#1E3A44" /><path d="M-300 1120 Q540 1080 1380 1120" stroke="#8ABACC" strokeWidth={5} opacity={0.5} fill="none" /><path d="M200 1100 Q260 1090 300 1100" stroke="#FFF6D6" strokeWidth={8} opacity={0.6} />
      {vach(6).map((_, i) => <path key={i} d={`M${-200 + i * 300} 1060 q-20 -200 10 -360 q30 160 20 360`} fill="#1A3026" stroke={L} strokeWidth={5} />)}
      <path d="M-300 1260 H1380 V2300 H-300Z" fill="#3A3024" /><path d="M-300 1260 H1380" stroke={L} strokeWidth={9} />
      {/* rào tre hai bên */}{[[-300, 250], [830, 1380]].map(([a, b]) => <g key={a}>{vach(Math.round((b - a) / 36)).map((_, i) => <path key={i} d={`M${a + i * 36} 1290 V${880 + (i % 3) * 20}`} stroke="#6A7A3A" strokeWidth={22} strokeLinecap="round" />)}<path d={`M${a} 1000 H${b} M${a} 1180 H${b}`} stroke="#4A5A2A" strokeWidth={12} /></g>)}
      <path d="M250 1300 V820 M830 1300 V820" stroke={L} strokeWidth={30} /><path d="M250 1300 V820 M830 1300 V820" stroke="#7A6A3A" strokeWidth={18} />
      {/* cánh cổng tre */}<g transform={`translate(250 0) skewY(${goc * 0.2}) scale(${1 - Math.abs(goc) / 140} 1)`}>{vach(11).map((_, i) => <path key={i} d={`M${20 + i * 52} 1280 V880`} stroke="#8A9A4A" strokeWidth={18} strokeLinecap="round" />)}<path d="M0 940 H580 M0 1200 H580 M0 1200 L580 940" stroke="#5A6A2A" strokeWidth={14} /></g>
      {khoa && <g transform="translate(560 1080)"><path d="M-40 -40 Q0 -90 40 -40" stroke={L} strokeWidth={20} fill="none" /><path d="M-40 -40 Q0 -90 40 -40" stroke="#9AA0A8" strokeWidth={10} fill="none" /><rect x={-50} y={-40} width={100} height={90} rx={12} fill="#8A9098" stroke={L} strokeWidth={7} /><circle cy={0} r={10} fill="#2A2A30" /><path d="M-150 -30 Q0 20 150 -30" stroke="#6A6E74" strokeWidth={10} fill="none" strokeDasharray="22 8" /></g>}
      {nhan && <Roi who="nhan" x={560} y={1500} s={1.75} e="sad" mat="mo" mieng="sad" o={has("noiNhan") ? noi : 0} nhin={6} t={[500, 1230]} p={[600, 1240]} gt={1} gp={-1} />}
      {thu && <g><path d="M-300 2300 V900 H160 V2300Z" fill="#4A3A2C" stroke={L} strokeWidth={10} /><path d="M-300 2300 V960 H110 V2300Z" fill="#0E0A08" /><Roi who="thu" x={-20} y={1900} s={2.4} e="sad" mat="xuong" mieng="sad" o={has("noiNhan") ? 0 : noi} nhin={8} dau={-4} t={[-80, 1640]} p={[60, 1620]} them={{ skin: "#7A6252", shirt: "#3E4448" }} /></g>}
    </g><Oi k={0.55} c="#040810" /></g>
  );
};

export const SAU_BG: Record<string, BgTap> = {
  tuongChauSau: { label: "Tượng Chầu · Sân sau nhà ông Thự, đêm, sát tường đền vàng nghệ: kho rơm vách đất (trái), giếng đá mái lá (giữa), cây rơm, cửa bếp (phải). dem = ông Thự cầm đèn dầu ở cửa bếp, Nhạn bên giếng (noi) · mot = ông Thự một mình · kho = cận kho rơm · hoi = HỒI TƯỞNG: đèn pin chiếu ông Thự ôm bọc vải đỏ · quay = ông quay vào kho · duoc = làng cầm đuốc kéo vào · boc = lôi bọc khỏi rơm, bát hương nhỏ · quy (+gan, sat) = ông Thự quỳ trước làng (noi) · me = bà Mến nói với bà Thoan (noi) · cao = nhìn xa, giếng sát tường đền", variants: { boc: "boc", cao: "cao", dem: "dem", duoc: "duoc", gan: "gan", hoi: "hoi", kho: "kho", me: "me", mot: "mot", noi: "noi", quay: "quay", quy: "quy", sat: "sat" }, render: (v) => <San variant={v} /> },
  tuongChauSauCong: { label: "Tượng Chầu · Cổng sau rào tre nhà ông Thự nhìn ra bờ ao đêm trăng. mo = cổng ngỏ · khoa = cổng khóa xích · nhan = Nhạn đứng ngoài cổng · thu = ông Thự trong bóng cửa bếp (noi; noiNhan = Nhạn nói)", variants: { gan: "gan", khoa: "khoa", mo: "mo", nhan: "nhan", noi: "noi", noiNhan: "noiNhan", thu: "thu" }, render: (v) => <Cong variant={v} /> },
};
