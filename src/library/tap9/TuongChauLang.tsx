import React from "react";
import { useCurrentFrame } from "remotion";
import { useHas } from "../SceneryVotVong";
import type { BgTap } from "./kieu";
import { Hang, Ng, Roi, useNoi, vach } from "./TuongChauNguoi";
import { BienGieng, Chu, GiengLang, Ganh, len, MaiDen, Nen, NgocLan, Oi, PhongBi, Phu, Quang, r01, Sao, SoCong, Suong, Thung, Trang } from "./TuongChauChung";

/* LÀNG (Kiến Xương, dựng): ngõ đất giữa hai hàng rào râm bụt, mái ngói thấp, cuối ngõ thấp thoáng MÁI ĐỀN và cây ngọc lan.
 * tuongChauNgo ngõ làng · tuongChauHien hiên nhà bà Thoan (gạch đỏ, ấm chè, cột vuông) · tuongChauGieng giếng làng đầu ngõ, biển gỗ · tuongChauCho chợ quê · tuongChauXe cổng trước nhà ông Thự, xe máy đòi nợ */
const L = "#2B2233";
const NGAY = ["#9CCFE8", "#D8EDF0", "#F2EED8"], DEM = ["#0C1A2C", "#1A3448", "#2E4E5E"];
const RamBut: React.FC<{ x0: number; x1: number; y: number; h?: number; dem?: boolean }> = ({ x0, x1, y, h = 220, dem }) => <g><path d={`M${x0} ${y} V${y - h} Q${(x0 + x1) / 2} ${y - h - 40} ${x1} ${y - h} V${y}Z`} fill={dem ? "#1A3026" : "#3E7A3A"} stroke={L} strokeWidth={7} />{vach(Math.round((x1 - x0) / 60)).map((_, i) => <circle key={i} cx={x0 + 30 + i * 60 + r01(i, 3) * 20} cy={y - h + 40 + r01(i, 5) * (h - 80)} r={9} fill={dem ? "#5A2A2A" : "#E8383A"} />)}</g>;
const MaiNha: React.FC<{ x: number; y: number; w: number; dem?: boolean }> = ({ x, y, w, dem }) => <g strokeLinejoin="round"><path d={`M${x} ${y} V${y - 220} H${x + w} V${y}Z`} fill={dem ? "#4A4E50" : "#D8CCB4"} stroke={L} strokeWidth={7} /><path d={`M${x - 40} ${y - 210} L${x + w * 0.2} ${y - 330} H${x + w * 0.8} L${x + w + 40} ${y - 210}Z`} fill={dem ? "#4A2E28" : "#A8584A"} stroke={L} strokeWidth={7} />{dem && <rect x={x + w * 0.4} y={y - 150} width={w * 0.2} height={90} fill="#F0C070" opacity={0.6} />}</g>;

/* ---------- ngõ làng ---------- */
const Ngo: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dem = has("dem"), so = has("so");
  return (
    <g>
      <Nen c={dem ? DEM : NGAY} y={900} />{dem && <g><Sao n={30} y={500} /><Trang x={820} y={240} r={46} /></g>}
      <g transform="translate(540 820) scale(0.42)"><MaiDen x={0} y={0} w={500} h={160} /></g><NgocLan x={720} y={880} s={0.32} dem={dem} />
      <MaiNha x={-200} y={1050} w={420} dem={dem} /><MaiNha x={860} y={1050} w={420} dem={dem} />
      <path d="M440 880 L640 880 L1300 2300 H-220Z" fill={dem ? "#2E2620" : "#B88A5A"} /><path d="M480 900 L380 2300 M600 900 L760 2300" stroke={dem ? "#3E342A" : "#9A6E44"} strokeWidth={10} opacity={0.6} />
      <RamBut x0={-300} x1={420} y={1280} h={260} dem={dem} /><RamBut x0={660} x1={1380} y={1280} h={260} dem={dem} />
      <path d="M-300 1280 L420 880 V1280Z M1380 1280 L660 880 V1280Z" fill={dem ? "#1E2A22" : "#4A8A42"} opacity={0.7} />
      {has("chi") && <g><Roi who="nhan" x={540} y={1180} s={0.95} e="sad" mat="xuong" t={[510, 1020]} p={[570, 1020]} gt={1} gp={-1} /><Hang y={1900} s={760} ds={["k3", "k7", "k6"]} x0={60} b={460} back seed={2} /><Roi who="thoan" x={900} y={2000} s={2.6} back t={[700, 1550]} p={[1000, 1700]} /><path d="M690 1560 L560 1400" stroke="#4A3A72" strokeWidth={26} strokeLinecap="round" /></g>}
      {so && <g><Ganh x={len(f, 0, 240, 520, 560)} y={len(f, 0, 240, 1080, 1000)} s={0.3} den /><Roi who="nhan" x={len(f, 0, 240, 520, 560)} y={len(f, 0, 240, 1180, 1100)} s={0.6} back t={[480, 1040]} p={[580, 1040]} /><Quang x={len(f, 0, 240, 590, 630)} y={len(f, 0, 240, 1060, 990)} r={90} k={0.9} c="#FFF6C0" />
        {/* khung cửa sổ nhà bà Thoan */}<path d="M-300 -300 H1380 V2300 H-300Z M120 380 H960 V1500 H120Z" fill="#3A2A22" fillRule="evenodd" stroke={L} strokeWidth={10} />{vach(5).map((_, i) => <path key={i} d={`M${260 + i * 140} 380 V1500`} stroke="#5A3A2A" strokeWidth={22} />)}<path d="M80 1500 H1000 V1560 H80Z" fill="#6A4A32" stroke={L} strokeWidth={8} /></g>}
      {has("di") && <g><Roi who="baMen" x={len(f, 0, 240, 420, 470)} y={len(f, 0, 240, 1700, 1560)} s={1.9} back t={[350, 1470]} p={[470, 1450]} /><Roi who="toi" x={len(f, 0, 240, 680, 700)} y={len(f, 0, 240, 1740, 1600)} s={2.0} back t={[610, 1500]} p={[760, 1500]} /><Quang x={540} y={1200} r={280} k={0.6} c="#FFF6C0" /></g>}
      {has("quay") && <g><Roi who="nhan" x={len(f, 0, 240, 380, 420)} y={1500} s={1.7} e="sad" mat="xuong" t={[330, 1260]} p={[430, 1270]} gt={1} gp={-1} /><Roi who="thoan" x={760} y={1640} s={2.0} back t={[700, 1400]} p={[830, 1400]} /></g>}
      {has("ve") && <g><Roi who="nhan" x={len(f, 0, 240, 540, 560)} y={len(f, 0, 240, 1500, 1300)} s={1.3} back t={[480, 1300]} p={[600, 1300]} /><Ganh x={len(f, 0, 240, 540, 560)} y={len(f, 0, 240, 1150, 990)} s={0.5} den /></g>}
      {dem && <Phu c="#0A1A30" o={0.2} />}<Oi k={0.4} c="#06080E" />
    </g>
  );
};

/* ---------- hiên nhà bà Thoan ---------- */
const Hien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Hien", variant), ke = has("ke"), thi = has("thi"), tra = has("tra"), vo = Math.max(0, Math.sin(f / 4)) * 20;
  return (
    <g><g transform={has("gan") ? "translate(-380 -600) scale(1.6)" : undefined}>
      <Nen c={["#F6E2B8", "#F2D49A", "#E8C480"]} y={600} />
      <path d="M-300 -300 H1380 V1240 H-300Z" fill="#D8C49A" />{vach(6).map((_, i) => <ellipse key={i} cx={r01(i, 3) * 1080} cy={200 + r01(i, 5) * 800} rx={90} ry={50} fill="#C0A87A" opacity={0.5} />)}
      <path d="M420 1240 V420 H760 V1240Z" fill="#5A3A26" stroke={L} strokeWidth={9} />{[420, 760].map((a, i) => <path key={a} d={`M${a} 1240 V420 L${a + (i ? 70 : -70)} 440 V1260Z`} fill="#7A4A2E" stroke={L} strokeWidth={7} />)}
      <g><path d="M80 520 H300 V780 H80Z" fill="#F2E8D0" stroke={L} strokeWidth={6} /><Chu x={190} y={570} s={24} b={800} a="middle" c="#C8382E" w={190}>THÁNG 7 ÂM</Chu><Chu x={190} y={700} s={100} b={900} a="middle" c="#2A2A3A">12</Chu></g>
      <path d="M-300 1240 H1380 V2300 H-300Z" fill="#B8603E" /><path d="M-300 1240 H1380" stroke={L} strokeWidth={9} />{vach(12).map((_, i) => <path key={i} d={`M${-200 + i * 140} 1240 L${-500 + i * 200} 2300`} stroke="#8A4430" strokeWidth={4} />)}{[1340, 1500, 1720].map((y) => <path key={y} d={`M-300 ${y} H1380`} stroke="#8A4430" strokeWidth={4} />)}
      {[0, 1080].map((x) => <g key={x}><path d={`M${x - 50} 2300 V-300 H${x + 50} V2300Z`} fill="#9A9088" stroke={L} strokeWidth={9} /></g>)}
      {/* khay ấm chén */}<g transform="translate(540 1500)"><ellipse rx={170} ry={40} fill="#6A4A32" stroke={L} strokeWidth={7} /><path d="M-40 -10 Q-50 -90 0 -96 Q50 -90 40 -10Z" fill="#E8E0D0" stroke={L} strokeWidth={6} /><path d="M40 -60 Q80 -70 90 -100" stroke={L} strokeWidth={8} fill="none" />{[-110, 100].map((a) => <path key={a} d={`M${a - 22} -6 L${a - 18} -36 H${a + 18} L${a + 22} -6Z`} fill="#F2EEE4" stroke={L} strokeWidth={5} />)}</g>
      {ke && <g><Roi who="thoan" x={300} y={1700} s={2.1} ngoi e="angry" mieng="neutral" o={noi} nhin={5} t={[310, len(f % 40, 0, 20, 1480, 1500) + vo * 0]} p={[360, 1390 + vo]} gt={1} gp={-1} /><Roi who="baMen" x={760} y={1700} s={1.9} ngoi e="neutral" nhin={-6} /><Roi who="toi" x={1000} y={1760} s={1.9} ngoi e="neutral" nhin={-6} /></g>}
      {thi && <g><Roi who="k3" x={720} y={1720} s={2.0} e="surprised" mat="to" mieng="surprised" nhin={-6} dau={-6} t={[660, 1450]} p={[790, 1450]} /><Roi who="k7" x={980} y={1760} s={2.0} e="surprised" mat="mo" nhin={-6} /><Roi who="thoan" x={360} y={1760} s={2.2} e="neutral" mieng="neutral" o={noi} nhin={8} dau={6} t={[380, 1360]} p={[440, 1350]} gt={1} gp={1} /></g>}
      {tra && <g><Roi who="k4" x={620} y={1760} s={2.0} e="sad" mat="mo" nhin={-6} t={[480, 1430]} p={[700, 1480]} gt={-1} gp={1} /><Roi who="thu" x={300} y={1800} s={2.1} e="sad" mat="xuong" nhin={6} cui={6} t={[440, 1430]} p={[340, 1500]} gt={-1} gp={1} /><PhongBi x={470} y={1430} s={0.5} r={-8} /><SoCong x={330} y={1560} s={0.2} r={-30} gach={4} /></g>}
    </g><Oi k={0.3} c="#2A1A0A" /></g>
  );
};

/* ---------- giếng làng ---------- */
const Gieng: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), bien = has("bien"), go = has("go");
  return (
    <g><g transform={bien ? "translate(-120 -120) scale(1.22)" : undefined}>
      <Nen c={NGAY} y={900} /><Suong y={820} o={0.3} c="#FFF" />
      <path d="M-300 880 H1380 V1100 H-300Z" fill="#8AB84A" />
      <MaiNha x={-180} y={1060} w={400} /><RamBut x0={600} x1={1380} y={1100} h={240} />
      <path d="M-300 1080 H1380 V2300 H-300Z" fill="#A89A88" /><path d="M-300 1080 H1380" stroke={L} strokeWidth={8} />{vach(10).map((_, i) => <path key={i} d={`M${-300 + i * 180} 1080 L${-600 + i * 260} 2300`} stroke="#8A7C6A" strokeWidth={4} />)}
      <GiengLang x={560} y={1380} s={1.1} />
      {!go && <BienGieng x={bien ? 450 : 230} y={bien ? 1600 : 1480} s={bien ? 0.9 : 0.6} />}
      {go && <BienGieng x={160} y={1720} s={0.6} nam />}
      {has("nguoi") && <g><Ng who="k2" x={880} y={1500} size={540} p="hold" seed={2} them={{ prop: "ganh" }} /><Ng who="k5" x={980} y={1560} size={560} e="neutral" flip seed={6} /></g>}
      {has("thung") && <g><Thung x={760} y={1500} s={0.7} /><Thung x={860} y={1520} s={0.7} /></g>}
    </g><Oi k={0.3} c="#2A1A0A" /></g>
  );
};

/* ---------- chợ quê ---------- */
const Cho: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant);
  return (
    <g>
      <Nen c={NGAY} y={800} />
      <path d="M-300 700 H1380 V1100 H-300Z" fill="#C8B490" />{vach(4).map((_, i) => <g key={i}><path d={`M${-120 + i * 340} 900 L${-40 + i * 340} 640 H${200 + i * 340} L${280 + i * 340} 900`} fill={["#3A6AA8", "#D8483A", "#4A8A4A", "#E8A030"][i]} stroke={L} strokeWidth={7} /></g>)}
      <path d="M-300 1100 H1380 V2300 H-300Z" fill="#B89A72" /><path d="M-300 1100 H1380" stroke={L} strokeWidth={8} />
      {/* sạp rau */}<path d="M40 1360 H760 V1420 H40Z" fill="#8A6A44" stroke={L} strokeWidth={8} />{vach(6).map((_, i) => <g key={i} transform={`translate(${110 + i * 115} 1360)`}><ellipse rx={56} ry={22} fill="#C8A060" stroke={L} strokeWidth={5} />{vach(6).map((_, k) => <path key={k} transform={`translate(${-30 + k * 12} -14) rotate(${-40 + k * 16})`} d="M0 0 Q-10 -24 0 -46 Q10 -24 0 0Z" fill={i % 2 ? "#4A9A3E" : i % 3 ? "#E8A040" : "#7AB84A"} stroke={L} strokeWidth={2} />)}</g>)}
      <Roi who="k3" x={300} y={1340} s={1.4} back them={{ headwear: "nonLa" }} t={[230, 1150]} p={[370, 1150]} />
      <Roi who="k7" x={620} y={1340} s={1.4} e="angry" mat="mo" nhin={-6} t={[560, 1120]} p={[700, 1110]} gt={1} gp={1} />
      {has("nhan") && <Roi who="nhan" x={880} y={1720} s={2.0} e="sad" mat="xuong" mieng="sad" nhin={-4} t={[820, 1450]} p={[920, 1460]} gt={1} gp={-1} />}
      <Oi k={0.3} c="#2A1A0A" />
    </g>
  );
};

/* ---------- cổng trước nhà ông Thự, xe máy đòi nợ ---------- */
const Xe: React.FC<{ variant?: string }> = ({ variant }) => {
  const f = useCurrentFrame(), go = Math.max(0, Math.sin(f / 2.2));
  return (
    <g>
      <Nen c={DEM} y={900} /><Sao n={24} y={500} />
      <MaiNha x={120} y={1140} w={840} dem />
      <path d="M-300 1140 H1380 V2300 H-300Z" fill="#2A2420" /><path d="M-300 1140 H1380" stroke={L} strokeWidth={8} />
      {/* cổng sắt */}<g><path d="M200 1300 V820 M880 1300 V820" stroke={L} strokeWidth={46} /><path d="M200 1300 V820 M880 1300 V820" stroke="#6A6E74" strokeWidth={30} /><g transform={`translate(${go * 4} 0)`}>{vach(13).map((_, i) => <path key={i} d={`M${226 + i * 50} 1290 V880`} stroke="#3E4248" strokeWidth={10} />)}<path d="M220 900 H860 M220 1100 H860 M220 1280 H860" stroke="#3E4248" strokeWidth={14} /></g></g>
      {/* xe máy, đèn pha */}<g transform="translate(860 1620)"><Quang x={-260} y={-160} r={520} k={0.9} c="#FFF6C0" /><path d="M-160 -40 Q-100 -150 0 -150 H120 Q180 -120 200 -40Z" fill="#B82A2A" stroke={L} strokeWidth={8} /><circle cx={-150} cy={0} r={62} fill="#1E1E22" stroke={L} strokeWidth={8} /><circle cx={190} cy={0} r={62} fill="#1E1E22" stroke={L} strokeWidth={8} /><circle cx={-190} cy={-140} r={26} fill="#FFF6C8" stroke={L} strokeWidth={6} /></g>
      <Roi who="doi" x={480} y={1700} s={2.3} back t={[400, 1140 - go * 30]} p={[620, 1360]} />
      {vach(3).map((_, i) => <path key={i} d={`M${380 + i * 20} ${1100 - i * 30} l-40 -20`} stroke="#FFF" strokeWidth={6} opacity={go} />)}
      <Oi k={0.5} c="#06080E" />
    </g>
  );
};

export const LANG_BG: Record<string, BgTap> = {
  tuongChauNgo: { label: "Tượng Chầu · Ngõ làng đất giữa rào râm bụt, cuối ngõ mái đền và ngọc lan. ngay/dem. chi = Nhạn đứng một mình, bà Thoan chỉ tay · so = nhìn qua cửa sổ đêm: bóng người gánh nước đèn pin đi về phía đền · di = bà Mến và người dẫn đi đêm · quay = bà Thoan quay mặt khi Nhạn đi qua · ve = Nhạn gánh nước về", variants: { chi: "chi", dem: "dem", di: "di", ngay: "ngay", quay: "quay", so: "so", ve: "ve" }, render: (v) => <Ngo variant={v} /> },
  tuongChauHien: { label: "Tượng Chầu · Hiên nhà bà Thoan: tường vàng đất, lịch 'THÁNG 7 ÂM · 12', khay ấm chè, cột vuông. ke = bà Thoan ngồi kể đập gối (noi), bà Mến, người dẫn · thi = bà Thoan thì thầm với hai bà (noi) · tra = ông Thự trả phong bì", variants: { gan: "gan", ke: "ke", noi: "noi", thi: "thi", tra: "tra" }, render: (v) => <Hien variant={v} /> },
  tuongChauGieng: { label: "Tượng Chầu · Giếng làng đầu ngõ xây gạch, biển gỗ 'GIẾNG LÀNG. NGƯỜI KHÔNG SẠCH KHÔNG ĐƯỢC LẤY'. bien = cận biển · nguoi = người gánh nước · go = biển đã gỡ nằm đất", variants: { bien: "bien", go: "go", nguoi: "nguoi" }, render: (v) => <Gieng variant={v} /> },
  tuongChauCho: { label: "Tượng Chầu · Chợ quê: sạp rau, bà hàng quay mặt. nhan = Nhạn đứng cầm tiền", variants: { nhan: "nhan" }, render: (v) => <Cho variant={v} /> },
  tuongChauXe: { label: "Tượng Chầu · Cổng sắt trước nhà ông Thự, đêm: xe máy đèn pha, gã đòi nợ đập cổng", variants: {}, render: (v) => <Xe variant={v} /> },
};
