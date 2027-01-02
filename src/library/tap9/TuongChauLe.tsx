import React from "react";
import { useCurrentFrame } from "remotion";
import { useHas } from "../SceneryVotVong";
import type { BgTap } from "./kieu";
import { Hang, Ng, Roi, useNoi, VANG, vach } from "./TuongChauNguoi";
import { Chieu, Co, Duoc, Kieu, len, MaiDen, Mam, Nen, NgocLan, Oi, Quang, r01, Sao, SON, Trang, Trong } from "./TuongChauChung";
import { MatTien, SanGach } from "./TuongChauDen";

/* ĐÊM RẰM, LỄ RƯỚC (28–34): sân đền dưới trăng xanh lục, đuốc cam, cờ đuôi nheo ngũ sắc, kiệu sơn son để trống, trống cái.
 * tuongChauLe nhìn vào đền (sập hầu, chiếu, làng ngồi hai bên) · tuongChauLeCong nhìn ra cổng tam quan, gốc ngọc lan ngoài cổng (Nhạn) */
const L = "#2B2233";
const TROI = ["#0A1A2A", "#14384A", "#2A5A62"];
/** sập hầu: bục gỗ sơn son trải chiếu, gốc = giữa mép trước, rộng ~760 */
const Sap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-380 0 L-320 -150 H320 L380 0Z" fill="#C8843A" stroke={L} strokeWidth={9} /><Chieu q={[[-300, -140], [300, -140], [350, -10], [-350, -10]]} n={9} v="#C8282A" /><path d="M-380 0 H380 V70 H-380Z" fill={SON} stroke={L} strokeWidth={9} /><path d="M-360 34 H360" stroke={VANG} strokeWidth={6} /></g>;

/* ---------- 1. nhìn vào đền ---------- */
const Truoc: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("Le", variant), g = Math.sin(f / 10) * 6;
  const rong = has("rong"), dau = has("dau"), hau = has("hau"), vai = has("vai"), buoc = has("buoc"), qua = has("qua"), lang = has("lang"), quy = has("quy"), di = has("di"), dung = has("dung");
  const tr = hau || vai ? "translate(-300 -420) scale(1.55)" : buoc ? "translate(-260 -380) scale(1.5)" : undefined;
  const xamThu = { skin: "#A8A098" };
  return (
    <g><g transform={tr}>
      <Nen c={TROI} y={900} /><Sao n={30} y={500} /><Trang x={880} y={230} r={56} ram />
      <MatTien x={540} y={1000} s={0.86} dem cua={false} />
      {[60, 1020].map((x, i) => <Co key={x} x={x} y={1120} s={0.9} i={i * 2} />)}{[200, 880].map((x, i) => <Co key={x} x={x} y={1080} s={0.7} i={i * 2 + 1} />)}
      <SanGach y={1060} c="#7A4A3A" d="#4A2A22" />
      <Sap x={540} y={1180} s={0.95} />
      {[150, 930].map((x, i) => <Duoc key={x} x={x} y={1260} s={0.9} i={i} />)}
      {!buoc && !qua && !di && !dung && !lang && <g>
        {(hau || rong || dau) && <Ng who="van" x={540} y={1120} size={360} p="sit" />}
        {(vai) && <Ng who="chauQuy" x={540} y={1130} size={380} p="sit" e="neutral" them={{ prop: "coLenh", propL: "sword" }} />}
        <Ng who="hd1" x={360} y={1150} size={300} p="kneel" seed={2} /><Ng who="hd2" x={720} y={1150} size={300} p="kneel" flip seed={8} />
        <Ng who="cv" x={990} y={1330} size={380} p="sit" flip seed={4} /><Ng who="cv2" x={1060} y={1420} size={400} p="sit" flip seed={9} />
      </g>}
      {/* chiếu giữa sân */}<Chieu q={[[300, 1260], [780, 1260], [900, 1900], [180, 1900]]} n={10} />
      {(rong || dau || hau) && <g><Kieu x={170} y={1420} s={0.5} /><Trong x={900} y={1450} s={0.6} /><Hang y={1500} s={420} ds={["k4", "k7", "k1"]} x0={-20} b={120} p="sit" seed={1} /><Hang y={1700} s={520} ds={["k3", "k8", "k5"]} x0={-40} b={150} p="sit" seed={5} /><Hang y={1660} s={500} ds={["k2", "k6", "k4"]} x0={800} b={140} p="sit" flipTu={0} seed={2} /></g>}
      {dau && <g><Roi who="thuThe" x={540} y={1880} s={2.0} ngoi e="sad" mat="xuong" mieng="sad" them={xamThu} cui={4} t={[470, 1640]} p={[610, 1640]} gt={1} gp={-1} /></g>}
      {vai && <g>{["k4", "k7", "k1", "k3", "k8", "k5", "k2"].map((w, i) => <Ng key={w} who={w} x={-20 + i * 180} y={1880 + (i % 2) * 20} size={620} p="bow" back={i % 3 !== 1} seed={i} />)}<Roi who="thoan" x={560} y={1900} s={2.1} e="cry" mat="khoc" mieng="cry" o={noi} t={[500, 1560]} p={[580, 1560]} gt={1} gp={-1} dau={-3} /></g>}
      {buoc && <g><Roi who="chau" x={len(f, 0, 90, 540, 520)} y={len(f, 0, 90, 1170, 1420)} s={len(f, 0, 90, 1.4, 1.9)} e="neutral" mieng="neutral" mat="xuong" t={[len(f, 0, 90, 460, 400), len(f, 0, 90, 1000, 1180)]} p={[len(f, 0, 90, 620, 640), len(f, 0, 90, 1000, 1180)]} /><Hang y={1500} s={460} ds={["k4", "k7"]} x0={60} b={150} p="sit" e="surprised" /><Hang y={1500} s={460} ds={["k2", "k6"]} x0={860} b={150} p="sit" e="surprised" flipTu={0} /></g>}
      {(qua || di) && <g><Kieu x={qua ? 820 : 900} y={1360} s={0.55} />{qua && <g><Ng who="thoan" x={260} y={1720} size={640} p="kneel" e="surprised" them={{ prop: "mamLe" }} /><Roi who="chau" x={len(f, 0, 160, 760, 600)} y={1660} s={2.3} e="neutral" mieng="neutral" mat="mo" nhin={7} t={[len(f, 0, 160, 690, 530), 1420 + g]} p={[len(f, 0, 160, 840, 680), 1420 - g]} /><Hang y={1880} s={640} ds={["k8", "k1", "k5"]} x0={-30} b={520} p="sit" back seed={4} /></g>}
        {di && <g><Roi who="thuThe" x={300} y={1840} s={2.3} quy e="sad" mat="xuong" mieng="sad" them={xamThu} cui={8} dau={-8} ng={Math.sin(f / 2.2) * 1.2} t={[250, 1570]} p={[350, 1570]} /><Roi who="chau" x={len(f, 0, 200, 760, 700)} y={1740} s={2.6} e="determined" mieng="neutral" o={noi} nhin={7} dau={4} t={[650, 1420]} p={[860, 1440]} /></g>}</g>}
      {lang && <g><Hang y={1480} s={460} ds={["k4", "k7", "k1", "k3"]} x0={60} b={170} e="surprised" /><Hang y={1500} s={460} ds={["k8", "k2", "k6"]} x0={720} b={160} e="surprised" flipTu={0} /><Roi who="thoan" x={540} y={1840} s={2.5} e="surprised" mat="to" mieng="surprised" nhin={-4} t={[400, 1460]} p={[690, 1430]} gt={1} gp={-1} /><Mam x={545} y={1440} s={0.62} r={-16} /></g>}
      {quy && <g><Hang y={1430} s={420} ds={["k4", "k7", "k1"]} x0={60} b={150} p="sit" e="surprised" /><Hang y={1430} s={420} ds={["k2", "k6", "k8"]} x0={720} b={150} p="sit" e="surprised" flipTu={0} /><Roi who="thuThe" x={540} y={1860} s={2.6} quy e="cry" mat="khoc" mieng="sad" them={xamThu} cui={10} dau={-6} ng={Math.sin(f / 1.8) * 1.6} t={[470, 1560]} p={[610, 1560]} /></g>}
      {dung && <g><Hang y={1430} s={420} ds={["k4", "k7", "k1"]} x0={60} b={150} p="sit" e="surprised" /><Hang y={1430} s={420} ds={["k2", "k6", "k8"]} x0={720} b={150} p="sit" e="surprised" flipTu={0} /><Roi who="thu" x={540} y={1840} s={2.6} e="sad" mat="xuong" mieng="sad" them={xamThu} t={[360, 1500]} p={[560, 1440]} gt={1} gp={1} /><path d="M330 1480 Q300 1620 360 1760 L420 1740 Q380 1600 400 1500Z" fill="#2A2630" stroke={L} strokeWidth={7} strokeLinejoin="round" /></g>}
    </g><Oi k={0.5} c="#040A10" /></g>
  );
};

/* ---------- 2. ngoài cổng: gốc ngọc lan ---------- */
/** tam quan nhìn từ trong sân ra, gốc = giữa ngưỡng */
const TamQuan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-560 0 V-560 H-300 V0Z M300 0 V-560 H560 V0Z" fill="#6A5A3A" stroke={L} strokeWidth={10} />{vach(6).map((_, i) => <ellipse key={i} cx={-500 + r01(i, 3) * 1000} cy={-100 - r01(i, 5) * 400} rx={50} ry={30} fill="#4A3E2A" opacity={0.6} />)}<path d="M-300 0 V-430 Q0 -540 300 -430 V0" fill="none" stroke={L} strokeWidth={12} /><MaiDen x={0} y={-560} w={560} h={150} /></g>;
const Cong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), noi = useNoi("LeCong", variant);
  const bia = has("bia"), ra = has("ra"), lan = has("lan"), ngoi = has("ngoi"), ngoai = has("ngoai");
  const tay: [number, number] = [len(f, 0, 30, 520, 560), len(f, 0, 30, 1250, 1220)];
  if (ngoai) return (
    /* 28: Nhạn đứng sau gốc ngọc lan, NGOÀI cổng nhìn vào sân đuốc */
    <g><Nen c={TROI} y={900} /><Sao n={24} y={420} />
      <g><path d="M-300 1300 V700 H1380 V1300Z" fill="#3A3222" /><TamQuan x={620} y={1300} s={0.9} /><Quang x={620} y={1080} r={420} k={1.1} c="#FF9A3A" /><Duoc x={500} y={1260} s={0.5} i={1} /><Duoc x={760} y={1260} s={0.5} i={3} /><Hang y={1290} s={260} ds={["k4", "k7", "k1", "k3", "k8"]} x0={440} b={70} back /></g>
      <path d="M-300 1300 H1380 V2300 H-300Z" fill="#3A2E22" /><path d="M-300 1300 H1380" stroke={L} strokeWidth={8} />
      <NgocLan x={260} y={1880} s={1.3} dem />
      <Roi who="nhan" x={430} y={1860} s={2.1} e="sad" mat="mo" mieng="sad" nhin={6} dau={4} t={[370, 1550]} p={[470, 1560]} gt={1} gp={-1} />
      <path d="M180 1880 Q160 1200 200 900 H330 Q300 1300 330 1880Z" fill="#4A3424" stroke={L} strokeWidth={12} />
      <Oi k={0.55} c="#040A10" /></g>
  );
  return (
    <g><g transform={ngoi ? "translate(-520 -980) scale(1.9)" : bia ? undefined : undefined}>
      <Nen c={TROI} y={1000} /><Sao n={30} y={600} /><Trang x={200} y={260} r={52} ram />
      {/* ngoài cổng: đường đất, xóm tối */}<path d="M-300 1000 L100 860 L300 920 L600 840 L900 900 L1380 860 V1300 H-300Z" fill="#14262A" />
      <TamQuan x={540} y={1300} s={bia ? 1.25 : 0.95} />
      <path d="M-300 1300 H1380 V2300 H-300Z" fill="#4A3424" /><path d="M-300 1300 H1380" stroke={L} strokeWidth={9} />
      <NgocLan x={bia ? 860 : 790} y={1320} s={bia ? 1.2 : 0.95} dem i={2} roi={lan || bia} />
      {(bia || lan) && <Quang x={600} y={1100} r={700} k={0.8} c="#FF9A3A" />}
      {bia && <g>
        <Hang y={1290} s={380} ds={["k4", "k7", "k1", "k3", "k8", "k2"]} x0={100} b={90} e="surprised" />
        <Duoc x={60} y={1500} s={1.1} i={2} /><Duoc x={1020} y={1460} s={0.9} i={5} />
        <Roi who="chau" x={420} y={1560} s={2.7} e="sad" mieng="neutral" o={noi} nhin={6} dau={7} cui={3} t={[380, 1240]} p={tay} gt={1} gp={1} />
        <Roi who="nhan" x={740} y={1440} s={2.4} ngoi e="sad" mat="to" mieng="sad" nhin={-6} dau={-8} t={[700, 1200]} p={[790, 1210]} gt={1} gp={-1} />
      </g>}
      {ra && <g><Hang y={1560} s={520} ds={["k4", "k7", "k1"]} x0={-40} b={130} back /><Hang y={1560} s={520} ds={["k2", "k6", "k8"]} x0={830} b={130} back /><Roi who="chau" x={540} y={len(f, 0, 200, 1720, 1560)} s={len(f, 0, 200, 2.2, 1.8)} back t={[420, len(f, 0, 200, 1440, 1340)]} p={[660, len(f, 0, 200, 1440, 1340)]} /><Ng who="nhan" x={770} y={1330} size={200} p="sit" /><Duoc x={120} y={1860} s={1.2} i={1} /><Duoc x={960} y={1860} s={1.2} i={4} /></g>}
      {lan && <g><Duoc x={380} y={1300} s={0.6} i={2} /><Roi who="chau" x={560} y={1480} s={1.6} e="sad" mieng="neutral" o={noi} nhin={6} dau={6} cui={3} t={[520, 1270]} p={[700, 1250]} gt={1} gp={1} /><Roi who="nhan" x={800} y={1440} s={1.35} ngoi e="sad" mat="to" mieng="sad" nhin={-6} dau={-8} /><Hang y={1780} s={640} ds={["k3", "k8"]} x0={-150} b={260} back seed={6} /><Hang y={1780} s={640} ds={["k2", "k6"]} x0={980} b={260} back seed={9} /><Duoc x={40} y={1880} s={1.3} i={3} /><Duoc x={1040} y={1880} s={1.3} i={6} /></g>}
      {ngoi && <g><Roi who="nhan" x={790} y={1330} s={1.05} ngoi e="sad" mat="xuong" mieng="sad" dau={4} t={[760, 1250]} p={[820, 1252]} gt={1} gp={-1} />{vach(4).map((_, i) => { const t = ((f * 0.5 + i * 30) % 120) / 120; return <path key={i} transform={`translate(${720 + r01(i, 3) * 140 + Math.sin(f / 14 + i) * 20} ${1060 + t * 260}) rotate(${f * 2 + i * 50}) scale(.4)`} d="M-46 0 Q-20 -18 30 -10 Q48 -4 50 0 Q48 4 30 10 Q-20 18 -46 0Z" fill="#FFF8E6" opacity={1 - t * 0.5} />; })}</g>}
    </g><Oi k={0.5} c="#040A10" /></g>
  );
};

export const LE_BG: Record<string, BgTap> = {
  tuongChauLe: { label: "Tượng Chầu · Đêm lễ rước nhìn vào đền: sập hầu sơn son, hầu dâng hai bên, cung văn bên phải, chiếu giữa sân, kiệu trống, trống cái, cờ ngũ sắc, đuốc. rong = toàn cảnh · dau = ông Thự mặt xám đầu chiếu · hau = cô Vân trùm khăn đỏ · vai = giá Chầu áo vàng, làng vái, bà Thoan khóc · buoc = giá Chầu bước xuống · qua = đi qua mâm bà Thoan · lang = cả sân lặng, mâm nghiêng · quy = ông Thự quỳ run · di = giá Chầu đi qua ông Thự (noi) · dung = ông Thự đứng dậy cởi áo the", variants: { buoc: "buoc", dau: "dau", di: "di", dung: "dung", hau: "hau", lang: "lang", noi: "noi", qua: "qua", quy: "quy", rong: "rong", vai: "vai" }, render: (v) => <Truoc variant={v} /> },
  tuongChauLeCong: { label: "Tượng Chầu · Đêm lễ rước nhìn ra cổng tam quan, gốc ngọc lan ngoài cổng. bia = cận: giá Chầu đứng cạnh, đưa tay về phía Nhạn ngồi bệt (bìa) · ra = giá Chầu quay lưng đi ra cổng · lan = toàn cảnh gốc ngọc lan · ngoi = cận Nhạn ngồi dưới gốc · ngoai = Nhạn đứng sau gốc ngọc lan ngoài cổng nhìn vào", variants: { bia: "bia", lan: "lan", ngoai: "ngoai", ngoi: "ngoi", noi: "noi", ra: "ra" }, render: (v) => <Cong variant={v} /> },
};
