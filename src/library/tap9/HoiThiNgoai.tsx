import React from "react";
import { useCurrentFrame } from "remotion";
import type { BgTap } from "./kieu";
import { AO_CHAU, Bang, Chu, Chuong, DaiToi, DenTuyp, DoiThong, Ga, gioOf, HomAo, KIM, LN, Mang, MayIn, Ng, Oi, P, Quang, R, r01, Thoc, Troi, useHas, vach } from "./HoiThiChung";

/* TRẠI GÀ ĐỒI nhà bà Lựu (hoiThiTrai), BUỒNG nhà Uyên (hoiThiBuong), HIỆU IN Cầu Gồ (hoiThiIn), PHÒNG LÀM VIỆC công an huyện (hoiThiPhong), ĐIỆN NHỎ dưới chân đồi (hoiThiDien). */

/** đồi đất đỏ, cỏ */
const DatDo: React.FC<{ y: number; toi?: boolean; hoang?: boolean }> = ({ y, toi, hoang }) => <g><path d={`M-300 ${y} Q300 ${y - 50} 700 ${y - 10} T1380 ${y - 30} V2300 H-300Z`} fill={toi ? "#5A3A30" : hoang ? "#A8604A" : "#B8704A"} stroke={LN} strokeWidth={8} />{vach(30).map((_, i) => <path key={i} d={`M${r01(i, 1) * 1300 - 100} ${y + 40 + r01(i, 2) * 900} q10 -24 20 0 q8 -18 16 0`} stroke={toi ? "#4A5A3A" : "#6A8A3A"} strokeWidth={5} fill="none" />)}</g>;
/** cây bạch đàn */
const BachDan: React.FC<{ x: number; y: number; s?: number; toi?: boolean }> = ({ x, y, s = 1, toi }) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-14 0 Q-10 -400 0 -800 Q10 -400 14 0Z" fill={toi ? "#8A847A" : "#E8E0D0"} stroke={LN} strokeWidth={6} /><g transform={`rotate(${Math.sin(f / 40) * 2})`}>{vach(7).map((_, i) => <ellipse key={i} cx={(r01(i, 2) - 0.5) * 200} cy={-640 - r01(i, 3) * 300} rx={90} ry={50} fill={toi ? "#3A4A40" : ["#6A8A5A", "#7A9A68", "#5A7A4A"][i % 3]} stroke={LN} strokeWidth={5} />)}</g></g>; };
/** góc nhà bà Lựu: tường vôi vàng, hiên, ba bậc thềm (ngồi bậc y≈1700) */
const GocNha: React.FC<{ toi?: boolean }> = ({ toi }) => <g strokeLinejoin="round"><P d="M-300 560 L420 520 L460 600 H-300Z" f={toi ? "#4A3A34" : "#8A4A34"} w={8} /><R x={-300} y={600} w={700} h={1060} f={toi ? "#8A7A50" : "#E8D08A"} k={8} /><R x={60} y={820} w={220} h={840} f="#5A3A22" k={7} /><R x={-220} y={800} w={180} h={220} f="#3A6A8A" k={6} />{[0, 1, 2].map((i) => <R key={i} x={-300} y={1600 + i * 50} w={760 + i * 40} h={50} f={toi ? "#6A6460" : "#B8B0A4"} k={5} />)}</g>;

/* ---------- TRẠI GÀ ĐỒI ---------- */
const CTrai: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), hoang = g === "hoang", trong = has("trong"), gan = has("gan");
  if (has("duong")) return <g><Troi g="hoang" y={900} /><DoiThong y={760} g="hoang" /><DatDo y={1000} hoang /><path d="M380 2300 Q520 1500 620 1000" stroke="#D89A6A" strokeWidth={260} fill="none" /><path d="M380 2300 Q520 1500 620 1000" stroke="#C8845A" strokeWidth={200} fill="none" />
    <Chuong x={880} y={1060} s={0.45} trong mo toi /><BachDan x={140} y={1300} s={0.9} toi /><BachDan x={960} y={1500} s={1.1} toi /><Oi k={0.35} c="#2A1020" /></g>;
  if (has("thue")) return <g><Troi g="ngay" y={800} /><DoiThong y={640} g="ngay" /><DatDo y={900} />
    {/* xa xa: dãy chuồng nhà mình trống, trên đồi bên kia */}<Chuong x={860} y={760} s={0.22} trong mo /><Chuong x={1000} y={780} s={0.2} trong />
    <Chuong x={300} y={1380} s={0.9} /><Chuong x={1000} y={1420} s={0.8} />{vach(10).map((_, i) => <Ga key={i} x={100 + i * 95} y={1520 + (i % 3) * 30} s={0.7} i={i} lat={i % 2 === 0} />)}<Thoc x={540} y={1480} w={900} n={70} /><Mang x={700} y={1500} s={0.8} thoc /><BachDan x={-40} y={1100} s={1.1} /></g>;
  const xa = has("xa");
  return <g><g transform={gan ? "translate(540 1400) scale(1.4) translate(-540 -1400)" : xa ? "translate(540 1100) scale(0.8) translate(-540 -1100)" : undefined}><Troi g={g} y={900} /><DoiThong y={720} g={g} /><DatDo y={1000} hoang={hoang} />
    <BachDan x={960} y={1060} s={1} toi={hoang} /><BachDan x={1180} y={1120} s={1.2} toi={hoang} />
    <Chuong x={420} y={1160} s={0.62} trong={trong} mo={trong} toi={hoang} /><Chuong x={900} y={1220} s={0.56} trong={trong} mo={trong} toi={hoang} />
    {!trong && <g>{vach(12).map((_, i) => <Ga key={i} x={300 + (i % 6) * 120} y={1340 + Math.floor(i / 6) * 90 + (i % 2) * 20} s={0.62} i={i} lat={i % 3 === 0} />)}<Thoc x={560} y={1360} w={600} n={60} /></g>}
    {trong && <g><Mang x={560} y={1360} s={0.9} /><P d="M200 1420 l40 -6 l10 20 l-44 4Z" f="#F4F2EE" w={3} />{vach(6).map((_, i) => <path key={i} d={`M${300 + i * 110} ${1450 + (i % 2) * 40} q8 -14 16 0`} stroke="#E8E0D0" strokeWidth={4} fill="none" />)}</g>}
    {!has("khongNha") && <GocNha toi={hoang} />}</g>{hoang && <Oi k={0.4} c="#2A1020" />}</g>;
};

/* ---------- BUỒNG NHÀ UYÊN đêm: tường vôi vàng, đèn bàn, hòm gỗ giữa (mở, áo xanh), cửa buồng phải rèm hoa. Ngồi x≈0.3 y≈1720 size 760; đứng cửa x≈0.82 y≈1700 size 900 ---------- */
const CBuong: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), dong = has("dong");
  return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#8A7A4E" /><R x={-300} y={1500} w={1680} h={900} f="#5A4636" k={8} />{vach(8).map((_, i) => <path key={i} d={`M-300 ${1540 + i * 60} H1380`} stroke="#4A3A2C" strokeWidth={4} />)}
    {/* cửa buồng, rèm */}<R x={760} y={500} w={360} h={1020} f="#2A2018" k={8} /><path d={`M760 500 Q${820 + Math.sin(f / 30) * 10} 900 780 1500 H860 Q900 900 860 500Z`} fill="#B8586A" stroke={LN} strokeWidth={5} />
    {/* bàn thờ nhỏ treo, ảnh Uyên hầu */}<R x={100} y={420} w={300} h={40} f="#8A2A1A" k={6} /><R x={170} y={250} w={160} h={170} f="#F4E8C8" k={6} /><rect x={186} y={266} width={128} height={138} fill={AO_CHAU} /><circle cx={250} cy={310} r={26} fill="#EBC6A6" /><path d="M224 296 Q250 270 276 296" fill="#1E5A9A" />
    {/* đèn bàn */}<g transform="translate(560 1260)"><Quang x={0} y={-100} r={600} k={1} c="#FFC860" /><P d="M-70 -200 H70 L40 -120 H-40Z" f="#E8D8A0" w={5} /><path d="M0 -120 V0" stroke={LN} strokeWidth={8} /><R x={-90} y={0} w={180} h={20} f="#5A3A22" k={4} /></g>
    <R x={380} y={1280} w={420} h={30} f="#6A4A2E" k={6} /><path d="M410 1310 V1500 M770 1310 V1500" stroke={LN} strokeWidth={12} />
    <HomAo x={540} y={1720} s={1.1} mo={dong ? 0 : 0.9} ao={!dong} />{dong && <path d="M340 1540 H740" stroke={KIM} strokeWidth={0} />}
    <Oi k={0.55} c="#100A08" /></g>;
};

/* ---------- HIỆU IN ở thị trấn: quầy, máy in đang rè rè, giấy đỏ, kệ giấy, đèn tuýp. Chị chủ hiệu đứng sau quầy vẽ sẵn ---------- */
const CIn: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), f = useCurrentFrame(), xem = has("xem");
  return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#6A7078" /><DenTuyp x={540} y={120} w={520} nhay />
    {/* kệ giấy */}{vach(4).map((_, i) => <g key={i}><R x={-100} y={300 + i * 200} w={560} h={22} f="#8A6A4A" k={5} />{vach(6).map((_, k) => <R key={k} x={-80 + k * 90} y={220 + i * 200} w={80} h={80} f={["#F4F2EE", "#E8283A", "#F2D24A", "#8AC8E8"][(i + k) % 4]} k={4} />)}</g>)}
    <R x={600} y={220} w={420} h={220} f="#F4F2EE" k={6} /><Chu x={810} y={310} s={56} c="#C8281E" a="middle" b={900}>IN ẤN</Chu><Chu x={810} y={390} s={36} c="#1E4FA0" a="middle" b={800}>PHOTO · ÉP PLASTIC</Chu>
    {!xem && <Ng who="ngan" x={330} y={1500} size={820} e={has("cau") ? "angry" : "neutral"} p="hold" seed={3} them={{ prop: "tap:hoiThiBangTay" }} />}
    {xem && <g><Ng who="ngan" x={330} y={1500} size={820} p="hold" seed={3} them={{ prop: "phone" }} /><Ng who="toi" x={640} y={1520} size={840} seed={6} flip /></g>}
    {/* quầy */}<R x={-300} y={1180} w={1680} h={60} f="#B8B0A4" k={7} /><R x={-300} y={1240} w={1680} h={700} f="#8A8478" k={7} />{vach(6).map((_, i) => <path key={i} d={`M${-200 + i * 260} 1240 V1940`} stroke="#6A6458" strokeWidth={5} />)}
    <MayIn x={xem ? 1000 : 800} y={1180} s={1} ra={(f % 90) / 90} giay={<Bang x={-140} y={0} s={0.4} nhoe={0.9} />} />
    {/* ba tờ bằng nhòe trên quầy */}{!xem && [0, 1, 2].map((i) => <Bang key={i} x={470 + i * 40} y={1130 - i * 10} s={0.26} r={-6 + i * 5} nhoe={1} />)}
    <rect x={-300} y={1940} width={1680} height={400} fill="#4A4640" /><Oi k={0.45} c="#0A0E14" /></g>;
};

/* ---------- PHÒNG LÀM VIỆC công an huyện: bàn gỗ, chồng hồ sơ thí sinh, quạt trần, thầy Quế ngồi ký biên bản (vẽ sẵn) ---------- */
const CPhong: React.FC = () => { const f = useCurrentFrame(); return <g><rect x={-300} y={-300} width={1680} height={2600} fill="#C8D8C8" /><R x={-300} y={1300} w={1680} h={1000} f="#8A8478" k={8} /><path d="M-300 1100 H1380" stroke="#8AA08A" strokeWidth={14} />
  <g transform={`translate(540 120) rotate(${f * 12})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 L200 -20 L200 20Z" fill="#E8E8E8" stroke={LN} strokeWidth={4} />)}<circle r={26} fill="#8A8A94" stroke={LN} strokeWidth={4} /></g>
  {/* tủ hồ sơ */}<R x={-100} y={500} w={360} h={800} f="#8A7A5A" k={7} />{vach(4).map((_, i) => <R key={i} x={-80} y={530 + i * 190} w={320} h={160} f="#A8987A" k={5} />)}<R x={760} y={380} w={300} h={220} f="#F4F2EE" k={6} /><Chu x={910} y={470} s={36} c="#1A3A2A" a="middle" b={800}>PHÒNG</Chu><Chu x={910} y={530} s={36} c="#1A3A2A" a="middle" b={800}>LÀM VIỆC</Chu>
  <Ng who="que" x={600} y={1500} size={800} p="sit" e="sad" seed={4} />
  <R x={150} y={1260} w={900} h={50} f="#8A5A3A" k={7} /><R x={180} y={1310} w={840} h={500} f="#7A4A2E" k={7} />
  {/* chồng hồ sơ thí sinh */}{vach(9).map((_, i) => <R key={i} x={230 + (i % 2) * 6} y={1230 - i * 22} w={240} h={24} f={i % 3 ? "#E8D8A8" : "#D8C890"} k={4} />)}<Chu x={350} y={1010} s={24} c="#3A2A1A" a="middle" b={800}>HỒ SƠ THÍ SINH</Chu>
  <P d="M560 1250 L740 1236 L760 1262 L580 1274Z" f="#FBFAF4" w={3} /><Chu x={640} y={1230} s={20} c="#1A1A2A" b={800}>BIÊN BẢN</Chu>
  <Ng who="ca" x={940} y={1900} size={1000} back seed={7} /><Oi k={0.3} /></g>; };

/* ---------- ĐIỆN NHỎ dưới chân đồi: gian thờ nhỏ, ban Chầu rèm xanh, chiếu cói, dăm người ngồi. Hầu đứng giữa chiếu x≈0.5 y≈1640 size 860; ngồi cuối chiếu x≈0.5 y≈1820 size 640 ---------- */
const CDien: React.FC<{ variant?: string }> = ({ variant }) => {
  const has = useHas(variant), g = gioOf(has), toi = g === "dem", cuoi = has("cuoi");
  return <g><g transform={cuoi ? "translate(540 900) scale(0.82) translate(-540 -900)" : undefined}>
    <rect x={-300} y={-300} width={1680} height={2600} fill={toi ? "#2A2A3A" : "#D8C8A0"} />
    {/* cửa nhìn ra đồi */}{!toi && <g><rect x={-200} y={300} width={260} height={600} fill="#8AC0D8" /><rect x={1020} y={300} width={260} height={600} fill="#8AC0D8" /></g>}
    {/* ban Chầu: khám, rèm xanh */}<R x={260} y={260} w={560} h={660} f="#7A1A14" k={8} /><path d="M260 260 Q400 420 300 920 M820 260 Q680 420 780 920" stroke="#1E5A9A" strokeWidth={60} fill="none" /><path d="M260 280 Q540 360 820 280" stroke={KIM} strokeWidth={10} fill="none" />
    <R x={380} y={520} w={320} h={300} f="#2A1A12" k={6} />{/* ngai thờ sơn son, áo xanh, khăn xanh gấp đặt trên ngai */}<P d="M430 820 V600 Q430 560 470 560 H610 Q650 560 650 600 V820Z" f="#B8281E" w={6} /><path d="M450 600 Q540 540 630 600" stroke={KIM} strokeWidth={8} fill="none" /><P d="M460 800 V700 H620 V800Z" f={AO_CHAU} w={5} /><path d="M470 720 H610" stroke={KIM} strokeWidth={5} /><P d="M480 700 Q540 660 600 700Z" f="#1E5A9A" w={4} />
    <R x={200} y={920} w={680} h={60} f="#C89A3A" k={6} /><R x={230} y={980} w={620} h={320} f="#8A2A1A" k={7} />{[300, 780].map((x) => <g key={x}><path d={`M${x} 920 V840`} stroke={LN} strokeWidth={8} /><circle cx={x} cy={830} r={16} fill="#FFB040" /><Quang x={x} y={820} r={160} k={1} c="#FFB040" /></g>)}
    {[440, 540, 640].map((x, i) => <g key={x}><ellipse cx={x} cy={910} rx={40} ry={14} fill={["#F2B81E", "#3AA05A", "#E8E4DA"][i]} stroke={LN} strokeWidth={4} /></g>)}
    <rect x={-300} y={1300} width={1680} height={1000} fill={toi ? "#4A3A30" : "#8A6A4A"} />
    {/* chiếu cói */}<P d="M60 1340 H1020 L1180 2000 H-100Z" f="#D8C08A" w={6} />{vach(12).map((_, i) => <path key={i} d={`M${60 + i * 80} 1340 L${-100 + i * 107} 2000`} stroke="#B89A5A" strokeWidth={4} />)}
    {/* dăm người ngồi hai bên */}{!has("vang") && <g><Ng who="d2" x={80} y={1560} size={520} p="sit" seed={1} /><Ng who="cu" x={-10} y={1720} size={600} p="sit" seed={2} /><Ng who="d6" x={1010} y={1560} size={520} p="sit" flip seed={3} /><Ng who="d4" x={1090} y={1720} size={600} p="sit" flip seed={4} />{toi && <Ng who="cv" x={960} y={1380} size={420} p="sit" flip seed={5} />}</g>}
    {cuoi && <Ng who="uyenHau" x={540} y={1400} size={560} p="wave" seed={2} />}
    {toi && <Quang x={540} y={900} r={800} k={0.6} c="#FFB060" />}</g>
    {has("ga") && <g><rect x={-300} y={-300} width={1680} height={2600} fill="#FFD8A0" opacity={0.15} /><DaiToi y={400} h={700} k={0.85} /></g>}<Oi k={toi ? 0.5 : 0.25} /></g>;
};

export const NGOAI_BG: Record<string, BgTap> = {
  hoiThiTrai: { label: "Hội thi hầu đồng · TRẠI GÀ ĐỒI nhà bà Lựu: đồi đất đỏ, chuồng mái tôn xanh rêu, gà ri, bạch đàn, góc nhà vôi vàng có ba bậc thềm (ngồi bậc sit x≈0.2 y≈1700 size 700; đứng sân x≈0.6 y≈1760 size 900)", outdoor: true,
    variants: { ngay: "sáng", hoang: "hoàng hôn", trong: "chuồng trống, cửa mở toang, máng không", gan: "cận hơn", xa: "lùi xa", khongNha: "không góc nhà", duong: "ĐƯỜNG ĐẤT xuống đồi lúc hoàng hôn, chuồng trống trên đồi (người đi quay lưng x≈0.5 y≈1700)", thue: "TRẠI ĐẦU DỐC của nhà khác: chuồng đầy gà, máng thóc; xa xa dãy chuồng trống (người xúc thóc x≈0.5 y≈1760)" },
    render: (v) => <CTrai variant={v} /> },
  hoiThiBuong: { label: "Hội thi hầu đồng · BUỒNG NHÀ UYÊN đêm: tường vôi, đèn bàn vàng, hòm gỗ đựng áo hầu giữa phòng, cửa buồng rèm hoa phải (ngồi x≈0.3 y≈1720 size 760; đứng cửa x≈0.82 y≈1700 size 900)", variants: { dong: "hòm đã đóng nắp" }, render: (v) => <CBuong variant={v} /> },
  hoiThiIn: { label: "Hội thi hầu đồng · HIỆU IN thị trấn tối: quầy, máy in đang ra tờ bằng nhòe, kệ giấy màu, biển 'IN ẤN · PHOTO', chị chủ hiệu đứng sau quầy cầm tờ bằng (chị chủ hiệu trái; người đứng trước quầy x≈0.8 y≈1820 size 980)", variants: { cau: "chị chủ hiệu cau có", xem: "chị chủ hiệu chìa điện thoại, người dẫn đứng cạnh" }, render: (v) => <CIn variant={v} /> },
  hoiThiPhong: { label: "Hội thi hầu đồng · PHÒNG LÀM VIỆC công an huyện: bàn gỗ, chồng hồ sơ thí sinh, biên bản, quạt trần; thầy Quế ngồi sau bàn, cán bộ quay lưng", render: () => <CPhong /> },
  hoiThiDien: { label: "Hội thi hầu đồng · ĐIỆN NHỎ dưới chân đồi: ban Chầu rèm xanh, nến, chiếu cói, dăm người ngồi hai bên (hầu đứng giữa chiếu x≈0.5 y≈1640 size 860)", variants: { ngay: "ban ngày", dem: "đêm, có cung văn", vang: "không người ngồi", cuoi: "lùi xa, cô áo xanh hầu giữa chiếu vẽ sẵn; ngồi cuối chiếu x≈0.5 y≈1840 size 620", ga: "gà gáy: dải tối giữa khung đỡ chữ" }, render: (v) => <CDien variant={v} /> },
};
