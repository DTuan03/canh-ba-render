import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { May, Nen } from "./KhanThayChung";
import { Chu, R, useHas } from "./ToSoChung";
import { Oi } from "./TungLocChung";
import { Ng, Roi, vach } from "./GiaNhapNguoi";
import { CayVai, len, San } from "./GiaNhapChung";
import { PhongBi } from "./GiaNhapCan";

/* PHẦN TRẢ NỢ: nhà bác nông dân chuồng trống · bán máy khâu · tòa án huyện */
const L = "#2B2233";
const Troi: React.FC<{ c?: string[] }> = ({ c = ["#A8C4D4", "#D4DEDC", "#F2E8D0"] }) => <g><Nen c={c} y={1300} /><May x={180} y={260} /><May x={800} y={180} s={0.8} /></g>;
const Bac: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame();
  return <g><g transform={has("chuong") ? "translate(-640 -560) scale(1.55)" : undefined}><Troi /><CayVai x={80} y={1140} s={1} qua={false} /><R x={-80} y={560} w={560} h={620} f="#E8D0A0" k={11} /><path d="M-160 580 L20 390 H420 L540 580Z" fill="#8A9AA8" stroke={L} strokeWidth={11} strokeLinejoin="round" /><R x={120} y={740} w={190} h={440} f="#8A5A3A" k={10} />
    {/* chuồng lợn trống */}<path d="M560 760 L820 640 L1120 760Z" fill="#C8A85A" stroke={L} strokeWidth={11} strokeLinejoin="round" /><R x={590} y={760} w={500} h={420} f="#7A6A5E" k={11} /><R x={620} y={800} w={440} h={250} f="#3E3440" k={8} /><path d="M700 1180 H980 L950 1110 H730Z" fill="#B0A898" stroke={L} strokeWidth={8} /><path d="M640 1040 q60 -30 110 0 q50 -26 110 0 q60 -30 170 6" stroke="#E8C468" strokeWidth={16} fill="none" strokeLinecap="round" />{[650, 740, 940, 1030].map((x) => <g key={x}><path d={`M${x} 880 V1180`} stroke={L} strokeWidth={26} /><path d={`M${x} 884 V1176`} stroke="#D8A05A" strokeWidth={14} /></g>)}<g transform="rotate(20 780 900)"><path d="M770 880 H940" stroke={L} strokeWidth={24} /><path d="M770 880 H940" stroke="#D8A05A" strokeWidth={13} /></g>
    <San y={1180} c="#DDB88A" d="#B88E62" ngang={false} />
    {!has("chuong") && <g><Roi who="diemGay" x={300} y={1720} s={2.7} e="sad" mat="nham" mieng="neutral" cui={12} dau={9} t={[400, 1390]} p={[470, 1380]} gt={-1} gp={1} /><PhongBi x={480} y={1360} s={0.46} r={-6} /><Roi who="diemGay" x={300} y={1720} s={2.7} chiTay t={[404, 1392]} p={[494, 1392]} gt={-1} gp={1} /><Roi who="lon" x={790} y={1720} s={2.75} e="sad" mieng="neutral" nhin={-5} t={[610, 1240 + Math.sin(f / 9) * 6]} p={[870, 1440]} gt={-1} /></g>}
    {has("chuong") && <g><Roi who="lon" x={760} y={1500} s={1.95} e="sad" mat="nham" mieng="neutral" cui={8} nhin={5} t={[690, 1290]} p={[870, 1170]} gp={1} /></g>}</g><Oi k={0.24} c="#3A2E1E" /></g>;
};
const MayKhau: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame(), d = len(f, 0, 150, 0, 190);
  return <g><Troi c={["#C4B4D4", "#E8C8C0", "#F8E0B8"]} /><path d="M-300 960 Q200 860 640 940 T1380 900 V1300 H-300Z" fill="#7AA86A" stroke={L} strokeWidth={8} />{[180, 900].map((x) => <CayVai key={x} x={x} y={1120} s={0.8} i={x} />)}<San y={1140} c="#D8C0A0" d="#B09878" ngang={false} />
    <g transform={`translate(${d} 0)`}><g transform="translate(740 1500)"><circle cx={-150} r={100} fill="#E4E4EA" stroke={L} strokeWidth={24} /><circle cx={190} r={100} fill="#E4E4EA" stroke={L} strokeWidth={24} /><path d="M-240 -110 H70 L110 -30 H240 L190 -210 H140" stroke={L} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d="M-240 -110 H70 L110 -30 H240 L190 -210 H140" stroke="#E8483A" strokeWidth={18} fill="none" strokeLinejoin="round" /><g transform="translate(-150 -130)"><path d="M-130 0 H130 V26 H-130Z" fill="#B8683A" stroke={L} strokeWidth={8} /><path d="M-90 0 V-36 H50 V-110 H-60 Q-94 -110 -94 -70 V-52 M50 -110 H96 V0 H50" fill="#8AD4C0" stroke={L} strokeWidth={9} strokeLinejoin="round" /><circle cx={106} cy={-76} r={28} fill="#E8EEF2" stroke={L} strokeWidth={8} /><path d="M-120 10 L120 -90" stroke="#F6C22E" strokeWidth={8} /></g></g><Ng who="k6" x={760} y={1520} size={680} p="sit" flip={false} /></g>
    <Roi who="diemGay" x={270} y={1740} s={2.75} e="sad" mieng="neutral" nhin={6} dau={4} t={[190, 1440]} p={[350, 1440]} /><Oi k={0.26} c="#3A1E2E" /></g>;
};
const Toa: React.FC<{ variant?: string }> = () => {
  const f = useCurrentFrame(), d = len(f, 0, 170, 0, 70);
  return <g><Troi c={["#B8D0E4", "#DCE8EC", "#F8F0DC"]} /><R x={90} y={480} w={900} h={640} f="#F6DC9A" k={13} /><path d="M50 490 H1030 V420 H50Z" fill="#C8643E" stroke={L} strokeWidth={12} /><path d="M330 420 L540 290 L750 420Z" fill="#F6DC9A" stroke={L} strokeWidth={12} strokeLinejoin="round" />{[180, 330, 750, 900].map((x) => <R key={x} x={x - 48} y={620} w={96} h={180} f="#8AC0D8" k={9} />)}{[250, 410, 670, 830].map((x) => <R key={x} x={x - 17} y={500} w={34} h={620} f="#FFF6DC" k={8} />)}<R x={450} y={720} w={180} h={400} f="#8A4A2E" k={11} /><path d="M540 724 V1116" stroke={L} strokeWidth={8} /><R x={220} y={516} w={640} h={86} f="#C8382E" k={9} /><Chu x={540} y={576} s={46} b={900} a="middle" c="#FFE9A8" w={600}>TÒA ÁN NHÂN DÂN HUYỆN</Chu>{[0, 1, 2].map((i) => <R key={i} x={360 - i * 50} y={1120 + i * 40} w={360 + i * 100} h={44} f={["#E8E0D4", "#D8CEC0", "#C8BCAC"][i]} k={8} />)}<San y={1240} c="#D8C4A8" d="#B49E80" />
    {vach(6).map((_, i) => <path key={i} d={`M${100 + i * 180} ${1300 + (i * 37) % 200} q20 -16 40 0 q-20 16 -40 0Z`} fill="#D88A3E" stroke={L} strokeWidth={4} />)}
    <g transform={`translate(${-d} 0)`}><Roi who="diemGay" x={300} y={1730} s={2.6} e="sad" mieng="neutral" nhin={-6} dau={-4} t={[210, 1440]} p={[390, 1430]} /><R x={186} y={1440} w={120} h={86} f="#F6C22E" k={7} /></g><g transform={`translate(${d} 0)`}><Roi who="quan" x={800} y={1730} s={2.65} e="sad" mieng="neutral" cui={8} nhin={6} dau={6} t={[720, 1450]} p={[880, 1450]} /></g><Oi k={0.24} c="#3A2E1E" /></g>;
};
export const NGOAI_BG: Record<string, BgTap> = {
  giaNhapNhaBac: { label: "Nhà bác nông dân, chuồng lợn bỏ trống: Diễm đưa phong bì, bác không cầm (vẽ sẵn)", variants: { chuong: "bác đứng bên chuồng trống" }, render: (v) => <Bac variant={v} /> },
  giaNhapMayKhau: { label: "Đường làng chiều: người mua chở máy khâu đi, Diễm nhìn theo (vẽ sẵn)", render: (v) => <MayKhau variant={v} /> },
  giaNhapToa: { label: "Trước tòa án huyện: Diễm và Quân đi hai hướng (vẽ sẵn)", render: (v) => <Toa variant={v} /> },
};
